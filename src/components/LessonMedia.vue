<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref, shallowRef, watch } from 'vue'
import { safeMediaUrl } from '../lessonExperience.js'
import { credits, execute, readableError } from '../runtime.js'
import { activeIdentitySnapshot, readActiveIdentity, subscribeRuntimeIdentity } from '../runtimeIdentity.js'
import { narrationFingerprint, narrationRequest, readNarration, saveNarration, validNarrationOutput } from '../lessonNarration.js'
import { builtInNarration } from '../catalog/narration.js'
import { isRecord } from '../domain.js'
import type { LessonMedia, RuntimeIdentity } from '../domain.js'
// Learner-facing media for one lesson. Speech can use a separately approved AI narration or a same-language device voice.
const props = withDefaults(defineProps<{ media?: LessonMedia[] }>(), { media: () => [] })

type MediaKind = LessonMedia['kind']
const LABELS: Record<MediaKind, string> = { image: 'Illustration', audio: 'Audio', speech: 'Listening practice' }
const items = computed(() => (Array.isArray(props.media) ? props.media : [])
  .filter(item => item && typeof item === 'object' && ['image', 'audio', 'speech'].includes(item.kind))
  .slice(0, 4)
  .map((item, index) => {
    const key = `${index}:${typeof item.id === 'string' ? item.id : ''}`
    const src = item.kind === 'speech' ? '' : safeMediaUrl(item.src)
    const transcript = item.kind === 'audio' || item.kind === 'speech' ? item.transcript : ''
    const locale = item.kind === 'audio' || item.kind === 'speech' ? item.locale : ''
    return {
      key,
      // Failure, retry and playback state hang off sig, so any change to identity, validated src (or speech text/locale) discards it.
      sig: JSON.stringify([key, item.kind, src, item.kind === 'speech' ? transcript : '', item.kind === 'speech' ? locale : '']),
      kind: item.kind,
      src,
      alt: item.kind === 'image' ? item.alt : '',
      caption: typeof item.caption === 'string' ? item.caption.replace(/^Device voice:/i, 'Listening:') : '',
      transcript,
      locale,
      builtIn: item.kind === 'speech' ? builtInNarration({ locale, transcript }) : null,
      attribution: typeof item.attribution === 'string' ? item.attribution.replace(/^Bloom device voice(?: ·.*)?$/, 'Bloom original practice script') : '',
      sourceUrl: sourceLink(item.sourceUrl),
    }
  }))
function sourceLink(value: unknown): string {
  const safe = safeMediaUrl(value)
  return safe.startsWith('https://') ? safe : ''
}

type DisplayItem = (typeof items.value)[number]
const failed = reactive<Record<string, boolean>>({})
const audioFailed = reactive<Record<string, boolean>>({})
const announcement = ref('')
let tick = false
function announce(message: string) { tick = !tick; announcement.value = message + (tick ? '' : ' ') }
const attempts = reactive<Record<string, number>>({})
function markFailed(item: DisplayItem) {
  failed[item.sig] = true
  announce(`${LABELS[item.kind]} could not be loaded.${item.kind === 'image' ? '' : ' The transcript is now open below.'}`)
}
function retryMedia(item: DisplayItem) {
  delete failed[item.sig]
  attempts[item.sig] = (attempts[item.sig] || 0) + 1
  announce(`Retrying ${LABELS[item.kind].toLowerCase()}.`)
}

// Human-readable language names. Intl.DisplayNames may be missing or may not know Nigerian languages, so fall back to our own names.
const LANGUAGE_NAMES: Record<string, string> = { en: 'English', ig: 'Igbo', ibb: 'Ibibio', yo: 'Yorùbá', ha: 'Hausa' }
const REGION_NAMES: Record<string, string> = { GB: 'United Kingdom', NG: 'Nigeria', US: 'United States' }
function languageName(code: string): string {
  const parts = String(code || '').replace(/_/g, '-').split('-')
  const base = (parts[0] || '').toLowerCase()
  if (!base) return ''
  const region = parts.slice(1).find(part => /^[A-Za-z]{2}$/.test(part))?.toUpperCase()
  const lookup = (type: 'language' | 'region', value: string): string => {
    try { const name = new Intl.DisplayNames(['en'], { type }).of(value); return name && name !== value ? name : '' } catch { return '' }
  }
  const language = LANGUAGE_NAMES[base] || lookup('language', base)
  if (!language) return ''
  const regionName = region ? (REGION_NAMES[region] || lookup('region', region)) : ''
  return regionName ? `${language} (${regionName})` : language
}

