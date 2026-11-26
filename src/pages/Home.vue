<script setup lang="ts">
// Learner home (/learn): greeting, today's lesson as the one feature panel, this week's days, other languages,
// and a Today rail (daily goal ring, the last seven days, XP) beside them on a wide window.
import { computed, watch } from 'vue'
import CharacterDisc from '../components/CharacterDisc.vue'
import BloomIcon from '../components/home/BloomIcon.vue'
import LanguageCard from '../components/home/LanguageCard.vue'
import TodayPanel from '../components/home/TodayPanel.vue'
import WeekStrip from '../components/home/WeekStrip.vue'
import WordChips from '../components/home/WordChips.vue'
import { firstName, greeting } from '../components/home/learner.js'
import { dayKindLabel, dayPath, dayWords, findDay, leadCharacter, useTrackContents } from '../components/home/trackData.js'
import { bloom } from '../store.js'
import { TRACKS, loadAudio, trackSummary } from '../tracks/registry.js'
import { dailyGoal, lastActivity, streak, trackProgress, weekDoneCount } from '../tracks/progress.js'

const enrolled = computed(() => [...bloom.trackCourses()].sort((a, b) => lastActivity(b) - lastActivity(a)).filter(course => course.track && trackSummary(course.track.trackId)))
const { contents, errors } = useTrackContents(() => enrolled.value.map(course => course.track?.trackId || '').filter(Boolean))
const currentCourse = computed(() => enrolled.value[0])
const currentId = computed(() => currentCourse.value?.track?.trackId || '')
const currentSummary = computed(() => trackSummary(currentId.value))
const currentContent = computed(() => contents.value[currentId.value])
const progress = computed(() => currentContent.value && currentCourse.value ? trackProgress(currentContent.value, currentCourse.value) : null)
const next = computed(() => findDay(currentContent.value, progress.value?.nextDayId))
// Get the next lesson ready while the learner looks at Home: its screen code and its audio, in idle time.
const warmed = new Set<string>()
function whenIdle(task: () => void): void {
  const idle = (window as Window & { requestIdleCallback?: (callback: () => void) => number }).requestIdleCallback
  if (idle) idle(task); else window.setTimeout(task, 1200)
}
watch(() => [currentSummary.value?.trackId, next.value?.week.number] as const, ([trackId, week]) => {
  if (!trackId || !week || warmed.has(`${trackId}:${week}`)) return
  warmed.add(`${trackId}:${week}`)
  whenIdle(() => {
    void import('./TrackLesson.vue').catch(() => undefined)
    void loadAudio(trackId, week).then(manifest => { if (manifest.src) void fetch(manifest.src, { credentials: 'same-origin', priority: 'low' } as RequestInit).catch(() => undefined) })
  })
}, { immediate: true })
const nextWords = computed(() => dayWords(currentContent.value, next.value?.day))
const week = computed(() => currentContent.value?.weeks.find(item => item.number === progress.value?.currentWeek))
const others = computed(() => enrolled.value.slice(1).flatMap(course => { const summary = course.track ? trackSummary(course.track.trackId) : undefined; return summary ? [{ course, summary }] : [] }))
const enrolledIds = computed(() => new Set(enrolled.value.map(course => course.track?.trackId)))
const addable = computed(() => TRACKS.filter(track => !enrolledIds.value.has(track.trackId)))

const run = computed(() => streak(bloom.courses.value))
const goal = computed(() => dailyGoal(bloom.courses.value))
const name = computed(() => firstName())
const hello = computed(() => `${greeting()}${name.value ? `, ${name.value}` : ''}.`)
const subline = computed(() => {
  if (goal.value.met) return 'Today’s goal is done. Anything more is a bonus.'
  if (run.value.activeToday) return 'You’ve practised today. Keep going while the words are fresh.'
  if (run.value.restedYesterday) return 'Yesterday was a rest day, so your streak is safe. One lesson keeps it growing.'
  if (run.value.days > 0) return `Your ${run.value.days}-day streak is waiting for today’s lesson.`
  return 'A few minutes today is all it takes.'
})
const weekDone = computed(() => week.value && progress.value ? weekDoneCount(week.value, progress.value.completed) : 0)
</script>

