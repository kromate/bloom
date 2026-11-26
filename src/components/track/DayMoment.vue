<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import type { DailyGoal, StreakState } from '../../tracks/progress.js'
import type { SummaryPhrase } from '../../tracks/engine/lesson.js'
import CelebrationBurst from '../CelebrationBurst.vue'
import BloomIcon from '../home/BloomIcon.vue'
import GoalRing from '../home/GoalRing.vue'
import { useCountUp } from '../home/countUp.js'
import { motion } from '../../motion.js'
import { feedback } from '../../sound/sfx.js'
// The "today" moment after a lesson (research/bloom-gamification-2026-11-26/PLAN.md §2.2): the streak ticking on and
// the daily goal closing, tied to the words learned. Shown by TrackLesson only when one of them changed today; it
// handles Enter and Escape. Plain copy: no exclamation marks, and a lost streak is never mentioned.
const props = defineProps<{
  before: StreakState
  after: StreakState
  goalBefore: DailyGoal
  goalAfter: DailyGoal
  /** Today's words; up to three are listed. */
  words: SummaryPhrase[]
  /** Display name, e.g. "Yorùbá". */
  language: string
  /** This was the learner's first lesson ever. */
  firstEver: boolean
}>()
const emit = defineEmits<{ continue: [] }>()

const MILESTONES: readonly number[] = [3, 7, 14, 30, 50, 100, 365]
const MILESTONE_LINES: Readonly<Record<number, string>> = { 3: 'Three days. It’s becoming a habit.', 7: 'One week.', 14: 'Two weeks.', 30: 'A month.' }
const RING_MS = 800

const streakChanged = computed(() => !props.before.activeToday && props.after.activeToday)
const goalChanged = computed(() => !props.goalBefore.met && props.goalAfter.met)
/** Second lesson of the day: only the goal closed, so the flame block is left out. */
const goalOnly = computed(() => goalChanged.value && !streakChanged.value)
const days = computed(() => props.after.days)
const milestone = computed(() => !goalOnly.value && MILESTONES.includes(days.value))
const minutes = computed(() => Math.floor(props.goalAfter.seconds / 60))
const minutesText = computed(() => `${minutes.value} ${minutes.value === 1 ? 'minute' : 'minutes'} today.`)

const copy = computed<{ heading: string; line: string }>(() => {
  const n = days.value
  if (goalOnly.value) return { heading: 'Daily goal reached.', line: minutesText.value }
  if (n <= 1) return props.firstEver
    ? { heading: 'Day 1.', line: 'That’s the first one. Come back tomorrow for day 2.' }
    : { heading: 'Welcome back.', line: 'Day 1. Today counts.' }
  if (milestone.value) return { heading: `${n} days.`, line: MILESTONE_LINES[n] ?? `${n} days of ${props.language}.` }
  return { heading: `${n} days in a row.`, line: props.after.restedYesterday ? 'Your rest day kept it going.' : 'Today counts.' }
})
/** On an ordinary day the heading only repeats the number and its label, so it is there for screen readers only. */
const headingEchoes = computed(() => !goalOnly.value && !milestone.value && days.value > 1)
const unit = computed(() => (days.value === 1 ? 'day in a row' : 'days in a row'))
const restNote = computed(() => !goalOnly.value && (days.value === 1 || days.value === 3))
const learned = computed(() => props.words.slice(0, 3))

const shortDay = new Intl.DateTimeFormat('en-GB', { weekday: 'narrow' })
const longDay = new Intl.DateTimeFormat('en-GB', { weekday: 'long' })
const week = computed(() => props.after.week.map(entry => {
  const [year = 0, month = 1, date = 1] = entry.key.split('-').map(Number)
  const day = new Date(year, month - 1, date)
  const state = entry.active ? 'practised' : entry.rest ? 'rest day' : 'no lesson'
  return { ...entry, letter: shortDay.format(day), spoken: `${entry.today ? 'Today' : longDay.format(day)}, ${state}` }
}))

// ---- Timeline (from mount). Anything timed here jumps to its end state when motion is reduced. ----
const shownDays = useCountUp(`day-moment-${Date.now()}`, () => props.after.days, 600, { delay: 300, from: props.before.days })
const heading = ref<HTMLElement | null>(null)
const burstOn = ref(false)
const ringPercent = ref(Math.min(99, Math.max(0, props.goalBefore.percent)))
const ringClosed = ref(false)
const timers: number[] = []
let frame = 0
const later = (ms: number, run: () => void) => { timers.push(window.setTimeout(run, ms)) }

function closeRing(withSound: boolean): void {
  ringPercent.value = 100
  ringClosed.value = true
  if (withSound) feedback('goal')
}
/** The arc runs from the earlier percent to full over 800 ms (ease-out), then the tick pops and the goal sound plays. */
function sweepRing(): void {
  const from = ringPercent.value
  const started = performance.now()
  const step = (now: number): void => {
    const progress = Math.min(1, (now - started) / RING_MS)
    if (progress >= 1) { closeRing(true); return }
    ringPercent.value = Math.min(99.5, from + (100 - from) * (1 - Math.pow(1 - progress, 3)))
    frame = requestAnimationFrame(step)
  }
  frame = requestAnimationFrame(step)
}

