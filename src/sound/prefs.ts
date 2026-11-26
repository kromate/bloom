import { reactive } from 'vue'

// Sound effects and vibration are on by default and remembered on this device. Word clips are not affected:
// they are the lesson itself and have their own "Can't listen now" switch.
const KEY = 'bloom.sfx'
const HAPTICS_KEY = 'bloom.haptics'

function read(key: string, fallback: boolean): boolean {
  try {
    const value = localStorage.getItem(key)
    return value === null ? fallback : value === '1'
  } catch { return fallback }
}
function write(key: string, value: boolean): void {
  try { localStorage.setItem(key, value ? '1' : '0') } catch { /* private mode: this visit only */ }
}

export const soundPrefs = reactive({ effects: read(KEY, true), haptics: read(HAPTICS_KEY, true) })

export function setSoundEffects(on: boolean): void { soundPrefs.effects = on; write(KEY, on) }
export function toggleSoundEffects(): void { setSoundEffects(!soundPrefs.effects) }
export function setHaptics(on: boolean): void { soundPrefs.haptics = on; write(HAPTICS_KEY, on) }
export function toggleHaptics(): void { setHaptics(!soundPrefs.haptics) }

/** True on touch devices whose browser can vibrate (Android Chrome; not iOS Safari, not desktops). */
export const hapticsSupported = typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function'
  && typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches

/** A short vibration pattern (ms). Silently does nothing where unsupported or switched off. */
export function buzz(pattern: number | number[]): void {
  if (!hapticsSupported || !soundPrefs.haptics) return
  try { navigator.vibrate(pattern) } catch { /* blocked without a user gesture */ }
}
