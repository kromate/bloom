<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import type { Exercise } from '../../tracks/types.js'
import type { LessonKit, Outcome } from '../../tracks/engine/lesson.js'
import { micEnded, micStarted, sharedAudioContext, voiceEnded, voiceStarted } from '../../sound/context.js'
import { feedback } from '../../sound/sfx.js'
import AudioButton from './AudioButton.vue'
import BloomIcon from '../home/BloomIcon.vue'
// Listen, record yourself (up to 6 seconds), then hear the model and yourself back to back and judge for yourself.
// Bloom does not score pronunciation. Recordings stay in memory on this device and are dropped when you move on.
// Sound effects stay silent from the mic request until the rating; the learner's own playback counts as a voice.
const props = defineProps<{ kit: LessonKit; exercise: Exercise }>()
const emit = defineEmits<{ ready: [value: boolean]; done: [outcome: Outcome]; mute: [] }>()
const MAX_SECONDS = 6
/** How long "Good. Speaking is the hard part." shows before the lesson moves on (with or without motion). */
const RATED_MS = 600
const ex = computed(() => (props.exercise.kind === 'speak' ? props.exercise : null))
const clipId = computed(() => ex.value?.itemId ?? ex.value?.sentenceId ?? '')
const item = computed(() => (ex.value?.itemId ? props.kit.item(ex.value.itemId) : undefined))
const sentence = computed(() => (ex.value?.sentenceId ? props.kit.sentence(ex.value.sentenceId) : undefined))
const itemIds = computed(() => (item.value ? [item.value.id] : sentence.value?.itemIds ?? []))
const hasModel = computed(() => props.kit.audio.has(clipId.value))

type Phase = 'idle' | 'requesting' | 'recording' | 'recorded' | 'comparing' | 'denied' | 'unsupported' | 'error'
const phase = ref<Phase>('idle')
const seconds = ref(0)
const level = ref(0)
const url = ref('')
let stream: MediaStream | null = null
let recorder: MediaRecorder | null = null
let chunks: Blob[] = []
let tick: number | undefined
let raf = 0
let meterSource: MediaStreamAudioSourceNode | null = null
let meterAnalyser: AnalyserNode | null = null
let player: HTMLAudioElement | null = null
/** Ends the current learner playback's voice (cut), when it is stopped before it ends by itself. */
let cutLearner: (() => void) | null = null
let alive = true
/** True between micStarted() and its one micEnded(). */
let micHeld = false
const rated = ref(false)
let ratedTimer: number | undefined
let ratedOutcome: Outcome | null = null

const supported = typeof navigator !== 'undefined' && Boolean(navigator.mediaDevices?.getUserMedia) && typeof window.MediaRecorder === 'function'
if (!supported) phase.value = 'unsupported'

function holdMic() { if (!micHeld) { micHeld = true; micStarted() } }
function freeMic() { if (micHeld) { micHeld = false; micEnded() } }
function releaseStream() {
  if (tick !== undefined) { window.clearInterval(tick); tick = undefined }
  if (raf) { cancelAnimationFrame(raf); raf = 0 }
  stream?.getTracks().forEach(track => { try { track.stop() } catch { /* already stopped */ } })
  stream = null
  // The meter runs on the app's shared context, which is never closed: only this exercise's nodes are dropped.
  try { meterSource?.disconnect(); meterAnalyser?.disconnect() } catch { /* already gone */ }
  meterSource = null; meterAnalyser = null
  level.value = 0
  freeMic()
}
function dropRecording() { if (url.value) { URL.revokeObjectURL(url.value); url.value = '' } }

function startMeter(source: MediaStream) {
  try {
    const ctx = sharedAudioContext()
    if (!ctx) return
    if (ctx.state !== 'running') void ctx.resume().catch(() => undefined)
    const analyser = ctx.createAnalyser()
    analyser.fftSize = 512
    const input = ctx.createMediaStreamSource(source)
    input.connect(analyser)
    meterSource = input; meterAnalyser = analyser
    const data = new Uint8Array(analyser.fftSize)
    const loop = () => {
      analyser.getByteTimeDomainData(data)
      let sum = 0
      for (const sample of data) { const centred = (sample - 128) / 128; sum += centred * centred }
      level.value = Math.min(1, Math.sqrt(sum / data.length) * 4)
      raf = requestAnimationFrame(loop)
    }
    loop()
  } catch { /* the meter is optional */ }
}

