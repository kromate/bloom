// Bloom's sound effects: 17 short sounds synthesised at play time from four voices (mallet, thumb-piano tine,
// talking drum, shaker), all in G major pentatonic. No audio files. Design and levels: research/bloom-gamification-
// 2026-11-26/PLAN.md §1. Word clips always win: nothing here plays over a clip, the microphone or a recording.
import { micActive, onVoiceChange, sharedAudioContext, sinceVoice, unlockAudio, voicePlaying } from './context.js'
import { buzz, soundPrefs } from './prefs.js'

export type SfxName = 'tap' | 'untap' | 'correct' | 'almost' | 'wrong' | 'softWrong' | 'pair'
  | 'combo3' | 'combo5' | 'combo10' | 'continue' | 'spoke' | 'complete' | 'perfect' | 'xpLand' | 'streak' | 'goal'
export const SFX_NAMES: readonly SfxName[] = ['tap', 'untap', 'correct', 'almost', 'wrong', 'softWrong', 'pair',
  'combo3', 'combo5', 'combo10', 'continue', 'spoke', 'complete', 'perfect', 'xpLand', 'streak', 'goal']
export interface SfxOptions {
  /** Scale step for `tap` and `pair` (a rising run). */
  step?: number
  /** Start later, in ms. */
  delay?: number
}

// ---- Notes and levels ----
const G3 = 196.00, B3 = 246.94, D4 = 293.66, E4 = 329.63, G4 = 392.00, A4 = 440.00, B4 = 493.88, D5 = 587.33
const E5 = 659.25, G5 = 783.99, A5 = 880.00, B5 = 987.77, D6 = 1174.66, E6 = 1318.51, G6 = 1567.98
void G3
const SCALE = [G4, A4, B4, D5, E5, G5, A5, B5] as const
const note = (step: number) => SCALE[Math.max(0, Math.min(SCALE.length - 1, Math.round(step)))] ?? G4
const db = (value: number) => 10 ** (value / 20)
const MAX_PARTIAL_HZ = 9000

/** Everything a voice needs: where to play, the shared noise, and this play's small tuning and level variation. */
interface Rig { ctx: BaseAudioContext; out: AudioNode; noise: AudioBuffer; tune: number; level: number }

const noiseByContext = new WeakMap<BaseAudioContext, AudioBuffer>()
function noiseFor(ctx: BaseAudioContext): AudioBuffer {
  const known = noiseByContext.get(ctx)
  if (known) return known
  const buffer = ctx.createBuffer(1, Math.round(ctx.sampleRate * 0.25), ctx.sampleRate)
  const data = buffer.getChannelData(0)
  // A fixed pseudo-random sequence: every render of a sound is identical (and testable).
  let seed = 0x2f6b1d
  for (let i = 0; i < data.length; i++) { seed = (seed * 1664525 + 1013904223) >>> 0; data[i] = seed / 0x80000000 - 1 }
  noiseByContext.set(ctx, buffer)
  return buffer
}

/** Zero at both ends, exact: linear attack, exponential decay, a 15 ms linear tail to silence. */
function envelope(param: AudioParam, t: number, peak: number, attack: number, dur: number) {
  const top = Math.max(0.0002, peak)
  const decayEnd = Math.max(t + attack + 0.001, t + dur - 0.015)
  param.setValueAtTime(0, t)
  param.linearRampToValueAtTime(top, t + attack)
  param.exponentialRampToValueAtTime(0.0001, decayEnd)
  param.linearRampToValueAtTime(0, t + dur)
}
function release(...nodes: AudioNode[]) { return () => { for (const node of nodes) { try { node.disconnect() } catch { /* gone */ } } } }

