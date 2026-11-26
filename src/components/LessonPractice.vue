<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { onBeforeRouteLeave, onBeforeRouteUpdate } from 'vue-router'
import { bloom } from '../store.js'
import { errorName, type Course, type Lesson, type LessonActivity } from '../domain.js'
import { readableError } from '../runtime.js'
// Local practice for one lesson: matching, ordering, writing and speaking. Activity state lives only in this component, is kept
// per activity ID, and never creates a course attempt. The only persistence is the explicit "Save reflection to notes" action,
// which sends text (never audio) through bloom.addNote. Recordings stay in memory and are released on replace, discard and unmount.
const props = withDefaults(defineProps<{activities?:LessonActivity[];course?:Course|null;lesson?:Lesson|null;active?:boolean}>(),{activities:()=>[],course:null,lesson:null,active:true})

type ActivityType=LessonActivity['type']
interface NormalizedActivity {key:string;id:string;type:ActivityType;prompt:string;explanation:string;locale:string;pairs:Array<{left:string;right:string}>;entries:string[];sample:string;rubric:string[];minWords:number;duration:number}
interface TimerState {running:boolean;deadline:number;remaining:number;expired:boolean}
interface SaveState {phase:'idle'|'saving'|'saved'|'error';message:string;saved:string;savedText:string}
interface PracticeState {signature:string;review:boolean;checks:boolean[];text:string;save:SaveState;timer:TimerState|null;choices:string[];checked:string[]|null;rightOrder:number[];order:number[];result:{snapshot:string;inPlace:number;correct:boolean}|null;rec:'idle'|'requesting'|'recording'|'recorded'|'unsupported'|'denied'|'error';url:string;msg:string;seconds:number}
interface RecordingResource {stream:MediaStream|null;recorder:MediaRecorder|null;chunks:Blob[];timer:ReturnType<typeof setInterval>|null;dead:boolean}
const TYPES:Record<ActivityType,string> = { match: 'Matching', order: 'Ordering', write: 'Writing', speak: 'Speaking' }
const WRITE_CAP = 3000
const REFLECTION_CAP = 2000
const MAX_RECORD_SECONDS = 600
const uid = `lp-${Math.random().toString(36).slice(2, 8)}`

const str = (value:unknown):string => (typeof value === 'string' ? value : '')
const strings = (value:unknown):string[] => (Array.isArray(value) ? value.filter((item):item is string => typeof item === 'string' && Boolean(item.trim())) : [])
const list = computed<NormalizedActivity[]>(() => props.activities
  .slice(0, 4)
  .map(item => ({
    key: `${str(props.lesson?.id)}:${item.id}`,
    id: item.id,
    type: item.type,
    prompt: str(item.prompt),
    explanation: str(item.explanation),
    locale: item.type==='write'||item.type==='speak'?str(item.locale):'',
    pairs: item.type==='match'?item.pairs:[],
    entries: item.type==='order'?item.items:[],
    sample: item.type==='write'||item.type==='speak'?item.sample:'',
    rubric: item.type==='write'||item.type==='speak'?item.rubric:[],
    minWords: item.type==='write'&&Number.isInteger(item.minWords) && (item.minWords||0) > 0 ? item.minWords||0 : 0,
    duration: (item.type==='write'||item.type==='speak')&&Number.isInteger(item.durationSeconds) && (item.durationSeconds||0) > 0 ? item.durationSeconds||0 : 0,
  })))

// ---- Deterministic arrangement ------------------------------------------------------------------------------------
function seeded(seed:string):()=>number {
  let h = 2166136261
  for (const char of seed) { h ^= char.charCodeAt(0); h = Math.imul(h, 16777619) }
  return () => { h += 0x6D2B79F5; let t = Math.imul(h ^ (h >>> 15), 1 | h); t ^= t + Math.imul(t ^ (t >>> 7), 61 | t); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}
function shuffled(count:number, seed:string):number[] {
  const result = [...Array(count).keys()]; const random = seeded(seed)
  for (let i = count - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); const a=result[i],b=result[j];if(a!==undefined&&b!==undefined){result[i]=b;result[j]=a} }
  return result
}
function changedOrder(count:number, seed:string):number[] {
  const result = shuffled(count, seed)
  const first=result[0]
  return count > 1 && first!==undefined && result.every((value, index) => value === index) ? [...result.slice(1), first] : result
}

// ---- Local state, one object per activity -------------------------------------------------------------------------
const states = reactive<Record<string,PracticeState>>({})
const resources = new Map<string,RecordingResource>() // non-reactive recorder handles by activity key
const announcement = ref('')
let tick = false
function announce(message:string) { tick = !tick; announcement.value = message + (tick ? '' : ' ') }

