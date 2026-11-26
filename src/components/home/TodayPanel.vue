<script setup lang="ts">
// Today at a glance on Home: the daily goal as a ring, the last seven days as they were (practised, rested, still to do), and XP.
import { computed } from 'vue'
import { bloom } from '../../store.js'
import { dailyGoal, streak, totalXp, xpToday } from '../../tracks/progress.js'
import BloomIcon from './BloomIcon.vue'
import GoalRing from './GoalRing.vue'
import { useCountUp } from './countUp.js'

const run = computed(() => streak(bloom.courses.value))
const goal = computed(() => dailyGoal(bloom.courses.value))
const xp = computed(() => totalXp(bloom.courses.value))
const earnedToday = computed(() => xpToday(bloom.courses.value))
const minutesDone = computed(() => Math.floor(goal.value.seconds / 60))
const minutesLeft = computed(() => Math.max(0, goal.value.goalMinutes - minutesDone.value))
const xpShown = useCountUp('home-xp', () => xp.value)
const streakShown = useCountUp('home-streak', () => run.value.days, 500)

const LETTERS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
const NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const days = computed(() => run.value.week.map(day => {
  const [year = 0, month = 1, date = 1] = day.key.split('-').map(Number)
  const weekday = new Date(year, month - 1, date).getDay()
  const state = day.active ? 'done' : day.rest ? 'rest' : day.today ? 'today' : 'empty'
  const said = day.active ? 'practised' : day.rest ? 'rest day' : day.today ? 'not done yet' : 'no practice'
  return { key: day.key, letter: LETTERS[weekday] ?? '', state, today: day.today, label: `${day.today ? 'Today' : NAMES[weekday] ?? ''}: ${said}` }
}))
const goalLine = computed(() => goal.value.met ? 'Done for today. Anything more is a bonus.' : minutesDone.value > 0 ? `${minutesLeft.value} more ${minutesLeft.value === 1 ? 'minute' : 'minutes'} to reach your goal.` : 'One lesson gets you most of the way.')
const streakLine = computed(() => {
  if (run.value.restedYesterday) return 'Yesterday was a rest day. Your streak is safe.'
  if (run.value.activeToday) return run.value.restDays.length ? 'Today counts. Your rest day kept the streak going.' : 'Today counts.'
  if (run.value.days > 0) return 'One lesson today keeps it going.'
  return 'Finish a lesson to start a streak.'
})
</script>
<template>
  <section class="today-panel" aria-labelledby="today-panel-title">
    <h2 id="today-panel-title" class="tp-title">Today</h2>
    <div class="tp-grid">
    <div class="tp-block tp-goal" :class="{ met: goal.met }">
      <GoalRing class="tp-ring pop" :percent="goal.percent" :size="104" :stroke="11" :label="`Daily goal: ${minutesDone} of ${goal.goalMinutes} minutes`"><BloomIcon v-if="goal.met" name="check"/><template v-else><strong>{{ minutesDone }}</strong><small>of {{ goal.goalMinutes }} min</small></template></GoalRing>
      <p class="tp-copy"><strong>Daily goal</strong><span>{{ goalLine }}</span></p>
    </div>
    <div class="tp-block tp-streak" :class="{ lit: run.activeToday }">
      <p class="tp-figure"><BloomIcon class="tp-flame" name="streak"/><strong>{{ streakShown }}</strong><span>day streak</span></p>
      <ol class="tp-week" aria-label="The last seven days">
        <li v-for="(day, position) in days" :key="day.key" :class="[`is-${day.state}`, { 'is-now': day.today }]" :style="{ '--i': position }" :aria-label="day.label">
          <span class="tp-dot" aria-hidden="true"><BloomIcon v-if="day.state === 'done'" name="check"/></span>
          <span class="tp-letter" aria-hidden="true">{{ day.letter }}</span>
        </li>
      </ol>
      <p class="tp-note">{{ streakLine }}</p>
    </div>
    <div class="tp-block tp-xp">
      <p class="tp-figure"><BloomIcon class="tp-star" name="xp"/><strong>{{ xpShown }}</strong><span>XP</span></p>
      <p class="tp-note">{{ earnedToday > 0 ? `${earnedToday} earned today.` : 'Every lesson you finish adds XP.' }}</p>
    </div>
    </div>
  </section>
</template>
<style scoped>
.today-panel{border-radius:var(--r-lg);background:var(--surface);box-shadow:inset 0 0 0 1px var(--line);container-type:inline-size}
.tp-grid{display:grid}
.tp-title{margin:0;padding:var(--s-5) var(--s-5) 0;font-size:var(--t-h3);line-height:1.25}
.tp-block{display:grid;gap:var(--s-3);min-width:0;padding:var(--s-5)}
.tp-block+.tp-block{box-shadow:inset 0 1px 0 var(--line)}
.tp-goal{grid-template-columns:auto minmax(0,1fr);align-items:center;gap:var(--s-4)}
.tp-ring :deep(.track){stroke:var(--forest-50)}
.tp-ring :deep(.goal-ring__inner){gap:2px}
.tp-ring strong{font:900 2rem/1 var(--font-display);letter-spacing:-.02em}
.tp-ring small{color:var(--ink-2);font:600 var(--t-legal)/1.2 var(--font-body)}
.tp-ring :deep(.goal-ring__inner svg){width:40px;height:40px;stroke-width:3;color:var(--success)}
.tp-copy{display:grid;gap:2px;margin:0}
.tp-copy strong{font:800 1.0625rem/1.3 var(--font-display)}
.tp-copy span,.tp-note{margin:0;color:var(--ink-2);font-size:var(--t-small);line-height:1.45}
.tp-figure{display:flex;align-items:baseline;gap:var(--s-2);margin:0}
.tp-figure strong{font:900 2rem/1 var(--font-display);letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.tp-figure span{color:var(--ink-2);font:700 1rem/1.2 var(--font-display)}
.tp-figure :deep(svg){align-self:center;width:28px;height:28px}
.tp-flame{color:var(--line-strong)}.lit .tp-flame{color:var(--ember)}
.tp-star{color:var(--sun-edge)}
/* Seven days as they were: practised, rested, still open */
.tp-week{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:var(--s-1);margin:0;padding:0;list-style:none}
.tp-week li{display:grid;justify-items:center;gap:var(--s-1);animation:pop 360ms var(--ease-out) both;animation-delay:calc(var(--i) * 45ms + 120ms)}
.tp-dot{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:var(--sunken);color:white}
.tp-dot :deep(svg){width:16px;height:16px;stroke-width:3.5}
.is-done .tp-dot{background:var(--forest)}
.is-rest .tp-dot{background:var(--sun-tint);box-shadow:inset 0 0 0 2px var(--sun-edge)}
.is-rest .tp-dot::after{content:"";width:10px;height:3px;border-radius:var(--r-pill);background:var(--sun-ink)}
.is-today .tp-dot{background:var(--surface);box-shadow:inset 0 0 0 2px var(--forest)}
.tp-letter{color:var(--ink-3);font:700 var(--t-legal)/1 var(--font-body)}
.is-now .tp-letter{color:var(--ink)}
/* Between phone and desktop the three blocks sit side by side */
@container (min-width:620px){
  .tp-grid{grid-template-columns:1.15fr 1.2fr .8fr}
  .tp-title{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)}
  .tp-block+.tp-block{box-shadow:inset 1px 0 0 var(--line)}
  .tp-block{align-content:center}
}
@container (max-width:300px){.tp-goal{grid-template-columns:minmax(0,1fr)}}
</style>