// ---- Device speech ------------------------------------------------------------------------------------------------
const speechApi = typeof window !== 'undefined' && window.speechSynthesis && typeof window.SpeechSynthesisUtterance === 'function' ? window.speechSynthesis : null
const voices = shallowRef<SpeechSynthesisVoice[]>([])
const playing = ref('')
const mediaRoot = ref<HTMLElement | null>(null)
interface NarrationQuote { quoteId: string; maximumCredits: number; costVersion?: string | number; expiresAt: string }
interface NarrationJob { quoteId: string; maximumCredits: number; idempotencyKey: string }
interface NarrationOutput { kind: 'voice'; url: string; mimeType: 'audio/wav'; durationSeconds: number; creditsUsed: number | null }
interface NarrationEntry {
  phase: 'loading' | 'idle' | 'quoting' | 'checking' | 'generating'
  error?: string
  fingerprint?: string
  quote?: NarrationQuote | null
  job?: NarrationJob | null
  output?: NarrationOutput | null
}
const narration = reactive<Record<string, NarrationEntry>>({})
const narrationSpeed = reactive<Record<string, number>>({})
const creditState = ref<{ remaining: number | null; canGenerate: boolean } | null>(null)
const identity = shallowRef<RuntimeIdentity | null>(null)
let scopeVersion = 0
let unsubscribeIdentity: () => void = () => {}
let runtimeScope = ''
const selectedDeviceVoice = reactive<Record<string, string>>({})
let started = false; let current: SpeechSynthesisUtterance | null = null
const normalize = (value: string): string => String(value || '').replace(/_/g, '-').trim().toLowerCase()
const baseOf = (value: string): string => normalize(value).split('-')[0] || ''
const voiceKey = (voice: SpeechSynthesisVoice): string => JSON.stringify([voice.voiceURI || voice.name, normalize(voice.lang)])
function voicesFor(locale: string): SpeechSynthesisVoice[] {
  const wanted = normalize(locale); const base = baseOf(locale)
  if (!speechApi || !wanted) return []
  const list = voices.value.filter(voice => voice && typeof voice.lang === 'string' && baseOf(voice.lang) === base)
  const rank = (voice: SpeechSynthesisVoice): number => /neural|natural|enhanced|premium/i.test(voice.name || '') ? 1 : 0
  return list.sort((a, b) => Number(normalize(b.lang) === wanted) - Number(normalize(a.lang) === wanted) || rank(b) - rank(a))
}
type SpeechState = { ok: false; message: string } | { ok: true; voice: SpeechSynthesisVoice; list: SpeechSynthesisVoice[]; message: string }
const speechState = (item: DisplayItem): SpeechState => {
  if (!speechApi) return { ok: false, message: 'This browser has no device voice. Read the transcript instead.' }
  const list = voicesFor(item.locale)
  const voice = list.find(candidate => voiceKey(candidate) === selectedDeviceVoice[item.sig]) || list[0]
  return voice ? { ok: true, voice, list, message: '' } : { ok: false, message: `No ${item.locale || 'same-language'} device voice is available. Read the transcript instead.` }
}
function refreshVoices() { try { voices.value = speechApi ? speechApi.getVoices() : [] } catch { voices.value = [] } }
function stopSpeech(silent = false) {
  if (!speechApi || !started) return
  current = null; playing.value = ''
  try { speechApi.cancel() } catch { /* nothing to cancel */ }
  if (!silent) announce('Device voice stopped.')
}
function stopAudio() {
  for (const audio of mediaRoot.value?.querySelectorAll('audio') || []) { audio.pause(); audio.currentTime = 0 }
}
function audioStarted(event: Event) {
  const target = event.currentTarget
  if (!(target instanceof HTMLAudioElement)) return
  stopSpeech(true)
  for (const audio of mediaRoot.value?.querySelectorAll('audio') || []) if (audio !== target) audio.pause()
}
function changeSpeed(item: DisplayItem, event: Event) {
  const target = event.currentTarget
  if (!(target instanceof HTMLSelectElement)) return
  const speed = Number(target.value)
  if (![0.75, 1, 1.25].includes(speed)) return
  narrationSpeed[item.sig] = speed
  const audio = target.closest('.media-card')?.querySelector<HTMLAudioElement>('.ai-player')
  if (audio) audio.playbackRate = speed
}
function applySpeed(item: DisplayItem, event: Event) { if (event.currentTarget instanceof HTMLAudioElement) event.currentTarget.playbackRate = narrationSpeed[item.sig] || 1 }
function selectDeviceVoice(item: DisplayItem, event: Event) {
  const target = event.currentTarget
  if (!(target instanceof HTMLSelectElement)) return
  if (playing.value === item.sig) { stopSpeech(true); announce('Device voice changed. Press play to hear the new voice.') }
  selectedDeviceVoice[item.sig] = target.value
}
function markNarrationFailed(item: DisplayItem) {
  audioFailed[item.sig] = true
  announce('Saved AI narration could not be loaded. Retry the audio or use the transcript.')
}
function retryNarrationAudio(item: DisplayItem) {
  delete audioFailed[item.sig]
  attempts[item.sig] = (attempts[item.sig] || 0) + 1
  announce('Retrying saved AI narration.')
}
function playSpeech(item: DisplayItem) {
  const state = speechState(item)
  if (!state.ok || !item.transcript) return
  if (playing.value === item.sig) { stopSpeech(); return }
  stopAudio()
  if (!speechApi) return
  try { speechApi.cancel() } catch { /* nothing to cancel */ }
  const utterance = new window.SpeechSynthesisUtterance(item.transcript)
  utterance.voice = state.voice; utterance.lang = state.voice.lang
  const done = (message: string) => { if (current !== utterance) return; current = null; playing.value = ''; if (message) announce(message) }
  utterance.onend = () => done('Device voice finished.')
  utterance.onerror = event => done(event?.error === 'canceled' || event?.error === 'interrupted' ? '' : 'The device voice could not play. Read the transcript instead.')
  current = utterance; started = true; playing.value = item.sig
  try { speechApi.speak(utterance); announce('Playing device voice.') } catch { done('The device voice could not play. Read the transcript instead.') }
}
const narrationState = (item: DisplayItem): NarrationEntry => narration[item.sig] || { phase: 'loading' }
const quoteCurrent = (entry: NarrationEntry): boolean => Boolean(entry.quote && Date.parse(entry.quote.expiresAt) > Date.now())
function persist(_item: DisplayItem, entry: NarrationEntry): boolean | null {
  if (!identity.value || !entry.fingerprint) return null
  return saveNarration(identity.value, { fingerprint: entry.fingerprint, quote: entry.quote || null, job: entry.job || null, output: entry.output || null })
}
async function hydrateNarration(list: DisplayItem[] = items.value) {
  const version = ++scopeVersion
  const snapshot = activeIdentitySnapshot()
  identity.value = snapshot.blocked ? null : snapshot.identity
  creditState.value = null
  for (const key of Object.keys(narration)) delete narration[key]
  if (!identity.value) return
  for (const item of list.filter(value => value.kind === 'speech')) {
    const request = narrationRequest(item)
    if (!request.input) continue
    const fingerprint = await narrationFingerprint(item, request.input)
    if (version !== scopeVersion) return
    narration[item.sig] = { fingerprint, ...readNarration(identity.value, fingerprint), phase: 'idle', error: '' }
  }
}
async function prepareQuote(item: DisplayItem) {
  const request = narrationRequest(item)
  if (!request.input) return
  const entry = narrationState(item)
  if (entry.phase !== 'idle' || entry.job || entry.output) return
  const version = scopeVersion
  entry.phase = 'quoting'; entry.error = ''
  try {
    const active = await readActiveIdentity()
    if (version !== scopeVersion || active.key !== identity.value?.key) return
    const fingerprint = await narrationFingerprint(item, request.input)
    if (version !== scopeVersion) return
    const quote = await execute('media.creative-generate', request.input, {
      capabilityId: 'lesson-narration', approvalType: 'policy',
      idempotencyKey: `bloom-voice-quote:${crypto.randomUUID()}`, timeoutMs: 90000,
    })
    if (version !== scopeVersion || activeIdentitySnapshot().identity?.key !== active.key) return
    if (!isRecord(quote) || quote.status !== 'quoted' || quote.action !== 'voice' || typeof quote.quoteId !== 'string'
      || typeof quote.maximumCredits !== 'number' || !Number.isSafeInteger(quote.maximumCredits) || quote.maximumCredits < 0
      || typeof quote.expiresAt !== 'string' || !Number.isFinite(Date.parse(quote.expiresAt)))
      throw new Error('Bloom could not verify the narration price. Try again.')
    entry.fingerprint = fingerprint
    entry.quote = { quoteId: quote.quoteId, maximumCredits: Number(quote.maximumCredits), ...(typeof quote.costVersion === 'string' || typeof quote.costVersion === 'number' ? { costVersion: quote.costVersion } : {}), expiresAt: String(quote.expiresAt) }
    if (!persist(item, entry)) throw new Error('This browser could not save the narration quote. Enable site storage and try again.')
    announce(`AI narration would use up to ${quote.maximumCredits} of your AI allowance. Generation has not started.`)
  } catch (error) { if (version === scopeVersion) entry.error = readableError(error) }
  finally { if (version === scopeVersion) entry.phase = 'idle' }
}
async function generateNarration(item: DisplayItem) {
  const entry = narrationState(item)
  if (entry.phase !== 'idle' || entry.output) return
  if (!entry.job && !quoteCurrent(entry)) {
    if (entry.quote) {
      entry.quote = null
      const saved = persist(item, entry)
      entry.error = `Quote expired; check the AI narration price again.${saved ? '' : ' This browser could not save the reset.'}`
    }
    return
  }
  const version = scopeVersion
  entry.phase = 'checking'
  entry.error = ''
  try {
    const active = await readActiveIdentity()
    if (version !== scopeVersion || active.key !== identity.value?.key) return
    let balance
    try { balance = await credits() } catch (error) { if (!entry.job) throw error }
    if (version !== scopeVersion || activeIdentitySnapshot().identity?.key !== active.key) return
    if (isRecord(balance)) creditState.value = { remaining: typeof balance.remaining === 'number' ? balance.remaining : null, canGenerate: balance.canGenerate === true }
    if (!entry.job) {
      if (!quoteCurrent(entry)) {
        entry.quote = null
        persist(item, entry)
        throw new Error('Quote expired; check the AI narration price again.')
      }
      if (!isRecord(balance) || balance.canGenerate !== true || (typeof balance.remaining === 'number' && Number.isFinite(balance.remaining) && entry.quote && balance.remaining < entry.quote.maximumCredits))
        throw new Error('Your AI allowance cannot cover this. No generation was started.')
      const priced = entry.quote
      if (!priced) throw new Error('Quote expired; check the AI narration price again.')
      entry.job = { quoteId: priced.quoteId, maximumCredits: priced.maximumCredits,
        idempotencyKey: `bloom-voice:${priced.quoteId}` }
      if (!persist(item, entry)) { entry.job = null; throw new Error('This browser could not save a recovery key, so generation did not start.') }
    }
    const job = entry.job
    if (!job) throw new Error('Bloom could not recover the saved narration request.')
    entry.phase = 'generating'
    const result = await execute('media.creative-generate', { mode: 'generate', action: 'voice', quoteId: job.quoteId }, {
      capabilityId: 'lesson-narration', approvalType: 'policy', maximumCredits: job.maximumCredits,
      idempotencyKey: job.idempotencyKey, timeoutMs: 120000,
    })
    if (version !== scopeVersion || activeIdentitySnapshot().identity?.key !== active.key) return
    if (!isRecord(result) || !isRecord(result.output) || !validNarrationOutput(result)) throw new Error('Generation has not returned playable audio. Recover this saved job to check again.')
    entry.output = { kind: 'voice', url: safeMediaUrl(result.output.url), mimeType: 'audio/wav', durationSeconds: Number(result.output.durationSeconds),
      creditsUsed: Number.isSafeInteger(result.creditsUsed) ? Number(result.creditsUsed) : null }
    entry.job = null; entry.quote = null
    persist(item, entry)
    announce(`AI narration is ready. ${Number(result.creditsUsed)} of your AI allowance used. Press play when ready.`)
  } catch (error) {
    if (version !== scopeVersion) return
    const terminal = isRecord(error) && typeof error.code === 'string' && ['CREATIVE_GENERATION_FAILED', 'CREATIVE_QUOTE_EXPIRED', 'CREATIVE_PRICE_CHANGED'].includes(error.code)
    if (terminal && entry.job) {
      entry.job = null; entry.quote = null
      const saved = persist(item, entry)
      entry.error = `${readableError(error)} Check a new quote before generating again.${saved ? '' : ' This browser could not save the reset; a reload may show the old recovery job.'}`
    } else entry.error = `${readableError(error)}${entry.job ? ' Recover the saved job rather than requesting a new quote.' : ''}`
  }
  finally {
    if (version === scopeVersion) {
      entry.phase = 'idle'
      try {
        const latest = await credits()
        if (version === scopeVersion && activeIdentitySnapshot().identity?.key === identity.value?.key && isRecord(latest)) creditState.value = { remaining: typeof latest.remaining === 'number' ? latest.remaining : null, canGenerate: latest.canGenerate === true }
      } catch { /* quote and receipt stay authoritative */ }
    }
  }
}
// Drop failure/retry state for items that no longer exist in this form, and silently cancel a stale utterance.
watch(items, (list) => {
  const live = new Set(list.map(item => item.sig))
  for (const store of [failed, audioFailed, attempts, selectedDeviceVoice, narrationSpeed]) for (const sig of Object.keys(store)) if (!live.has(sig)) delete store[sig]
  if (playing.value && !live.has(playing.value)) stopSpeech(true)
  stopAudio()
  void hydrateNarration(list)
}, { flush: 'sync' })
function runtimeScopeToken(status?: string): string {
  const snapshot = activeIdentitySnapshot()
  return JSON.stringify([snapshot.blocked, snapshot.identity?.key || '', status || window.GoalmaticApp?.state?.status || (snapshot.identity ? 'ready' : 'bootstrapping')])
}
onMounted(() => {
  runtimeScope = runtimeScopeToken()
  void hydrateNarration()
  unsubscribeIdentity = subscribeRuntimeIdentity(event => {
    const next = runtimeScopeToken(event?.status)
    if (next === runtimeScope) return
    runtimeScope = next
    stopSpeech(true); stopAudio(); void hydrateNarration()
  })
  if (!speechApi) return
  refreshVoices()
  if (typeof speechApi.addEventListener === 'function') speechApi.addEventListener('voiceschanged', refreshVoices)
})
onBeforeUnmount(() => {
  scopeVersion++
  unsubscribeIdentity()
  if (speechApi && typeof speechApi.removeEventListener === 'function') speechApi.removeEventListener('voiceschanged', refreshVoices)
  stopSpeech(true)
  stopAudio()
})
</script>