function makeState(activity:NormalizedActivity, signature:string):PracticeState {
  const state:PracticeState = { signature, review: false, checks: activity.rubric.map(() => false), text: '', save: { phase: 'idle', message: '', saved: '', savedText: '' },timer:null,choices:[],checked:null,rightOrder:[],order:[],result:null,rec:'idle',url:'',msg:'',seconds:0 }
  if ((activity.type === 'write' || activity.type === 'speak') && activity.duration) state.timer = { running: false, deadline: 0, remaining: activity.duration * 1000, expired: false }
  if (activity.type === 'match') {state.choices=activity.pairs.map(()=>'');state.rightOrder=shuffled(activity.pairs.length,`${activity.id}:right`)}
  if (activity.type === 'order') state.order=changedOrder(activity.entries.length,activity.id)
  return state
}
function stateFor(activity:NormalizedActivity):PracticeState{const existing=states[activity.key];if(existing)return existing;const{key,...content}=activity;const created=makeState(activity,JSON.stringify(content));states[key]=created;return created}
// Everything local is fenced by workspace and lesson identity: a change drops old drafts, checklists, recordings and timers.
const now = ref(Date.now())
let ticker:ReturnType<typeof setInterval>|null = null
const identity = computed(() => [bloom.state.generation, bloom.state.scopeKey, str(props.course?.id), str(props.lesson?.id)].join('|'))
let lastIdentity:string|null = null
watch([list, identity], () => {
  if (identity.value !== lastIdentity) {
    lastIdentity = identity.value
    for (const key of [...resources.keys(), ...Object.keys(states)]) discard(key)
    for (const key of Object.keys(states)) delete states[key]
    syncTicker()
  }
  const current = list.value
  const keep = new Set()
  for (const activity of current) {
    keep.add(activity.key)
    const { key, ...content } = activity; const signature = JSON.stringify(content)
    if (states[key]?.signature !== signature) { discard(key); states[key] = makeState(activity, signature) }
  }
  for (const key of Object.keys(states)) if (!keep.has(key)) { discard(key); delete states[key] }
  syncTicker()
}, { immediate: true, flush: 'sync' })

// ---- Wall-clock countdowns ----------------------------------------------------------------------------------------
// Remaining time comes from a Date.now() deadline, never from counting ticks, so it stays correct in throttled tabs.
const timerMs = (state:PracticeState) => (!state.timer ? 0 : state.timer.running ? Math.max(0, state.timer.deadline - now.value) : state.timer.remaining)
const timerText = (state:PracticeState) => clock(Math.ceil(timerMs(state) / 1000))
function syncTicker() {
  const hasRunningTimer = Object.values(states).some(state => state.timer?.running)
  if (hasRunningTimer && !ticker) { now.value = Date.now(); ticker = setInterval(tickTimers, 250) }
  else if (!hasRunningTimer && ticker) { clearInterval(ticker); ticker = null }
}
function tickTimers() {
  now.value = Date.now()
  for (const state of Object.values(states)) {
    const timer = state.timer
    if (timer?.running && now.value >= timer.deadline) {
      timer.running = false; timer.remaining = 0; timer.expired = true
      announce('Time is up. Your text and checklist are kept.')
    }
  }
  syncTicker()
}
function startTimer(state:PracticeState) {
  const timer = state.timer
  if (!timer || timer.running || timer.expired || !props.active) return
  timer.deadline = Date.now() + timer.remaining; timer.running = true
  syncTicker(); announce('Timer started.')
}
function pauseTimer(state:PracticeState, silent = false) {
  const timer = state.timer
  if (!timer?.running) return
  timer.remaining = Math.max(0, timer.deadline - Date.now()); timer.running = false
  if (timer.remaining === 0) { timer.expired = true; if (!silent) announce('Time is up. Your text and checklist are kept.') }
  else if (!silent) announce('Timer paused.')
  syncTicker()
}
function resetTimer(activity:NormalizedActivity, state:PracticeState) {
  if (!state.timer) return
  state.timer.running = false; state.timer.expired = false; state.timer.remaining = activity.duration * 1000
  syncTicker(); announce('Timer reset.')
}

// ---- Leaving the step or the page ---------------------------------------------------------------------------------
function suspend() {
  for (const [key, state] of Object.entries(states)) {
    pauseTimer(state, true)
    const resource = resources.get(key)
    if (state.rec === 'requesting') { discard(key); state.rec = 'idle'; state.msg = 'The microphone request was cancelled because you left this step.' }
    else if (state.rec === 'recording' && resource) { if(resource.timer)clearInterval(resource.timer); stopRecording(key); stopTracks(resource) }
  }
}
watch(() => props.active, active => { if (!active) suspend() }, { flush: 'sync' })

const hasUnsaved = () => Object.values(states).some(state =>
  ['requesting', 'recording', 'recorded'].includes(state.rec) || !!state.url
  || (state.text.trim() !== '' && state.save.savedText !== state.text.trim()))
