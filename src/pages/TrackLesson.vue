<script setup lang="ts">
import { computed, markRaw, nextTick, onBeforeUnmount, onMounted, reactive, ref, shallowRef, watch } from 'vue'
import { onBeforeRouteLeave, useRoute, useRouter } from 'vue-router'
import { bloom } from '../store.js'
import { readableError } from '../runtime.js'
import { loadAudio, loadTrack, trackSummary } from '../tracks/registry.js'
import type { Exercise, SessionResult, TrackContent, TrackDay, TrackWeek } from '../tracks/types.js'
import { createTrackAudio, type TrackAudio } from '../tracks/engine/audio.js'
import { exerciseItemIds, findDay, generateSession, indexTrack, orderedDays, type TrackIndex } from '../tracks/engine/generate.js'
import { comboHeading, comboMilestone, createKit, isExerciseApi, PRAISE, whyFromItem, xpBreakdown, xpTotal, type LessonKit, type Outcome, type SummaryPhrase, type XpBreakdown } from '../tracks/engine/lesson.js'
import { dailyGoal, streak as streakOf, type DailyGoal, type StreakState } from '../tracks/progress.js'
import { feedback as sfxFeedback, playSfx, setLessonSfxMuted, type SfxName } from '../sound/sfx.js'
import LessonTopBar from '../components/track/LessonTopBar.vue'
import FeedbackSheet from '../components/track/FeedbackSheet.vue'
import TeachCard from '../components/track/TeachCard.vue'
import ChoiceExercise from '../components/track/ChoiceExercise.vue'
import WordBankExercise from '../components/track/WordBankExercise.vue'
import DictationExercise from '../components/track/DictationExercise.vue'
import MatchPairsExercise from '../components/track/MatchPairsExercise.vue'
import SpeakExercise from '../components/track/SpeakExercise.vue'
import DialogueExercise from '../components/track/DialogueExercise.vue'
import LessonSummary from '../components/track/LessonSummary.vue'
import DayMoment from '../components/track/DayMoment.vue'
import CharacterDisc from '../components/CharacterDisc.vue'
import BloomIcon from '../components/home/BloomIcon.vue'
import { LEAD_CHARACTER, displayNameOf } from '../components/track/names.js'

// Full-screen lesson player for /learn/:trackId/:dayId. Generates the session, runs it one exercise at a time with
// Check → feedback → Continue, re-queues wrong answers once, then shows the summary and saves the result.
const route = useRoute()
const router = useRouter()
const param = (value: string | string[] | undefined): string => (Array.isArray(value) ? value[0] ?? '' : value ?? '')
const trackId = computed(() => param(route.params.trackId))
const dayIdParam = computed(() => param(route.params.dayId))
const coursePath = computed(() => `/learn/${encodeURIComponent(trackId.value)}`)

const SPEAK_OFF_KEY = 'bloom.track.speakOffUntil'
const SPEAK_OFF_MS = 15 * 60 * 1000
function readSpeakOff(): boolean {
  try { return Number(sessionStorage.getItem(SPEAK_OFF_KEY) || 0) > Date.now() } catch { return false }
}

interface Entry { key: string; exercise: Exercise; retry: boolean }
type Phase = 'loading' | 'missing' | 'error' | 'playing' | 'summary' | 'moment'
const phase = ref<Phase>('loading')
const loadError = ref('')
const content = shallowRef<TrackContent | null>(null)
const week = shallowRef<TrackWeek | null>(null)
const day = shallowRef<TrackDay | null>(null)
const index = shallowRef<TrackIndex | null>(null)
const kit = shallowRef<LessonKit | null>(null)
let audio: TrackAudio | null = null

const queue = ref<Entry[]>([])
const position = ref(0)
const ready = ref(false)
const feedback = ref<Outcome | null>(null)
const praise = ref('Nice.')
const shownProgress = ref(0)
const streak = ref(0)
const speakOff = ref(readSpeakOff())
const reaction = ref<'idle' | 'happy' | 'thinking'>('idle')
const reactionKey = ref(0)
const stats = reactive({ graded: 0, firstTry: 0, fixed: 0, spoke: 0, missed: new Set<string>(), practised: new Set<string>(), started: Date.now() })
/** The count when a combo milestone was just reached (3, 5, 10, 15…), else 0. Drives the chip, the sheet heading and burst. */
const milestone = ref(0)
/** Goes up on every right answer; the progress bar re-runs its shine on each change. */
const barPulse = ref(0)
/** How long the result sound lasts, so the answer clip can start after it. */
const sfxMs = ref(0)
const autoplayAnswer = ref(false)
const breakdown = ref<XpBreakdown | null>(null)
/** Streak and daily goal just before this lesson was saved, for the "today" moment after the summary. */
const dayBefore = shallowRef<{ run: StreakState; goal: DailyGoal; firstEver: boolean } | null>(null)
const dayAfter = shallowRef<{ run: StreakState; goal: DailyGoal } | null>(null)
const result = ref<SessionResult | null>(null)
const saveState = ref<'saving' | 'saved' | 'error'>('saving')
const saveError = ref('')
const leaving = ref(false)
const exerciseApi = shallowRef<unknown>(null)
const seed = Math.floor(Math.random() * 2 ** 31)