<template>
  <section v-if="items.length" ref="mediaRoot" class="lesson-media" aria-label="Lesson media">
    <p class="sr-only" role="status" aria-live="polite" aria-atomic="true">{{ announcement }}</p>
    <figure v-for="item in items" :key="item.key" class="media-card" :class="item.kind">
      <span class="kind">{{ LABELS[item.kind] }}</span>

      <template v-if="item.kind === 'image'">
        <img v-if="item.src && !failed[item.sig]" :key="`${item.sig}:${attempts[item.sig] || 0}`" class="picture" :src="item.src" :alt="item.alt" loading="lazy" decoding="async" referrerpolicy="no-referrer" @error="markFailed(item)">
        <div v-else class="unavailable" role="group" aria-label="Image unavailable">
          <p class="status"><strong>The image could not be shown.</strong> <template v-if="item.alt">Description: {{ item.alt }}</template><template v-else>No description was provided.</template></p>
          <button v-if="item.src" class="play retry" type="button" @click="retryMedia(item)">Retry image<span v-if="item.caption" class="sr-only"> for {{ item.caption }}</span></button>
        </div>
      </template>

      <template v-else-if="item.kind === 'audio'">
        <audio v-if="item.src && !failed[item.sig]" :key="`${item.sig}:${attempts[item.sig] || 0}`" class="player" controls preload="metadata" :src="item.src" :aria-label="item.caption || 'Lesson audio'" @play="audioStarted" @error="markFailed(item)">Your browser cannot play this audio. Read the transcript below.</audio>
        <div v-else class="unavailable" role="group" aria-label="Audio unavailable">
          <p class="status"><strong>The audio could not be played.</strong> Read the transcript below.</p>
          <button v-if="item.src" class="play retry" type="button" @click="retryMedia(item)">Retry audio<span v-if="item.caption" class="sr-only"> for {{ item.caption }}</span></button>
        </div>
      </template>

      <template v-else>
        <div v-if="item.builtIn && !failed[item.sig]" class="narration-options">
          <p class="notice"><strong>AI narration · {{ item.builtIn.accent }}</strong> · Synthetic voice.</p>
          <audio :key="`${item.sig}:${attempts[item.sig] || 0}`" class="player ai-player" controls preload="metadata" :src="item.builtIn.url" :aria-label="`AI narration: ${item.caption}`" @loadedmetadata="applySpeed(item, $event)" @play="audioStarted" @error="markFailed(item)">Your browser cannot play this audio.</audio>
          <label class="speed">Playback speed <select :value="narrationSpeed[item.sig] || 1" @change="changeSpeed(item, $event)"><option value="0.75">0.75×</option><option value="1">1×</option><option value="1.25">1.25×</option></select></label>
          <p class="status">Replay is included. It doesn’t use your AI allowance.</p>
        </div>
        <div v-else-if="narrationRequest(item).input" class="narration-options">
          <p class="notice"><strong>AI narration · English</strong> · Synthetic voice.</p>
          <button v-if="item.builtIn && failed[item.sig]" class="play retry" type="button" @click="retryMedia(item)">Retry included AI narration</button>
          <template v-if="narrationState(item).output">
            <audio v-if="!audioFailed[item.sig]" :key="`${item.sig}:${attempts[item.sig] || 0}`" class="player ai-player" controls preload="metadata" :src="narrationState(item).output?.url || ''" :aria-label="`AI narration: ${item.caption}`" @loadedmetadata="applySpeed(item, $event)" @play="audioStarted" @error="markNarrationFailed(item)">Your browser cannot play this audio.</audio>
            <div v-else class="unavailable"><p class="status">Saved AI audio could not be loaded. The transcript is open below.</p><button class="play retry" type="button" @click="retryNarrationAudio(item)">Retry saved audio</button></div>
            <label class="speed">Playback speed <select :value="narrationSpeed[item.sig] || 1" @change="changeSpeed(item, $event)"><option value="0.75">0.75×</option><option value="1">1×</option><option value="1.25">1.25×</option></select></label>
            <p class="status">Saved AI narration<template v-if="Number.isSafeInteger(narrationState(item).output?.creditsUsed)"> · {{ narrationState(item).output?.creditsUsed }} of your AI allowance used</template> · replay uses none.</p>
          </template>
          <template v-else-if="identity">
            <button v-if="narrationState(item).job" class="play" type="button" :disabled="narrationState(item).phase !== 'idle'" @click="generateNarration(item)">{{ narrationState(item).phase === 'checking' ? 'Checking your AI allowance…' : narrationState(item).phase === 'generating' ? 'Recovering AI narration…' : `Recover saved AI narration (up to ${narrationState(item).job?.maximumCredits || 0} credits)` }}</button>
            <button v-else-if="quoteCurrent(narrationState(item))" class="play" type="button" :disabled="narrationState(item).phase !== 'idle'" @click="generateNarration(item)">{{ narrationState(item).phase === 'checking' ? 'Checking your AI allowance…' : `Generate AI narration (up to ${narrationState(item).quote?.maximumCredits || 0} credits)` }}</button>
            <button v-else class="play" type="button" :disabled="narrationState(item).phase !== 'idle'" @click="prepareQuote(item)">{{ narrationState(item).phase === 'quoting' ? 'Checking price…' : narrationState(item).phase === 'loading' ? 'Loading narration…' : 'Check AI narration price' }}</button>
            <p v-if="quoteCurrent(narrationState(item)) && !narrationState(item).job" class="status">Generation starts only when you press Generate. It uses at most {{ narrationState(item).quote?.maximumCredits || 0 }} of your AI allowance.</p>
            <p v-if="creditState && Number.isFinite(creditState.remaining)" class="status">{{ creditState.remaining }} left in your AI allowance at last check.</p>
          </template>
          <p v-else class="status">Sign in to Bloom to request AI narration.</p>
          <p v-if="narrationState(item).error" class="status" role="alert">{{ narrationState(item).error }}</p>
        </div>
        <p v-else class="status">{{ narrationRequest(item).error }}</p>
        <details class="device-fallback">
          <summary>Use a device voice</summary>
          <template v-for="state in [speechState(item)]" :key="item.key">
            <template v-if="state.ok">
              <label class="speed">Device voice <select :value="voiceKey(state.voice)" @change="selectDeviceVoice(item, $event)"><option v-for="voice in state.list" :key="voiceKey(voice)" :value="voiceKey(voice)">{{ voice.name }} ({{ voice.lang }})</option></select></label>
              <button class="play" type="button" :aria-pressed="playing === item.sig" @click="playSpeech(item)">{{ playing === item.sig ? 'Stop device voice' : 'Play device voice' }}<span class="sr-only"> for {{ item.caption }}</span></button>
            </template>
            <p v-else class="status">{{ state.message }}</p>
          </template>
        </details>
      </template>

      <figcaption>
        <strong v-if="item.caption" class="caption">{{ item.builtIn || narrationState(item).output ? item.caption.replace(/^Device voice:/i, 'AI narration:') : item.caption }}</strong>
        <span v-if="item.locale" class="meta">{{ item.kind === 'speech' ? 'Transcript language' : 'Language' }}: {{ languageName(item.locale) || item.locale }}<template v-if="languageName(item.locale)"> ({{ item.locale }})</template></span>
        <span v-if="item.builtIn" class="meta">Credit: Bloom publisher-provided AI narration · {{ item.builtIn.voiceName }}</span>
        <span v-else-if="item.kind === 'speech' && narrationState(item).output" class="meta">Credit: {{ item.attribution ? `${item.attribution} · ` : '' }}AI narration (Kore)</span>
        <span v-else-if="item.attribution" class="meta">Credit: {{ item.attribution }}</span>
        <span v-if="item.sourceUrl" class="meta"><a :href="item.sourceUrl" target="_blank" rel="noopener noreferrer">{{ item.kind === 'audio' ? 'Listen on publisher site' : 'View source page' }}<span class="sr-only"> (opens in a new tab)</span> <span aria-hidden="true">↗</span></a></span>
      </figcaption>

      <details v-if="item.kind !== 'image'" class="transcript" :open="!!failed[item.sig] || !!audioFailed[item.sig]">
        <summary>Transcript</summary>
        <p :lang="item.locale || undefined">{{ item.transcript || 'No transcript was provided.' }}</p>
      </details>
    </figure>
  </section>