function beforeUnload(event:BeforeUnloadEvent) { if (hasUnsaved()) { event.preventDefault(); event.returnValue = '' } }
onMounted(() => window.addEventListener('beforeunload', beforeUnload))
const leaveDialog = ref<HTMLDialogElement|null>(null)
let resolveLeave:((leave:boolean)=>void)|null = null
function chooseLeave(leave:boolean) {
  leaveDialog.value?.close()
  const resolve = resolveLeave; resolveLeave = null
  resolve?.(leave)
}
function confirmLeave():boolean|Promise<boolean> {
  if (!hasUnsaved()) return true
  if (resolveLeave) return false
  suspend()
  return new Promise<boolean>(resolve => {
    resolveLeave = resolve
    nextTick(() => {
      if (leaveDialog.value) leaveDialog.value.showModal()
      else chooseLeave(false)
    })
  })
}
onBeforeRouteLeave(confirmLeave)
onBeforeRouteUpdate(confirmLeave)

// ---- Matching -----------------------------------------------------------------------------------------------------
function rowFeedback(activity:NormalizedActivity, state:PracticeState, index:number):string {
  if (!state.checked || state.checked[index] !== state.choices[index]) return ''
  if (!state.choices[index]) return 'empty'
  return state.choices[index] === activity.pairs[index]?.right ? 'ok' : 'retry'
}
const matchScore = (activity:NormalizedActivity, state:PracticeState) => (state.checked || []).filter((choice, index) => choice === activity.pairs[index]?.right).length
const matchRight=(activity:NormalizedActivity,index:number):string=>activity.pairs[index]?.right||''
function checkMatch(activity:NormalizedActivity, state:PracticeState) {
  state.checked = [...state.choices]
  const score = matchScore(activity, state); const total = activity.pairs.length
  announce(score === total ? `All ${total} matches are correct.` : `${score} of ${total} matches correct. Choose again for the others.`)
}
function resetMatch(activity:NormalizedActivity, state:PracticeState) { state.choices = activity.pairs.map(() => ''); state.checked = null; announce('Matching reset.') }

// ---- Ordering -----------------------------------------------------------------------------------------------------
async function move(activity:NormalizedActivity, state:PracticeState, activityIndex:number, position:number, direction:-1|1) {
  const target = position + direction
  if (target < 0 || target >= state.order.length) return
  const order = [...state.order];
  const current=order[position],replacement=order[target];if(current===undefined||replacement===undefined)return;order[position]=replacement;order[target]=current
  state.order = order
  announce(`“${activity.entries[order[target]]}” moved to position ${target + 1} of ${order.length}.`)
  await nextTick()
  const item = order[target]
  const wanted = document.getElementById(`${uid}-${activityIndex}-${item}-${direction > 0 ? 'down' : 'up'}`)
  const other = document.getElementById(`${uid}-${activityIndex}-${item}-${direction > 0 ? 'up' : 'down'}`)
  const button=wanted instanceof HTMLButtonElement&&!wanted.disabled?wanted:other instanceof HTMLButtonElement?other:null;button?.focus()
}
const orderFresh = (state:PracticeState) => !!state.result && state.result.snapshot === state.order.join(',')
function checkOrder(activity:NormalizedActivity, state:PracticeState) {
  const inPlace = state.order.filter((value, index) => value === index).length; const total = activity.entries.length
  state.result = { snapshot: state.order.join(','), inPlace, correct: inPlace === total }
  announce(state.result.correct ? 'Correct order.' : `Not yet. ${inPlace} of ${total} items are in the right place.`)
}
function resetOrder(activity:NormalizedActivity, state:PracticeState) { state.order = changedOrder(activity.entries.length, activity.id); state.result = null; announce('Ordering reset.') }
const orderSummary=(activity:NormalizedActivity,state:PracticeState):string=>state.result?.correct?'Correct order.':`Not yet: ${state.result?.inPlace||0} of ${activity.entries.length} items are in the right place.`