interface PartialSpec { type?: OscillatorType; freq: number; to?: number; glide?: number; peak: number; attack: number; dur: number }
function partial(rig: Rig, dest: AudioNode, t: number, spec: PartialSpec) {
  const freq = spec.freq * rig.tune
  if (freq > MAX_PARTIAL_HZ || spec.peak <= 0) return
  const osc = rig.ctx.createOscillator()
  const gain = rig.ctx.createGain()
  osc.type = spec.type ?? 'sine'
  osc.frequency.setValueAtTime(freq, t)
  if (spec.to !== undefined && spec.glide && spec.glide > 0 && spec.to !== spec.freq) osc.frequency.exponentialRampToValueAtTime(spec.to * rig.tune, t + spec.glide)
  envelope(gain.gain, t, spec.peak * rig.level, spec.attack, spec.dur)
  osc.connect(gain); gain.connect(dest)
  osc.onended = release(osc, gain)
  osc.start(t); osc.stop(t + spec.dur + 0.02)
}
interface NoiseSpec { filters: Array<{ type: BiquadFilterType; freq: number; q?: number }>; peak: number; attack: number; dur: number }
function noiseBurst(rig: Rig, dest: AudioNode, t: number, spec: NoiseSpec) {
  const source = rig.ctx.createBufferSource()
  source.buffer = rig.noise
  const gain = rig.ctx.createGain()
  let head: AudioNode = source
  const nodes: AudioNode[] = [source, gain]
  for (const filter of spec.filters) {
    const node = rig.ctx.createBiquadFilter()
    node.type = filter.type; node.frequency.value = filter.freq
    if (filter.q !== undefined) node.Q.value = filter.q
    head.connect(node); head = node; nodes.push(node)
  }
  head.connect(gain); gain.connect(dest)
  envelope(gain.gain, t, spec.peak * rig.level, spec.attack, spec.dur)
  source.onended = release(...nodes)
  source.start(t, 0); source.stop(t + spec.dur + 0.02)
}

// ---- The four voices (PLAN.md §1.5) ----
function mallet(rig: Rig, t: number, f: number, dB: number, dur: number, top = true) {
  const L = db(dB)
  const lowpass = rig.ctx.createBiquadFilter()
  lowpass.type = 'lowpass'; lowpass.frequency.value = 7000
  lowpass.connect(rig.out)
  partial(rig, lowpass, t, { freq: f, peak: L, attack: 0.003, dur })
  partial(rig, lowpass, t, { freq: 4 * f, peak: 0.22 * L, attack: 0.002, dur: 0.35 * dur })
  if (top) partial(rig, lowpass, t, { freq: 9.2 * f, peak: 0.06 * L, attack: 0.001, dur: 0.05 })
  noiseBurst(rig, lowpass, t, { filters: [{ type: 'bandpass', freq: 1800, q: 1.2 }], peak: 0.25 * L, attack: 0.001, dur: 0.018 })
  disconnectLater(rig, lowpass, t + dur + 0.1)
}
function tine(rig: Rig, t: number, f: number, dB: number, dur: number) {
  const L = db(dB)
  partial(rig, rig.out, t, { freq: 1.012 * f, to: f, glide: 0.03, peak: L, attack: 0.004, dur })
  partial(rig, rig.out, t, { freq: 2 * f, peak: 0.18 * L, attack: 0.004, dur: 0.6 * dur })
  partial(rig, rig.out, t, { freq: 6.27 * f, peak: 0.12 * L, attack: 0.001, dur: 0.07 })
}
function drum(rig: Rig, t: number, f0: number, f1: number, glide: number, dB: number, dur: number) {
  const L = db(dB)
  partial(rig, rig.out, t, { freq: f0, to: f1, glide, peak: L, attack: 0.004, dur })
  const lowpass = rig.ctx.createBiquadFilter()
  lowpass.type = 'lowpass'; lowpass.frequency.value = 1200
  lowpass.connect(rig.out)
  partial(rig, lowpass, t, { type: 'triangle', freq: 2 * f0, to: 2 * f1, glide, peak: 0.25 * L, attack: 0.004, dur: 0.5 * dur })
  disconnectLater(rig, lowpass, t + dur + 0.1)
  noiseBurst(rig, rig.out, t, { filters: [{ type: 'lowpass', freq: 900 }], peak: 0.35 * L, attack: 0.002, dur: 0.03 })
}
function shaker(rig: Rig, t: number, dB: number, dur: number) {
  noiseBurst(rig, rig.out, t, { filters: [{ type: 'highpass', freq: 5000 }, { type: 'bandpass', freq: 7500, q: 0.8 }], peak: db(dB), attack: 0.005, dur })
}
/** Filters shared by a voice's partials have no onended; drop them once the voice is over. */
function disconnectLater(rig: Rig, node: AudioNode, at: number) {
  if (rig.ctx instanceof OfflineAudioContext || typeof window === 'undefined') return
  const ms = Math.max(0, (at - rig.ctx.currentTime) * 1000) + 200
  window.setTimeout(release(node), ms)
}