</template>

<style scoped>
.lesson-media{display:grid;gap:14px;min-width:0;margin:18px 0}
.media-card{display:grid;gap:12px;min-width:0;margin:0;padding:16px;border:1px solid var(--border);border-radius:18px;background:#fff}
.media-card.image{background:linear-gradient(180deg,#f4fbe8,#fff 60%)}
.media-card.audio{background:linear-gradient(180deg,#eaf6fd,#fff 60%)}
.media-card.speech{background:linear-gradient(180deg,#f3edff,#fff 60%)}
.kind{justify-self:start;padding:3px 10px;border-radius:999px;background:var(--leaf);color:var(--ink);font-size:.76rem;font-weight:800}
.audio .kind{background:var(--sky)}.speech .kind{background:var(--lilac)}
.picture{display:block;width:100%;max-width:100%;height:auto;max-height:420px;object-fit:contain;border-radius:14px;background:#f3f5f0}
.player{display:block;width:100%;min-width:0;min-height:44px}
.unavailable{display:grid;gap:10px;padding:14px;border:2px dashed var(--border);border-radius:14px;background:#f8faf5}
.status,.notice{margin:0;color:var(--ink);font-size:.9rem;line-height:1.5;overflow-wrap:anywhere}
.notice{padding:10px 12px;border-radius:12px;background:#fff3cf}
.narration-options{display:grid;gap:10px;min-width:0}
.speed{display:flex;align-items:center;gap:10px;color:var(--ink);font-size:.9rem;font-weight:700}
.speed select{min-width:0;max-width:100%;min-height:44px;padding:8px;border:1px solid var(--border);border-radius:10px;background:#fff;color:var(--ink);font:inherit}
.device-fallback{display:grid;min-width:0;padding:8px 12px;border-radius:12px;background:#f8faf5}
.device-fallback[open]{display:grid;gap:10px}
.device-fallback summary{min-height:44px;padding-block:10px;cursor:pointer;font-size:.9rem;font-weight:800}
figcaption{display:grid;gap:4px;min-width:0}
.caption{overflow-wrap:anywhere}
.meta{color:var(--muted);font-size:.82rem;overflow-wrap:anywhere}
.meta a{display:inline-block;min-height:44px;padding:10px 0;color:var(--primary);font-weight:700;word-break:break-all}
.play{min-height:44px;justify-self:start;max-width:100%;padding:10px 18px;border:2px solid var(--primary);border-radius:999px;background:#fff;color:var(--primary);font:inherit;font-weight:800;cursor:pointer;transition:background var(--dur-fast,140ms) var(--ease-ui,ease)}
.play:hover,.play[aria-pressed='true']{background:var(--leaf)}
.play:disabled{opacity:.6;cursor:wait}
.transcript{min-width:0;padding:12px 14px;border-radius:14px;background:#f8faf5}
.transcript summary{display:list-item;box-sizing:border-box;min-height:44px;padding-block:10px;cursor:pointer;font-size:.9rem;font-weight:800}
.transcript p{margin:0 0 6px;white-space:pre-line;line-height:1.6;overflow-wrap:anywhere}
.play:focus-visible,.speed select:focus-visible,.device-fallback summary:focus-visible,.transcript summary:focus-visible,.meta a:focus-visible,.player:focus-visible{outline:3px solid #83b9ee;outline-offset:2px}
.sr-only{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
@media (prefers-reduced-motion:reduce){.play{transition:none}}
[data-motion='reduced'] .play{transition:none}
@media (max-width:360px){.media-card{padding:12px}}
</style>