<template>
  <section class="learn-home">
    <!-- First visit: the page is a language picker. -->
    <template v-if="!enrolled.length">
      <header class="picker-band band on-dark">
        <div class="picker-band__copy"><h1 class="rise">Which language will you learn?</h1><p class="rise" style="--i:1">Short daily lessons with real words, real voices and a plan for every week. Pick one and Day 1 opens. You can add more later.</p></div>
        <CharacterDisc class="home-pip pop" style="--i:2" id="pip" :size="132"/>
      </header>
      <ul class="language-grid language-grid--all" aria-label="Languages">
        <li v-for="(track, position) in TRACKS" :key="track.trackId" class="rise" :style="{ '--i': position + 2 }"><LanguageCard :summary="track" mode="add"/></li>
      </ul>
      <p class="picker-foot"><RouterLink to="/explore">Or explore other courses <span aria-hidden="true">→</span></RouterLink></p>
    </template>

    <template v-else>
      <header class="home-head rise">
        <h1>{{ hello }}</h1><p>{{ subline }}</p>
      </header>

      <div class="home-grid">
        <div class="home-main">
          <!-- The one feature panel: today's lesson on the forest band, with the language's lead character. -->
          <section v-if="currentSummary" class="today-lesson band on-dark" v-bind="{ 'data-lang': currentSummary.trackId }" aria-labelledby="continue-title">
            <div class="tl-copy">
              <p class="tl-meta rise"><span class="tl-lang"><span class="tl-badge" aria-hidden="true">{{ currentSummary.code }}</span>{{ currentSummary.displayName }}</span><template v-if="next"><span>Week {{ next.week.number }}, Day {{ next.day.day }} · {{ next.day.minutes }} min</span><span v-if="next.day.kind !== 'learn'" class="tl-kind">{{ dayKindLabel(next.day.kind) }}</span></template></p>
              <template v-if="next">
                <h2 id="continue-title" class="rise" style="--i:1">{{ next.day.title }}</h2>
                <p class="tl-outcome rise" style="--i:2">{{ next.day.outcome }}</p>
                <div v-if="nextWords.length" class="tl-words rise" style="--i:3"><p class="tl-words__label">{{ next.day.newItemIds.length ? 'Words you’ll learn' : 'What you’ll practise' }}</p><WordChips :words="nextWords" :limit="8" :compact-limit="4" :locale="currentContent?.locale" tone="deep"/></div>
                <div class="tl-actions rise" style="--i:4"><RouterLink class="btn leaf tl-start" :to="dayPath(currentSummary.trackId, next.day.id)">{{ progress?.completed.size ? `Start Day ${next.day.day}` : 'Start Day 1' }} <BloomIcon name="arrow"/></RouterLink><RouterLink class="btn on-dark tl-plan" :to="`/learn/${encodeURIComponent(currentSummary.trackId)}`">See the week plan</RouterLink></div>
              </template>
              <template v-else-if="currentContent">
                <h2 id="continue-title" class="rise" style="--i:1">Every open day is done.</h2>
                <p class="tl-outcome rise" style="--i:2">Practise any day again to keep the words fresh. New weeks appear in your plan as they’re ready.</p>
                <div class="tl-actions rise" style="--i:3"><RouterLink class="btn leaf tl-start" :to="`/learn/${encodeURIComponent(currentSummary.trackId)}`">Open the week plan <BloomIcon name="arrow"/></RouterLink></div>
              </template>
              <template v-else-if="errors[currentSummary.trackId]">
                <h2 id="continue-title">{{ currentSummary.displayName }} didn’t load.</h2>
                <p class="tl-outcome">{{ errors[currentSummary.trackId] }} Check your connection and reload.</p>
              </template>
              <template v-else>
                <h2 id="continue-title" class="tl-skeleton">Getting today’s lesson ready…</h2>
                <p class="tl-outcome tl-skeleton-line" aria-hidden="true"></p>
              </template>
            </div>
            <CharacterDisc class="tl-disc pop" style="--i:2" :id="leadCharacter(currentSummary.trackId)" :size="296" :lang="currentSummary.trackId" :mood="run.activeToday ? 'happy' : 'neutral'"/>
          </section>

          <section v-if="currentSummary && week && progress" class="home-card week-card rise" style="--i:3" aria-labelledby="week-title">
            <div class="section-head"><div><h2 id="week-title">Week {{ week.number }}: {{ week.title }}</h2><p><strong>{{ weekDone }} of {{ week.days.length }} days done.</strong> {{ week.outcome }}</p></div><RouterLink class="section-link" :to="`/learn/${encodeURIComponent(currentSummary.trackId)}`">Week plan <BloomIcon name="arrow"/></RouterLink></div>
            <WeekStrip :track-id="currentSummary.trackId" :days="week.days" :completed="progress.completed" :next-day-id="progress.nextDayId"/>
          </section>

          <section v-if="others.length" class="home-section home-others" aria-labelledby="others-title">
            <h2 id="others-title">Your other languages</h2>
            <ul class="language-grid" :class="{ 'language-grid--rows': others.length === 1, 'language-grid--pairs': others.length === 2 || others.length === 4 }">
              <li v-for="item in others" :key="item.course.id"><LanguageCard :summary="item.summary" :content="contents[item.summary.trackId] ?? null" :course="item.course" mode="enrolled" :layout="others.length === 1 ? 'row' : 'tile'"/></li>
            </ul>
          </section>

          <section v-if="addable.length" class="home-section home-add" aria-labelledby="add-title">
            <h2 id="add-title">Add a language</h2>
            <ul class="language-grid" :class="{ 'language-grid--pairs': addable.length % 3 === 1 || addable.length === 2 }">
              <li v-for="track in addable" :key="track.trackId"><LanguageCard :summary="track" mode="add"/></li>
            </ul>
          </section>
        </div>

        <aside class="home-rail" aria-label="Today and more">
          <TodayPanel class="home-today rise" style="--i:2"/>
          <nav class="explore-list rise" style="--i:4" aria-label="More in Bloom">
            <RouterLink to="/create?mode=ai"><BloomIcon name="spark"/><span><strong>Create a course</strong><small>Turn any topic or your notes into lessons</small></span><BloomIcon class="el-arrow" name="arrow"/></RouterLink>
            <RouterLink to="/ask"><BloomIcon name="chat"/><span><strong>Ask Bloom</strong><small>Get a short learning path for a question</small></span><BloomIcon class="el-arrow" name="arrow"/></RouterLink>
            <RouterLink to="/library"><BloomIcon name="book"/><span><strong>Library</strong><small>Ready-made courses beyond languages</small></span><BloomIcon class="el-arrow" name="arrow"/></RouterLink>
          </nav>
        </aside>
      </div>
    </template>
  </section>