onMounted(() => {
  void nextTick(() => heading.value?.focus())
  if (motion.reduced) {
    if (goalChanged.value) closeRing(false)
    feedback(goalOnly.value ? 'goal' : 'streak')
    return
  }
  if (!goalOnly.value) later(300, () => { feedback('streak'); if (milestone.value) burstOn.value = true })
  if (goalChanged.value) later(goalOnly.value ? 0 : 1500, sweepRing)
})
onBeforeUnmount(() => { for (const timer of timers) window.clearTimeout(timer); cancelAnimationFrame(frame) })

/** CSS start time for an entrance, in ms from mount. */
const at = (ms: number) => ({ '--at': `${ms}ms` })
const t = computed(() => (goalOnly.value
  ? { heading: 100, line: 170, rest: 0, words: 260, goal: 0 }
  : { heading: 1040, line: 1100, rest: 1170, words: 1240, goal: 1500 }))
</script>
<template>
  <section class="day-moment" aria-labelledby="dm-heading">
    <div class="dm-inner">
      <div v-if="goalOnly" class="goal-hero enter-pop">
        <GoalRing :percent="ringPercent" :size="120" :stroke="10" label="Daily goal reached">
          <span v-if="ringClosed" class="ring-tick"><BloomIcon name="check" /></span>
        </GoalRing>
      </div>
      <template v-else>
        <span class="flame">
          <CelebrationBurst v-if="milestone" :active="burstOn" :count="28" />
          <span class="flame-icon"><BloomIcon name="streak" /></span>
        </span>
        <p class="count enter" :style="at(300)" aria-hidden="true">
          <span class="num">{{ shownDays }}</span>
          <span class="unit">{{ unit }}</span>
        </p>
        <ol class="week" aria-label="The last 7 days">
          <li v-for="(day, index) in week" :key="day.key" :class="{ active: day.active, rest: day.rest, today: day.today }" :style="{ '--i': index }">
            <span class="sr-only">{{ day.spoken }}</span>
            <span class="dot" aria-hidden="true">
              <span v-if="day.today" class="today-fill"><BloomIcon name="check" /></span>
              <BloomIcon v-else-if="day.active" name="check" />
            </span>
            <span class="day-label" aria-hidden="true">{{ day.rest ? 'Rest' : day.letter }}</span>
          </li>
        </ol>
      </template>

      <h1 id="dm-heading" ref="heading" tabindex="-1" :class="headingEchoes ? 'sr-only' : 'heading enter'" :style="at(t.heading)">{{ copy.heading }}</h1>
      <p class="line enter" :style="at(t.line)">{{ copy.line }}</p>
      <p v-if="restNote" class="rest-note enter" :style="at(t.rest)"><span class="rest-ring" aria-hidden="true" />One rest day a week is built in.</p>

      <section v-if="learned.length" class="learned enter" :style="at(t.words)" aria-labelledby="dm-learned">
        <h2 id="dm-learned">Today you learned</h2>
        <ul>
          <li v-for="word in learned" :key="word.id"><span class="said">{{ word.text }}</span><span class="gloss">{{ word.gloss }}</span></li>
        </ul>
      </section>

      <div v-if="goalChanged && !goalOnly" class="goal-row enter" :style="at(t.goal)">
        <GoalRing :percent="ringPercent" :size="72" :stroke="7" label="Daily goal reached">
          <span v-if="ringClosed" class="ring-tick"><BloomIcon name="check" /></span>
        </GoalRing>
        <p><strong>Daily goal reached.</strong> {{ minutesText }}</p>
      </div>
    </div>
  </section>
  <footer class="dm-bar">
    <button type="button" class="btn leaf dm-go" @click="emit('continue')">Continue</button>
  </footer>
</template>
<style scoped>
/* A full field, like the summary hero: forest-deep with the marks (BRAND.md §10.1). It covers the lesson chrome. */
.day-moment{position:fixed;inset:0;z-index:40;overflow-y:auto;overscroll-behavior:contain;color:var(--on-deep);background:var(--forest-deep) var(--glyphs) 0 0/80px 40px}
.dm-inner{box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:var(--s-4);width:min(100% - 32px,520px);min-height:100%;margin:0 auto;padding:var(--s-7) 0 calc(112px + env(safe-area-inset-bottom));text-align:center}

/* Entrances: transform and opacity only; the global reduced-motion rule shows each at its end state. */
.enter{animation:rise 520ms var(--ease-out) var(--at,0ms) both}
.enter-pop{animation:pop 420ms var(--ease-out) both}

.flame{position:relative;display:grid;place-items:center;width:96px;height:96px}
.flame-icon{position:relative;z-index:1;display:grid;place-items:center;color:var(--ember);animation:tl-tick 420ms var(--ease-out) both}
.flame-icon :deep(svg){width:96px;height:96px}

