// One AudioContext for the whole app: word clips (tracks/engine/audio.ts) and sound effects (sound/sfx.ts) share it,
// so iOS only needs unlocking once and the two never fight over the output. It is created lazily and never closed.
type ContextCtor = new () => AudioContext

function contextCtor(): ContextCtor | null {
  if (typeof window === 'undefined') return null
  if (typeof window.AudioContext === 'function') return window.AudioContext
  const legacy: unknown = Reflect.get(window, 'webkitAudioContext')
  return typeof legacy === 'function' ? legacy as ContextCtor : null
}

let shared: AudioContext | null = null
let failed = false

/** The shared context, or null where Web Audio is unavailable. */
export function sharedAudioContext(): AudioContext | null {
  if (shared || failed) return shared
  const Ctor = contextCtor()
  if (!Ctor) { failed = true; return null }
  try { shared = new Ctor() } catch { failed = true; return null }
  watchState()
  return shared
}

export function webAudioAvailable(): boolean { return contextCtor() !== null }

/** Resume the context; call inside a user gesture (iOS starts it suspended). */
export function unlockAudio(): void {
  const ctx = sharedAudioContext()
  if (ctx && ctx.state !== 'running') void ctx.resume().catch(() => undefined)
}

/** Resolves once the context is running (or gives up after a short wait). */
export async function runningContext(): Promise<AudioContext | null> {
  const ctx = sharedAudioContext()
  if (!ctx) return null
  if (ctx.state !== 'running') {
    await Promise.race([ctx.resume().catch(() => undefined), new Promise(resolve => window.setTimeout(resolve, 300))])
  }
  return ctx.state === 'running' ? ctx : null
}

// Unlock on the first gesture anywhere in the app; stop listening once the context runs. iOS suspends the context
// again after a call or a tab switch, so the listeners re-arm whenever it leaves "running".
const GESTURES = ['pointerdown', 'keydown', 'touchend'] as const
let armed = false
function onGesture() {
  unlockAudio()
  if (shared?.state === 'running') disarm()
}
function arm() {
  if (armed || typeof window === 'undefined') return
  armed = true
  for (const name of GESTURES) window.addEventListener(name, onGesture, true)
}
function disarm() {
  if (!armed) return
  armed = false
  for (const name of GESTURES) window.removeEventListener(name, onGesture, true)
}
let watching = false
function watchState() {
  if (watching || !shared) return
  watching = true
  shared.addEventListener('statechange', () => { if (shared && shared.state !== 'running') arm() })
}
if (typeof window !== 'undefined' && contextCtor()) {
  arm()
  document.addEventListener('visibilitychange', () => { if (!document.hidden && shared && shared.state !== 'running') { unlockAudio(); arm() } })
}

// ---- Voice activity: sound effects never play over a word clip ----
let voices = 0
let lastVoiceEnd = 0
const voiceListeners = new Set<(playing: boolean) => void>()
export function onVoiceChange(listener: (playing: boolean) => void): () => void {
  voiceListeners.add(listener)
  return () => { voiceListeners.delete(listener) }
}
export function voiceStarted(): void {
  voices += 1
  for (const listener of voiceListeners) listener(true)
}
/** `cut` = stopped on purpose (Check, Continue): the next sound effect may follow at once. */
export function voiceEnded(cut = false): void {
  voices = Math.max(0, voices - 1)
  if (!cut) lastVoiceEnd = Date.now()
  if (!voices) for (const listener of voiceListeners) listener(false)
}
/** True while a word clip (or the English speech fallback) is playing. */
export function voicePlaying(): boolean { return voices > 0 }
/** Milliseconds since the last word clip ended. */
export function sinceVoice(): number { return voices > 0 ? 0 : Date.now() - lastVoiceEnd }

// ---- Microphone: no sound effects while the learner records ----
let mics = 0
export function micStarted(): void { mics += 1 }
export function micEnded(): void { mics = Math.max(0, mics - 1) }
export function micActive(): boolean { return mics > 0 }