// ---- Writing and speaking reflection ------------------------------------------------------------------------------
const wordCount = (text:string) => (text.trim() ? text.trim().split(/\s+/).length : 0)
const duration = (seconds:number) => (seconds < 60 ? `${seconds} seconds` : `${Math.floor(seconds / 60)} min${seconds % 60 ? ` ${seconds % 60} s` : ''}`)
const clock = (seconds:number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
function noteTitle(activity:NormalizedActivity) { return `${TYPES[activity.type]} reflection · ${str(props.lesson?.title) || 'Lesson'}`.slice(0, 120) }
function noteBody(activity:NormalizedActivity, state:PracticeState) {
  const checked = activity.rubric.filter((label, index) => state.checks[index])
  return [
    `Lesson: ${str(props.lesson?.title) || 'Untitled lesson'} (${str(props.lesson?.id) || 'no lesson ID'})`,
    `Activity: ${activity.id} (${TYPES[activity.type]} practice)`,
    '', 'My reflection:', state.text.trim(),
    '', 'Self-review criteria I checked:', ...(checked.length ? checked.map(label => `- ${label}`) : ['- None checked']),
  ].join('\n')
}
const saveSignature = (activity:NormalizedActivity, state:PracticeState) => `${noteTitle(activity)}\n${noteBody(activity, state)}`
const saveHint = (_activity:NormalizedActivity, state:PracticeState) => !props.course?.id ? 'Saving is unavailable because this course has no saved record.' : !state.text.trim() ? 'Write a reflection to enable saving.' : ''
const canSave = (activity:NormalizedActivity, state:PracticeState) => !!props.course?.id && !!state.text.trim() && state.save.phase !== 'saving' && state.save.saved !== saveSignature(activity, state)
function saveStatus(activity:NormalizedActivity, state:PracticeState):{kind:string;text:string}|null {
  if (state.save.phase === 'saving') return { kind: 'info', text: 'Saving…' }
  if (state.save.phase === 'error') return { kind: 'error', text: state.save.message }
  if (state.save.phase === 'saved' && state.save.saved === saveSignature(activity, state)) return { kind: 'ok', text: 'Saved to your course notes.' }
  return null
}
const saveStatusKind=(activity:NormalizedActivity,state:PracticeState):string=>saveStatus(activity,state)?.kind||''
const saveStatusText=(activity:NormalizedActivity,state:PracticeState):string=>saveStatus(activity,state)?.text||''
async function saveNote(activity:NormalizedActivity) {
  const state = states[activity.key]
  if (!state || state.save.phase === 'saving' || !props.course?.id || !state.text.trim()) return
  const title = noteTitle(activity); const text = noteBody(activity, state); const signature = `${title}\n${text}`
  if (state.save.saved === signature) return
  const where = identity.value; const courseId = props.course.id; const savedText = state.text.trim()
  const current = () => identity.value === where && states[activity.key] === state
  state.save.phase = 'saving'; announce('Saving reflection to notes.')
  try {
    await bloom.addNote(courseId, title, text)
    if (!current()) return
    state.save.phase = 'saved'; state.save.saved = signature; state.save.savedText = savedText; announce('Reflection saved to your course notes.')
  } catch (error) {
    if (!current()) return
    state.save.phase = 'error'
    state.save.message = `${readableError(error) || 'The reflection could not be saved.'} Your reflection is still here, so you can try again.`
    announce('The reflection could not be saved. Your text is still here.')
  }
}

// ---- Local recording ----------------------------------------------------------------------------------------------
const canRecord = () => typeof navigator !== 'undefined' && !!navigator.mediaDevices?.getUserMedia && typeof window !== 'undefined' && typeof window.MediaRecorder === 'function'
const recorderSupported = canRecord()
const stopTracks = (resource:RecordingResource) => resource.stream?.getTracks().forEach(track => { try { track.stop() } catch { /* already stopped */ } })
function discard(key:string) {
  const resource = resources.get(key)
  if (resource) {
    resource.dead = true; if(resource.timer)clearInterval(resource.timer)
    const recorder = resource.recorder
    if (recorder) { recorder.ondataavailable = null; recorder.onstop = null; recorder.onerror = null; try { if (recorder.state !== 'inactive') recorder.stop() } catch { /* already stopped */ } }
    stopTracks(resource); resource.chunks = []; resources.delete(key)
  }
  const state = states[key]
  if (state?.url) { URL.revokeObjectURL(state.url); state.url = '' }
}
function fail(key:string, resource:RecordingResource, message:string) {
  discard(key)
  const state = states[key]
  if (state) { state.rec = 'error'; state.msg = message }
  announce(message)
}
async function startRecording(activity:NormalizedActivity) {
  const key = activity.key; const state = states[key]
  if (!state || !props.active || state.rec === 'requesting' || state.rec === 'recording') return
  if (!canRecord()) { state.rec = 'unsupported'; return }
  for (const other of Object.keys(states)) if (other !== key && states[other]?.rec === 'recording') stopRecording(other)
  discard(key)
  state.rec = 'requesting'; state.msg = ''; state.seconds = 0
  const resource:RecordingResource = { stream: null, recorder: null, chunks: [], timer: null, dead: false }
  resources.set(key, resource)
  let stream
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }) } catch (error) {
    if (resource.dead) return
    resources.delete(key)
    const denied = ['NotAllowedError', 'SecurityError', 'PermissionDeniedError'].includes(errorName(error))
    state.rec = denied ? 'denied' : 'error'
    state.msg = denied ? 'Microphone access was not allowed. You can still practise aloud and use the example and checklist.' : 'No microphone could be used. You can still practise aloud and use the example and checklist.'
    announce(state.msg); return
  }
  if (resource.dead) { stream.getTracks().forEach(track => track.stop()); return }
  resource.stream = stream
  let recorder
  try { recorder = new window.MediaRecorder(stream) } catch { fail(key, resource, 'Recording is not available in this browser. You can still practise aloud and use the checklist.'); return }
  resource.recorder = recorder
  recorder.ondataavailable = event => { if (!resource.dead && event.data?.size) resource.chunks.push(event.data) }
  recorder.onerror = () => { if (!resource.dead) fail(key, resource, 'Recording stopped because of an error. You can try again.') }
  recorder.onstop = () => {
    if (resource.dead) return
    if(resource.timer)clearInterval(resource.timer); stopTracks(resource)
    const blob = new Blob(resource.chunks, { type: recorder.mimeType || resource.chunks[0]?.type || 'audio/webm' })
    resource.chunks = []; resources.delete(key)
    if (!blob.size) { state.rec = 'error'; state.msg = 'Nothing was recorded. You can try again.'; announce(state.msg); return }
    state.url = URL.createObjectURL(blob); state.rec = 'recorded'; announce('Recording ready. It stays on this device.')
  }
  try { recorder.start() } catch { fail(key, resource, 'Recording could not start. You can still practise aloud and use the checklist.'); return }
  state.rec = 'recording'; announce('Recording started.')
  resource.timer = setInterval(() => { state.seconds++; if (state.seconds >= MAX_RECORD_SECONDS) stopRecording(key) }, 1000)
}
function stopRecording(key:string) {
  const resource = resources.get(key); const state = states[key]
  if (!resource?.recorder || !state || state.rec !== 'recording') return
  try { if (resource.recorder.state !== 'inactive') resource.recorder.stop() } catch { fail(key, resource, 'Recording could not be stopped cleanly. You can try again.') }
}
function discardRecording(key:string) {
  discard(key)
  const state = states[key]
  if (state) { state.rec = 'idle'; state.msg = ''; state.seconds = 0 }
  announce('Recording discarded.')
}
onBeforeUnmount(() => {
  chooseLeave(false)
  window.removeEventListener('beforeunload', beforeUnload)
  if(ticker)clearInterval(ticker); ticker = null
  for (const key of [...resources.keys(), ...Object.keys(states)]) discard(key)
})
</script>