const current = computed(() => queue.value[position.value] ?? null)
const progress = computed(() => (queue.value.length ? Math.min(1, (position.value + (feedback.value ? 1 : 0)) / queue.value.length) : 0))
watch(progress, value => { shownProgress.value = Math.max(shownProgress.value, value) })
const characterId = computed(() => {
  const dialogueId = day.value?.dialogueIds[0]
  const speaker = dialogueId ? index.value?.dialogues.get(dialogueId)?.lines.find(line => line.speaker !== 'learner')?.speaker : undefined
  return speaker ?? LEAD_CHARACTER[trackId.value] ?? 'pip'
})
const discMood = computed(() => (reaction.value === 'idle' ? 'neutral' : reaction.value))
/** The one honesty chip for this screen (BRAND.md §1): AI voice or no audio, and review state of what's on screen. */
const honesty = computed(() => {
  const entry = current.value, lessonKit = kit.value, trackIndex = index.value
  if (!entry || !lessonKit || !trackIndex) return null
  const voice = lessonKit.audio.unreviewedAi ? 'AI voice' : trackSummary(trackId.value)?.audio === false ? 'No audio yet' : ''
  const ids = exerciseItemIds(trackIndex, entry.exercise)
  const pending = !ids.length || ids.some(id => lessonKit.item(id)?.review !== 'native-reviewed')
  const label = voice && pending ? `${voice} · speaker review pending` : voice || (pending ? 'Speaker review pending' : '')
  if (!label) return null
  const language = displayNameOf(lessonKit.content)
  const parts = [
    voice === 'AI voice' ? 'The voice in this lesson is made by AI.' : voice ? `There is no recorded voice for ${language} yet.` : '',
    pending ? `A native ${language} speaker hasn’t reviewed this lesson yet, so a word or a tone may change.` : '',
  ]
  return { label, detail: parts.filter(Boolean).join(' ') }
})
/** data-lang on the shell gives every part of the lesson the language's --lang colours (BRAND.md §3.2). */
const langAttrs = computed<Record<string, string>>(() => ({ 'data-lang': trackId.value }))
const tallExercise = computed(() => current.value?.exercise.kind === 'dialogue')

// ---- Loading -----------------------------------------------------------------------------------------------------
let loadRun = 0
async function load() {
  const run = ++loadRun
  phase.value = 'loading'; loadError.value = ''
  audio?.dispose(); audio = null
  try {
    if (bloom.state.status === 'loading') await waitForStore()
    if (run !== loadRun) return
    if (bloom.state.status === 'ready' && !bloom.trackCourse(trackId.value)) {
      leaving.value = true
      await router.replace(`/start?lang=${encodeURIComponent(trackId.value)}`)
      return
    }
    const track = await loadTrack(trackId.value)
    if (run !== loadRun) return
    const found = findDay(track, dayIdParam.value)
    if (!found || found.week.status !== 'ready') { content.value = track; phase.value = 'missing'; return }
    const manifest = await loadAudio(trackId.value, found.week.number)
    if (run !== loadRun) return
    const trackIndex = indexTrack(track)
    const textFor = (clipId: string) => trackIndex.items.get(clipId)?.text ?? (trackIndex.sentences.get(clipId)?.tokens.join(' ') || undefined)
    const created = markRaw(createTrackAudio(manifest, track.language === 'en' ? { locale: track.locale || 'en-NG', textFor } : undefined))
    audio = created
    content.value = markRaw(track); week.value = found.week; day.value = found.day; index.value = markRaw(trackIndex)
    kit.value = reactive(createKit(markRaw(track), created))
    const exercises = generateSession({ content: track, dayId: found.day.id, weakItemIds: weakItems(), hasAudio: id => created.has(id), seed })
      .filter(exercise => !(speakOff.value && exercise.kind === 'speak'))
    if (!exercises.length) throw new Error('This lesson has no exercises yet.')
    queue.value = exercises.map((exercise, at) => ({ key: `e${at}`, exercise, retry: false }))
    position.value = 0; feedback.value = null; shownProgress.value = 0; streak.value = 0
    stats.graded = 0; stats.firstTry = 0; stats.fixed = 0; stats.spoke = 0; stats.missed = new Set(); stats.practised = new Set(); stats.started = Date.now()
    result.value = null; breakdown.value = null; dayBefore.value = null; dayAfter.value = null
    milestone.value = 0; barPulse.value = 0
    setLessonSfxMuted(false)
    setReady(current.value)
    phase.value = 'playing'
    document.title = `${found.day.title} · ${displayNameOf(track)} · Bloom`
  } catch (error) {
    if (run !== loadRun) return
    loadError.value = readableError(error)
    phase.value = 'error'
  }
}
function waitForStore(): Promise<void> {
  return new Promise(resolve => {
    const stop = watch(() => bloom.state.status, status => { if (status !== 'loading') { stop(); resolve() } })
    window.setTimeout(() => { stop(); resolve() }, 15000)
  })
}
function weakItems(): string[] {
  const course = bloom.trackCourse(trackId.value)
  if (!course) return []
  const recent = [...course.attempts].filter(attempt => attempt.session).sort((a, b) => b.timestamp.localeCompare(a.timestamp)).slice(0, 8)
  return [...new Set(recent.flatMap(attempt => attempt.session?.missedItemIds ?? []))].slice(0, 24)
}
watch([trackId, dayIdParam], () => { void load() }, { immediate: true })

