<script setup lang="ts">
// /learn/:trackId — the week plan for one language: week tabs, seven days with their real words, and "you can say…".
import { computed, nextTick, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import CharacterDisc from '../components/CharacterDisc.vue'
import BloomIcon from '../components/home/BloomIcon.vue'
import WordChips from '../components/home/WordChips.vue'
import { dayKindLabel, dayPath, dayWords, leadCharacter, useTrackContents } from '../components/home/trackData.js'
import { bloom } from '../store.js'
import { characterById } from '../tracks/characters.js'
import { trackSummary } from '../tracks/registry.js'
import { WEEK_UNLOCK_DAYS, trackProgress, weekAccess, weekDoneCount, type WeekAccess } from '../tracks/progress.js'
import type { TrackDay, TrackWeek } from '../tracks/types.js'

const route = useRoute()
const trackId = computed(() => typeof route.params.trackId === 'string' ? route.params.trackId : '')
const summary = computed(() => trackSummary(trackId.value))
const { contents, errors } = useTrackContents(() => summary.value ? [summary.value.trackId] : [])
const content = computed(() => contents.value[trackId.value])
const course = computed(() => bloom.trackCourse(trackId.value))
const enrolled = computed(() => Boolean(course.value))
const progress = computed(() => content.value ? trackProgress(content.value, course.value) : null)
const selected = ref(0)
// On phones only the next day shows its outcome and words; the others open on request.
const openDays = ref<Set<string>>(new Set())
function toggleDay(id: string): void { const next = new Set(openDays.value); if (next.has(id)) next.delete(id); else next.add(id); openDays.value = next }
watch(progress, value => { if (value && !selected.value) selected.value = value.currentWeek }, { immediate: true })
const weeks = computed<TrackWeek[]>(() => content.value?.weeks ?? [])
const week = computed(() => weeks.value.find(item => item.number === selected.value) ?? weeks.value[0])
const access = (item: TrackWeek): WeekAccess => content.value && progress.value ? weekAccess(content.value, item.number, progress.value.completed, progress.value.startWeek) : { state: 'coming-soon' }
const weekAccessNow = computed<WeekAccess>(() => week.value ? access(week.value) : { state: 'coming-soon' })
const reviewPending = computed(() => !content.value || content.value.review !== 'native-reviewed')
const englishName = computed(() => summary.value && summary.value.name !== summary.value.displayName ? summary.value.name : '')

function scene(day: TrackDay): { text: string; people: string } | null {
  const dialogue = content.value?.dialogues.find(item => day.dialogueIds.includes(item.id))
  if (!dialogue) return null
  const people = [...new Set(dialogue.lines.map(line => line.speaker).filter(speaker => speaker !== 'learner'))].map(id => characterById(id)?.name).filter((value): value is string => Boolean(value))
  return { text: dialogue.scene, people: people.join(' and ') }
}
const nextDayNumber = computed(() => weeks.value.flatMap(item => item.days).find(day => day.id === progress.value?.nextDayId)?.day ?? 1)
const isDone = (day: TrackDay): boolean => Boolean(progress.value?.completed.has(day.id))
const isNext = (day: TrackDay): boolean => progress.value?.nextDayId === day.id
const lockedLine = (state: WeekAccess): string => state.state === 'locked' ? `Finish ${state.needed} days of Week ${state.previous} to open this week. ${Math.min(state.done, state.needed)} of ${state.needed} done.` : state.state === 'coming-soon' ? 'Being written. This week opens when its lessons are ready.' : ''

// Week tabs: arrow keys move between tabs (WAI-ARIA tabs pattern with automatic activation).
const tabRefs: HTMLButtonElement[] = []
function setTabRef(element: unknown, position: number): void { if (element instanceof HTMLButtonElement) tabRefs[position] = element }
function onTabKey(event: KeyboardEvent, position: number): void {
  const count = weeks.value.length
  if (!count) return
  let target = -1
  if (event.key === 'ArrowRight') target = (position + 1) % count
  else if (event.key === 'ArrowLeft') target = (position - 1 + count) % count
  else if (event.key === 'Home') target = 0
  else if (event.key === 'End') target = count - 1
  if (target < 0) return
  event.preventDefault()
  const next = weeks.value[target]
  if (next) { selected.value = next.number; void nextTick(() => tabRefs[target]?.focus()) }
}
</script>

<template>
  <section class="track-page">
    <RouterLink class="tp-back" to="/learn"><BloomIcon name="back"/> Learn</RouterLink>

    <section v-if="!summary" class="empty"><h1>We don’t teach that language yet.</h1><p>Pick one of Bloom’s languages to start.</p><RouterLink class="btn" to="/learn">Choose a language</RouterLink></section>

    <template v-else>
      <!-- The one feature panel on this page: the course header. -->
      <header class="track-head band on-dark" v-bind="{ 'data-lang': summary.trackId }">
        <div class="th-copy">
          <div class="th-title rise"><span class="th-badge" aria-hidden="true">{{ summary.code }}</span><h1>{{ summary.displayName }}</h1></div>
          <p class="th-pitch rise" style="--i:1">{{ summary.pitch }}</p>
          <p class="th-meta rise" style="--i:1"><template v-if="englishName">{{ englishName }} · </template>{{ summary.spokenIn }} · about {{ summary.speakers }} speakers</p>
          <p class="th-chips rise" style="--i:2">
            <span class="chip chip--ready">{{ summary.status }}</span>
            <span v-if="summary.audio" class="chip chip--neutral">AI voice</span><span v-else class="chip chip--pending">No audio yet</span>
            <span v-if="reviewPending" class="chip chip--pending">Speaker review pending</span>
            <span v-if="course?.track" class="chip chip--neutral">{{ course.track.goalMinutes }} min a day</span>
          </p>
          <RouterLink v-if="!enrolled" class="btn leaf th-cta rise" style="--i:3" :to="{ path: '/start', query: { lang: summary.trackId } }">Start {{ summary.displayName }} <BloomIcon name="arrow"/></RouterLink>
          <RouterLink v-else-if="progress?.nextDayId" class="btn leaf th-cta rise" style="--i:3" :to="dayPath(summary.trackId, progress.nextDayId)">Continue with Day {{ nextDayNumber }} <BloomIcon name="arrow"/></RouterLink>
        </div>
        <CharacterDisc class="th-disc pop" style="--i:2" :id="leadCharacter(summary.trackId)" :size="296" :lang="summary.trackId"/>
      </header>

      <div v-if="errors[summary.trackId]" class="error" role="alert">{{ errors[summary.trackId] }} Check your connection and reload.</div>
      <p v-else-if="!content" class="notice" role="status">Loading the week plan…</p>

      <div v-else-if="week" class="track-grid">
        <div class="track-main">
        <div class="week-tabs" role="tablist" aria-label="Weeks">
          <button v-for="(item, position) in weeks" :key="item.number" :ref="element => setTabRef(element, position)" type="button" role="tab" class="week-tab" :class="{ active: item.number === week.number, locked: access(item).state !== 'open' }" :id="`week-tab-${item.number}`" :aria-selected="item.number === week.number" :aria-controls="`week-panel-${item.number}`" :tabindex="item.number === week.number ? 0 : -1" @click="selected = item.number" @keydown="onTabKey($event, position)">
            <span>Week {{ item.number }}</span>
            <span v-if="access(item).state === 'open' && progress" class="wt-bar" aria-hidden="true"><i v-for="day in item.days" :key="day.id" :class="{ on: progress.completed.has(day.id) }"></i></span>
            <small v-if="access(item).state === 'open' && progress">{{ weekDoneCount(item, progress.completed) }} of {{ item.days.length }} done</small>
            <small v-else-if="access(item).state === 'locked'"><BloomIcon name="lock"/> Locked</small>
            <small v-else>Being written</small>
          </button>
        </div>

        <section :id="`week-panel-${week.number}`" class="week-panel" role="tabpanel" :aria-labelledby="`week-tab-${week.number}`">
          <header class="wp-head">
            <h2>{{ week.title }}</h2>
            <p>{{ week.outcome }}</p>
            <p v-if="weekAccessNow.state !== 'open'" class="wp-lock"><BloomIcon :name="weekAccessNow.state === 'locked' ? 'lock' : 'clock'"/> {{ lockedLine(weekAccessNow) }}</p>
          </header>

          <ol v-if="week.days.length" class="day-list">
            <li v-for="(day, position) in week.days" :key="day.id" class="day-row rise" :style="{ '--i': position }" :class="{ done: isDone(day), next: isNext(day), quiet: weekAccessNow.state !== 'open' }">
              <span class="dr-num" aria-hidden="true"><BloomIcon v-if="isDone(day)" name="check"/><template v-else>{{ day.day }}</template></span>
              <div class="dr-body">
                <div class="dr-head">
                  <div class="dr-title">
                    <p class="dr-meta">Day {{ day.day }} · {{ day.minutes }} min<span v-if="day.kind !== 'learn'" class="chip chip--neutral">{{ dayKindLabel(day.kind) }}</span><span v-if="isDone(day)" class="sr-only">, done</span><span v-if="isNext(day)" class="chip chip--next">Up next</span></p>
                    <h3>{{ day.title }}</h3>
                  </div>
                  <div class="dr-action">
                    <RouterLink v-if="weekAccessNow.state === 'open' && enrolled" class="btn small" :class="{ secondary: !isNext(day) }" :to="dayPath(summary.trackId, day.id)">{{ isDone(day) ? 'Practise again' : 'Start' }}<span class="sr-only"> Day {{ day.day }}: {{ day.title }}</span></RouterLink>
                    <span v-else-if="weekAccessNow.state !== 'open'" class="dr-locked" role="img" :aria-label="weekAccessNow.state === 'locked' ? 'Locked' : 'Being written'"><BloomIcon :name="weekAccessNow.state === 'locked' ? 'lock' : 'clock'"/></span>
                  </div>
                </div>
                <button v-if="!isNext(day)" type="button" class="dr-toggle" :aria-expanded="openDays.has(day.id)" :aria-controls="`day-detail-${day.id}`" @click="toggleDay(day.id)">{{ openDays.has(day.id) ? 'Hide the words' : 'Show the words' }}</button>
                <div :id="`day-detail-${day.id}`" class="dr-detail" :class="{ open: isNext(day) || openDays.has(day.id) }">
                  <p class="dr-outcome">{{ day.outcome }}</p>
                  <WordChips v-if="dayWords(content, day).length" :words="dayWords(content, day)" :compact-limit="4" :hint="false" :locale="content.locale"/>
                  <p v-if="scene(day)" class="dr-scene"><BloomIcon name="chat"/> <span>{{ scene(day)?.text }}<template v-if="scene(day)?.people"> With {{ scene(day)?.people }}.</template></span></p>
                </div>
              </div>
            </li>
          </ol>
          <p v-else class="wp-empty">The days for this week are being written. Here’s where it’s heading.</p>
        </section>
        </div>

        <aside class="track-rail">
          <section v-if="week.canSay.length" class="can-say" aria-labelledby="can-say-title">
            <h3 id="can-say-title">By the end of Week {{ week.number }} you can say</h3>
            <ul>
              <li v-for="(phrase, position) in week.canSay" :key="`${phrase.text}-${position}`">
                <strong :lang="content?.locale">{{ phrase.text }}</strong><span>{{ phrase.gloss }}</span>
              </li>
            </ul>
          </section>

        <div v-if="!enrolled" class="join-card"><p><strong>Ready to try Day 1?</strong> It takes about {{ week.days[0]?.minutes ?? 5 }} minutes.</p><RouterLink class="btn secondary" :to="{ path: '/start', query: { lang: summary.trackId } }">Start {{ summary.displayName }}</RouterLink></div>
        <p class="unlock-rule">Days are a sequence, not a calendar: do as many as you like in one sitting. Each new week opens once you’ve finished {{ WEEK_UNLOCK_DAYS }} days of the week before.</p>
        </aside>
      </div>
    </template>
  </section>
</template>

<style scoped>
.track-page{display:grid;gap:var(--s-5);container-type:inline-size}
.track-page>*{min-width:0}
.tp-back{display:inline-flex;align-items:center;gap:var(--s-2);justify-self:start;min-height:44px;margin:calc(-1 * var(--s-3)) 0 calc(-1 * var(--s-2));color:var(--forest);font:800 1rem/1.2 var(--font-display);text-decoration:none}.tp-back :deep(svg){width:20px;height:20px;transition:transform var(--dur-ui) var(--ease-out)}
@media (hover:hover) and (pointer:fine){.tp-back:hover :deep(svg){transform:translateX(-3px)}}
/* Header: the forest band with the language's own colour on its name, badge and character */
.track-head{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:var(--s-5);padding:clamp(24px,4.4cqi,56px)}
.th-copy{min-width:0}
.th-title{display:flex;align-items:center;gap:var(--s-4);margin-bottom:var(--s-4)}
.th-title h1{margin:0;font-size:clamp(2.25rem,1.4rem + 3.4cqi,4rem);line-height:1;overflow-wrap:anywhere}
.th-badge{display:grid;place-items:center;flex:none;width:64px;height:64px;border-radius:var(--r-md);background:var(--lang-glow);color:var(--forest-night);font:900 1.5rem/1 var(--font-display)}
.th-pitch{max-width:38rem;margin:0 0 var(--s-2);color:var(--on-deep);font-size:clamp(1.0625rem,.95rem + .5cqi,1.25rem);line-height:1.5}
.th-meta{margin:0;color:var(--on-deep-2);font-size:.9375rem}
.th-chips{display:flex;flex-wrap:wrap;gap:var(--s-2);margin:var(--s-4) 0 0}
.th-cta{min-height:60px;margin-top:var(--s-5);padding-inline:var(--s-6);font-size:1.1875rem}
.th-disc{--disc:clamp(132px,24cqi,264px)!important;align-self:end;margin-bottom:calc(-1 * clamp(24px,4.4cqi,56px) - 20px);background:var(--lang-glow);box-shadow:none}
/* Status chips (BRAND §12) */
.chip{display:inline-flex;align-items:center;gap:6px;min-height:24px;padding:2px 10px;border-radius:var(--r-pill);background:var(--sunken);color:var(--ink-2);font-size:var(--t-label);font-weight:600;line-height:1.4;white-space:nowrap}
.chip::before{content:"";width:8px;height:8px;flex:none;border-radius:50%;background:currentColor}
.chip--ready{background:var(--success-tint);color:var(--success-ink)}
.chip--pending{background:var(--sun-tint);color:var(--sun-ink)}
.chip--pending::before{background:transparent;box-shadow:inset 0 0 0 2px currentColor}
.track-head .chip{min-height:28px;padding:3px 12px;background:rgb(255 255 255 / .12);color:var(--on-deep)}
.track-head .chip--ready::before{background:var(--leaf)}
.track-head .chip--pending::before{box-shadow:inset 0 0 0 2px var(--sun)}
.chip--next{background:var(--sun);color:var(--sun-ink)}
/* The plan on the left; what the week adds up to stays in view on the right */
.track-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--s-5)}
.track-main,.track-rail{display:grid;gap:var(--s-5);min-width:0;align-content:start}
.track-main>*,.track-rail>*{min-width:0}
@container (min-width:1040px){
  .track-grid{grid-template-columns:minmax(0,1fr) var(--rail);gap:var(--s-6);align-items:start}
  .track-rail{position:sticky;top:var(--s-5)}
}
/* Week tabs: one selected style, white with a forest inset on a sunken rail */
.week-tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--s-1);padding:var(--s-1);border-radius:var(--r-lg);background:var(--sunken)}
.week-tab{display:grid;justify-items:center;align-content:center;gap:var(--s-1);min-height:72px;padding:var(--s-2) var(--s-1);border:0;border-radius:calc(var(--r-lg) - var(--s-1));background:transparent;color:var(--ink-2);transition:background-color var(--dur-ui) ease,transform var(--dur-press) var(--ease-out)}
.week-tab:active{transform:scale(.97)}
.week-tab span:first-child{font:800 1.125rem/1.2 var(--font-display)}
.week-tab small{display:inline-flex;align-items:center;gap:var(--s-1);font-size:var(--t-label);font-weight:600;white-space:nowrap}.week-tab small :deep(svg){width:14px;height:14px}
.wt-bar{order:3;display:grid;grid-template-columns:repeat(7,1fr);gap:3px;width:min(112px,70%)}
.wt-bar i{height:5px;border-radius:var(--r-pill);background:var(--line)}
.wt-bar i.on{background:var(--forest)}
.week-tab.active{background:var(--surface);color:var(--ink);box-shadow:inset 0 0 0 2px var(--forest),var(--edge-sm) var(--forest-100)}
@media (hover:hover) and (pointer:fine){.week-tab:not(.active):hover{background:color-mix(in srgb,var(--surface) 60%,transparent);color:var(--ink)}}
.week-panel{display:grid;gap:var(--s-5)}
.wp-head h2{margin:0 0 var(--s-2);font-size:clamp(1.5rem,1.2rem + 1.2cqi,2.125rem);line-height:1.15}.wp-head p{max-width:42rem;margin:0;color:var(--ink-2);font-size:var(--t-body-lg)}
.wp-lock{display:flex;align-items:center;gap:var(--s-2);max-width:none!important;margin-top:var(--s-3)!important;padding:var(--s-3) var(--s-4);border-radius:var(--r-md);background:var(--sunken);color:var(--ink)!important;font-weight:600;font-size:var(--t-small)!important}.wp-lock :deep(svg){width:20px;height:20px;flex:none}
/* Days */
.day-list{display:grid;gap:var(--s-3);margin:0;padding:0;list-style:none}
.day-row{position:relative;display:grid;grid-template-columns:52px minmax(0,1fr);gap:var(--s-4);align-items:start;padding:var(--s-5);border-radius:var(--r-lg);background:var(--surface);box-shadow:inset 0 0 0 1px var(--line)}
.day-row.next{background:var(--sun-tint);box-shadow:inset 0 0 0 2px var(--sun-edge),var(--edge) var(--sun-edge)}
.day-row.quiet{background:var(--sunken)}
.dr-num{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:var(--surface);color:var(--ink-2);font:800 1.25rem/1 var(--font-display);box-shadow:inset 0 0 0 2px var(--line-strong)}
.dr-num :deep(svg){width:24px;height:24px;stroke-width:3}
.done .dr-num{background:var(--forest);color:white;box-shadow:var(--edge-sm) var(--forest-deep)}
.next .dr-num{background:var(--sun);color:var(--sun-ink);box-shadow:var(--edge-sm) var(--sun-edge)}
.dr-body{min-width:0}
.dr-head{display:flex;align-items:flex-start;justify-content:space-between;gap:var(--s-4)}
.dr-title{min-width:0}
.dr-meta{display:flex;flex-wrap:wrap;align-items:center;gap:var(--s-1) var(--s-2);margin:0 0 var(--s-1);color:var(--ink-2);font-size:var(--t-label);font-weight:600}
.dr-body h3{margin:0;font-size:1.375rem;overflow-wrap:anywhere}
.dr-outcome{max-width:40rem;margin:var(--s-2) 0 var(--s-3);color:var(--ink-2);font-size:.9375rem}
.dr-scene{display:flex;align-items:flex-start;gap:var(--s-2);margin:var(--s-3) 0 0;color:var(--ink-2);font-size:var(--t-small)}.dr-scene :deep(svg){width:20px;height:20px;flex:none;color:var(--ink-3)}
.dr-action{flex:none}
.next .dr-action .btn{min-height:52px;padding-inline:var(--s-5);font-size:1.0625rem}
.dr-toggle{display:none;min-height:44px;margin-top:var(--s-1);padding:0;border:0;background:transparent;color:var(--forest);font-size:var(--t-small);font-weight:600;text-decoration:underline;text-underline-offset:4px}
.dr-locked{display:grid;place-items:center;width:44px;height:44px;color:var(--ink-3)}.dr-locked :deep(svg){width:20px;height:20px}
/* End of week: what you can say, in the language's colour */
.can-say{padding:var(--s-5);border-radius:var(--r-lg);background:var(--surface);box-shadow:inset 0 0 0 1px var(--line)}
.can-say h3{margin:0 0 var(--s-2)}
.can-say ul{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 var(--s-5);margin:0;padding:0;list-style:none}
.can-say li{display:grid;gap:2px;min-width:0;padding:var(--s-3) 0}
.can-say strong{font:800 1.125rem/1.3 var(--font-display);overflow-wrap:anywhere}.can-say li>span{color:var(--ink-2);font-size:var(--t-small)}
@container (min-width:1040px){.can-say ul{grid-template-columns:minmax(0,1fr)}.can-say li+li{box-shadow:inset 0 1px 0 var(--line)}}
.wp-empty{margin:0;padding:var(--s-5);border-radius:var(--r-lg);background:var(--sunken);color:var(--ink-2)}
.join-card{display:grid;gap:var(--s-4);padding:var(--s-5);border-radius:var(--r-lg);background:var(--forest-50)}.join-card p{margin:0}
.unlock-rule{max-width:40rem;margin:0;color:var(--ink-3);font-size:var(--t-small)}
@media (max-width:900px){.can-say ul{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:700px){
  .track-page,.week-panel,.track-grid,.track-main,.track-rail{gap:var(--s-4)}
  .day-list{gap:var(--s-2)}
  .track-head{grid-template-columns:minmax(0,1fr)}
  .th-disc{position:absolute;top:var(--s-4);right:var(--s-4);margin:0;--disc:72px!important}
  .th-title{min-height:56px;padding-right:80px}
  .th-badge{width:44px;height:44px;border-radius:var(--r-sm);font-size:1rem}
  .th-cta{width:100%}
  .week-tab{min-height:64px;padding:var(--s-2) 0}.week-tab span:first-child{font-size:.9375rem}.week-tab small{white-space:normal;text-align:center;line-height:1.25}
  .day-row{grid-template-columns:36px minmax(0,1fr);padding:var(--s-4);gap:var(--s-3)}
  .dr-num{width:36px;height:36px;font-size:1rem}.dr-num :deep(svg){width:18px;height:18px}
  .dr-body h3{font-size:1.1875rem}
  .dr-head{gap:var(--s-3)}
  .can-say{padding:var(--s-4)}
  .can-say ul{grid-template-columns:repeat(2,minmax(0,1fr));gap:0 var(--s-3)}
  .dr-toggle{display:inline-flex;align-items:center}
  .dr-detail:not(.open){display:none}
  .dr-detail .dr-outcome{margin-top:var(--s-1)}
}
</style>