<template>
  <section v-if="list.length" class="lesson-practice" aria-label="Practice activities">
    <p class="sr-only" role="status" aria-live="polite" aria-atomic="true">{{ announcement }}</p>
    <article v-for="(activity, ai) in list" :key="activity.key" class="activity" :class="activity.type" :aria-labelledby="`${uid}-${ai}-title`">
      <template v-for="state in [stateFor(activity)]" :key="activity.key">
        <header>
          <span class="pill">Practice · not graded</span>
          <h3 :id="`${uid}-${ai}-title`">{{ TYPES[activity.type] }} practice</h3>
          <p :id="`${uid}-${ai}-prompt`" class="prompt">{{ activity.prompt }}</p>
        </header>

        <!-- Matching -->
        <fieldset v-if="activity.type === 'match'" class="group">
          <legend>Choose the match for each item</legend>
          <div v-for="(pair, index) in activity.pairs" :key="index" class="row">
            <label :for="`${uid}-${ai}-m${index}`" class="row-label">{{ pair.left }}</label>
            <select :id="`${uid}-${ai}-m${index}`" v-model="state.choices[index]" :aria-describedby="rowFeedback(activity, state, index) ? `${uid}-${ai}-f${index}` : undefined">
              <option value="">Choose a match</option>
              <option v-for="option in state.rightOrder" :key="option" :value="matchRight(activity,option)">{{ matchRight(activity,option) }}</option>
            </select>
            <p v-if="rowFeedback(activity, state, index)" :id="`${uid}-${ai}-f${index}`" class="feedback" :class="rowFeedback(activity, state, index)">
              <template v-if="rowFeedback(activity, state, index) === 'ok'"><span aria-hidden="true">✓</span> Correct</template>
              <template v-else-if="rowFeedback(activity, state, index) === 'retry'"><span aria-hidden="true">↻</span> Try again</template>
              <template v-else><span aria-hidden="true">•</span> Choose an answer</template>
            </p>
          </div>
          <div class="actions">
            <button class="btn primary" type="button" @click="checkMatch(activity, state)">Check matches</button>
            <button class="btn" type="button" @click="resetMatch(activity, state)">Reset</button>
          </div>
          <template v-if="state.checked">
            <p class="summary">At your last check: {{ matchScore(activity, state) }} of {{ activity.pairs.length }} matches correct. This practice is not saved as an attempt.</p>
            <details v-if="activity.explanation" class="explain"><summary>Why these match</summary><p>{{ activity.explanation }}</p></details>
          </template>
        </fieldset>

        <!-- Ordering -->
        <fieldset v-else-if="activity.type === 'order'" class="group">
          <legend>Put the items in order</legend>
          <ol class="order-list" :aria-labelledby="`${uid}-${ai}-prompt`">
            <li v-for="(item, position) in state.order" :key="item" class="order-item">
              <span class="position" aria-hidden="true">{{ position + 1 }}</span>
              <span class="item-text"><span class="sr-only">Position {{ position + 1 }} of {{ state.order.length }}: </span>{{ activity.entries[item] }}</span>
              <span class="move">
                <button :id="`${uid}-${ai}-${item}-up`" class="btn small" type="button" :disabled="position === 0" :aria-label="`Move “${activity.entries[item]}” up from position ${position + 1}`" @click="move(activity, state, ai, position, -1)">Move up</button>
                <button :id="`${uid}-${ai}-${item}-down`" class="btn small" type="button" :disabled="position === state.order.length - 1" :aria-label="`Move “${activity.entries[item]}” down from position ${position + 1}`" @click="move(activity, state, ai, position, 1)">Move down</button>
              </span>
              <span v-if="orderFresh(state)" class="feedback" :class="item === position ? 'ok' : 'retry'"><template v-if="item === position"><span aria-hidden="true">✓</span> In the right place</template><template v-else><span aria-hidden="true">↻</span> Not in place yet</template></span>
            </li>
          </ol>
          <div class="actions">
            <button class="btn primary" type="button" @click="checkOrder(activity, state)">Check order</button>
            <button class="btn" type="button" @click="resetOrder(activity, state)">Reset</button>
          </div>
          <template v-if="orderFresh(state)">
            <p class="summary">{{ orderSummary(activity,state) }} This practice is not saved as an attempt.</p>
            <details v-if="activity.explanation" class="explain"><summary>Why this order</summary><p>{{ activity.explanation }}</p></details>
          </template>
        </fieldset>

        <!-- Writing and speaking -->
        <div v-else class="response">
          <div v-if="state.timer" class="timer">
            <p class="timer-label" :id="`${uid}-${ai}-timer-label`">Practice timer</p>
            <p class="timer-clock" role="timer" :aria-labelledby="`${uid}-${ai}-timer-label`">{{ timerText(state) }}<span class="sr-only"> remaining</span></p>
            <div class="actions">
              <button class="btn primary" type="button" :disabled="state.timer.running || state.timer.expired || !active" @click="startTimer(state)">{{ state.timer.remaining < activity.duration * 1000 ? 'Resume timer' : 'Start timer' }}</button>
              <button class="btn" type="button" :disabled="!state.timer.running" @click="pauseTimer(state)">Pause timer</button>
              <button class="btn" type="button" @click="resetTimer(activity, state)">Reset timer</button>
            </div>
            <p v-if="state.timer.expired" class="note">Time is up. Everything you wrote and checked is still here; you can keep going or reset the timer.</p>
          </div>
          <template v-if="activity.type === 'write'">
            <div class="field">
              <label :for="`${uid}-${ai}-text`">Your response</label>
              <textarea :id="`${uid}-${ai}-text`" v-model="state.text" :maxlength="WRITE_CAP" rows="7" :aria-describedby="`${uid}-${ai}-prompt ${uid}-${ai}-count`"></textarea>
              <p :id="`${uid}-${ai}-count`" class="hint">{{ wordCount(state.text) }} words<template v-if="activity.minWords"> · target: at least {{ activity.minWords }}</template> · {{ state.text.length }} / {{ WRITE_CAP }} characters. This stays on this page until you save it.</p>
            </div>
          </template>
          <template v-else>
            <p class="hint">Recordings stay on this device. Bloom does not upload, store, transcribe or score your voice, and the recording disappears when you leave the lesson.</p>
            <p v-if="activity.duration" class="hint">Suggested length: about {{ duration(activity.duration) }}.</p>
            <p v-if="activity.locale" class="hint">Language: {{ activity.locale }}</p>
            <p v-if="!recorderSupported || state.rec === 'unsupported'" class="note">This browser cannot record here. Practise aloud, then use the example and checklist below.</p>
            <div v-else class="actions">
              <button v-if="state.rec !== 'recording'" class="btn primary" type="button" :disabled="state.rec === 'requesting'" @click="startRecording(activity)">{{ state.rec === 'requesting' ? 'Waiting for microphone…' : state.rec === 'recorded' ? 'Record again' : 'Start recording' }}</button>
              <button v-else class="btn primary" type="button" @click="stopRecording(activity.key)">Stop recording</button>
              <button v-if="state.rec === 'recorded'" class="btn" type="button" @click="discardRecording(activity.key)">Discard recording</button>
            </div>
            <p v-if="state.rec === 'recording'" class="recording"><span class="dot" aria-hidden="true"></span>Recording… {{ clock(state.seconds) }}</p>
            <p v-if="state.msg" class="note">{{ state.msg }}</p>
            <div v-if="state.url" class="playback">
              <p class="hint">Your recording, kept only in this browser tab:</p>
              <audio controls preload="metadata" :src="state.url" aria-label="Your recording">Your browser cannot play this recording.</audio>
            </div>
            <div class="field">
              <label :for="`${uid}-${ai}-text`">Your reflection</label>
              <textarea :id="`${uid}-${ai}-text`" v-model="state.text" :maxlength="REFLECTION_CAP" rows="4" :aria-describedby="`${uid}-${ai}-count`"></textarea>
              <p :id="`${uid}-${ai}-count`" class="hint">Write what went well and what to try next. {{ state.text.length }} / {{ REFLECTION_CAP }} characters.</p>
            </div>
          </template>

          <button class="btn" type="button" :aria-expanded="state.review" :aria-controls="`${uid}-${ai}-review`" @click="state.review = !state.review">{{ state.review ? 'Hide example and checklist' : 'Review example and checklist' }}</button>
          <div v-if="state.review" :id="`${uid}-${ai}-review`" class="review">
            <h4>Example response</h4>
            <p class="sample">{{ activity.sample }}</p>
            <fieldset class="group">
              <legend>Self-review checklist</legend>
              <label v-for="(label, index) in activity.rubric" :key="index" class="check"><input v-model="state.checks[index]" type="checkbox"><span>{{ label }}</span></label>
              <p class="hint">You decide which criteria apply. Bloom does not score this and the checklist is not an assessment result.</p>
            </fieldset>
            <details v-if="activity.explanation" class="explain"><summary>Why this example works</summary><p>{{ activity.explanation }}</p></details>
          </div>

          <div class="save">
            <button class="btn primary" type="button" :disabled="!canSave(activity, state)" :aria-describedby="`${uid}-${ai}-save-note`" @click="saveNote(activity)">{{ state.save.phase === 'saving' ? 'Saving…' : 'Save reflection to notes' }}</button>
            <p :id="`${uid}-${ai}-save-note`" class="hint">
              <template v-if="saveStatusText(activity,state)"><span class="feedback" :class="saveStatusKind(activity,state)">{{ saveStatusText(activity,state) }}</span> </template>
              <template v-if="saveHint(activity, state)">{{ saveHint(activity, state) }} </template>
              Only your typed reflection and the criteria you checked are saved, never audio.
            </p>
          </div>
        </div>
      </template>
    </article>
  </section>
  <Teleport to="body">
    <dialog ref="leaveDialog" class="leave-practice" :aria-labelledby="`${uid}-leave-title`" @cancel.prevent="chooseLeave(false)">
      <h2 :id="`${uid}-leave-title`">Keep your practice?</h2>
      <p>Your unsaved writing or local recording will be lost when you leave this lesson. Stay to save your writing to course notes or finish listening to your recording.</p>
      <div class="actions"><button class="btn" type="button" autofocus @click="chooseLeave(false)">Keep practising</button><button class="btn secondary" type="button" @click="chooseLeave(true)">Leave lesson</button></div>
    </dialog>
  </Teleport>