</template>

<style scoped>
.learn-home{display:grid;gap:var(--s-6);container-type:inline-size}
.learn-home>*{min-width:0}
.home-head h1{margin:0 0 var(--s-2);overflow-wrap:anywhere}
.home-head p{max-width:40rem;margin:0;color:var(--ink-2);font-size:var(--t-body-lg)}
/* Two columns on a wide window: the lesson and the week on the left, today's numbers and shortcuts on the right */
.home-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--s-5)}
.home-main,.home-rail{display:contents}
.today-lesson{order:1}.week-card{order:2}.home-today{order:3}.home-others{order:4}.home-add{order:5}.explore-list{order:6}
@container (min-width:1040px){
  .home-grid{grid-template-columns:minmax(0,1fr) var(--rail);gap:var(--s-6);align-items:start}
  .home-main,.home-rail{display:grid;gap:var(--s-6);min-width:0}
  .home-main{container-type:inline-size}
  .home-main>*,.home-rail>*{min-width:0}
  .home-rail{position:sticky;top:var(--s-5);gap:var(--s-5)}
}
/* New learner: a forest band, then the six languages */
.picker-band{display:flex;align-items:center;justify-content:space-between;gap:var(--s-6);padding:clamp(24px,5cqi,56px)}
.picker-band__copy{min-width:0}
.picker-band h1{margin:0 0 var(--s-3);font-size:var(--t-hero);line-height:1.05}
.picker-band p{max-width:38rem;margin:0;color:var(--on-deep-2);font-size:var(--t-body-lg)}
.home-pip{flex:none;background:var(--leaf);box-shadow:none}
.picker-foot{margin:0}.picker-foot a{display:inline-flex;align-items:center;min-height:44px;color:var(--forest);font-weight:600;text-underline-offset:4px}
/* Feature panel */
.today-lesson{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:var(--s-5);padding:clamp(24px,4.4cqi,48px)}
.tl-copy{min-width:0}
.tl-meta{display:flex;align-items:center;flex-wrap:wrap;gap:var(--s-2) var(--s-3);margin:0 0 var(--s-4);color:var(--on-deep-2);font-size:.9375rem;font-weight:600}
.tl-lang{display:inline-flex;align-items:center;gap:var(--s-2);color:var(--lang-glow);font:800 1.125rem/1.2 var(--font-display)}
.tl-badge{display:grid;place-items:center;width:36px;height:36px;border-radius:var(--r-xs);background:var(--lang-glow);color:var(--forest-night);font:900 .9375rem/1 var(--font-display)}
.tl-kind{min-height:24px;padding:2px 10px;border-radius:var(--r-pill);background:rgb(255 255 255 / .12);color:var(--on-deep);font-size:var(--t-label)}
.today-lesson h2{margin:0 0 var(--s-3);font-size:var(--t-hero);line-height:1.05;font-weight:900;letter-spacing:-.025em;overflow-wrap:anywhere}
.tl-outcome{max-width:34rem;margin:0 0 var(--s-5);color:var(--on-deep-2);font-size:clamp(1.0625rem,.95rem + .5cqi,1.25rem);line-height:1.5}
.tl-words{margin-bottom:var(--s-5)}
.tl-words__label{margin:0 0 var(--s-2);color:var(--on-deep-2);font-size:var(--t-label);font-weight:600}
.tl-actions{display:flex;align-items:center;flex-wrap:wrap;gap:var(--s-3)}
.tl-start{min-height:60px;padding-inline:var(--s-6);font-size:1.1875rem}
.tl-plan{min-height:60px}
.tl-disc{--disc:clamp(132px,24cqi,248px)!important;align-self:end;margin-bottom:calc(-1 * clamp(24px,4.4cqi,48px) - 20px);background:var(--lang-glow);box-shadow:none}
.tl-skeleton{color:var(--on-deep-2)}.tl-skeleton-line{height:14px;width:min(380px,90%);border-radius:var(--r-pill);background:rgb(255 255 255 / .14)}
/* Static cards and sections */
.home-card{padding:var(--s-5) var(--s-5) var(--s-4);border-radius:var(--r-lg);background:var(--surface);box-shadow:inset 0 0 0 1px var(--line)}
.section-head{display:flex;align-items:flex-start;justify-content:space-between;gap:var(--s-4);margin-bottom:var(--s-5)}
.section-head>div{min-width:0}
.section-head h2{margin:0 0 var(--s-1)}
.section-head p{max-width:42rem;margin:0;color:var(--ink-2);font-size:.9375rem}
.section-head p strong{color:var(--ink);font-weight:700}
.section-link{flex:none;display:inline-flex;align-items:center;gap:var(--s-1);min-height:44px;color:var(--forest);font:800 1rem/1.2 var(--font-display);text-decoration:none}
.section-link :deep(svg){width:20px;height:20px;transition:transform var(--dur-ui) var(--ease-out)}
.home-section h2{margin:0 0 var(--s-4)}
/* Languages: 3, 2 or 1 columns */
.language-grid{display:grid;grid-template-columns:1fr;gap:var(--s-4);margin:0;padding:0;list-style:none}
.language-grid>li{min-width:0}
/* More in Bloom: icon, label, arrow */
.explore-list{display:grid;border-radius:var(--r-lg);background:var(--surface);box-shadow:inset 0 0 0 1px var(--line);overflow:hidden}
.explore-list a{display:grid;grid-template-columns:24px minmax(0,1fr) 20px;align-items:center;gap:var(--s-3);min-height:72px;padding:var(--s-3) var(--s-5);color:var(--ink);text-decoration:none;transition:background-color var(--dur-ui) ease}
.explore-list a+a{box-shadow:inset 0 1px 0 var(--line)}
.explore-list a>svg{width:24px;height:24px;color:var(--forest)}
.explore-list .el-arrow{width:20px;height:20px;color:var(--ink-3);transition:transform var(--dur-ui) var(--ease-out)}
.explore-list strong{display:block;font:800 1.0625rem/1.3 var(--font-display)}.explore-list small{display:block;margin-top:2px;color:var(--ink-2);font-size:var(--t-small);line-height:1.4}
@media (hover:hover) and (pointer:fine){
  .explore-list a:hover{background:var(--sunken)}
  .explore-list a:hover .el-arrow,.section-link:hover :deep(svg){transform:translateX(4px)}
}
@container (min-width:560px){.language-grid:not(.language-grid--rows){grid-template-columns:repeat(2,minmax(0,1fr))}}
@container (min-width:860px){.language-grid:not(.language-grid--pairs):not(.language-grid--rows){grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (max-width:700px){
  .learn-home{gap:var(--s-5)}
  .home-head p{font-size:var(--t-body)}
  .picker-band{align-items:flex-start}
  .home-pip{--disc:72px!important}
  .today-lesson{grid-template-columns:minmax(0,1fr)}
  .tl-disc{position:absolute;top:var(--s-4);right:var(--s-4);margin:0;--disc:72px!important}
  .tl-meta{min-height:56px;padding-right:84px}
  .tl-start,.tl-plan{flex:1 1 100%}
  .home-card{padding:var(--s-4)}
  .section-head{flex-direction:column;gap:0;margin-bottom:var(--s-4)}
}
</style>
