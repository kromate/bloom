// Audio for lessons: one same-origin sprite per week, decoded with Web Audio and played in [start, end] slices.
// English only may fall back to the browser's speech synthesis. Never use speech synthesis for other languages:
// an English voice reading Yoruba, Igbo, Hausa, Ibibio or Swahili teaches the wrong sounds.
import type { AudioManifest } from '../types.js'
import { sharedAudioContext, voiceEnded, voiceStarted, webAudioAvailable } from '../../sound/context.js'

export interface PlayOptions { slow?: boolean }
export interface TrackAudio {
  has(clipId: string): boolean
  play(clipId: string, options?: PlayOptions): Promise<void>
  stop(): void
  /** Resume the audio context inside a user gesture (iOS needs this before the first sound). */
  unlock(): void
  /** True when clips come from an AI voice nobody has checked yet. */
  readonly unreviewedAi: boolean
  dispose(): void
}
export interface SpeechFallback {
  /** BCP-47 locale, e.g. 'en-NG'. */
  locale: string
  /** Text to speak for a clip id (item or sentence). */
  textFor: (clipId: string) => string | undefined
}


export function speechAvailable(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function'
}

function pickVoice(locale: string): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices()
  const lower = (value: string) => value.toLowerCase().replace('_', '-')
  const want = [lower(locale), 'en-ng', 'en-gb']
  for (const tag of want) {
    const found = voices.find(voice => lower(voice.lang) === tag)
    if (found) return found
  }
  return voices.find(voice => lower(voice.lang).startsWith('en')) ?? null
}

/** Speaks English text with the browser's voice. Only for the English track. */
export function speakText(text: string, locale: string, options: PlayOptions = {}): Promise<void> {
  if (!speechAvailable() || !text.trim()) return Promise.resolve()
  return new Promise<void>(resolve => {
    const synth = window.speechSynthesis
    synth.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    const voice = pickVoice(locale)
    if (voice) utterance.voice = voice
    utterance.lang = voice?.lang || locale || 'en-GB'
    utterance.rate = options.slow ? 0.7 : 0.95
    let settled = false
    voiceStarted()
    const done = () => { if (!settled) { settled = true; voiceEnded(); resolve() } }
    utterance.onend = done
    utterance.onerror = done
    // Some browsers never fire onend; give up after a generous bound.
    window.setTimeout(done, Math.max(4000, text.length * 220))
    synth.speak(utterance)
  })
}