// ---- Every sound (PLAN.md §1.6). Returns the sound's length in seconds. ----
function build(rig: Rig, name: SfxName, t: number, step: number): number {
  switch (name) {
    case 'tap': mallet(rig, t, note(Math.min(step, 7)), -30, 0.09, false); return 0.09
    case 'untap': drum(rig, t, A4, G4, 0.04, -32, 0.06); return 0.06
    case 'correct':
      mallet(rig, t, D5, -17, 0.22); mallet(rig, t + 0.085, G5, -15, 0.38); tine(rig, t + 0.085, D6, -27, 0.45)
      return 0.55
    case 'almost': mallet(rig, t, D5, -19, 0.2); mallet(rig, t + 0.09, E5, -18, 0.32); return 0.41
    case 'wrong': drum(rig, t, E4, D4, 0.09, -17, 0.26); drum(rig, t + 0.13, D4, B3, 0.08, -20, 0.3); return 0.43
    case 'softWrong': drum(rig, t, E4, D4, 0.06, -22, 0.16); return 0.16
    case 'pair': mallet(rig, t, note(step), -21, 0.2); mallet(rig, t, note(step + 2), -21, 0.2); return 0.2
    case 'combo3':
      mallet(rig, t, D5, -17, 0.2); mallet(rig, t + 0.08, G5, -16, 0.24); mallet(rig, t + 0.16, B5, -15, 0.4); tine(rig, t + 0.16, D6, -26, 0.5)
      return 0.66
    case 'combo5':
      mallet(rig, t, G4, -18, 0.18); mallet(rig, t + 0.07, B4, -17, 0.18); mallet(rig, t + 0.14, D5, -16, 0.2); mallet(rig, t + 0.21, G5, -15, 0.42)
      tine(rig, t + 0.21, B5, -24, 0.55); tine(rig, t + 0.21, D6, -24, 0.55); shaker(rig, t + 0.21, -28, 0.07)
      return 0.76
    case 'combo10': {
      const run: Array<[number, number]> = [[G4, -18], [B4, -17], [D5, -16], [G5, -15], [B5, -15]]
      run.forEach(([f, level], at) => mallet(rig, t + at * 0.07, f, level, at === run.length - 1 ? 0.45 : 0.2))
      shaker(rig, t + 0.28, -28, 0.06); shaker(rig, t + 0.35, -27, 0.08)
      tine(rig, t + 0.35, D6, -23, 0.7); tine(rig, t + 0.35, G6, -23, 0.7); drum(rig, t + 0.35, G4, G4, 0, -20, 0.25)
      return 1.05
    }
    case 'continue': mallet(rig, t, G4, -31, 0.07, false); return 0.07
    case 'spoke': tine(rig, t, D5, -20, 0.5); tine(rig, t + 0.11, A5, -19, 0.5); return 0.61
    case 'complete':
    case 'perfect': {
      drum(rig, t, G4, G4, 0, -16, 0.3)
      mallet(rig, t, G4, -17, 0.2); mallet(rig, t + 0.09, D5, -16, 0.2); mallet(rig, t + 0.18, G5, -15, 0.2); mallet(rig, t + 0.27, B5, -14, 0.25)
      tine(rig, t + 0.4, G5, -21, 1); tine(rig, t + 0.4, B5, -21, 1); tine(rig, t + 0.4, D6, -21, 1)
      mallet(rig, t + 0.4, G4, -18, 0.5); shaker(rig, t + 0.4, -26, 0.09)
      if (name === 'complete') return 1.4
      tine(rig, t + 0.62, E6, -22, 0.9); tine(rig, t + 0.74, G6, -22, 0.9); tine(rig, t + 0.86, D6, -22, 0.9); tine(rig, t + 0.86, G6, -22, 0.9)
      for (const at of [0.62, 0.7, 0.78, 0.86]) shaker(rig, t + at, -30, 0.05)
      return 1.76
    }
    case 'xpLand': tine(rig, t, B5, -22, 0.35); mallet(rig, t, B4, -24, 0.12); return 0.35
    case 'streak':
      drum(rig, t, D4, E4, 0.08, -16, 0.22); drum(rig, t + 0.16, E4, G4, 0.08, -15, 0.28)
      tine(rig, t + 0.34, G5, -19, 0.8); tine(rig, t + 0.34, D6, -24, 0.8)
      return 1.14
    case 'goal':
      tine(rig, t, G5, -20, 0.9); tine(rig, t + 0.12, B5, -19, 0.9); tine(rig, t + 0.24, D6, -19, 0.9); tine(rig, t + 0.36, G6, -20, 0.9)
      shaker(rig, t + 0.36, -27, 0.08)
      return 1.26
  }
}