async function record() {
  if (!supported || rated.value || phase.value === 'requesting' || phase.value === 'recording') return
  props.kit.audio.stop()
  stopLearner()
  dropRecording()
  phase.value = 'requesting'
  holdMic()
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true })
  } catch (error) {
    freeMic()
    if (!alive) return
    const name = error instanceof DOMException ? error.name : ''
    phase.value = ['NotAllowedError', 'SecurityError', 'PermissionDeniedError'].includes(name) ? 'denied' : 'error'
    return
  }
  if (!alive) { releaseStream(); return }
  try { recorder = new MediaRecorder(stream) } catch { releaseStream(); phase.value = 'error'; return }
  chunks = []
  recorder.ondataavailable = event => { if (event.data.size) chunks.push(event.data) }
  recorder.onstop = () => {
    releaseStream()
    if (!alive) return
    const blob = new Blob(chunks, { type: recorder?.mimeType || chunks[0]?.type || 'audio/webm' })
    chunks = []
    if (!blob.size) { phase.value = 'error'; return }
    url.value = URL.createObjectURL(blob)
    phase.value = 'recorded'
    void compare()
  }
  recorder.start()
  phase.value = 'recording'
  seconds.value = 0
  startMeter(stream)
  tick = window.setInterval(() => { seconds.value += 1; if (seconds.value >= MAX_SECONDS) stop() }, 1000)
}
function stop() {
  if (recorder && recorder.state !== 'inactive') { try { recorder.stop() } catch { releaseStream(); phase.value = 'error' } }
}
/** Stop the learner's playback early; its voice ends as a cut, so a sound effect may follow at once. */
function stopLearner() {
  player?.pause()
  player = null
  cutLearner?.()
}
/** The learner's own recording, counted as a voice so no sound effect plays over it. Ends exactly once. */
function playLearner(): Promise<void> {
  return new Promise(resolve => {
    if (!url.value) { resolve(); return }
    stopLearner()
    const audio = new Audio(url.value)
    player = audio
    let settled = false
    let safety: number | undefined
    const finish = (cut = false) => {
      if (settled) return
      settled = true
      if (safety !== undefined) window.clearTimeout(safety)
      if (cutLearner === cutThis) cutLearner = null
      if (player === audio) player = null
      voiceEnded(cut)
      resolve()
    }
    const cutThis = () => finish(true)
    cutLearner = cutThis
    voiceStarted()
    audio.onended = () => finish()
    audio.onerror = () => finish()
    // Recordings are at most MAX_SECONDS long; never leave the voice counter held if "ended" is lost.
    safety = window.setTimeout(() => finish(), (MAX_SECONDS + 3) * 1000)
    audio.play().catch(() => finish())
  })
}
async function compare() {
  if (!url.value) return
  phase.value = 'comparing'
  if (hasModel.value) await props.kit.audio.play(clipId.value)
  if (!alive) return
  await new Promise(resolve => window.setTimeout(resolve, 250))
  await playLearner()
  if (alive) phase.value = 'recorded'
}
/** Rating ends the exercise: a short confirmation (and the `spoke` sound), then the lesson moves on. */
function rate(close: boolean) {
  if (rated.value) return
  props.kit.audio.stop(); stopLearner()
  const outcome: Outcome = { result: 'neutral', missedItemIds: close ? [] : itemIds.value, spoke: 1, requeue: !close, skipFeedback: true }
  ratedOutcome = outcome
  rated.value = true
  feedback('spoke')
  ratedTimer = window.setTimeout(() => {
    ratedTimer = undefined
    ratedOutcome = null
    if (alive) emit('done', outcome)
  }, RATED_MS)
}
function cantSpeak() { releaseStream(); emit('mute') }
function replay() { if (hasModel.value) void props.kit.audio.play(clipId.value) }
/**
 * Enter on a speak exercise moves on without rating (the bar offers "Can't speak now" instead of a Skip button).
 * During the rating confirmation it moves on at once with the rating the learner just gave.
 */