// ---- Exercise flow -----------------------------------------------------------------------------------------------
function setReady(entry: Entry | null) { ready.value = entry ? entry.exercise.kind === 'teach' || entry.exercise.kind === 'speak' : false }
// Each exercise's API is bound to its queue key, so a key press during the swap animation never reaches the old one.
let boundKey = ''
function bindExercise(key: string) {
  return (value: unknown) => {
    if (value) { boundKey = key; exerciseApi.value = value }
    else if (boundKey === key) { boundKey = ''; exerciseApi.value = null }
  }
}
const api = () => (boundKey === current.value?.key && isExerciseApi(exerciseApi.value) ? exerciseApi.value : null)
const mainLabel = computed(() => {
  const kind = current.value?.exercise.kind
  if (kind === 'teach' || kind === 'match-pairs' || kind === 'dialogue') return 'Continue'
  return 'Check'
})
const usesAudio = computed(() => {
  const exercise = current.value?.exercise
  if (!exercise || !kit.value?.listening) return false
  if (exercise.kind === 'listen-tap') return true
  if (exercise.kind === 'dictation') return Boolean(audio?.has(exercise.itemId ?? exercise.sentenceId ?? ''))
  return false
})

function onMain() {
  if (phase.value !== 'playing') return
  if (feedback.value) { next(true); return }
  if (!ready.value) return
  // Teach cards, match pairs and dialogues continue rather than check: a soft tap marks the step.
  if (mainLabel.value === 'Continue') { audio?.stop(); playSfx('continue') }
  const outcome = api()?.check() ?? null
  if (outcome) handle(outcome)
}
/** Exercises with one right answer offer "I don't know": show the answer and bring the exercise back later. */
const canGiveUp = computed(() => ['listen-tap', 'meaning', 'word-bank', 'fill-blank', 'dictation'].includes(current.value?.exercise.kind ?? ''))
function giveUp() {
  const entry = current.value, lesson = kit.value, trackIndex = index.value
  if (phase.value !== 'playing' || feedback.value || !entry || !lesson || !trackIndex) return
  const exercise = entry.exercise
  const missedItemIds = exerciseItemIds(trackIndex, exercise)
  let answer = '', gloss = '', replayId = ''
  let why: string | undefined
  if (exercise.kind === 'listen-tap' || exercise.kind === 'meaning' || (exercise.kind === 'dictation' && exercise.itemId)) {
    const id = exercise.kind === 'dictation' ? exercise.itemId ?? '' : exercise.itemId
    const item = lesson.item(id)
    why = whyFromItem(item)
    const toEnglish = exercise.kind === 'meaning' && exercise.direction === 'to-en'
    answer = toEnglish ? item?.gloss ?? '' : item?.text ?? ''
    gloss = toEnglish ? item?.text ?? '' : item?.gloss ?? ''
    replayId = id
  } else if (exercise.kind === 'word-bank' || exercise.kind === 'fill-blank' || exercise.kind === 'dictation') {
    const id = exercise.kind === 'dictation' ? exercise.sentenceId ?? '' : exercise.sentenceId
    const sentence = lesson.sentence(id)
    const toEnglish = exercise.kind === 'word-bank' && exercise.direction === 'to-en'
    const text = sentence?.tokens.join(' ') ?? ''
    answer = toEnglish ? sentence?.gloss ?? '' : text
    gloss = toEnglish ? text : sentence?.gloss ?? ''
    replayId = id
  }
  handle({ result: 'wrong', answer, gloss, replayId, missedItemIds, ...(why ? { why } : {}) })
}
/** After a miss (or a sentence the learner built but hasn't heard), play the right answer once the result sound ends. */
function shouldAutoplay(outcome: Outcome, exercise: Exercise): boolean {
  if (!outcome.replayId || !kit.value?.listening) return false
  if (outcome.result === 'wrong' || outcome.result === 'almost') return true
  return outcome.result === 'correct' && (exercise.kind === 'fill-blank' || (exercise.kind === 'word-bank' && exercise.direction === 'from-en'))
}
function handle(outcome: Outcome) {
  const entry = current.value
  const trackIndex = index.value
  if (!entry || !trackIndex) return
  // Never let the question's clip run under the result sound or the answer clip.
  audio?.stop()
  for (const id of exerciseItemIds(trackIndex, entry.exercise)) stats.practised.add(id)
  for (const id of outcome.missedItemIds) stats.missed.add(id)
  stats.spoke += outcome.spoke ?? 0
  const graded = outcome.result !== 'neutral'
  const right = outcome.result === 'correct' || outcome.result === 'almost'
  if (graded && !entry.retry) { stats.graded += 1; if (right) stats.firstTry += 1 }
  if (graded && entry.retry && right) stats.fixed += 1
  let hit: 0 | 3 | 5 | 10 = 0
  if (graded) {
    streak.value = right ? streak.value + 1 : 0
    hit = right ? comboMilestone(streak.value) : 0
    milestone.value = hit ? streak.value : 0
    if (right) barPulse.value += 1
    reaction.value = right ? 'happy' : 'thinking'
    reactionKey.value += 1
  }
  if (!entry.retry && (outcome.result === 'wrong' || outcome.requeue)) {
    queue.value = [...queue.value, { key: `${entry.key}r`, exercise: entry.exercise, retry: true }]
  }
  // Match pairs and dialogues made their own sounds as the learner went, so they move on quietly.
  if (outcome.skipFeedback) { next(); return }
  const sound: SfxName | null = !graded ? null : outcome.result === 'wrong' ? 'wrong' : outcome.result === 'almost' ? 'almost'
    : hit === 10 ? 'combo10' : hit === 5 ? 'combo5' : hit === 3 ? 'combo3' : 'correct'
  sfxMs.value = sound ? sfxFeedback(sound) : 0
  autoplayAnswer.value = shouldAutoplay(outcome, entry.exercise)
  praise.value = hit ? comboHeading(streak.value) : entry.retry && right ? 'Got it this time.' : PRAISE[Math.floor(Math.random() * PRAISE.length)] ?? 'Nice.'
  feedback.value = outcome
}
function skippable(entry: Entry | null): boolean {
  if (!entry) return false
  if (entry.exercise.kind === 'speak' && speakOff.value) return true
  if (entry.exercise.kind === 'listen-tap' && kit.value && !kit.value.listening) return true
  return false
}
function next(pressed = false) {
  audio?.stop()
  if (pressed) playSfx('continue')
  feedback.value = null
  let at = position.value + 1
  while (at < queue.value.length && skippable(queue.value[at] ?? null)) at += 1
  if (at >= queue.value.length) { position.value = queue.value.length; finish(); return }
  position.value = at
  setReady(current.value)
  window.scrollTo({ top: 0 })
}
function onReady(value: boolean) { if (!feedback.value) ready.value = value }
function onDone(outcome: Outcome) { if (!feedback.value) handle(outcome) }
function cantListen() {
  const current = kit.value
  if (!current) return
  current.listening = false
  audio?.stop()
  setLessonSfxMuted(true)
  if (skippable(queue.value[position.value] ?? null)) next()
}
function muteSpeaking() {
  try { sessionStorage.setItem(SPEAK_OFF_KEY, String(Date.now() + SPEAK_OFF_MS)) } catch { /* private mode: this session only */ }
  speakOff.value = true
  next()
}

