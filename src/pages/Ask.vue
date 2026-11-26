<script setup lang="ts">
import { computed, nextTick, onUnmounted, ref, shallowRef, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import SubjectToken from '../components/SubjectToken.vue'
import SourceCard from '../components/SourceCard.vue'
import InterestsPanel from '../components/InterestsPanel.vue'
import { bloom } from '../store.js'
import { appChat, credits, parseAgentJson, readableError, webSearch, websiteEvidence } from '../runtime.js'
import { INTENTS, LIMITS, buildCoursePrompt, buildGeneralPrompt, buildNotePrompt, buildPagesPrompt, matchCourses, suggestIntent, validateGeneralReply, validateNoteReply, validatePagesReply } from '../ask.js'
import type { AskIntent, CourseMatch, GeneralReply, NoteReply, PagesReply, PromptSource } from '../ask.js'
import { hashText, research, setHandoff, syncResearch, toCourseSource, validateEvidenceResponse, validateSearchResponse } from '../research.js'
import { validateGenerated } from '../courseValidation.js'
import { buildRecovery, copySources, repairCopy } from '../courseGeneration.js'
import type { CourseRecovery } from '../courseGeneration.js'
import { isRecord, type CourseNote, type CourseSource } from '../domain.js'

interface CreditState {canGenerate:boolean;remaining?:number|string}
interface RequestContext {generation:number;scopeKey:string;signal:AbortSignal;check:()=>void}
interface PendingChat {signature:string;clientRequestId:string;idempotencyKey:string;nonce?:string}
interface PendingSearch {signature:string;idempotencyKey:string}
interface RecoveryView extends CourseRecovery {topic:string;sources:PromptSource[]}
type AskReply=(GeneralReply|NoteReply|PagesReply)&{question:string;noteTitle:string;noteId:string;excerpt:string}
type FocusRef={value:HTMLElement|null}

const route = useRoute(), router = useRouter()
const live = computed(() => bloom.state.mode === 'live')
syncResearch(bloom.state.generation, bloom.state.scopeKey)
const question = ref(String(route.query.q || '').slice(0, LIMITS.question))
const queryIntent=typeof route.query.intent==='string'?route.query.intent:''
const isAskIntent=(value:string):value is AskIntent=>INTENTS.some(item=>item.id===value)
const intent = ref<AskIntent>(isAskIntent(queryIntent) ? queryIntent : suggestIntent(question.value, bloom.courses.value))
const intentChosen = ref(INTENTS.some(item => item.id === route.query.intent))
const busy = ref(''), error = ref(''), status = ref(''), captureError = ref(''), rawResponse = ref(''), creditState = ref<CreditState|null>(null), controller = ref<AbortController|null>(null)
const reply = ref<AskReply|null>(null), selected = ref<string[]>([]), useCaptures = ref(true)
const noteId = ref(''), excerpt = ref('')
const courseNote = ref<PromptSource|null>(null)
const replyEl = ref<HTMLElement|null>(null), resultsEl = ref<HTMLElement|null>(null), capturesEl = ref<HTMLElement|null>(null), questionEl = ref<HTMLElement|null>(null), recoveryEl = ref<HTMLElement|null>(null)
// Course drafting only: the rejected reply with the exact prompt, source snapshots and error. Kept apart from rawResponse so tutor and page answers can never overwrite or repair it.
const courseRecovery = shallowRef<RecoveryView|null>(null), repairError = ref('')
const noteCourseId = ref(''), noteSaving = ref(false), noteResult = ref(''), noteError = ref('')
const pending:{tutor:PendingChat|null;search:PendingSearch|null;course:PendingChat|null;pages:PendingChat|null;evidence:Map<string,string>} = { tutor: null, search: null, course: null, pages: null, evidence: new Map() }
// Repair request identity belongs to one exact recovery object. It survives a timeout or unknown transport error, and is dropped once any response arrives.
let pendingRepair:{recovery:RecoveryView;clientRequestId:string;idempotencyKey:string}|null = null
// Only the request that still owns these tokens may clear busy/controller state or write results; a scope change or newer request revokes ownership.
let active:RequestContext|null = null, noteActive:object|null = null

const notes = computed(() => bloom.courses.value.flatMap(course => course.notes.map(note => ({ ...note, courseTitle: course.title }))).sort((a, b) => b.createdAt.localeCompare(a.createdAt)))
const note = computed(() => notes.value.find(item => item.id === noteId.value) || null)
const matches = computed(() => matchCourses(bloom.courses.value, question.value))
const slots = computed(() => LIMITS.selected - research.captures.length)
const creditLine = computed(() => creditState.value?.remaining != null ? ` ${creditState.value.remaining} left in your AI allowance.` : '')
const capturedUrls = computed(() => new Set(research.captures.map(item => item.requestedUrl)))

function chooseIntent(id:AskIntent) { intent.value = id; intentChosen.value = true }
function onQuestionInput() { courseNote.value = null; if (!intentChosen.value) intent.value = suggestIntent(question.value, bloom.courses.value) }
function onNoteChange() { excerpt.value = note.value ? note.value.text.slice(0, LIMITS.noteExcerpt) : ''; reply.value = null; rawResponse.value = '' }
function useInterest(label:string) {
  question.value = `I want to learn ${label}`.slice(0, LIMITS.question)
  courseNote.value = null
  chooseIntent('course')
  focusEl(questionEl)
}
function toggle(result:{id:string}) {
  if (selected.value.includes(result.id)) selected.value = selected.value.filter(id => id !== result.id)
  else if (selected.value.length < slots.value) selected.value = [...selected.value, result.id]
}
function removeCapture(key:string) { research.captures = research.captures.filter(item => item.key !== key) }
async function focusEl(target:FocusRef) { await nextTick(); target.value?.focus() }

const owns = (ctx:RequestContext) => active === ctx
function release(ctx:RequestContext) { if (active !== ctx) return; active = null; busy.value = ''; controller.value = null }
function begin(kind:string):RequestContext|null {
  if (busy.value) return null
  error.value = ''; status.value = ''; busy.value = kind
  const abort = new AbortController(); controller.value = abort
  const generation = bloom.state.generation, scopeKey = bloom.state.scopeKey
  syncResearch(generation, scopeKey)
  const ctx = { generation, scopeKey, signal: abort.signal, check() {
    if (active !== ctx || abort.signal.aborted) throw new Error('This request was cancelled.')
    if (generation !== bloom.state.generation || scopeKey !== bloom.state.scopeKey) throw new Error('Your account changed, so Bloom discarded this result. Your text is still here; try again.')
  } }
  active = ctx
  return ctx
}
// Credits are read from Goalmatic before every spend; the client never changes them.
const validatedCredits=(value:unknown):CreditState|null=>isRecord(value)&&typeof value.canGenerate==='boolean'?{canGenerate:value.canGenerate,...(typeof value.remaining==='number'||typeof value.remaining==='string'?{remaining:value.remaining}:{})}:null
async function spendGate(ctx:RequestContext) {
  await bloom.confirmScope(ctx.generation, ctx.scopeKey, 'Your account changed. Reload Bloom before asking; nothing was sent.')
  const state = await credits()
  ctx.check()
  creditState.value = validatedCredits(state)
  if (creditState.value?.canGenerate !== true) throw new Error('Your Bloom AI allowance is used up for now. Your text is still here.')
  await bloom.confirmScope(ctx.generation, ctx.scopeKey, 'Your account changed. Reload Bloom before asking; nothing was sent.')
  ctx.check()
}
async function refreshCredits(ctx:RequestContext) { try { if (!owns(ctx)) return; const state = await credits(); if (!owns(ctx)) return; ctx.check(); creditState.value = validatedCredits(state) } catch { /* best effort */ } }
const ids = () => crypto.randomUUID()
const responseText=(result:unknown):string=>isRecord(result)?String(result.response||''):''
const promptSource=(source:CourseSource):PromptSource=>({...source,excerpt:source.excerpt||''})
const recoveredError=(cause:unknown):boolean=>isRecord(cause)&&cause.recovered===true
class RecoveredCourseError extends Error {readonly recovered=true}

async function askTutor() {
  const q = question.value.trim()
  if (!q || !live.value) return
  const picked = note.value, sent = picked ? excerpt.value : ''
  if (picked && !sent.trim()) { error.value = 'Add some note text to the excerpt, or choose “No note”.'; return }
  const ctx = begin('tutor'); if (!ctx) return
  try {
    const prompt = picked ? buildNotePrompt({ question: q, note: picked, excerpt: sent }) : buildGeneralPrompt({ question: q })
    const signature = `${ctx.generation}:${ctx.scopeKey}:${prompt}`
    let current = pending.tutor
    if (current?.signature !== signature) {current = { signature, clientRequestId: ids(), idempotencyKey: ids() };pending.tutor=current}
    await spendGate(ctx)
    const result = await appChat(prompt, { clientRequestId: current.clientRequestId, idempotencyKey: current.idempotencyKey, signal: ctx.signal })
    if (pending.tutor === current) pending.tutor = null
    ctx.check()
    rawResponse.value = responseText(result)
    const parsed = parseAgentJson(result)
    const checked = picked ? validateNoteReply(parsed, picked.id) : validateGeneralReply(parsed)
    reply.value = { ...checked, question: q, noteTitle: picked?.title || '', noteId: picked?.id || '', excerpt: sent }
    rawResponse.value = ''; status.value = 'Answer ready.'
    await focusEl(replyEl)
  } catch (cause) { if (owns(ctx)) error.value = readableError(cause) }
  finally { await refreshCredits(ctx); release(ctx) }
}

async function answerFromPages() {
  const q = question.value.trim()
  if (!q || !live.value || !research.captures.length) return
  const captured = research.captures.map((item, index) => promptSource(toCourseSource(item, `page-${index + 1}`)))
  const ctx = begin('pages'); if (!ctx) return
  try {
    const signature = `${ctx.generation}:${ctx.scopeKey}:${q}:${captured.map(item => `${item.finalUrl}|${item.fetchedAt}|${item.textHash}|${item.excerpt.length}`).join(';')}`
    let current=pending.pages
    if (current?.signature !== signature) {current = { signature, clientRequestId: ids(), idempotencyKey: ids(), nonce: ids().replace(/-/g, '') };pending.pages=current}
    // The snapshots are exactly what is transmitted; citations are checked against them and nothing longer.
    const { prompt, sources } = buildPagesPrompt({ question: q, sources: captured, nonce: current.nonce||'' })
    await spendGate(ctx)
    const result = await appChat(prompt, { clientRequestId: current.clientRequestId, idempotencyKey: current.idempotencyKey, signal: ctx.signal })
    if (pending.pages === current) pending.pages = null
    ctx.check()
    rawResponse.value = responseText(result)
    reply.value = { ...validatePagesReply(parseAgentJson(result), sources), question: q,noteTitle:'',noteId:'',excerpt:'' }
    rawResponse.value = ''; status.value = 'Answer ready.'
    await focusEl(replyEl)
  } catch (cause) { if (owns(ctx)) error.value = readableError(cause) }
  finally { await refreshCredits(ctx); release(ctx) }
}

async function runSearch() {
  const q = question.value.trim()
  if (!q || !live.value) return
  const ctx = begin('search'); if (!ctx) return
  try {
    const signature = `${ctx.generation}:${ctx.scopeKey}:${q}`
    let current=pending.search
    if (current?.signature !== signature) {current = { signature, idempotencyKey: ids() };pending.search=current}
    await spendGate(ctx)
    const data = await webSearch({ query: q, numResults: 8 }, { idempotencyKey: current.idempotencyKey, signal: ctx.signal })
    if (pending.search === current) pending.search = null
    ctx.check()
    const checked = validateSearchResponse(data)
    research.query = q; research.results = checked.results; research.skipped = checked.skipped; selected.value = []; captureError.value = ''
    status.value = checked.results.length ? `${checked.results.length} search results ready.` : 'The search found no usable results.'
    await focusEl(resultsEl)
  } catch (cause) { if (owns(ctx)) error.value = readableError(cause) }
  finally { await refreshCredits(ctx); release(ctx) }
}

async function capturePages() {
  const picks = research.results.filter(item => selected.value.includes(item.id) && !capturedUrls.value.has(item.url)).slice(0, Math.max(0, slots.value))
  if (!picks.length || !live.value) return
  const ctx = begin('capture'); if (!ctx) return
  captureError.value = ''
  let added = 0
  try {
    for (const result of picks) {
      await bloom.confirmScope(ctx.generation, ctx.scopeKey, 'Your account changed. Reload Bloom before reading pages.')
      ctx.check()
      const mapKey = `${ctx.generation}:${ctx.scopeKey}:${result.url}`
      if (!pending.evidence.has(mapKey)) pending.evidence.set(mapKey, ids())
      const data = await websiteEvidence(result.url, { idempotencyKey: pending.evidence.get(mapKey), signal: ctx.signal })
      pending.evidence.delete(mapKey)
      ctx.check()
      const capture = validateEvidenceResponse(data, result)
      capture.textHash = await hashText(capture.excerpt)
      ctx.check()
      research.captures.push(capture); added++
      selected.value = selected.value.filter(id => id !== result.id)
    }
  } catch (cause) { if (owns(ctx)) captureError.value = readableError(cause) }
  finally {
    const mine = owns(ctx)
    release(ctx)
    if (mine) {
      status.value = added ? `${added} ${added === 1 ? 'page' : 'pages'} captured.` : ''
      if (added || captureError.value) await focusEl(capturesEl)
    }
  }
}

async function draftCourse(withPages:boolean) {
  const topic = question.value.trim()
  if (!topic || !live.value) return
  const pages = withPages ? research.captures.map(item => ({ ...item })) : []
  const selectedNote = courseNote.value ? { ...courseNote.value } : null
  const ctx = begin('course'); if (!ctx) return
  // A new attempt has actually begun, so the previous recovery and its repair identity are superseded.
  courseRecovery.value = null; pendingRepair = null; repairError.value = ''
  let recovered = false
  try {
    const captured = pages.map((item, index) => promptSource(toCourseSource(item, `page-${index + 1}`)))
    if (selectedNote) captured.push({ ...selectedNote, textHash: await hashText(selectedNote.excerpt) })
    ctx.check()
    const signature = `${ctx.generation}:${ctx.scopeKey}:${topic}:${captured.map(item => `${item.finalUrl}|${item.fetchedAt}|${item.textHash}|${item.excerpt.length}`).join(';')}`
    let current=pending.course
    if (current?.signature !== signature) {current = { signature, clientRequestId: ids(), idempotencyKey: ids(), nonce: ids().replace(/-/g, '') };pending.course=current}
    // `sources` are the exact bounded snapshots transmitted; validation, review and saving use them, never the longer capture.
    const { prompt, sources } = buildCoursePrompt({ topic, sources: captured, nonce: current.nonce||'' })
    for (const [index, sent] of sources.entries()) if (sent.excerpt !== captured[index]?.excerpt) { sent.textHash = await hashText(sent.excerpt); ctx.check() }
    await spendGate(ctx)
    const result = await appChat(prompt, { clientRequestId: current.clientRequestId, idempotencyKey: current.idempotencyKey, signal: ctx.signal })
    if (pending.course === current) pending.course = null
    ctx.check()
    const draft = acceptCourse(result, { prompt, sources, topic }, ctx)
    setHandoff({ draft, generation: ctx.generation, scopeKey: ctx.scopeKey })
    await router.push({ path: '/create', query: { mode: 'ai', draft: 'ask' } })
  } catch (cause) { if (owns(ctx)) { if (recoveredError(cause)) recovered = true; else error.value = readableError(cause) } }
  finally { await refreshCredits(ctx); release(ctx) }
  if (recovered) await focusEl(recoveryEl)
}

// Strict parse and validation against the exact snapshots that were sent. A rejected reply is kept unchanged for an explicit repair; nothing is stripped, coerced or salvaged.
// Callers must have just passed ctx.check(), so a cancelled or out-of-scope request never records a recovery.
function acceptCourse(result:unknown, base:{prompt:string;sources:PromptSource[];topic:string}, ctx:RequestContext) {
  const raw = responseText(result)
  try { return validateGenerated(parseAgentJson(result), copySources(base.sources), { requireExperience: true }) }
  catch (cause) {
    const message = readableError(cause)
    const built=buildRecovery({ prompt: base.prompt, sources: base.sources, raw, error: message, generation: ctx.generation, scopeKey: ctx.scopeKey })
    courseRecovery.value = Object.freeze({ ...built,sources:base.sources.map(source=>({...source})), topic: base.topic })
    repairError.value = ''
    throw new RecoveredCourseError(message)
  }
}

// Explicit repair: same exact prompt and source snapshots, never automatic. A new invalid reply replaces the recovery so the learner can choose to repair again.
async function repairCourse() {
  const failed = courseRecovery.value
  if (!failed || !live.value) return
  const ctx = begin('repair'); if (!ctx) return
  repairError.value = ''
  let recovered = false
  try {
    if (failed.generation !== ctx.generation || failed.scopeKey !== ctx.scopeKey) throw new Error('Your account changed, so this draft can no longer be repaired. Draft again.')
    if (pendingRepair?.recovery !== failed) pendingRepair = { recovery: failed, clientRequestId: ids(), idempotencyKey: ids() }
    const current = pendingRepair
    await spendGate(ctx)
    const result = await appChat(failed.plan.message, { clientRequestId: current.clientRequestId, idempotencyKey: current.idempotencyKey, signal: ctx.signal })
    if (pendingRepair === current) pendingRepair = null
    ctx.check()
    const draft = acceptCourse(result, failed, ctx)
    courseRecovery.value = null
    setHandoff({ draft, generation: ctx.generation, scopeKey: ctx.scopeKey })
    await router.push({ path: '/create', query: { mode: 'ai', draft: 'ask' } })
  } catch (cause) { if (owns(ctx)) { if (recoveredError(cause)) recovered = true; else repairError.value = readableError(cause) } }
  finally { await refreshCredits(ctx); release(ctx) }
  if (recovered) await focusEl(recoveryEl)
}

const replyLabel = computed(() => {
  const value = reply.value
  if (!value) return ''
  if (value.kind === 'general') return 'General tutor answer · not checked against sources'
  if (value.kind === 'pages') return value.supported ? 'Tutor cites captured pages' : 'Tutor found no support in the captured pages'
  return value.supported ? `Tutor cites “${value.noteTitle}”` : `Tutor does not cite “${value.noteTitle}”`
})

// Free follow-ups: they only carry the exact question across; nothing is sent or spent until the learner submits.
function followUp(next:AskIntent) {
  if (!reply.value || busy.value) return
  question.value = reply.value.question
  courseNote.value = next === 'course' && reply.value.kind === 'note' ? {
    id: `note-${reply.value.noteId}`.slice(0, 80), kind: 'learner-note', title: reply.value.noteTitle,
    owner: 'My study note', url: '', summary: 'The selected note excerpt used for the tutor answer.', excerpt: reply.value.excerpt,
  } : null
  chooseIntent(next)
  focusEl(questionEl)
}

async function saveAnswerNote() {
  const answer = reply.value, courseId = noteCourseId.value
  if (!answer || !courseId || noteSaving.value) return
  const noteRun = {}; noteActive = noteRun
  noteSaving.value = true; noteError.value = ''; noteResult.value = ''
  try {
    const course = bloom.getCourse(courseId)
    if (!course) throw new Error('That course is no longer available. Choose another.')
    const provenance = answer.kind === 'pages' ? answer.citations.map(citation => {
      const page = answer.pages.find(item => item.id === citation.sourceRef)
      if(!page)return `Quoted excerpt: “${citation.quote}”`
      return `Source: ${page.title}\n${page.url}\nCaptured: ${page.fetchedAt}\nQuoted excerpt: “${citation.quote}”`
    }).join('\n\n') : answer.kind === 'note' ? `Study note: ${answer.noteTitle}\nExact excerpt used:\n${answer.excerpt}` : ''
    await bloom.addNote(courseId, answer.question.slice(0, 120), `Question: ${answer.question}\n\nAnswer (${replyLabel.value}): ${answer.text}${provenance ? `\n\n${provenance}` : ''}`)
    if (noteActive === noteRun && reply.value === answer) noteResult.value = `Saved to “${course.title}”.`
  } catch (cause) { if (noteActive === noteRun) noteError.value = readableError(cause) }
  finally { if (noteActive === noteRun) { noteActive = null; noteSaving.value = false } }
}

watch(reply, () => { noteResult.value = ''; noteError.value = '' })
// A scope change cancels in-flight work and drops every scoped answer, result and pending identity; the learner's question stays.
watch(() => `${bloom.state.generation}:${bloom.state.scopeKey}`, () => {
  const wasBusy = Boolean(busy.value || noteSaving.value)
  controller.value?.abort(); active = null; noteActive = null; busy.value = ''; controller.value = null
  error.value = wasBusy ? 'Your account changed, so Bloom cancelled the request. Your question is still here.' : ''; status.value = ''; reply.value = null; rawResponse.value = ''; selected.value = []; captureError.value = ''; creditState.value = null
  noteSaving.value = false; noteResult.value = ''; noteError.value = ''; noteCourseId.value = ''
  pending.tutor = pending.search = pending.course = pending.pages = null; pending.evidence.clear(); noteId.value = ''; excerpt.value = ''; courseNote.value = null
  courseRecovery.value = null; pendingRepair = null; repairError.value = ''
  syncResearch(bloom.state.generation, bloom.state.scopeKey)
})
onUnmounted(() => { controller.value?.abort(); active = null; noteActive = null; courseRecovery.value = null; pendingRepair = null })
const stepLink = (item:CourseMatch) => {const step=item.step;return step?{ path: `/courses/${encodeURIComponent(item.course.id)}/lessons/${encodeURIComponent(step.lesson.id)}`, query: step.review ? { review: '1' } : undefined }:{path:`/courses/${encodeURIComponent(item.course.id)}`}}
const when = (value:string) => { const date = new Date(value); return Number.isFinite(date.getTime()) ? date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : 'Saved note' }
</script>

<template>
  <section class="ask-page">
    <header class="page-head"><div><p class="eyebrow">Ask Bloom</p><h1>One question. Your next step.</h1><p>Ask a tutor, look at the web, draft a course, or pick up where you left off.</p></div></header>
    <p class="sr-only" role="status" aria-live="polite">{{ status }}</p>
    <div v-if="error" class="error" role="alert">{{ error }}</div>
    <p v-if="!live" class="mode-note">Example mode · Sign in to use AI and web search.</p>

    <div class="ask-layout">
      <div class="ask-main">
        <fieldset class="ask-card" :disabled="Boolean(busy)">
          <div class="field"><label for="ask-question">Your question or topic</label><textarea id="ask-question" ref="questionEl" v-model="question" :maxlength="LIMITS.question" rows="3" placeholder="e.g. Why does a camera need a wide aperture in dim light?" @input="onQuestionInput"></textarea><small>{{ question.length.toLocaleString() }} / 1,000 characters</small></div>
          <fieldset class="intents"><legend>What would you like to do?</legend>
            <label v-for="item in INTENTS" :key="item.id" class="intent" :class="{ on: intent === item.id }"><input type="radio" name="ask-intent" :value="item.id" :checked="intent === item.id" @change="chooseIntent(item.id)"><span><strong>{{ item.label }}</strong><small>{{ item.hint }}</small></span></label>
          </fieldset>

          <div v-if="intent === 'ask'" class="panel">
            <div v-if="notes.length" class="field"><label for="ask-note">Ground it in a saved note <span>optional</span></label><select id="ask-note" v-model="noteId" @change="onNoteChange"><option value="">No note · general tutor answer</option><option v-for="item in notes" :key="item.id" :value="item.id">{{ item.title }} · {{ item.courseTitle }} · {{ when(item.createdAt) }}</option></select></div>
            <div v-if="note" class="field"><label for="ask-excerpt">Exact excerpt sent to the tutor</label><textarea id="ask-excerpt" v-model="excerpt" :maxlength="LIMITS.noteExcerpt" rows="6"></textarea><small>{{ excerpt.length.toLocaleString() }} / 6,000 characters. Edit it to send only what you want.</small></div>
            <p v-else-if="!notes.length" class="hint">Save a note on a course to ask about an exact excerpt.</p>
            <p class="cost">Uses 1 of your AI allowance. Bloom checks what’s left first.{{ creditLine }}</p>
            <button class="btn" type="button" :disabled="!live || !question.trim()" @click="askTutor">{{ busy === 'tutor' ? 'Thinking…' : note ? 'Ask from this excerpt' : 'Ask my tutor' }}</button>
          </div>

          <div v-else-if="intent === 'search'" class="panel">
            <p class="cost">A web search uses 3 of your AI allowance. Reading pages afterwards uses none.{{ creditLine }}</p>
            <button class="btn" type="button" :disabled="!live || !question.trim()" @click="runSearch">{{ busy === 'search' ? 'Searching…' : 'Search the web · uses 3' }}</button>
          </div>

          <div v-else-if="intent === 'course'" class="panel">
            <p v-if="courseNote" class="hint">Using the same excerpt from “{{ courseNote.title }}”. <button type="button" class="link" @click="courseNote = null">Remove note</button></p>
            <label v-if="research.captures.length" class="check"><input v-model="useCaptures" type="checkbox"><span>Ground this draft in my {{ research.captures.length }} captured {{ research.captures.length === 1 ? 'page' : 'pages' }}</span></label>
            <p class="cost">Drafting uses your AI allowance. Bloom checks what’s left first.{{ creditLine }} You review every lesson before anything is saved.</p>
            <button class="btn" type="button" :disabled="!live || !question.trim()" @click="draftCourse(useCaptures && research.captures.length > 0)">{{ busy === 'course' ? 'Shaping your draft…' : research.captures.length && useCaptures ? 'Draft from captured pages' : 'Draft my course' }}</button>
            <p class="hint">Want sources? <button type="button" class="link" @click="chooseIntent('search')">Find web sources first</button>, or <RouterLink to="/create?mode=manual">write the lessons yourself</RouterLink>.</p>
          </div>

          <div v-else class="panel" aria-live="polite">
            <p class="cost">Free. Bloom matches your saved courses on this device and opens the next due review, then the next lesson you have not tried.</p>
            <ul v-if="matches.length" class="continue-list">
              <li v-for="item in matches" :key="item.course.id"><SubjectToken :subject="item.course.subject" :tone="item.course.color" size="sm"/><div><strong>{{ item.course.title }}</strong><small v-if="item.step">{{ item.step.review ? 'Review due' : 'Up next' }} · {{ item.step.lesson.title }}</small><small v-else>All lessons practised.</small></div><RouterLink v-if="item.step" class="btn small" :to="stepLink(item)">{{ item.step.review ? 'Review' : 'Continue' }}</RouterLink><RouterLink v-else class="btn secondary small" :to="`/courses/${encodeURIComponent(item.course.id)}`">Open course</RouterLink></li>
            </ul>
            <p v-else class="hint">{{ bloom.courses.value.length ? 'No saved course matches that yet. Try a word from its title.' : 'You have no saved courses yet.' }}</p>
          </div>
        </fieldset>

        <section v-if="reply" ref="replyEl" class="reply" tabindex="-1" aria-label="Tutor answer">
          <span class="pill">{{ replyLabel }}</span>
          <p class="answer">{{ reply.text }}</p>
          <details><summary>Source details</summary>
            <template v-if="reply.kind === 'pages'">
              <p>The tutor cites captured excerpts. A quote that matches an excerpt shows the tutor copied that text; it does not verify that the page is true.</p>
              <ul v-if="reply.citations.length" class="cites"><li v-for="(item, index) in reply.citations" :key="index"><q>{{ item.quote }}</q><small>“{{ item.title }}”{{ item.host ? ` · ${item.host}` : '' }} · quote found in the excerpt sent</small></li></ul>
              <p v-else>The tutor did not cite any captured page for this answer.</p>
              <p>Excerpts sent to the tutor:</p>
              <div v-for="page in reply.pages" :key="page.id"><strong class="page-title">{{ page.title }}</strong><p class="excerpt">{{ page.excerpt }}</p></div>
            </template>
            <template v-else-if="reply.kind === 'note'"><p>A citation means the tutor pointed to your selected excerpt. It is not independent verification.</p><p class="excerpt">{{ reply.excerpt }}</p></template>
            <p v-else>No notes or web pages were sent. This answer comes from the tutor's general knowledge and has not been checked against any source.</p>
          </details>
          <div class="follow" role="group" aria-label="What to do with this answer">
            <div v-if="bloom.courses.value.length" class="save-note"><label for="note-course">Save as a note in</label><div class="save-row"><select id="note-course" v-model="noteCourseId" :disabled="noteSaving"><option value="">Choose a course</option><option v-for="course in bloom.courses.value" :key="course.id" :value="course.id">{{ course.title }}</option></select><button class="btn secondary" type="button" :disabled="!noteCourseId || noteSaving" @click="saveAnswerNote">{{ noteSaving ? 'Saving…' : 'Save as note' }}</button></div><small>Free. Saves your question and this answer.</small></div>
            <p v-else class="hint">To save this as a note, <RouterLink to="/create?mode=manual">create a course</RouterLink> first.</p>
            <p v-if="noteResult" class="saved" role="status">{{ noteResult }}</p>
            <p v-if="noteError" class="error" role="alert">{{ noteError }}</p>
            <div class="follow-row"><button class="btn secondary" type="button" :disabled="Boolean(busy)" @click="followUp('search')">Find web sources</button><button class="btn secondary" type="button" :disabled="Boolean(busy)" @click="followUp('course')">Turn into course</button></div>
            <small>These two only prepare your question. Nothing is sent or charged until you submit.</small>
          </div>
        </section>
        <details v-if="rawResponse" class="raw"><summary>View the response Bloom could not open</summary><pre>{{ rawResponse }}</pre></details>
        <section v-if="courseRecovery && live" ref="recoveryEl" class="recovery" tabindex="-1" aria-labelledby="recovery-title">
          <h2 id="recovery-title">This course draft needs repair</h2>
          <p>Draft for “{{ courseRecovery.topic.slice(0, 200) }}” using {{ courseRecovery.sourcesLabel }}. Bloom could not open the tutor’s reply, and nothing was saved.</p>
          <p class="error" role="alert"><strong>Why it was rejected:</strong> {{ courseRecovery.error }}</p>
          <p v-if="repairError" class="error" role="alert">{{ repairError }}</p>
          <p class="hint">{{ repairCopy(courseRecovery.plan) }} Repair uses this attempt’s question and sources, even if you change the question above.</p>
          <p class="cost">Repairing the draft uses more of your AI allowance and the same source snapshot. Bloom checks what’s left first, never retries on its own, and you review every lesson before anything is saved.{{ creditLine }}</p>
          <button class="btn" type="button" :disabled="busy !== ''" @click="repairCourse">{{ busy === 'repair' ? 'Repairing…' : 'Repair draft' }}</button>
          <details class="raw"><summary>View the response Bloom could not open</summary><pre>{{ courseRecovery.raw || '(The tutor returned no text.)' }}</pre></details>
        </section>

        <section v-if="research.results.length && (intent === 'search' || intent === 'course')" ref="resultsEl" class="results" tabindex="-1" aria-labelledby="results-title">
          <h2 id="results-title">Search results</h2>
          <p class="hint">Choose up to {{ slots }} pages. These are AI search summaries; Bloom reads the pages after you choose them.</p>
          <ul>
            <li v-for="item in research.results" :key="item.id" :class="{ done: capturedUrls.has(item.url) }">
              <label><input type="checkbox" :checked="selected.includes(item.id) || capturedUrls.has(item.url)" :disabled="Boolean(busy) || capturedUrls.has(item.url) || (!selected.includes(item.id) && selected.length >= slots)" @change="toggle(item)"><span><strong>{{ item.title }}</strong><small v-if="item.summary">{{ item.summary }}</small><small v-if="capturedUrls.has(item.url)">Captured</small></span></label><a class="result-link" :href="item.url" target="_blank" rel="noopener noreferrer" :aria-label="`Open search result: ${item.title}`">Open search result ↗</a>
            </li>
          </ul>
          <p v-if="research.skipped" class="hint">{{ research.skipped }} {{ research.skipped === 1 ? 'result was' : 'results were' }} left out because {{ research.skipped === 1 ? 'it lacked' : 'they lacked' }} a title or a secure link.</p>
          <p class="cost">Reading a page does not use your AI allowance. There is a daily limit on fresh pages, and Bloom cannot see how many remain.</p>
          <button class="btn" type="button" :disabled="!live || busy !== '' || !selected.length" @click="capturePages">{{ busy === 'capture' ? 'Reading pages…' : `Read ${selected.length || 'selected'} ${selected.length === 1 ? 'page' : 'pages'}` }}</button>
        </section>
        <p v-else-if="intent === 'search' && live && research.query && !research.results.length && !busy" class="hint">The last search found no usable results. Your question is still here.</p>

        <section v-if="(captureError || research.captures.length) && intent !== 'continue'" ref="capturesEl" class="captures" tabindex="-1" aria-labelledby="captures-title">
          <h2 id="captures-title">Pages Bloom read</h2>
          <p v-if="captureError" class="error" role="alert">{{ captureError }} Pages already captured are kept.</p>
          <SourceCard v-for="item in research.captures" :key="item.key" :source="item" removable :disabled="Boolean(busy)" @remove="removeCapture(item.key)"/>
          <template v-if="research.captures.length">
            <p class="cost">Answering uses your AI allowance. The tutor sees only the page excerpts above, shortened if needed to fit one request. Bloom checks what’s left first.{{ creditLine }}</p>
            <button class="btn" type="button" :disabled="!live || busy !== '' || !question.trim()" @click="answerFromPages">{{ busy === 'pages' ? 'Reading the pages…' : 'Answer my question from these pages' }}</button>
            <p class="cost">Drafting uses your AI allowance. Only these captured excerpts can be cited, and you review the draft before saving.{{ creditLine }}</p>
            <button class="btn" type="button" :disabled="!live || busy !== '' || !question.trim()" @click="draftCourse(true)">{{ busy === 'course' ? 'Shaping your draft…' : 'Draft a course from these pages' }}</button>
          </template>
        </section>
      </div>

      <aside class="ask-side">
        <InterestsPanel usable :disabled="Boolean(busy)" @use="useInterest"/>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.ask-page{max-width:1080px}.ask-page .btn{min-height:44px}.mode-note{margin:0 0 16px;padding:10px 12px;border-radius:12px;background:var(--sky);font-size:.86rem}.ask-layout{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:22px;align-items:start}.ask-main,.ask-side{display:grid;gap:16px;min-width:0}.ask-card{min-width:0;margin:0;padding:clamp(16px,3vw,26px);border:1px solid var(--border);border-radius:22px;background:#fff}.ask-card .field textarea,.ask-card .field select{width:100%;min-width:0}.ask-card small{display:block;margin-top:5px;color:var(--muted)}.intents{min-width:0;margin:16px 0 0;padding:0;border:0}.intents legend{margin-bottom:8px;font-weight:800}.intents{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.intents legend{grid-column:1/-1}.intent{display:flex;align-items:center;gap:10px;min-height:56px;padding:9px 12px;border:1px solid var(--border);border-radius:14px;background:#fafbf7;cursor:pointer}.intent.on{border-color:var(--primary);background:#edf8df}.intent input{width:22px;height:22px;flex:none;margin:0;accent-color:var(--primary)}.intent:focus-within{outline:3px solid var(--primary);outline-offset:2px}.intent span{min-width:0}.intent strong,.intent small{display:block;overflow-wrap:anywhere}.intent small{margin:0}.panel{display:grid;gap:12px;margin-top:18px;padding-top:16px;border-top:1px solid var(--border)}.panel .field{display:grid;gap:5px}.panel .field label span{color:var(--muted);font-size:.78rem}.cost{margin:0;padding:9px 11px;border-radius:11px;background:#f1f7e9;font-size:.84rem;overflow-wrap:anywhere}.hint{margin:0;color:var(--muted);font-size:.84rem;overflow-wrap:anywhere}.hint a,.link{color:var(--primary);font-weight:800}.link{min-height:44px;padding:0 4px;border:0;background:transparent;text-decoration:underline}.panel>.btn,.results>.btn,.captures>.btn{justify-self:start;max-width:100%;white-space:normal}.check{display:flex;align-items:center;gap:10px;min-height:44px}.check input{width:22px;height:22px;accent-color:var(--primary)}.continue-list{display:grid;gap:8px;margin:0;padding:0;list-style:none}.continue-list li{display:flex;align-items:center;gap:12px;padding:12px;border-radius:14px;background:#f4f7f0}.continue-list li>div{flex:1;min-width:0}.continue-list strong{overflow-wrap:anywhere}.reply,.results,.captures{display:grid;gap:12px;min-width:0;padding:clamp(16px,3vw,22px);border:1px solid var(--border);border-radius:20px;background:#fff}.reply{background:var(--lilac)}.reply:focus,.results:focus,.captures:focus{outline:3px solid var(--primary);outline-offset:2px}.answer{margin:0;white-space:pre-wrap;overflow-wrap:anywhere}.reply details{background:#ffffff99;padding:0 12px;border-radius:12px}.reply summary,.raw summary{display:flex;align-items:center;min-height:44px;cursor:pointer;font-weight:800}.excerpt{max-height:200px;overflow:auto;padding:10px;border-radius:10px;background:#f3f5f0;color:var(--muted);font-size:.82rem;white-space:pre-wrap;overflow-wrap:anywhere}.follow{display:grid;gap:10px;padding-top:12px;border-top:1px solid #20332b1f}.follow small{color:var(--muted);overflow-wrap:anywhere}.save-note{display:grid;gap:5px}.save-row{display:flex;gap:8px}.save-row select{flex:1;min-width:0;min-height:44px}.follow-row{display:flex;flex-wrap:wrap;gap:8px}.follow .saved{margin:0;font-weight:800}.cites{display:grid;gap:6px;margin:0 0 8px;padding:0;list-style:none}.cites li{padding:8px 10px;border-left:4px solid #74a568;border-radius:8px;background:#fff;overflow-wrap:anywhere}.cites q{display:block;font-size:.88rem}.page-title{display:block;overflow-wrap:anywhere}.raw pre{max-height:220px;overflow:auto;white-space:pre-wrap;overflow-wrap:anywhere}.results h2,.captures h2{margin:0;font-size:1.2rem}.results ul{display:grid;gap:8px;margin:0;padding:0;list-style:none}.results li label{display:flex;align-items:flex-start;gap:11px;min-height:44px;padding:11px;border:1px solid var(--border);border-radius:13px;cursor:pointer}.results li.done label{background:#f1f7e9}.results input{width:22px;height:22px;flex:none;margin-top:2px;accent-color:var(--primary)}.results label span{min-width:0}.results strong{display:block;overflow-wrap:anywhere}.results small{display:block;margin-top:4px;color:var(--muted);overflow-wrap:anywhere}.results .result-link{display:inline-flex;align-items:center;min-height:44px;margin-left:44px;color:var(--primary);font-size:.82rem;font-weight:750}.recovery{display:grid;gap:12px;min-width:0;padding:clamp(16px,3vw,22px);border:1px solid var(--border);border-radius:20px;background:#fff}.recovery:focus{outline:3px solid var(--primary);outline-offset:2px}.recovery h2{margin:0;font-size:1.2rem}.recovery p{margin:0;overflow-wrap:anywhere}.recovery>.btn{justify-self:start;max-width:100%;white-space:normal}@media(max-width:560px){.recovery>.btn{width:100%}}@media(max-width:1100px){.ask-layout{grid-template-columns:1fr}}@media(max-width:560px){.save-row{flex-direction:column}.follow-row .btn{flex:1 1 100%}.intents{gap:6px}.intent{min-height:44px;padding:7px 8px;gap:7px}.intent input{width:20px;height:20px}.intent small{display:none}.continue-list li{flex-wrap:wrap}.continue-list li .btn{width:100%}.panel>.btn,.results>.btn,.captures>.btn{width:100%}}
</style>