function check(): Outcome {
  if (ratedOutcome) {
    const outcome = ratedOutcome
    ratedOutcome = null
    if (ratedTimer !== undefined) { window.clearTimeout(ratedTimer); ratedTimer = undefined }
    return outcome
  }
  return { result: 'neutral', missedItemIds: [], spoke: url.value ? 1 : 0, skipFeedback: true }
}
function pick(position: number) {
  if (phase.value !== 'recorded' || rated.value) return
  if (position === 1) rate(true)
  if (position === 2) rate(false)
}
onBeforeUnmount(() => {
  alive = false
  if (ratedTimer !== undefined) { window.clearTimeout(ratedTimer); ratedTimer = undefined }
  if (recorder) { recorder.ondataavailable = null; recorder.onstop = null; try { if (recorder.state !== 'inactive') recorder.stop() } catch { /* already stopped */ } }
  releaseStream(); stopLearner(); dropRecording()
})
emit('ready', true)
defineExpose({ check, replay, pick })
const bars = [0.2, 0.45, 0.7, 0.95, 0.7, 0.45, 0.2]
</script>
<template>
  <section v-if="ex" class="tl-speak">
    <h2 class="prompt">Say it out loud</h2>
    <div class="card">
      <div class="line">
        <AudioButton v-if="hasModel" :audio="kit.audio" :clip-id="clipId" size="md" :autoplay="kit.listening" label="Hear the model" />
        <p class="text" :lang="kit.content.locale">{{ kit.textOf(clipId) }}</p>
      </div>
      <p class="gloss">{{ kit.glossOf(clipId) }}</p>
      <p v-if="item?.sayItLike" class="say">Say it like <em>{{ item.sayItLike }}</em></p>
    </div>

    <div class="recorder" aria-live="polite">
      <template v-if="phase === 'idle' || phase === 'requesting'">
        <button type="button" class="mic" :disabled="phase === 'requesting'" @click="record">
          <BloomIcon name="mic" />
          <span>{{ phase === 'requesting' ? 'Waiting for the microphone…' : 'Record yourself' }}</span>
        </button>
        <p class="small">Up to {{ MAX_SECONDS }} seconds. Your recording stays on this device.</p>
      </template>
      <template v-else-if="phase === 'recording'">
        <button type="button" class="mic recording" @click="stop">
          <span class="meter" aria-hidden="true"><i v-for="(bar, index) in bars" :key="index" :style="{ transform: `scaleY(${Math.max(0.12, Math.min(1, level * 1.6 * bar + 0.1))})` }" /></span>
          <span>Stop · {{ MAX_SECONDS - seconds }} s</span>
        </button>
      </template>
      <template v-else-if="phase === 'recorded' || phase === 'comparing'">
        <p class="compare">{{ phase === 'comparing' ? (hasModel ? 'Playing the model, then you…' : 'Playing your recording…') : 'How did that sound next to the model?' }}</p>
        <p v-if="rated" class="rated" role="status"><span class="tick" aria-hidden="true"><BloomIcon name="check" /></span>Good. Speaking is the hard part.</p>
        <div v-else class="rate">
          <button type="button" class="btn close" :disabled="phase === 'comparing'" @click="rate(true)"><span class="num" aria-hidden="true">1</span>Sounds close</button>
          <button type="button" class="btn secondary later" :disabled="phase === 'comparing'" @click="rate(false)"><span class="num" aria-hidden="true">2</span>Try again later</button>
        </div>
        <div class="again">
          <button type="button" class="link" :disabled="phase === 'comparing' || rated" @click="compare">Play both again</button>
          <button type="button" class="link" :disabled="phase === 'comparing' || rated" @click="record">Record again</button>
        </div>
      </template>
      <template v-else>
        <p class="problem">{{ phase === 'denied' ? 'Bloom can’t use your microphone. You can allow it in your browser settings, or say it aloud and carry on.' : phase === 'unsupported' ? 'Recording isn’t available in this browser. Say it aloud and carry on.' : 'The recording didn’t work this time.' }}</p>
        <div class="rate">
          <button v-if="phase === 'error'" type="button" class="btn secondary" @click="record">Try recording again</button>
          <button type="button" class="btn" @click="cantSpeak">Carry on</button>
        </div>
      </template>
    </div>
  </section>
