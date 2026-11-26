<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import type { SessionResult } from '../../tracks/types.js'
import type { TrackAudio } from '../../tracks/engine/audio.js'
import type { SummaryPhrase, XpBreakdown } from '../../tracks/engine/lesson.js'
import CelebrationBurst from '../CelebrationBurst.vue'
import CharacterDisc from '../CharacterDisc.vue'
import BloomIcon from '../home/BloomIcon.vue'
import AudioButton from './AudioButton.vue'
import { useCountUp } from '../home/countUp.js'
import { motion } from '../../motion.js'
import { feedback, playSfx } from '../../sound/sfx.js'
// End of a lesson: a forest header with Pip, the numbers, one list of today's words (missed ones marked
// "Practise again"), and what's next. The opening follows research/bloom-gamification-2026-11-26/PLAN.md §2.1:
// burst and sound at 200 ms, XP counts from 500 ms and lands with a small pulse and its breakdown, then the
// perfect chip or the "fixed" line at 1500 ms. Continue works from the first frame.
const props = defineProps<{
  result: SessionResult
  title: string
  outcome: string
  canSay: SummaryPhrase[]
  missed: SummaryPhrase[]
  nextTitle: string
  audio: TrackAudio
  locale: string
  saveState: 'saving' | 'saved' | 'error'
  saveError: string
  perfect: boolean
  /** Retried exercises that were then answered right. */
  fixed: number
  /** Where the XP came from; `result.xp` is its total. */
  breakdown: XpBreakdown
}>()
const emit = defineEmits<{ continue: []; retry: [] }>()
const heading = ref<HTMLElement | null>(null)
const burst = ref(false)
/** The XP count has reached its value: the card pulses once and the breakdown shows. */
const landed = ref(false)
let burstTimer = 0
onMounted(() => {
  void nextTick(() => heading.value?.focus())
  const sound = props.perfect ? 'perfect' : 'complete'
  // Reduced motion: every part is already in its end state, the sound plays once now, and there is no XP landing.
  if (motion.reduced) { landed.value = true; feedback(sound); return }
  burstTimer = window.setTimeout(() => { burst.value = true; feedback(sound) }, 200)
})
onBeforeUnmount(() => window.clearTimeout(burstTimer))
/** "3 min 34 s" as number and unit pairs, so the units can be set small (like "of 12") and the card never wraps. */
const timeParts = computed(() => {
  const seconds = props.result.seconds
  if (seconds < 60) return [{ value: seconds, unit: 's' }]
  const parts = [{ value: Math.floor(seconds / 60), unit: 'min' }]
  if (seconds % 60) parts.push({ value: seconds % 60, unit: 's' })
  return parts
})

