<script setup lang="ts">
// Today's numbers, shown once per screen: three equal cells in the sidebar foot, or streak and XP in the phone top bar.
import { computed } from 'vue'
import { bloom } from '../../store.js'
import { dailyGoal, streak, totalXp } from '../../tracks/progress.js'
import BloomIcon from './BloomIcon.vue'
import GoalRing from './GoalRing.vue'
withDefaults(defineProps<{ variant?: 'sidebar' | 'bar' }>(), { variant: 'sidebar' })
const run = computed(() => streak(bloom.courses.value))
const xp = computed(() => totalXp(bloom.courses.value))
const goal = computed(() => dailyGoal(bloom.courses.value))
const minutesDone = computed(() => Math.floor(goal.value.seconds / 60))
const streakLabel = computed(() => run.value.days === 1 ? '1 day streak' : `${run.value.days} day streak`)
const streakTitle = computed(() => run.value.restedYesterday ? 'Yesterday was a rest day. Your streak is safe.' : streakLabel.value)
</script>
<template>
  <div v-if="variant === 'sidebar'" class="streak-chip streak-chip--sidebar" :class="{ lit: run.activeToday }">
    <p class="sc-cell" :title="streakTitle"><span class="sc-value"><BloomIcon class="sc-icon sc-flame" name="streak"/><strong>{{ run.days }}</strong></span><span class="sc-label">{{ run.days === 1 ? 'day' : 'days' }}<span class="sr-only"> streak</span></span></p>
    <p class="sc-cell" :title="`${xp} XP`"><span class="sc-value"><BloomIcon class="sc-icon sc-star" name="xp"/><strong>{{ xp }}</strong></span><span class="sc-label">XP</span></p>
    <p class="sc-cell" :title="`Today: ${minutesDone} of ${goal.goalMinutes} minutes`"><span class="sc-value"><GoalRing class="sc-ring" :percent="goal.percent" :size="18" :stroke="3" label=""/><strong>{{ minutesDone }}<span class="sc-of">/{{ goal.goalMinutes }}</span></strong></span><span class="sc-label">min<span class="sr-only"> today</span></span></p>
  </div>
  <p v-else class="streak-chip streak-chip--bar" :class="{ lit: run.activeToday }">
    <span class="sc-pair" :title="streakTitle"><BloomIcon class="sc-icon sc-flame" name="streak"/><strong>{{ run.days }}</strong><span class="sr-only"> {{ run.days === 1 ? 'day' : 'days' }} streak</span></span>
    <span class="sc-pair" :title="`${xp} XP`"><BloomIcon class="sc-icon sc-star" name="xp"/><strong>{{ xp }}</strong><span class="sc-unit">XP</span></span>
  </p>
</template>
<style scoped>
/* Always sits on the forest chrome (sidebar foot, phone top bar). */
.streak-chip{margin:0;color:var(--on-deep)}
.streak-chip--sidebar{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--s-1);min-width:0;padding:var(--s-3) var(--s-2);border-radius:var(--r-md);background:rgb(255 255 255 / .08);box-shadow:inset 0 0 0 1px rgb(201 219 196 / .18)}
.sc-cell{display:grid;gap:2px;min-width:0;margin:0;padding:0 var(--s-1)}
.sc-cell+.sc-cell{box-shadow:inset 1px 0 0 rgb(201 219 196 / .18)}
.sc-value{display:flex;align-items:center;gap:3px;min-width:0}
.sc-value strong,.sc-pair strong{font:800 1.125rem/1.2 var(--font-display);font-variant-numeric:tabular-nums;white-space:nowrap}
.sc-of{font-size:.8125rem;color:var(--on-deep-2)}
.sc-label{overflow:hidden;color:var(--on-deep-2);font-size:var(--t-label);font-weight:600;line-height:1.3;text-overflow:ellipsis}
.sc-icon{flex:none;width:16px;height:16px}
.sc-flame{color:var(--on-deep-2)}.lit .sc-flame{color:var(--ember)}
.sc-star{color:var(--sun)}
.sc-ring{flex:none}
.sc-ring :deep(.track){stroke:rgb(201 219 196 / .3)}.sc-ring :deep(.fill){stroke:var(--leaf)}
.streak-chip--bar{display:flex;align-items:center;gap:var(--s-4)}
.sc-pair{display:inline-flex;align-items:center;gap:var(--s-1)}
.sc-pair .sc-icon{width:20px;height:20px}
.sc-unit{color:var(--on-deep-2);font-size:var(--t-label);font-weight:600}
</style>