/**
 * Builds one sound's nodes on any context, starting at `at` (context seconds), into `destination`.
 * Used by playSfx and by the offline render test. Returns the length in seconds.
 */
export function scheduleSfx(ctx: BaseAudioContext, destination: AudioNode, name: SfxName, at: number, options: SfxOptions & { vary?: boolean } = {}): number {
  const cents = options.vary ? Math.random() * 12 - 6 : 0
  const levelDb = options.vary ? -Math.random() : 0
  const rig: Rig = { ctx, out: destination, noise: noiseFor(ctx), tune: 2 ** (cents / 1200), level: db(levelDb) }
  return build(rig, name, at + (options.delay ?? 0) / 1000, options.step ?? 0)
}

// ---- Playback rules (PLAN.md §1.3) ----
let bus: GainNode | null = null
let lessonMuted = false
let lastTap = 0
export const sfxLog: Array<{ name: SfxName; at: number }> = []

/** Word clips peak near -3 dBFS; this puts `correct` about 12 dB under a clip (PLAN.md §1.6). */
const BUS_GAIN = 0.83
function liveBus(ctx: AudioContext): GainNode {
  if (bus) return bus
  bus = ctx.createGain()
  bus.gain.value = BUS_GAIN
  bus.connect(ctx.destination)
  return bus
}
// When a word clip starts, any sound still ringing fades out over 50 ms and its bus is dropped; later sounds get a
// fresh bus. Nothing has to be "un-ducked", so a tail can never jump back in.
onVoiceChange(playing => {
  if (!playing || !bus) return
  const old = bus
  bus = null
  try {
    const now = old.context.currentTime
    old.gain.cancelScheduledValues(now)
    old.gain.setValueAtTime(old.gain.value, now)
    old.gain.linearRampToValueAtTime(0, now + 0.05)
  } catch { /* context gone */ }
  window.setTimeout(release(old), 300)
})

/** Sound effects off for this lesson ("Can't listen now"). Reset when a lesson loads. */
export function setLessonSfxMuted(muted: boolean): void { lessonMuted = muted }