</template>

<style scoped>
.leave-practice{max-width:min(480px,calc(100vw - 40px));box-sizing:border-box;padding:26px;border:2px solid var(--border);border-radius:24px;color:var(--ink);background:var(--paper);box-shadow:0 12px 60px #20332b33}.leave-practice::backdrop{background:#152f2880}.leave-practice h2{margin:0 0 12px}.leave-practice p{line-height:1.6}.leave-practice .actions{display:flex;flex-wrap:wrap;gap:10px}

.lesson-practice{display:grid;gap:16px;min-width:0;margin:18px 0}
.activity{display:grid;gap:14px;min-width:0;padding:18px;border:1px solid var(--border);border-radius:20px;background:#fff}
.activity.match{background:linear-gradient(180deg,#eaf6fd,#fff 45%)}
.activity.order{background:linear-gradient(180deg,#fff6d6,#fff 45%)}
.activity.write{background:linear-gradient(180deg,#f4fbe8,#fff 45%)}
.activity.speak{background:linear-gradient(180deg,#f3edff,#fff 45%)}
header{display:grid;gap:6px;min-width:0}
.pill{justify-self:start;padding:3px 10px;border-radius:999px;background:var(--leaf);color:var(--ink);font-size:.76rem;font-weight:800}
h3{margin:0;font-size:1.1rem}h4{margin:0;font-size:.95rem}
.prompt{margin:0;white-space:pre-line;line-height:1.6;overflow-wrap:anywhere}
.group{display:grid;gap:12px;min-width:0;margin:0;padding:0;border:0}
legend{padding:0;margin-bottom:6px;font-weight:800;font-size:.9rem}
.row{display:grid;gap:6px;min-width:0;padding:12px;border:1px solid var(--border);border-radius:14px;background:#fff}
.row-label{font-weight:700;overflow-wrap:anywhere}
select,textarea{width:100%;min-width:0;min-height:44px;padding:10px 12px;border:2px solid var(--border);border-radius:12px;background:#fff;color:var(--ink);font:inherit}
textarea{resize:vertical;line-height:1.5}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;min-width:44px;max-width:100%;padding:10px 18px;border:2px solid var(--border);border-radius:999px;background:#fff;color:var(--ink);font:inherit;font-weight:800;cursor:pointer;text-align:center;transition:background var(--dur-fast,140ms) var(--ease-ui,ease)}
.btn:hover:not(:disabled){background:#f4f8ed}
.btn.primary{border-color:var(--primary);background:var(--primary);color:#fff}
.btn.primary:hover:not(:disabled){background:#1c5037}
.btn.small{padding:8px 14px;font-size:.88rem}
.btn:disabled{opacity:.55;cursor:not-allowed}
.actions{display:flex;flex-wrap:wrap;gap:10px;min-width:0}
.order-list{display:grid;gap:10px;margin:0;padding:0;list-style:none}
.order-item{display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px 12px;align-items:center;min-width:0;padding:12px;border:1px solid var(--border);border-radius:14px;background:#fff}
.position{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:var(--sun);font-weight:800}
.item-text{min-width:0;overflow-wrap:anywhere}
.move{grid-column:2;display:flex;flex-wrap:wrap;gap:8px}
.order-item .feedback{grid-column:2}
.feedback{margin:0;font-size:.86rem;font-weight:800;overflow-wrap:anywhere}
.feedback.ok{color:#1c5037}.feedback.retry{color:#8a4a00}.feedback.empty,.feedback.info{color:var(--muted)}.feedback.error{color:#9a4638}
.summary{margin:0;padding:10px 12px;border-radius:12px;background:#f4f8ed;font-weight:700;overflow-wrap:anywhere}
.explain{padding:2px 12px;border-radius:12px;background:#f8faf5}
.explain summary{display:list-item;box-sizing:border-box;min-height:44px;padding-block:10px;cursor:pointer;font-weight:800}
.explain p{margin:0 0 12px;white-space:pre-line;line-height:1.6;overflow-wrap:anywhere}
.response{display:grid;gap:14px;min-width:0}
.field{display:grid;gap:6px;min-width:0}
.field label{font-weight:800}
.hint{margin:0;color:var(--muted);font-size:.82rem;line-height:1.5;overflow-wrap:anywhere}
.note{margin:0;padding:10px 12px;border-radius:12px;background:#fff3cf;font-size:.9rem;line-height:1.5;overflow-wrap:anywhere}
.timer{display:grid;gap:8px;justify-items:start;min-width:0;padding:12px;border-radius:14px;background:#fff;border:1px solid var(--border)}
.timer-label{margin:0;font-size:.82rem;font-weight:800;color:var(--muted)}
.timer-clock{margin:0;font-size:1.6rem;font-weight:800;font-variant-numeric:tabular-nums}
.recording{display:flex;align-items:center;gap:8px;margin:0;font-weight:800}
.dot{width:12px;height:12px;border-radius:50%;background:#c4452f}
.playback{display:grid;gap:6px;min-width:0}
.playback audio{width:100%;min-width:0;min-height:44px}
.review{display:grid;gap:12px;min-width:0;padding:14px;border-radius:14px;background:#f8faf5}
.sample{margin:0;white-space:pre-line;line-height:1.6;overflow-wrap:anywhere}
.check{display:flex;align-items:flex-start;gap:10px;min-height:44px;padding:6px 0;cursor:pointer;overflow-wrap:anywhere}
.check input{flex:none;width:24px;height:24px;margin:0;accent-color:var(--primary)}
.save{display:grid;gap:8px;justify-items:start;min-width:0}
.btn:focus-visible,select:focus-visible,textarea:focus-visible,.check input:focus-visible,.explain summary:focus-visible,.playback audio:focus-visible{outline:3px solid #83b9ee;outline-offset:2px}
.sr-only{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
@media (min-width:640px){
  .row{grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center}
  .row .feedback{grid-column:1 / -1}
  .order-item{grid-template-columns:auto minmax(0,1fr) auto}
  .move{grid-column:auto}
  .order-item .feedback{grid-column:2 / -1}
}
@media (max-width:360px){.activity{padding:14px}.btn{padding:10px 14px}}
@media (prefers-reduced-motion:reduce){.btn{transition:none}}
[data-motion='reduced'] .btn{transition:none}
</style>