interface Word extends SummaryPhrase { missed: boolean }
/** Today's words in teaching order; anything missed that wasn't taught today is added at the end. */
const words = computed<Word[]>(() => {
  const missedIds = new Set(props.missed.map(entry => entry.id))
  const list: Word[] = props.canSay.map(entry => ({ ...entry, missed: missedIds.has(entry.id) }))
  const listed = new Set(list.map(entry => entry.id))
  for (const entry of props.missed) if (!listed.has(entry.id)) list.push({ ...entry, missed: true })
  return list
})
// The XP earned ticks up from zero, starting just after the burst.
const xpShown = useCountUp(`summary-xp-${Date.now()}`, () => props.result.xp, 900, {
  delay: 500,
  from: 0,
  onDone: () => { landed.value = true; playSfx('xpLand') },
})
const missedCount = computed(() => words.value.filter(word => word.missed).length)
/** "10 lesson · 9 first try · 2 fixed · 4 speaking · 5 perfect", leaving out the parts that are zero. */
const breakdownLine = computed(() => {
  const parts = props.breakdown
  return ([[parts.lesson, 'lesson'], [parts.firstTry, 'first try'], [parts.fixed, 'fixed'], [parts.speaking, 'speaking'], [parts.perfect, 'perfect']] as const)
    .filter(([value]) => value > 0).map(([value, label]) => `${value}\u00a0${label.replace(/ /g, '\u00a0')}`).join(' · ')
})
const spoke = computed(() => props.result.spoke > 0)
</script>
<template>
  <section class="tl-summary">
    <header class="hero">
      <span class="pip"><CelebrationBurst :active="burst" :count="perfect ? 28 : 18" :far="perfect ? 1.3 : 1" /><CharacterDisc class="pop" id="pip" :size="132" mood="happy" /></span>
      <h1 ref="heading" class="rise" style="--i:1" tabindex="-1">{{ perfect ? 'Every answer right.' : 'Nicely done.' }}</h1>
      <p v-if="perfect" class="perfect-chip late"><BloomIcon name="xp" />Perfect lesson</p>
      <p v-else-if="fixed > 0" class="fixed late">You fixed {{ fixed }} on the second try.</p>
      <p class="outcome rise" style="--i:2">{{ outcome }}</p>
    </header>
    <dl class="stats" :class="{ four: spoke }">
      <div class="stat xp rise" :class="{ landed }" style="--i:3">
        <dt>XP earned</dt>
        <dd>+{{ xpShown }}<span class="breakdown" :class="{ shown: landed }" :aria-hidden="!landed">{{ breakdownLine }}</span></dd>
      </div>
      <div class="stat rise" style="--i:4"><dt>Time</dt><dd><template v-for="(part, index) in timeParts" :key="part.unit">{{ index ? ' ' : '' }}{{ part.value }}<small>{{ ` ${part.unit}` }}</small></template></dd></div>
      <div class="stat rise" style="--i:5"><dt>Right first time</dt><dd>{{ result.firstTryCorrect }}<small> of {{ result.exercises }}</small></dd></div>
      <div v-if="spoke" class="stat rise" style="--i:6"><dt>Spoke aloud</dt><dd>{{ result.spoke }}</dd></div>
    </dl>
    <section v-if="words.length" class="block" aria-labelledby="tl-words">
      <h2 id="tl-words">Today’s words</h2>
      <p v-if="missedCount" class="hint">The ones marked “Practise again” come back in your next lessons.</p>
      <ul class="words">
        <li v-for="word in words" :key="word.id" :class="{ missed: word.missed }">
          <span class="play"><AudioButton :audio="audio" :clip-id="word.id" size="sm" :label="`Hear ${word.text}`" /></span>
          <span class="said" :lang="locale">{{ word.text }}</span>
          <span class="gloss">{{ word.gloss }}</span>
          <span v-if="word.missed" class="again"><span class="dot" aria-hidden="true" />Practise again</span>
        </li>
      </ul>
    </section>
    <div class="save" role="status" aria-live="polite">
      <span v-if="saveState === 'saving'" class="saving"><i aria-hidden="true" />Saving your progress…</span>
      <span v-else-if="saveState === 'saved'" class="saved">Progress saved.</span>
      <span v-else class="failed">{{ saveError || 'Your progress hasn’t saved yet.' }} <button type="button" class="btn secondary retry" @click="emit('retry')">Retry</button></span>
    </div>
  </section>
  <footer class="tl-summary-bar">
    <div class="inner">
      <p class="next"><span>Next</span>{{ nextTitle }}</p>
      <button type="button" class="btn go" :disabled="saveState === 'saving'" @click="emit('continue')">{{ saveState === 'error' ? 'Continue without saving' : 'Continue' }}</button>
    </div>
  </footer>