export function createTrackAudio(manifest: AudioManifest, fallback?: SpeechFallback): TrackAudio {
  const hasSprite = Boolean(manifest.src) && webAudioAvailable()
  let buffer: Promise<AudioBuffer | null> | null = null
  let raw: Promise<ArrayBuffer | null> | null = null
  let current: { source: AudioBufferSourceNode; gain: GainNode; finish: (cut?: boolean) => void } | null = null
  let disposed = false

  // The app-wide context (sound/context.ts): shared with sound effects, never closed here.
  const ensureContext = (): AudioContext | null => (hasSprite ? sharedAudioContext() : null)
  // Prefetch the sprite bytes immediately; decoding waits for the context.
  if (hasSprite) {
    raw = fetch(manifest.src, { credentials: 'same-origin' })
      .then(response => (response.ok ? response.arrayBuffer() : null))
      .catch(() => null)
  }
  const decoded = (): Promise<AudioBuffer | null> => {
    if (buffer) return buffer
    const ctx = ensureContext()
    if (!ctx || !raw) return Promise.resolve(null)
    buffer = raw.then(bytes => {
      if (!bytes) return null
      return new Promise<AudioBuffer | null>(resolve => {
        // Callback form for older Safari; promise form elsewhere. Copy because decode detaches the buffer.
        try {
          const result = ctx.decodeAudioData(bytes.slice(0), value => resolve(value), () => resolve(null))
          if (result && typeof result.then === 'function') result.then(resolve, () => resolve(null))
        } catch { resolve(null) }
      })
    })
    return buffer
  }

  const unlock = () => {
    const ctx = ensureContext()
    if (ctx && ctx.state === 'suspended') void ctx.resume().catch(() => undefined)
    if (ctx) void decoded()
  }
  const onGesture = () => {
    unlock()
    if (sharedAudioContext()?.state === 'running') {
      window.removeEventListener('pointerdown', onGesture, true)
      window.removeEventListener('keydown', onGesture, true)
    }
  }
  if (hasSprite && typeof window !== 'undefined') {
    window.addEventListener('pointerdown', onGesture, true)
    window.addEventListener('keydown', onGesture, true)
  }

  const englishFallback = fallback && speechAvailable() ? fallback : undefined

  const stop = () => {
    const playing = current
    current = null
    if (playing) {
      // Fade over 15 ms before stopping, so cutting a clip at Check or Continue never clicks.
      const ctx = sharedAudioContext()
      try {
        if (ctx) {
          const now = ctx.currentTime
          playing.gain.gain.cancelScheduledValues(now)
          playing.gain.gain.setValueAtTime(playing.gain.gain.value, now)
          playing.gain.gain.linearRampToValueAtTime(0, now + 0.015)
          playing.source.stop(now + 0.02)
        } else playing.source.stop()
      } catch { /* already stopped */ }
      playing.finish(true)
    }
    if (englishFallback) window.speechSynthesis.cancel()
  }

  const has = (clipId: string) => {
    if (hasSprite && Object.prototype.hasOwnProperty.call(manifest.clips, clipId)) return true
    return Boolean(englishFallback?.textFor(clipId))
  }

  const play = async (clipId: string, options: PlayOptions = {}): Promise<void> => {
    if (disposed) return
    stop()
    const clip = hasSprite ? manifest.clips[clipId] : undefined
    if (clip) {
      unlock()
      const ctx = ensureContext()
      const audio = await decoded()
      if (ctx && audio && !disposed) {
        if (ctx.state === 'suspended') await ctx.resume().catch(() => undefined)
        const [start, end] = clip
        const source = ctx.createBufferSource()
        source.buffer = audio
        const rate = options.slow ? 0.75 : 1
        source.playbackRate.value = rate
        // A few milliseconds of fade at each edge: slices never start or stop mid-waveform (no clicks or cracks).
        const gain = ctx.createGain()
        const length = Math.max(0.05, end - start) / rate
        const now = ctx.currentTime
        gain.gain.setValueAtTime(0, now)
        gain.gain.linearRampToValueAtTime(1, now + 0.012)
        gain.gain.setValueAtTime(1, now + Math.max(0.013, length - 0.03))
        gain.gain.linearRampToValueAtTime(0, now + length)
        source.connect(gain)
        gain.connect(ctx.destination)
        voiceStarted()
        await new Promise<void>(resolve => {
          let finished = false
          const finish = (cut = false) => { if (!finished) { finished = true; voiceEnded(cut); resolve() } }
          current = { source, gain, finish }
          source.onended = () => { if (current?.source === source) current = null; finish() }
          try { source.start(0, Math.max(0, start), Math.max(0.05, end - start)) } catch { finish() }
          // Safety net in case onended never fires (e.g. context suspended by the OS).
          window.setTimeout(() => finish(), ((end - start) / rate) * 1000 + 800)
        })
        return
      }
    }
    const text = englishFallback?.textFor(clipId)
    if (englishFallback && text) await speakText(text, englishFallback.locale, options)
  }

  return {
    has,
    play,
    stop,
    unlock,
    unreviewedAi: manifest.origin === 'ai' && !manifest.reviewed && hasSprite,
    dispose() {
      disposed = true
      stop()
      window.removeEventListener('pointerdown', onGesture, true)
      window.removeEventListener('keydown', onGesture, true)
    },
  }
}
