// A number that ticks up to its new value: XP and streak after a lesson. Text only, so nothing moves; instant when motion is reduced.
import { onBeforeUnmount, onMounted, ref, watch, type Ref } from 'vue'
import { motion } from '../../motion.js'

/** The value each counter last showed in this visit, so coming back to a screen ticks from there, not from zero. */
const lastShown = new Map<string, number>()

export interface CountUpOptions {
  /** Wait this many ms after mount before the first count starts. */
  delay?: number
  /** Called once, when the count first lands on its value. Never called when motion is reduced. */
  onDone?: () => void
  /** Where to count from the first time this key is shown in a visit. Default: the value itself, so nothing ticks. */
  from?: number
}

export function useCountUp(key: string, source: () => number, duration = 700, options: CountUpOptions = {}): Ref<number> {
  const target = source()
  const shown = ref(motion.reduced ? target : lastShown.get(key) ?? options.from ?? target)
  let frame = 0
  let timer = 0
  let landed = false
  function land(): void {
    if (landed || motion.reduced) return
    landed = true
    options.onDone?.()
  }
  function run(to: number): void {
    cancelAnimationFrame(frame)
    window.clearTimeout(timer)
    const from = shown.value
    lastShown.set(key, to)
    if (motion.reduced) { shown.value = to; return }
    if (from === to || typeof requestAnimationFrame !== 'function') { shown.value = to; land(); return }
    const started = performance.now()
    const step = (now: number): void => {
      const progress = Math.min(1, (now - started) / duration)
      shown.value = Math.round(from + (to - from) * (1 - Math.pow(1 - progress, 3)))
      if (progress < 1) frame = requestAnimationFrame(step)
      else land()
    }
    frame = requestAnimationFrame(step)
  }
  onMounted(() => {
    const delay = options.delay ?? 0
    if (delay > 0 && !motion.reduced) timer = window.setTimeout(() => run(source()), delay)
    else run(source())
  })
  watch(source, run)
  onBeforeUnmount(() => { cancelAnimationFrame(frame); window.clearTimeout(timer) })
  return shown
}