</template>
<style scoped>
/* overflow-x: clip keeps the larger perfect burst from widening a phone page; it does not clip vertically. */
.tl-summary{display:grid;gap:var(--s-6);padding-bottom:var(--s-9);overflow-x:clip}
/* The lesson-complete header is one of Bloom's full fields: forest-deep with the marks (BRAND.md §10.1). */
.hero{display:grid;justify-items:center;gap:var(--s-2);padding:var(--s-7) var(--s-5) var(--s-7);border-radius:var(--r-xl);text-align:center;color:var(--on-deep);background:var(--forest-deep) var(--glyphs) 0 0/80px 40px}
.pip{position:relative;display:grid;place-items:center;margin-bottom:var(--s-2)}
.pip :deep(.character-disc){background:var(--leaf);box-shadow:none}
h1{margin:0;font:900 var(--t-hero)/1.05 var(--font-display);letter-spacing:-.025em;color:var(--on-deep)}
/* The heading only takes focus so screen readers start here; it is not a control, so it shows no ring. */
h1:focus,h1:focus-visible{outline:none}
.outcome{max-width:36rem;margin:0;color:var(--on-deep-2);font-size:var(--t-body-lg);line-height:1.5}
/* Shown 1500 ms in: the perfect chip pops, the "fixed" line rises. In place from the start, so nothing shifts. */
.late{animation:pop 420ms var(--ease-out) 1500ms both}
.perfect-chip{display:inline-flex;align-items:center;gap:6px;min-height:32px;margin:var(--s-1) 0 0;padding:4px 14px 4px 10px;border-radius:var(--r-pill);background:var(--sun);color:var(--sun-ink);font:800 var(--t-small)/1.2 var(--font-display)}
.perfect-chip :deep(svg){width:18px;height:18px}
.fixed{margin:0;color:var(--on-deep-2);font:600 var(--t-body)/1.45 var(--font-body);animation-name:rise}
.stats{display:grid;grid-template-columns:1.6fr repeat(2,1fr);gap:var(--s-3);margin:0}
.stats.four{grid-template-columns:1.8fr repeat(3,1fr)}
.stat{padding:var(--s-4);border-radius:var(--r-lg);background:var(--surface);box-shadow:inset 0 0 0 1px var(--line)}
.stat dt{font:600 var(--t-label)/1.4 var(--font-body);color:var(--ink-3)}
.stat dd{margin:var(--s-1) 0 0;font:900 2rem/1.15 var(--font-display);letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.stat dd small{font:600 var(--t-small)/1 var(--font-body);color:var(--ink-3)}
.stat.xp{background:var(--sun);box-shadow:var(--edge) var(--sun-edge)}
.stat.xp dt{color:var(--sun-ink)}.stat.xp dd{color:var(--sun-ink)}
/* The count lands: one 300 ms pulse. Replaces the finished rise, which ended at the same resting state. */
.stat.xp.landed{animation:xp-land 300ms var(--ease-out) both}
@keyframes xp-land{50%{transform:scale(1.06)}}
.breakdown{display:block;margin:var(--s-1) 0 0;letter-spacing:0;color:var(--sun-ink);font:600 var(--t-label)/1.4 var(--font-body);opacity:0;transition:opacity 200ms var(--ease-out)}
.breakdown.shown{opacity:1}
.block h2{margin:0 0 var(--s-2);font:800 var(--t-h2)/1.2 var(--font-display)}
.hint{margin:0 0 var(--s-4);color:var(--ink-2)}
.words{display:grid;margin:0;padding:0;list-style:none;border-radius:var(--r-lg);background:var(--surface);box-shadow:inset 0 0 0 1px var(--line);overflow:hidden}
.words li{display:grid;grid-template-columns:44px minmax(0,1fr) minmax(0,1fr) auto;align-items:center;gap:var(--s-3);min-height:64px;padding:var(--s-2) var(--s-4) var(--s-2) var(--s-2)}
.words li+li{box-shadow:inset 0 1px 0 var(--line)}
.play{display:grid;place-items:center;width:44px;min-height:44px}
.said{font:800 var(--t-body-lg)/1.3 var(--font-display);overflow-wrap:anywhere}
.gloss{color:var(--ink-2)}
.again{display:inline-flex;align-items:center;gap:var(--s-2);min-height:24px;padding:2px 10px;border-radius:var(--r-pill);background:var(--sun-tint);color:var(--sun-ink);font:600 var(--t-label)/1.2 var(--font-body);white-space:nowrap}
.again .dot{width:8px;height:8px;border-radius:50%;box-shadow:inset 0 0 0 1.5px currentColor}
.save{min-height:44px;display:flex;align-items:center;font-weight:600;color:var(--ink-3)}
.saving{display:inline-flex;align-items:center;gap:var(--s-3)}
.saving i{width:12px;height:12px;border-radius:50%;background:var(--forest);animation:tl-pulse 1.1s ease-in-out infinite}
.saved{color:var(--success-ink)}
.failed{display:flex;flex-wrap:wrap;align-items:center;gap:var(--s-3);color:var(--danger-ink)}
.retry{flex:none;min-height:44px}
.tl-summary-bar{position:fixed;left:0;right:0;bottom:0;z-index:30;padding:var(--s-4) var(--s-4) calc(var(--s-4) + env(safe-area-inset-bottom));background:var(--paper);box-shadow:inset 0 1px 0 var(--line)}
.inner{width:min(100%,760px);margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:var(--s-4)}
.next{margin:0;min-width:0;font:800 var(--t-body)/1.35 var(--font-display)}
.next span{display:block;font:600 var(--t-label)/1.4 var(--font-body);color:var(--ink-3)}
.go{flex:none;min-width:184px;min-height:56px;font-size:1.1875rem}
@keyframes tl-pulse{0%,100%{opacity:.4;transform:scale(.8)}50%{opacity:1;transform:none}}
@media (max-width:599px){
  .hero{padding:var(--s-5) var(--s-4) var(--s-6);border-radius:var(--r-lg)}
  .pip :deep(.character-disc){--disc:96px!important}
  .stats,.stats.four{grid-template-columns:1fr 1fr}.stat.xp{grid-column:span 2}
  .stats.four .stat:last-child{grid-column:span 2}
  .words li{grid-template-columns:44px minmax(0,1fr) auto;grid-template-areas:'play said again' 'play gloss again';row-gap:0;column-gap:var(--s-3);padding-block:var(--s-2)}
  .words .play{grid-area:play}.words .said{grid-area:said}.words .gloss{grid-area:gloss;font-size:var(--t-small)}.words .again{grid-area:again}
  .go{min-width:0}
}
@media (prefers-reduced-motion:reduce){.saving i{animation:none}}
</style>
