<script setup lang="ts">
// One language (BRAND §12 language card): one you are learning, with its next day, or one you could add. The whole card is the link.
import { computed } from 'vue'
import type { Course } from '../../domain.js'
import type { TrackSummary } from '../../tracks/registry.js'
import type { TrackContent } from '../../tracks/types.js'
import { trackProgress, weekDoneCount } from '../../tracks/progress.js'
import CharacterDisc from '../CharacterDisc.vue'
import BloomIcon from './BloomIcon.vue'
import { findDay, leadCharacter } from './trackData.js'
const props = withDefaults(defineProps<{ summary: TrackSummary; content?: TrackContent | null; course?: Course | null; mode?: 'enrolled' | 'add'; layout?: 'tile' | 'row' }>(), { content: null, course: null, mode: 'add', layout: 'tile' })
const progress = computed(() => props.content && props.course ? trackProgress(props.content, props.course) : null)
const next = computed(() => props.content && progress.value ? findDay(props.content, progress.value.nextDayId) : null)
const week = computed(() => props.content && progress.value ? props.content.weeks.find(item => item.number === progress.value?.currentWeek) : undefined)
const to = computed(() => props.mode === 'add' ? { path: '/start', query: { lang: props.summary.trackId } } : { path: `/learn/${encodeURIComponent(props.summary.trackId)}` })
const subline = computed(() => `${props.summary.name !== props.summary.displayName ? `${props.summary.name} · ` : ''}${props.summary.speakers} speakers`)
</script>
<template>
  <RouterLink class="language-card" :class="[`language-card--${mode}`, `language-card--${layout}`]" v-bind="{ 'data-lang': summary.trackId }" :to="to">
    <span class="lc-top"><span class="lc-name"><strong>{{ summary.displayName }}</strong><small>{{ subline }}</small></span><CharacterDisc class="lc-disc" :id="leadCharacter(summary.trackId)" :size="64" :lang="summary.trackId"/></span>
    <template v-if="mode === 'enrolled'">
      <span v-if="next" class="lc-next"><small>Week {{ next.week.number }}, Day {{ next.day.day }}</small>{{ next.day.title }}</span>
      <span v-else-if="content" class="lc-next"><small>Every open day done</small>Practise any day again</span>
      <span v-else class="lc-next lc-loading">Loading your plan…</span>
      <span v-if="week && progress" class="lc-bar" role="img" :aria-label="`${weekDoneCount(week, progress.completed)} of ${week.days.length} days done this week`"><i v-for="day in week.days" :key="day.id" :class="{ on: progress.completed.has(day.id) }"></i></span>
      <span class="lc-go">Open the week plan <BloomIcon name="arrow"/></span>
    </template>
    <template v-else>
      <span class="lc-pitch">{{ summary.pitch }}</span>
      <span class="lc-chips"><span class="lc-chip lc-chip--ready">{{ summary.status }}</span><span v-if="!summary.audio" class="lc-chip lc-chip--pending">No audio yet</span></span>
      <span class="lc-go">Start {{ summary.displayName }} <BloomIcon name="arrow"/></span>
    </template>
  </RouterLink>
</template>
<style scoped>
.language-card{position:relative;display:flex;flex-direction:column;gap:var(--s-3);height:100%;padding:calc(16px + var(--s-5)) var(--s-5) var(--s-5);border-radius:var(--r-lg);background:var(--lang-tint);color:var(--ink);text-decoration:none;overflow:hidden;box-shadow:inset 0 0 0 1px var(--lang-edge),var(--edge) var(--lang-edge);transition:transform var(--dur-press) var(--ease-out),box-shadow var(--dur-press) var(--ease-out),background-color var(--dur-ui) ease}
.language-card::before{content:"";position:absolute;inset:0 0 auto 0;height:16px;background-color:var(--lang);background-image:var(--band);background-size:48px 16px}
.language-card:active{transform:translateY(3px);box-shadow:inset 0 0 0 1px var(--lang-edge),0 1px 0 var(--lang-edge)}
.lc-top{display:flex;align-items:center;justify-content:space-between;gap:var(--s-3);min-width:0}
.lc-name{display:grid;gap:2px;min-width:0}
.lc-name strong{color:var(--lang);font:900 1.625rem/1.15 var(--font-display);letter-spacing:-.02em;overflow-wrap:anywhere}
.lc-name small{color:var(--ink-2);font-size:var(--t-label);font-weight:600}
.lc-disc{background:var(--lang-glow);box-shadow:none;transition:transform var(--dur-ui) var(--ease-out)}
.lc-pitch{color:var(--ink);font-size:.9375rem;line-height:1.5}
.lc-chips{display:flex;flex-wrap:wrap;gap:var(--s-2)}
.lc-chip{display:inline-flex;align-items:center;gap:6px;min-height:24px;padding:2px 10px;border-radius:var(--r-pill);background:color-mix(in srgb,white 80%,transparent);color:var(--lang);font-size:var(--t-label);font-weight:600;line-height:1.4}
.lc-chip::before{content:"";width:8px;height:8px;flex:none;border-radius:50%;background:currentColor}
.lc-chip--pending{background:var(--sun-tint);color:var(--sun-ink)}
.lc-chip--pending::before{background:transparent;box-shadow:inset 0 0 0 2px currentColor}
.lc-next{display:grid;gap:2px;font:800 1.125rem/1.3 var(--font-display)}
.lc-next small{color:var(--lang);font:600 var(--t-label)/1.4 var(--font-body)}
.lc-loading{color:var(--ink-2);font-weight:600}
.lc-bar{display:grid;grid-template-columns:repeat(7,1fr);gap:var(--s-1)}
.lc-bar i{height:8px;border-radius:var(--r-pill);background:color-mix(in srgb,white 85%,transparent);box-shadow:inset 0 0 0 1px var(--lang-edge)}
.lc-bar i.on{background:var(--lang);box-shadow:none}
.lc-go{display:inline-flex;align-items:center;gap:var(--s-2);margin-top:auto;padding-top:var(--s-2);color:var(--lang);font:800 1rem/1.2 var(--font-display)}
.lc-go :deep(svg){width:20px;height:20px;transition:transform var(--dur-ui) var(--ease-out)}
@media (hover:hover) and (pointer:fine){
  .language-card:hover{background:color-mix(in srgb,var(--lang-tint) 78%,var(--lang-edge))}
  .language-card:hover .lc-go :deep(svg){transform:translateX(4px)}
  .language-card:hover .lc-disc{transform:translateY(-3px) scale(1.04)}
}
/* One language you're also learning, as a single row on a wide window */
@media (min-width:1000px){
  .language-card--row{flex-direction:row;align-items:center;gap:var(--s-5)}
  .language-card--row .lc-top{flex:0 1 auto;flex-direction:row-reverse;justify-content:flex-end;gap:var(--s-4)}
  .language-card--row .lc-next{flex:1 1 0;min-width:0}
  .language-card--row .lc-bar{flex:0 0 clamp(120px,18%,200px)}
  .language-card--row .lc-go{flex:none;margin:0;padding:0}
}
@media (max-width:700px){.language-card{padding:calc(16px + var(--s-4)) var(--s-4) var(--s-4)}.lc-name strong{font-size:1.375rem}}
</style>