.count{display:grid;justify-items:center;gap:2px;margin:calc(var(--s-2) * -1) 0 0}
.num{font:900 var(--t-display)/1 var(--font-display);letter-spacing:-.03em;font-variant-numeric:tabular-nums;color:var(--on-deep)}
.unit{font:800 var(--t-body-lg)/1.3 var(--font-display);color:var(--on-deep-2)}

.week{display:grid;grid-template-columns:repeat(7,40px);gap:6px;margin:var(--s-2) 0 0;padding:0;list-style:none}
.week li{display:grid;justify-items:center;gap:6px;animation:tl-tick 260ms var(--ease-out) both;animation-delay:calc(700ms + var(--i) * 45ms)}
.dot{position:relative;display:grid;place-items:center;width:32px;height:32px;border-radius:50%;box-shadow:inset 0 0 0 2px rgb(201 219 196 / .26);color:var(--forest-deep)}
.dot :deep(svg){width:18px;height:18px;stroke-width:2.8}
.active .dot{background:var(--leaf);box-shadow:none}
.rest .dot{box-shadow:inset 0 0 0 2px var(--on-deep-2)}
/* Today fills last, after the other six have popped in. */
.today .dot{background:transparent;box-shadow:inset 0 0 0 2px rgb(201 219 196 / .26)}
.today-fill{position:absolute;inset:0;display:grid;place-items:center;border-radius:50%;background:var(--leaf);animation:today-fill 260ms var(--ease-out) 1200ms both}
@keyframes today-fill{from{opacity:0;transform:scale(.8)}}
.day-label{font:700 var(--t-label)/1 var(--font-body);color:var(--on-deep-2)}
.rest .day-label{font-weight:600}
.today .day-label{color:var(--on-deep);font-weight:800}

.heading{margin:var(--s-2) 0 0;font:900 var(--t-hero)/1.05 var(--font-display);letter-spacing:-.025em;color:var(--on-deep)}
/* The heading only takes focus so screen readers start here; it is not a control, so it shows no ring. */
h1:focus,h1:focus-visible{outline:none}
.line{max-width:28rem;margin:0;font:700 var(--t-body-lg)/1.45 var(--font-body);color:var(--on-deep)}
.heading+.line{color:var(--on-deep-2);font-weight:600}
/* Tied to the "Rest" dots above: the same ring, small. */
.rest-note{display:inline-flex;align-items:center;gap:var(--s-2);margin:0;color:var(--on-deep-2);font:600 var(--t-small)/1.45 var(--font-body)}
.rest-ring{flex:none;width:12px;height:12px;border-radius:50%;box-shadow:inset 0 0 0 2px var(--on-deep-2)}

.learned{width:100%;margin-top:var(--s-2);text-align:left}
.learned h2{margin:0 0 var(--s-2);font:700 var(--t-label)/1.4 var(--font-body);color:var(--on-deep-2);text-align:center}
.learned ul{display:grid;margin:0;padding:0;list-style:none;border-radius:var(--r-lg);background:rgb(255 255 255 / .06);box-shadow:inset 0 0 0 1px rgb(201 219 196 / .16)}
.learned li{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:var(--s-1) var(--s-4);min-height:52px;padding:var(--s-3) var(--s-4)}
.learned li+li{box-shadow:inset 0 1px 0 rgb(201 219 196 / .16)}
.said{font:800 var(--t-body-lg)/1.3 var(--font-display);color:var(--on-deep);overflow-wrap:anywhere}
.gloss{color:var(--on-deep-2);overflow-wrap:anywhere}

.goal-row{display:flex;align-items:center;gap:var(--s-4);width:100%;box-sizing:border-box;padding:var(--s-3) var(--s-4);border-radius:var(--r-lg);background:rgb(255 255 255 / .06);box-shadow:inset 0 0 0 1px rgb(201 219 196 / .16);text-align:left}
.goal-row p{margin:0;color:var(--on-deep-2);font:600 var(--t-body)/1.45 var(--font-body)}
.goal-row strong{display:block;color:var(--on-deep);font:800 var(--t-body-lg)/1.3 var(--font-display)}
/* GoalRing on the forest field: a quiet track, a leaf arc, the arc is driven frame by frame (no CSS transition). */
.dm-inner :deep(.goal-ring .track.track){stroke:rgb(201 219 196 / .22)}
.dm-inner :deep(.goal-ring .fill.fill){stroke:var(--leaf);transition:none}
.ring-tick{display:grid;place-items:center;color:var(--leaf);animation:tl-tick 220ms var(--ease-out) both}
.ring-tick :deep(svg){width:30px;height:30px;stroke-width:2.8}
.goal-hero .ring-tick :deep(svg){width:48px;height:48px;stroke-width:2.6}

.dm-bar{position:fixed;left:0;right:0;bottom:0;z-index:41;display:flex;justify-content:center;padding:var(--s-4) var(--s-4) calc(var(--s-4) + env(safe-area-inset-bottom));background:var(--forest-deep);box-shadow:inset 0 1px 0 rgb(201 219 196 / .14)}
.dm-go{width:min(100%,520px);min-height:56px;font-size:1.1875rem}

@media (max-width:599px){
  .dm-inner{gap:var(--s-3);padding-top:var(--s-6)}
  .learned li{min-height:48px}
}
</style>