// ---- Finish and save ---------------------------------------------------------------------------------------------
const perfect = computed(() => stats.graded > 0 && stats.firstTry === stats.graded)
function finish() {
  const seconds = Math.max(1, Math.round((Date.now() - stats.started) / 1000))
  // Effort earns XP: each right first try, each mistake fixed on the retry, speaking aloud (up to 3), a perfect lesson.
  const parts = xpBreakdown({ firstTry: stats.firstTry, fixed: stats.fixed, spoke: stats.spoke, perfect: perfect.value })
  breakdown.value = parts
  const xp = xpTotal(parts)
  const courses = bloom.courses.value
  dayBefore.value = { run: streakOf(courses), goal: dailyGoal(courses), firstEver: courses.every(course => course.attempts.every(attempt => !attempt.session)) }
  result.value = {
    schemaVersion: 1, xp, exercises: stats.graded, firstTryCorrect: stats.firstTry, seconds,
    missedItemIds: [...stats.missed], practisedItemIds: [...stats.practised], spoke: stats.spoke,
  }
  phase.value = 'summary'
  window.scrollTo({ top: 0 })
  void save()
}
async function save() {
  const value = result.value
  const course = bloom.trackCourse(trackId.value)
  const currentDay = day.value
  if (!value || !currentDay) return
  saveState.value = 'saving'; saveError.value = ''
  try {
    if (!course) throw new Error('Your course record could not be found.')
    await bloom.addTrackSession(course.id, currentDay.id, value)
    saveState.value = 'saved'
  } catch (error) {
    saveState.value = 'error'
    saveError.value = `${readableError(error)} Your result is kept on this screen.`
  }
}
const canSay = computed<SummaryPhrase[]>(() => {
  const currentDay = day.value, trackIndex = index.value, lessonKit = kit.value
  if (!currentDay || !trackIndex || !lessonKit) return []
  if (currentDay.kind === 'learn' && currentDay.newItemIds.length) {
    return currentDay.newItemIds.map(id => ({ id, text: lessonKit.textOf(id), gloss: lessonKit.glossOf(id) })).filter(entry => entry.text)
  }
  const lines = currentDay.dialogueIds.flatMap(id => trackIndex.dialogues.get(id)?.lines ?? []).filter(line => line.speaker === 'learner')
  const ids = [...new Set(lines.map(line => line.textId))]
  if (ids.length) return ids.map(id => ({ id, text: lessonKit.textOf(id), gloss: lessonKit.glossOf(id) })).filter(entry => entry.text)
  return (week.value?.canSay ?? []).map((entry, at) => ({ id: `can-say-${at}`, text: entry.text, gloss: entry.gloss }))
})
const missedPhrases = computed<SummaryPhrase[]>(() => {
  const lessonKit = kit.value
  if (!lessonKit || !result.value) return []
  return result.value.missedItemIds.map(id => ({ id, text: lessonKit.textOf(id), gloss: lessonKit.glossOf(id) })).filter(entry => entry.text)
})
const nextTitle = computed(() => {
  const track = content.value, currentDay = day.value
  if (!track || !currentDay) return 'Back to your course'
  const days = orderedDays(track)
  const at = days.findIndex(entry => entry.day.id === currentDay.id)
  const following = at >= 0 ? days[at + 1] : undefined
  if (!following) return 'More lessons are on the way'
  return following.week.number === week.value?.number ? `Day ${following.day.day}: ${following.day.title}` : `Week ${following.week.number}, Day ${following.day.day}: ${following.day.title}`
})
function leaveLesson() { leaving.value = true; void router.push(coursePath.value) }
/** From the summary: show the "today" moment when this lesson started today's streak or met the daily goal. */
function continueAfter() {
  const before = dayBefore.value
  if (phase.value === 'summary' && saveState.value === 'saved' && before) {
    const courses = bloom.courses.value
    const after = { run: streakOf(courses), goal: dailyGoal(courses) }
    if ((!before.run.activeToday && after.run.activeToday) || (!before.goal.met && after.goal.met)) {
      dayAfter.value = after
      phase.value = 'moment'
      window.scrollTo({ top: 0 })
      return
    }
  }
  leaveLesson()
}

