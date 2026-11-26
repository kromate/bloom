<script setup lang="ts">
// Seven days of one week on one joined path, each a link into that day's lesson, with a tick on the days already done.
import BloomIcon from './BloomIcon.vue'
interface StripDay { id: string; day: number; title: string; kind: string }
const props = defineProps<{ trackId: string; days: ReadonlyArray<StripDay>; completed: ReadonlySet<string>; nextDayId: string | null; locked?: boolean }>()
const classes = (day: StripDay) => ({ done: props.completed.has(day.id), next: day.id === props.nextDayId })
const label = (day: StripDay): string => `Day ${day.day}: ${day.title}${props.completed.has(day.id) ? ', done' : day.id === props.nextDayId ? ', up next' : ''}`
const short = (day: StripDay): string => day.kind === 'review' ? 'Review' : day.kind === 'conversation' ? 'Chat' : `Day ${day.day}`
</script>
<template>
  <ol class="week-strip">
    <li v-for="(day, position) in days" :key="day.id" :class="classes(day)" :style="{ '--i': position }">
      <RouterLink v-if="!locked" class="ws-day" :to="`/learn/${encodeURIComponent(trackId)}/${encodeURIComponent(day.id)}`" :aria-label="label(day)" :aria-current="day.id === nextDayId ? 'step' : undefined">
        <span class="ws-dot"><BloomIcon v-if="completed.has(day.id)" name="check"/><template v-else>{{ day.day }}</template></span>
        <span class="ws-label">{{ short(day) }}</span>
      </RouterLink>
      <span v-else class="ws-day" :aria-label="label(day)">
        <span class="ws-dot"><BloomIcon v-if="completed.has(day.id)" name="check"/><template v-else>{{ day.day }}</template></span>
        <span class="ws-label">{{ short(day) }}</span>
      </span>
    </li>
  </ol>
</template>
<style scoped>
.week-strip{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));margin:0;padding:0;list-style:none;container-type:inline-size;--dot:40px}
.week-strip li{position:relative;min-width:0}
/* The joining line: from each dot's centre to the next one's. Finished stretches fill in, one after another. */
.week-strip li:not(:last-child)::before,.week-strip li.done:not(:last-child)::after{content:"";position:absolute;z-index:0;top:calc(var(--s-1) + var(--dot) / 2 - 2px);left:50%;width:100%;height:4px;border-radius:var(--r-pill);background:var(--line)}
.week-strip li.done:not(:last-child)::after{background:var(--forest);transform-origin:left center;animation:ws-fill 380ms var(--ease-out) both;animation-delay:calc(var(--i) * 110ms + 200ms)}
@keyframes ws-fill{from{transform:scaleX(0)}}
.ws-day{position:relative;z-index:1;display:grid;justify-items:center;gap:var(--s-2);min-height:72px;padding:var(--s-1) 0;border-radius:var(--r-md);color:var(--ink);text-decoration:none}
.ws-dot{position:relative;display:grid;place-items:center;width:var(--dot);height:var(--dot);border-radius:50%;background:var(--surface);color:var(--ink-2);font:800 1rem/1 var(--font-display);font-variant-numeric:tabular-nums;box-shadow:inset 0 0 0 2px var(--line-strong);transition:transform var(--dur-press) var(--ease-out),box-shadow var(--dur-press) var(--ease-out)}
.ws-dot :deep(svg){width:20px;height:20px;stroke-width:3}
.ws-label{color:var(--ink-3);font-size:var(--t-label);font-weight:600;line-height:1.3;white-space:nowrap}
.done .ws-dot{background:var(--forest);color:white;box-shadow:var(--edge-sm) var(--forest-deep)}
.next .ws-dot{background:var(--sun);color:var(--sun-ink);box-shadow:var(--edge-sm) var(--sun-edge)}
/* Up next: a ring breathes out from the dot three times, then rests */
.next .ws-dot::before{content:"";position:absolute;inset:-6px;border-radius:50%;box-shadow:0 0 0 3px var(--sun);opacity:0;animation:ws-ring 1600ms var(--ease-out) 700ms 3}
@keyframes ws-ring{0%{opacity:.9;transform:scale(.82)}100%{opacity:0;transform:scale(1.28)}}
.next .ws-label{color:var(--ink);font-weight:700}
a.ws-day:active .ws-dot{transform:translateY(2px)}
@media (hover:hover) and (pointer:fine){li:not(.done):not(.next) a.ws-day:hover .ws-dot{background:var(--sunken)}a.ws-day:hover .ws-label{color:var(--ink)}}
@container (min-width:560px){.week-strip li{--dot:52px}.ws-dot{font-size:1.25rem}.ws-dot :deep(svg){width:24px;height:24px}.ws-label{font-size:var(--t-small)}}
@container (max-width:300px){.week-strip li{--dot:34px}}
</style>