/** Plays a sound if the rules allow. Returns its length in ms, or 0 if it did not play. */
export function playSfx(name: SfxName, options: SfxOptions = {}): number {
  if (!soundPrefs.effects || lessonMuted || micActive()) return 0
  if (voicePlaying() || sinceVoice() < 80) return 0
  if (typeof document !== 'undefined' && document.hidden) return 0
  const now = Date.now()
  if ((name === 'tap' || name === 'untap') && now - lastTap < 40) return 0
  const ctx = sharedAudioContext()
  if (!ctx) return 0
  if (ctx.state !== 'running') { unlockAudio(); return 0 }
  if (name === 'tap' || name === 'untap') lastTap = now
  const seconds = scheduleSfx(ctx, liveBus(ctx), name, ctx.currentTime + 0.005, { ...options, vary: true })
  sfxLog.push({ name, at: now })
  if (sfxLog.length > 50) sfxLog.splice(0, sfxLog.length - 50)
  return Math.round(seconds * 1000 + (options.delay ?? 0))
}

// ---- Vibration (Android only; PLAN.md §1.7) ----
const PATTERNS: Partial<Record<SfxName, number | number[]>> = {
  tap: 8, correct: 12, almost: 12, wrong: [18, 60, 18], softWrong: 14, pair: 10,
  combo3: [10, 40, 10, 40, 18], combo5: [10, 40, 10, 40, 18], combo10: [10, 40, 10, 40, 18],
  complete: [15, 50, 15, 50, 30], perfect: [15, 50, 15, 50, 30], streak: [15, 50, 15, 50, 30], goal: [15, 50, 15, 50, 30],
}
/** The vibration for an event, on its own (for events whose sound is skipped because a clip plays). */
export function vibrateFor(name: SfxName): void {
  const pattern = PATTERNS[name]
  if (pattern !== undefined) buzz(pattern)
}
/** Sound plus the matching vibration. The vibration happens even when the sound is skipped. */
export function feedback(name: SfxName, options: SfxOptions = {}): number {
  vibrateFor(name)
  return playSfx(name, options)
}

// ---- Offline render, for tests (dev only) ----
export interface SfxRender { name: SfxName; peak: number; first: number; last: number; seconds: number; audible: number }
export async function renderSfx(name: SfxName, options: SfxOptions = {}): Promise<SfxRender> {
  const rate = 44100
  const lead = 0.02
  const length = scheduleLength(name) + lead + 0.1
  const ctx = new OfflineAudioContext(1, Math.ceil(rate * length), rate)
  const gain = ctx.createGain()
  gain.gain.value = BUS_GAIN
  gain.connect(ctx.destination)
  const seconds = scheduleSfx(ctx, gain, name, lead, options)
  const rendered = await ctx.startRendering()
  const data = rendered.getChannelData(0)
  let peak = 0, lastLoud = 0
  for (let i = 0; i < data.length; i++) { const a = Math.abs(data[i] ?? 0); if (a > peak) peak = a; if (a > 1e-4) lastLoud = i }
  return { name, peak, first: data[Math.round(lead * rate)] ?? 0, last: data[data.length - 1] ?? 0, seconds, audible: Math.max(0, lastLoud / rate - lead) }
}
const LENGTHS: Record<SfxName, number> = { tap: 0.09, untap: 0.06, correct: 0.55, almost: 0.41, wrong: 0.43, softWrong: 0.16, pair: 0.2,
  combo3: 0.66, combo5: 0.76, combo10: 1.05, continue: 0.07, spoke: 0.61, complete: 1.4, perfect: 1.76, xpLand: 0.35, streak: 1.14, goal: 1.26 }
function scheduleLength(name: SfxName): number { return LENGTHS[name] + 0.05 }

if (import.meta.env.DEV && typeof window !== 'undefined') Reflect.set(window, '__bloomSfx', { log: sfxLog, render: renderSfx, play: playSfx, names: SFX_NAMES })