// ---- Leaving -----------------------------------------------------------------------------------------------------
const exitDialog = ref<HTMLDialogElement | null>(null)
let resolveExit: ((leave: boolean) => void) | null = null
function askExit(): Promise<boolean> {
  if (resolveExit) return Promise.resolve(false)
  return new Promise(resolve => {
    resolveExit = resolve
    void nextTick(() => { if (exitDialog.value && !exitDialog.value.open) exitDialog.value.showModal(); else if (!exitDialog.value) chooseExit(false) })
  })
}
function chooseExit(leave: boolean) {
  if (exitDialog.value?.open) exitDialog.value.close()
  const resolve = resolveExit; resolveExit = null
  resolve?.(leave)
}
async function requestClose() {
  if (phase.value !== 'playing') { leaveLesson(); return }
  if (await askExit()) { leaving.value = true; audio?.stop(); void router.push(coursePath.value) }
}
onBeforeRouteLeave(async () => {
  if (leaving.value || phase.value !== 'playing') return true
  const leave = await askExit()
  if (leave) leaving.value = true
  return leave
})
function beforeUnload(event: BeforeUnloadEvent) { if (phase.value === 'playing' && position.value > 0) { event.preventDefault(); event.returnValue = '' } }

// ---- Keyboard ----------------------------------------------------------------------------------------------------
function isTyping(target: EventTarget | null): boolean {
  return target instanceof HTMLElement && (target.isContentEditable || target instanceof HTMLTextAreaElement || (target instanceof HTMLInputElement && !['button', 'checkbox', 'radio'].includes(target.type)))
}
function onKey(event: KeyboardEvent) {
  if (exitDialog.value?.open || event.metaKey || event.ctrlKey || event.altKey) return
  const target = event.target
  const typing = isTyping(target)
  const onButton = target instanceof HTMLElement && Boolean(target.closest('button, a, summary'))
  if (phase.value === 'moment') {
    if ((event.key === 'Enter' && !onButton) || event.key === 'Escape') { event.preventDefault(); leaveLesson() }
    return
  }
  if (event.key === 'Escape') { event.preventDefault(); void requestClose(); return }
  if (phase.value === 'summary') {
    if (event.key === 'Enter' && !onButton && saveState.value !== 'saving') { event.preventDefault(); continueAfter() }
    return
  }
  if (phase.value !== 'playing') return
  if (event.key === 'Enter') {
    if (event.repeat) return
    // A focused button handles Enter itself, except a choice that is already selected: then Enter checks.
    const selectedChoice = target instanceof HTMLElement && target.matches('.tl-choice-tile[aria-pressed="true"]')
    if (onButton && !selectedChoice) return
    event.preventDefault(); onMain(); return
  }
  if (typing || feedback.value) {
    if (feedback.value && event.key === ' ' && !onButton) { event.preventDefault(); const id = feedback.value.replayId; if (id) void audio?.play(id) }
    return
  }
  if (event.key === ' ') { if (onButton) return; event.preventDefault(); api()?.replay?.(); return }
  if (/^[0-9]$/.test(event.key)) { event.preventDefault(); api()?.pick?.(event.key === '0' ? 10 : Number(event.key)); return }
  if (event.key === 'Backspace') { event.preventDefault(); api()?.backspace?.() }
}