</template>
<style scoped>
.tl-speak{display:grid;gap:var(--s-5)}
.prompt{margin:0;font:900 var(--t-h2)/1.2 var(--font-display);letter-spacing:-.015em}
.card{padding:var(--s-5);border-radius:var(--r-lg);background:var(--surface);box-shadow:inset 0 0 0 1px var(--line)}
.line{display:flex;align-items:center;gap:var(--s-4)}
.text{margin:0;font:900 var(--t-word)/1.25 var(--font-display);letter-spacing:-.02em;overflow-wrap:anywhere}
.gloss{margin:var(--s-2) 0 0;font:600 var(--t-body-lg)/1.45 var(--font-body);color:var(--ink-2)}
.say{margin:var(--s-1) 0 0;color:var(--ink-3);font-size:var(--t-small)}
.say em{color:var(--ink-2)}
.recorder{display:grid;justify-items:center;gap:var(--s-3);padding:var(--s-2) 0}
.mic{display:inline-flex;align-items:center;gap:var(--s-3);min-height:64px;padding:0 var(--s-6);border:0;border-radius:var(--r-lg);background:var(--forest);color:var(--surface);font:800 var(--t-body-lg)/1.2 var(--font-display);cursor:pointer;
  box-shadow:0 4px 0 var(--forest-deep);transition:transform var(--dur-press) var(--ease-out),box-shadow var(--dur-press) var(--ease-out),background-color var(--dur-ui) ease}
.mic:active:not(:disabled){transform:translateY(3px);box-shadow:0 1px 0 var(--forest-deep)}
.mic:disabled{background:var(--fill-disabled);color:var(--ink-disabled);box-shadow:none;cursor:default}
.mic :deep(svg){width:24px;height:24px}
.mic.recording{background:var(--danger-tint);color:var(--danger-ink);box-shadow:inset 0 0 0 2px var(--danger),0 4px 0 color-mix(in srgb,var(--danger) 35%,var(--danger-tint))}
.meter{display:inline-flex;align-items:center;gap:3px;height:28px}
.meter i{display:block;width:4px;height:26px;border-radius:2px;background:var(--danger);transform-origin:center;transition:transform 80ms linear}
.small{margin:0;color:var(--ink-3);font-size:var(--t-small);text-align:center}
.compare{margin:0;font-weight:600;text-align:center}
.rate{display:flex;flex-wrap:wrap;justify-content:center;gap:var(--s-3)}
.rate .btn{flex:none;min-height:52px;min-width:176px}
.btn .num{display:inline-grid;place-items:center;width:24px;height:24px;margin-right:var(--s-1);border-radius:var(--r-xs);box-shadow:inset 0 0 0 1.5px currentColor;font:600 var(--t-label)/1 var(--font-body);opacity:.8}
.again{display:flex;gap:var(--s-5)}
/* Holds the rating row's height, so nothing below moves while the confirmation shows. */
.rated{display:flex;align-items:center;justify-content:center;gap:var(--s-2);min-height:52px;margin:0;font:800 var(--t-body-lg)/1.3 var(--font-display);color:var(--success-ink)}
.rated .tick{display:grid;place-items:center;flex:none;width:28px;height:28px;border-radius:50%;background:var(--success);color:var(--surface);animation:tl-tick 220ms var(--ease-out) both}
.rated .tick :deep(svg){width:18px;height:18px;stroke-width:2.6}
.link{min-height:44px;padding:0 var(--s-1);border:0;background:none;color:var(--forest);font:600 var(--t-body)/1.2 var(--font-body);text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px;cursor:pointer}
.link:disabled{color:var(--ink-disabled);cursor:default}
.problem{margin:0;max-width:52ch;text-align:center;color:var(--ink-2)}
@media (hover:hover) and (pointer:fine){.mic:hover:not(:disabled):not(.recording){background:var(--forest-hover)}}
@media (min-width:700px){.prompt{font-size:var(--t-word)}}
@media (prefers-reduced-motion:reduce){.mic,.meter i{transition:none}.rated .tick{animation:none}}
</style>