// ---- Phone keyboard inset (keeps the action bar and letter keys above it) -----------------------------------------
const keyboardInset = ref(0)
function measureViewport() {
  const viewport = window.visualViewport
  keyboardInset.value = viewport ? Math.max(0, Math.round(window.innerHeight - viewport.height - viewport.offsetTop)) : 0
}
onMounted(() => {
  window.addEventListener('keydown', onKey)
  window.addEventListener('beforeunload', beforeUnload)
  window.visualViewport?.addEventListener('resize', measureViewport)
  window.visualViewport?.addEventListener('scroll', measureViewport)
})
onBeforeUnmount(() => {
  loadRun += 1
  chooseExit(false)
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('beforeunload', beforeUnload)
  window.visualViewport?.removeEventListener('resize', measureViewport)
  window.visualViewport?.removeEventListener('scroll', measureViewport)
  audio?.dispose(); audio = null
})
const stage = ref<HTMLElement | null>(null)
function afterSwap() {
  if (current.value?.exercise.kind === 'dictation') return
  stage.value?.focus({ preventScroll: true })
}
</script>

<template>
  <main class="tl-shell" v-bind="langAttrs" :style="{ '--tl-kb': `${keyboardInset}px` }">
    <div v-if="phase === 'loading'" class="tl-center" role="status" aria-live="polite">
      <span class="tl-pulse" aria-hidden="true" />
      <p>Getting your lesson ready…</p>
    </div>

    <div v-else-if="phase === 'missing' || phase === 'error'" class="tl-center">
      <CharacterDisc id="pip" :size="96" mood="thinking" />
      <h1>{{ phase === 'missing' ? 'This lesson isn’t ready yet.' : 'This lesson didn’t open.' }}</h1>
      <p>{{ phase === 'missing' ? 'It may be part of a week that’s still being written.' : loadError }}</p>
      <div class="tl-row">
        <button v-if="phase === 'error'" type="button" class="btn" @click="load">Try again</button>
        <RouterLink class="btn secondary" :to="coursePath">Back to your course</RouterLink>
      </div>
    </div>

    <template v-else-if="kit && day">
      <div class="tl-top-wrap">
        <LessonTopBar v-if="phase === 'playing'" :progress="shownProgress" :streak="streak" :pulse="barPulse" :milestone="milestone" :label="`${day.title} progress`" :honesty="honesty" @close="requestClose" />
        <header v-else-if="phase === 'summary'" class="tl-summary-top">
          <button type="button" class="tl-close" aria-label="Back to your course" @click="continueAfter"><BloomIcon name="close" /></button>
          <span>{{ displayNameOf(kit.content) }} · {{ day.title }}</span>
        </header>
      </div>

      <section v-if="phase === 'playing' && current" ref="stage" class="tl-stage" :class="{ 'is-tall': tallExercise }" tabindex="-1" :aria-label="day.title">
        <Transition name="tl-swap" mode="out-in" @after-enter="afterSwap">
          <div :key="current.key" class="tl-exercise">
            <p v-if="current.retry" class="tl-retry"><span aria-hidden="true" />Let’s try this one again</p>
            <TeachCard v-if="current.exercise.kind === 'teach'" :ref="bindExercise(current.key)" :kit="kit" :item-id="current.exercise.itemId" @ready="onReady" />
            <ChoiceExercise v-else-if="current.exercise.kind === 'listen-tap' || current.exercise.kind === 'meaning' || current.exercise.kind === 'fill-blank'" :ref="bindExercise(current.key)" :kit="kit" :exercise="current.exercise" @ready="onReady" />
            <WordBankExercise v-else-if="current.exercise.kind === 'word-bank'" :ref="bindExercise(current.key)" :kit="kit" :exercise="current.exercise" @ready="onReady" />
            <DictationExercise v-else-if="current.exercise.kind === 'dictation'" :ref="bindExercise(current.key)" :kit="kit" :exercise="current.exercise" @ready="onReady" />
            <MatchPairsExercise v-else-if="current.exercise.kind === 'match-pairs'" :ref="bindExercise(current.key)" :kit="kit" :exercise="current.exercise" :seed="`${seed}:${current.key}`" @ready="onReady" />
            <SpeakExercise v-else-if="current.exercise.kind === 'speak'" :ref="bindExercise(current.key)" :kit="kit" :exercise="current.exercise" @ready="onReady" @done="onDone" @mute="muteSpeaking" />
            <DialogueExercise v-else-if="current.exercise.kind === 'dialogue'" :ref="bindExercise(current.key)" :kit="kit" :exercise="current.exercise" :seed="`${seed}:${current.key}`" @ready="onReady" />
          </div>
        </Transition>
      </section>

      <div v-if="phase === 'summary' && result" class="tl-stage is-summary">
        <LessonSummary
          :result="result" :title="day.title" :outcome="day.outcome" :can-say="canSay" :missed="missedPhrases" :next-title="nextTitle"
          :audio="kit.audio" :locale="kit.content.locale" :save-state="saveState" :save-error="saveError" :perfect="perfect"
          :fixed="stats.fixed" :breakdown="breakdown ?? xpBreakdown({ firstTry: result.firstTryCorrect, fixed: 0, spoke: result.spoke, perfect })"
          @continue="continueAfter" @retry="save"
        />
      </div>

      <DayMoment
        v-if="phase === 'moment' && dayBefore && dayAfter"
        :before="dayBefore.run" :after="dayAfter.run" :goal-before="dayBefore.goal" :goal-after="dayAfter.goal"
        :words="canSay" :language="displayNameOf(kit.content)" :first-ever="dayBefore.firstEver"
        @continue="leaveLesson"
      />

      <footer v-if="phase === 'playing' && !feedback" class="tl-bar">
        <div class="tl-bar-inner">
          <div class="tl-bar-side" :class="{ 'has-link': current?.exercise.kind === 'speak' || usesAudio }">
            <span :key="reactionKey" class="tl-reaction" :class="reactionKey ? `is-${reaction}` : ''"><CharacterDisc :id="characterId" :size="44" :lang="trackId" :mood="discMood" /></span>
            <button v-if="current?.exercise.kind === 'speak'" type="button" class="tl-link" @click="muteSpeaking">Can’t speak now</button>
            <button v-else-if="usesAudio" type="button" class="tl-link" @click="cantListen">Can’t listen now</button>
          </div>
          <button v-if="canGiveUp" type="button" class="btn secondary tl-giveup" @click="giveUp">I don’t know</button>
          <button v-if="current?.exercise.kind !== 'speak'" type="button" class="btn tl-main" :disabled="!ready" @click="onMain">{{ mainLabel }}</button>
        </div>
      </footer>
      <FeedbackSheet
        v-if="phase === 'playing' && feedback" :key="`fb-${position}`" :outcome="feedback" :praise="praise" :audio="kit.audio" :character-id="characterId" :lang="trackId"
        :milestone="milestone" :autoplay-answer="autoplayAnswer" :sfx-ms="sfxMs" @continue="next(true)"
      />
    </template>

    <dialog ref="exitDialog" class="tl-dialog" aria-labelledby="tl-exit-title" @cancel.prevent="chooseExit(false)">
      <h2 id="tl-exit-title">Leave this lesson?</h2>
      <p>You’ll lose progress in this lesson.</p>
      <div class="tl-row">
        <button type="button" class="btn" autofocus @click="chooseExit(false)">Keep learning</button>
        <button type="button" class="btn secondary" @click="chooseExit(true)">Leave</button>
      </div>
    </dialog>
  </main>
</template>

<style scoped>
/* --z: on very wide windows the whole lesson is shown larger (same steps as the app frame), so heights divide by it. */
.tl-shell{--z:1;min-height:calc(100vh / var(--z));min-height:calc(100dvh / var(--z));background:var(--paper);overflow-x:hidden}
@media (min-width:1900px){.tl-shell{--z:1.15;zoom:1.15}}
@media (min-width:2200px){.tl-shell{--z:1.3;zoom:1.3}}
@media (min-width:2500px){.tl-shell{--z:1.5;zoom:1.5}}
@media (min-width:3000px){.tl-shell{--z:1.8;zoom:1.8}}
@media (min-width:3600px){.tl-shell{--z:2.2;zoom:2.2}}
.tl-top-wrap{position:sticky;top:0;z-index:20;background:var(--paper)}
.tl-top-wrap>*{width:min(100% - 32px,760px);margin:0 auto}
.tl-summary-top{display:flex;align-items:center;gap:var(--s-3);min-height:64px;color:var(--ink-2);font:600 var(--t-small)/1.4 var(--font-body)}
.tl-close{display:grid;place-items:center;flex:none;width:44px;height:44px;padding:0;border:0;border-radius:var(--r-sm);background:transparent;color:var(--ink-3);cursor:pointer}
.tl-close :deep(svg){width:24px;height:24px}
.tl-stage{width:min(100% - 32px,760px);margin:0 auto;padding:var(--s-4) 0 calc(144px + var(--tl-kb,0px))}
.tl-stage:focus{outline:none}
.tl-exercise{display:grid;gap:var(--s-3)}
.tl-retry{display:inline-flex;align-items:center;gap:var(--s-2);margin:0;width:max-content;max-width:100%;min-height:24px;padding:2px 10px;border-radius:var(--r-pill);background:var(--sun-tint);color:var(--sun-ink);font:600 var(--t-label)/1.2 var(--font-body)}
.tl-retry span{width:8px;height:8px;border-radius:50%;box-shadow:inset 0 0 0 1.5px currentColor}
.tl-bar{position:fixed;left:0;right:0;bottom:var(--tl-kb,0px);z-index:30;padding:var(--s-4) var(--s-4) calc(var(--s-4) + env(safe-area-inset-bottom));background:var(--paper);box-shadow:inset 0 1px 0 var(--line)}
.tl-bar-inner{width:min(100%,760px);min-height:56px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:var(--s-3)}
.tl-bar-side{display:flex;align-items:center;gap:var(--s-3);min-width:0}
.tl-reaction{display:inline-flex}
/* The character answers each result once: a small lift for right, a tilt for "let's think" (PLAN §2). */
.tl-reaction.is-happy{animation:tl-lift 400ms var(--ease-out)}
.tl-reaction.is-thinking{animation:tl-react-tilt 500ms var(--ease-out)}
@keyframes tl-react-tilt{0%,100%{transform:none}40%{transform:rotate(-6deg)}}
.tl-link{min-height:44px;padding:0 var(--s-1);white-space:nowrap;border:0;background:none;color:var(--forest);font:600 var(--t-small)/1.2 var(--font-body);text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px;cursor:pointer}
.tl-giveup{flex:none;margin-left:auto;min-height:56px}
.tl-main{flex:none;min-width:184px;min-height:56px;font-size:1.1875rem}
.tl-center{display:grid;justify-items:center;align-content:center;gap:var(--s-4);min-height:calc(100vh / var(--z));min-height:calc(100dvh / var(--z));padding:var(--s-5) var(--s-4);text-align:center}
.tl-center h1{margin:0;font:900 var(--t-h1)/1.1 var(--font-display);letter-spacing:-.025em}
.tl-center p{max-width:46ch;margin:0;color:var(--ink-2)}
.tl-row{display:flex;flex-wrap:wrap;justify-content:center;gap:var(--s-3)}
.tl-row .btn{flex:none}
.tl-pulse{width:14px;height:14px;border-radius:50%;background:var(--forest);animation:tl-pulse 1.1s ease-in-out infinite}
.tl-dialog{width:min(100% - 32px,420px);padding:var(--s-5);border:0;border-radius:var(--r-lg);background:var(--surface);color:var(--ink);box-shadow:var(--float)}
.tl-dialog::backdrop{background:rgb(15 42 29 / .45)}
.tl-dialog h2{margin:0 0 var(--s-2);font:900 var(--t-h2)/1.2 var(--font-display)}
.tl-dialog[open]{animation:pop 220ms var(--ease-out) both}
.tl-dialog p{margin:0 0 var(--s-5);color:var(--ink-2)}
.tl-dialog .tl-row{justify-content:flex-end}
.tl-swap-enter-active{transition:opacity var(--dur-swap) var(--ease-out),transform var(--dur-swap) var(--ease-out)}
.tl-swap-leave-active{transition:opacity 160ms ease}
.tl-swap-enter-from{opacity:0;transform:translateY(8px)}
.tl-swap-leave-to{opacity:0}
@keyframes tl-pulse{0%,100%{transform:scale(.7);opacity:.6}50%{transform:scale(1);opacity:1}}
@media (hover:hover) and (pointer:fine){.tl-close:hover{background:var(--sunken);color:var(--ink)}}
/* Short exercises sit in the middle of the space between the top bar and the action bar on larger screens. */
@media (min-width:700px) and (min-height:700px){
  .tl-stage:not(.is-summary):not(.is-tall){display:grid;align-content:center;min-height:calc(100dvh / var(--z) - 64px)}
}
@media (max-width:520px){.tl-giveup{padding-inline:var(--s-3);font-size:var(--t-small)}.tl-main{min-width:0;flex:1;max-width:220px}.tl-bar-side{flex:1}.tl-link{font-size:var(--t-label)}}
/* On small phones the text button needs the room, so the character steps out of the bar (it still reacts in the feedback sheet). */
@media (max-width:440px){.tl-bar-side.has-link .tl-reaction{display:none}.tl-link{max-width:7.5em;white-space:normal;line-height:1.25;text-align:left}}
@media (prefers-reduced-motion:reduce){.tl-swap-enter-active,.tl-swap-leave-active{transition:none}.tl-swap-enter-from{transform:none}.tl-pulse{animation:none}}
</style>
