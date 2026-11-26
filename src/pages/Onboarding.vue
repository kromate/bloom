<script setup lang="ts">
// /start (optional ?lang=): four tap-only steps, then straight into the first day.
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import CharacterDisc from '../components/CharacterDisc.vue'
import BloomIcon from '../components/home/BloomIcon.vue'
import { dayPath, leadCharacter } from '../components/home/trackData.js'
import { bloom } from '../store.js'
import { readableError } from '../runtime.js'
import { TRACKS, dayId, loadTrack, trackSummary, type TrackSummary } from '../tracks/registry.js'
import { trackProgress } from '../tracks/progress.js'
import type { TrackEnrollment } from '../tracks/types.js'

type Reason = TrackEnrollment['reason']
type GoalMinutes = TrackEnrollment['goalMinutes']
type Step = 'language' | 'reason' | 'goal' | 'level'

const route = useRoute()
const router = useRouter()
const REASONS: Array<{ id: Reason; label: string; detail: string }> = [
  { id: 'family', label: 'Family', detail: 'Talk with parents, grandparents and cousins' },
  { id: 'heritage', label: 'Heritage', detail: 'Reconnect with where I come from' },
  { id: 'travel', label: 'Travel', detail: 'Get around and make friends on a trip' },
  { id: 'work', label: 'Work', detail: 'Speak with colleagues, clients or patients' },
  { id: 'friends', label: 'Friends', detail: 'Understand the people around me' },
  { id: 'curiosity', label: 'Curiosity', detail: 'I just love languages' },
]
const GOALS: Array<{ minutes: GoalMinutes; label: string; detail: string }> = [
  { minutes: 5, label: 'Easy going', detail: 'One short lesson' },
  { minutes: 10, label: 'Steady', detail: 'A lesson and a little review' },
  { minutes: 15, label: 'Keen', detail: 'Two lessons most days' },
  { minutes: 20, label: 'All in', detail: 'Fast progress, every day' },
]

const queryLang = computed(() => typeof route.query.lang === 'string' ? route.query.lang : '')
const preset = computed(() => trackSummary(queryLang.value))
const trackId = ref(preset.value?.trackId || '')
const reason = ref<Reason | ''>('')
const goalMinutes = ref<GoalMinutes>(10)
const knowsSome = ref(false)
const startingWeek = ref(1)
/** Title of Week 2, for people who already know the greetings (only when Week 2 is ready). */
const skipTitle = ref('')
const busy = ref(false)
const steps = computed<Step[]>(() => preset.value ? ['reason', 'goal', 'level'] : ['language', 'reason', 'goal', 'level'])
const step = ref<Step>(steps.value[0] ?? 'language')
const index = computed(() => Math.max(0, steps.value.indexOf(step.value)))
const percent = computed(() => Math.round((index.value + 1) / steps.value.length * 100))
const summary = computed<TrackSummary | undefined>(() => trackSummary(trackId.value))
const language = computed(() => summary.value?.displayName || 'your language')
const langAttrs = (id: string): Record<string, string> => ({ 'data-lang': id })
const redirecting = ref(false)
const error = ref('')
const heading = ref<HTMLElement | null>(null)

const pip = computed(() => {
  if (busy.value) return { mood: 'happy' as const, message: `Here we go. Week ${startingWeek.value}, Day 1 of ${language.value}.` }
  if (step.value === 'language') return { mood: 'happy' as const, message: 'Hi, I’m Pip. Which language shall we learn?' }
  if (step.value === 'reason') return { mood: 'happy' as const, message: `${language.value}. Lovely choice.` }
  if (step.value === 'goal') return { mood: 'neutral' as const, message: 'Small and steady beats big and rare.' }
  return { mood: 'thinking' as const, message: `Have you learned any ${language.value} before?` }
})

async function focusHeading(): Promise<void> { await nextTick(); heading.value?.focus() }
watch(step, () => { void focusHeading() })
watch([knowsSome, trackId], ([knows, id]) => {
  skipTitle.value = ''
  if (!knows || (trackSummary(id)?.readyWeeks ?? 1) < 2) return
  loadTrack(id).then(content => { const week = content.weeks.find(entry => entry.number === 2 && entry.status === 'ready'); if (knowsSome.value && trackId.value === id) skipTitle.value = week?.title ?? '' }).catch(() => undefined)
})

/** Already learning this language: skip onboarding and open its next day. */
async function openExisting(id: string): Promise<boolean> {
  const course = bloom.trackCourse(id)
  if (!course) return false
  redirecting.value = true
  try {
    const content = await loadTrack(id)
    const next = trackProgress(content, course).nextDayId
    await router.replace(next ? dayPath(id, next) : `/learn/${encodeURIComponent(id)}`)
  } catch {
    await router.replace(`/learn/${encodeURIComponent(id)}`)
  }
  return true
}

onMounted(() => { if (preset.value) void openExisting(preset.value.trackId) })

async function chooseLanguage(id: string): Promise<void> {
  trackId.value = id
  if (await openExisting(id)) return
  step.value = 'reason'
}
function chooseReason(value: Reason): void { reason.value = value; step.value = 'goal' }
function chooseGoal(value: GoalMinutes): void { goalMinutes.value = value; step.value = 'level' }
function back(): void { const previous = steps.value[index.value - 1]; if (previous) { step.value = previous; error.value = ''; knowsSome.value = false } }

async function finish(week = startingWeek.value): Promise<void> {
  const chosen = summary.value
  if (!chosen || busy.value) return
  const startWeek = Math.min(Math.max(1, week), chosen.readyWeeks)
  startingWeek.value = startWeek
  busy.value = true; error.value = ''
  try {
    const course = await bloom.startTrack({ trackId: chosen.trackId, language: chosen.language, reason: reason.value || 'curiosity', goalMinutes: goalMinutes.value, startWeek })
    let first = dayId(chosen.trackId, startWeek, 1)
    try { first = trackProgress(await loadTrack(chosen.trackId), course).nextDayId || first } catch { /* the stub id is always valid */ }
    await router.replace(dayPath(chosen.trackId, first))
  } catch (cause) {
    error.value = readableError(cause)
    busy.value = false
  }
}
</script>

<template>
  <section class="onboarding" :aria-busy="busy || redirecting">
    <div class="ob-top">
      <button v-if="index > 0 && !busy" type="button" class="ob-back" aria-label="Back" @click="back"><BloomIcon name="back"/></button>
      <RouterLink v-else class="ob-back" to="/learn" aria-label="Close and go to Learn"><BloomIcon name="back"/></RouterLink>
      <div class="ob-progress" role="progressbar" aria-label="Setup progress" :aria-valuenow="percent" aria-valuemin="0" aria-valuemax="100"><i :style="{ transform: `scaleX(${percent / 100})` }"></i></div>
      <span class="ob-count">Step {{ Math.min(index + 1, steps.length) }} of {{ steps.length }}</span>
    </div>

    <div class="ob-body" :class="{ wide: step === 'language' && !redirecting }">
      <div class="ob-guide"><CharacterDisc id="pip" :size="64" :mood="pip.mood"/><p class="ob-bubble" aria-live="polite">{{ pip.message }}</p></div>

      <div v-if="redirecting" class="ob-panel" role="status"><h1 ref="heading" tabindex="-1">Opening {{ language }}…</h1><p class="ob-lead">You’re already learning it, so we’ll pick up where you left off.</p></div>

      <template v-else>
        <div v-if="step === 'language'" class="ob-panel">
          <h1 ref="heading" tabindex="-1">Choose a language</h1>
          <p class="ob-lead">Every course starts from zero, with a plan for each week.</p>
          <ul class="ob-options ob-languages">
            <li v-for="track in TRACKS" :key="track.trackId">
              <button type="button" class="ob-option ob-language" v-bind="langAttrs(track.trackId)" @click="chooseLanguage(track.trackId)">
                                <span class="ob-option__text">
                  <strong>{{ track.displayName }}</strong>
                  <small>{{ track.spokenIn }}</small>
                  <span class="ob-status"><span aria-hidden="true"></span>{{ bloom.trackCourse(track.trackId) ? 'You’re learning this' : track.status }}</span>
                </span>
                <CharacterDisc class="ob-lang-disc" :id="leadCharacter(track.trackId)" :size="64" :lang="track.trackId"/>
              </button>
            </li>
          </ul>
        </div>

        <div v-else-if="step === 'reason'" class="ob-panel">
          <h1 ref="heading" tabindex="-1">Why {{ language }}?</h1>
          <p class="ob-lead">We’ll keep your reason in mind. Pick the closest one.</p>
          <ul class="ob-options ob-grid">
            <li v-for="item in REASONS" :key="item.id"><button type="button" class="ob-option" :class="{ selected: reason === item.id }" :aria-pressed="reason === item.id" @click="chooseReason(item.id)"><span class="ob-option__text"><strong>{{ item.label }}</strong><small>{{ item.detail }}</small></span><span class="ob-tick" aria-hidden="true"><BloomIcon name="check"/></span></button></li>
          </ul>
        </div>

        <div v-else-if="step === 'goal'" class="ob-panel">
          <h1 ref="heading" tabindex="-1">How much time a day?</h1>
          <p class="ob-lead">You can change this later. Missing a day never costs you anything.</p>
          <ul class="ob-options">
            <li v-for="item in GOALS" :key="item.minutes"><button type="button" class="ob-option ob-goal" :class="{ selected: goalMinutes === item.minutes }" :aria-pressed="goalMinutes === item.minutes" @click="chooseGoal(item.minutes)"><span class="ob-minutes"><strong>{{ item.minutes }}</strong><small>min</small></span><span class="ob-option__text"><strong>{{ item.label }}</strong><small>{{ item.detail }}</small></span><span class="ob-tick" aria-hidden="true"><BloomIcon name="check"/></span></button></li>
          </ul>
        </div>

        <div v-else class="ob-panel">
          <h1 ref="heading" tabindex="-1">Where should you start?</h1>
          <ul class="ob-options">
            <li><button type="button" class="ob-option" :disabled="busy" @click="knowsSome = false; finish(1)"><span class="ob-option__text"><strong>New to {{ language }}</strong><small>Start with greetings on Day 1</small></span><BloomIcon name="arrow" class="ob-go"/></button></li>
            <li><button type="button" class="ob-option" :class="{ selected: knowsSome }" :aria-pressed="knowsSome" :disabled="busy" @click="knowsSome = true"><span class="ob-option__text"><strong>I know some</strong><small>I can greet people or follow a little</small></span><span class="ob-tick" aria-hidden="true"><BloomIcon name="check"/></span></button></li>
          </ul>
          <div v-if="knowsSome && (summary?.readyWeeks ?? 1) > 1" class="ob-note" role="status">
            <p>Skip the greetings and start at Week 2<template v-if="skipTitle">: <strong>{{ skipTitle }}</strong></template>. Week 1 stays open, so you can go back to it any time.</p>
            <div class="ob-note__actions">
              <button type="button" class="btn" :disabled="busy" @click="finish(2)">{{ busy && startingWeek === 2 ? 'Getting Week 2 ready…' : 'Start at Week 2' }} <BloomIcon name="arrow"/></button>
              <button type="button" class="btn secondary" :disabled="busy" @click="finish(1)">{{ busy && startingWeek === 1 ? 'Getting Day 1 ready…' : 'Start from Week 1' }}</button>
            </div>
          </div>
          <div v-else-if="knowsSome" class="ob-note" role="status">
            <p>Only Week 1 of {{ language }} is ready, so you’ll start there. The early days go quickly when the words are familiar.</p>
            <button type="button" class="btn" :disabled="busy" @click="finish(1)">{{ busy ? 'Getting Day 1 ready…' : 'Start Week 1' }} <BloomIcon name="arrow"/></button>
          </div>
          <p v-if="busy && !knowsSome" class="ob-lead" role="status">Getting Day 1 ready…</p>
          <div v-if="error" class="ob-error" role="alert">{{ error }} <button type="button" class="ob-retry" @click="finish()">Try again</button></div>
        </div>
      </template>
    </div>
  </section>
</template>

<style scoped>
/* --z: shown larger on very wide windows, in the same steps as the rest of the app */
.onboarding{--z:1;display:grid;grid-template-rows:auto 1fr;gap:var(--s-5);width:min(100%,1080px);min-height:calc(100vh / var(--z));min-height:calc(100dvh / var(--z));margin:0 auto;padding:var(--s-5) var(--s-4) calc(var(--s-7) + env(safe-area-inset-bottom))}
.ob-top{display:flex;align-items:center;gap:var(--s-4)}
.ob-back{display:grid;place-items:center;width:44px;height:44px;flex:none;border-radius:var(--r-sm);background:transparent;color:var(--ink-2);text-decoration:none;cursor:pointer;border:0;transition:background-color var(--dur-ui) ease}
.ob-progress{flex:1;height:16px;box-shadow:inset 0 0 0 1px var(--line);border-radius:var(--r-pill);background:var(--sunken);overflow:hidden}
.ob-progress i{display:block;height:100%;border-radius:inherit;background:var(--forest);transform-origin:left;transition:transform var(--dur-swap) var(--ease-out)}
.ob-count{font:600 var(--t-label)/1.2 var(--font-body);color:var(--ink-3);font-variant-numeric:tabular-nums;white-space:nowrap}
/* The steps sit in the middle of the screen when they are shorter than it. */
.ob-body{display:grid;align-content:center;gap:var(--s-5)}
.ob-body>*{width:min(100%,var(--read));margin-inline:auto}
.ob-body.wide>*{width:100%}
.ob-panel{animation:rise 420ms var(--ease-out) both}
.ob-guide{display:flex;align-items:center;gap:var(--s-4)}
.ob-bubble{margin:0;padding:var(--s-3) var(--s-4);border-radius:6px var(--r-lg) var(--r-lg) var(--r-lg);background:var(--surface);box-shadow:inset 0 0 0 1px var(--line);font:800 var(--t-body-lg)/1.35 var(--font-display);color:var(--ink)}
.ob-panel h1{margin:0 0 var(--s-3);font:900 var(--t-hero)/1.05 var(--font-display);letter-spacing:-.025em}
.ob-panel h1:focus{outline:none}
.ob-panel h1:focus-visible{outline:3px solid var(--focus);outline-offset:4px;border-radius:var(--r-xs)}
.ob-lead{max-width:36rem;margin:0 0 var(--s-5);color:var(--ink-2);font-size:var(--t-body-lg)}
.ob-options{display:grid;gap:var(--s-3);margin:0;padding:0;list-style:none}
.ob-options li{display:grid}
.ob-grid,.ob-languages{grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:1fr}
.ob-option{--rim:var(--line);position:relative;display:flex;align-items:center;gap:var(--s-4);width:100%;min-height:72px;padding:var(--s-4);border:0;border-radius:var(--r-lg);background:var(--surface);color:var(--ink);text-align:left;cursor:pointer;
  box-shadow:inset 0 0 0 1px var(--rim),0 4px 0 var(--rim);-webkit-tap-highlight-color:transparent;
  transition:transform var(--dur-press) var(--ease-out),box-shadow var(--dur-press) var(--ease-out),background-color var(--dur-ui) ease}
.ob-option:active:not(:disabled){transform:translateY(3px);box-shadow:inset 0 0 0 1px var(--rim),0 1px 0 var(--rim)}
.ob-option:disabled{cursor:default}
.ob-option.selected{--rim:var(--forest-100);background:var(--forest-50);box-shadow:inset 0 0 0 2px var(--forest),0 4px 0 var(--rim)}
.ob-option.selected:active:not(:disabled){box-shadow:inset 0 0 0 2px var(--forest),0 1px 0 var(--rim)}
.ob-option__text{display:grid;gap:2px;min-width:0;flex:1}
.ob-option__text strong{font:800 var(--t-h3)/1.25 var(--font-display)}
.ob-option__text small{font-size:var(--t-small);color:var(--ink-2);line-height:1.45}
.ob-tick{display:grid;place-items:center;flex:none;width:28px;height:28px;border-radius:50%;box-shadow:inset 0 0 0 2px var(--line-strong);color:transparent}
.ob-tick :deep(svg){width:16px;height:16px;stroke-width:3}
.selected .ob-tick{background:var(--forest);box-shadow:none;color:var(--surface)}
.ob-go{flex:none;color:var(--forest)}
/* Language card (BRAND.md §12): tint, band on top, two-letter badge, status chip. The whole card is the button. */
.ob-language{--rim:var(--lang-edge);align-items:flex-start;padding:calc(16px + var(--s-5)) var(--s-5) var(--s-5);overflow:hidden;background:var(--lang-tint)}
.ob-language .ob-option__text strong{color:var(--lang);font:900 1.625rem/1.15 var(--font-display);letter-spacing:-.02em}
.ob-lang-disc{background:var(--lang-glow);box-shadow:none;transition:transform var(--dur-ui) var(--ease-out)}
.ob-language::before{content:"";position:absolute;inset:0 0 auto 0;height:16px;background-color:var(--lang);background-image:var(--band);background-size:48px 16px}
.ob-status{display:inline-flex;align-items:center;gap:var(--s-2);justify-self:start;min-height:24px;margin-top:var(--s-2);padding:2px 10px;border-radius:var(--r-pill);background:color-mix(in srgb,var(--surface) 80%,transparent);color:var(--lang);font:600 var(--t-label)/1.2 var(--font-body)}
.ob-status span{width:8px;height:8px;border-radius:50%;background:currentColor}
.ob-minutes{display:grid;place-items:center;align-content:center;width:56px;height:56px;flex:none;border-radius:var(--r-md);background:var(--sunken);color:var(--ink);line-height:1}
.ob-minutes strong{font:900 var(--t-h3)/1 var(--font-display);font-variant-numeric:tabular-nums}
.ob-minutes small{font:600 var(--t-label)/1.2 var(--font-body);color:var(--ink-3)}
.ob-goal.selected .ob-minutes{background:var(--forest);color:var(--surface)}
.ob-goal.selected .ob-minutes small{color:var(--forest-100)}
.ob-note{display:grid;gap:var(--s-4);justify-items:start;margin-top:var(--s-4);padding:var(--s-4) var(--s-5);border-radius:var(--r-lg);background:var(--sunken)}
.ob-note p{margin:0;color:var(--ink-2)}
.ob-note .btn{flex:none}
.ob-note__actions{display:flex;flex-wrap:wrap;gap:var(--s-3)}
.ob-error{margin-top:var(--s-4);padding:var(--s-3) var(--s-4);border-radius:var(--r-md);background:var(--danger-tint);color:var(--danger-ink)}
.ob-retry{min-height:44px;border:0;background:none;color:inherit;font-weight:700;text-decoration:underline;text-underline-offset:4px;cursor:pointer}
@media (hover:hover) and (pointer:fine){
  .ob-back:hover{background:var(--sunken)}
  .ob-option:hover:not(:disabled):not(.selected){background:var(--sunken)}
  .ob-language:hover:not(:disabled){background:color-mix(in srgb,var(--lang-tint) 75%,var(--lang-edge))}
  .ob-language:hover .ob-lang-disc{transform:translateY(-3px) scale(1.04)}
}
@media (min-width:920px){.ob-languages{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (min-width:1900px){.onboarding{--z:1.15;zoom:1.15}}
@media (min-width:2200px){.onboarding{--z:1.3;zoom:1.3}}
@media (min-width:2500px){.onboarding{--z:1.5;zoom:1.5}}
@media (min-width:3000px){.onboarding{--z:1.8;zoom:1.8}}
@media (min-width:3600px){.onboarding{--z:2.2;zoom:2.2}}
@media (max-width:640px){
  .onboarding{padding-top:var(--s-3)}
  .ob-grid,.ob-languages{grid-template-columns:1fr;grid-auto-rows:auto}
  .ob-option{min-height:64px}
  .ob-bubble{font-size:var(--t-body)}
}
@media (prefers-reduced-motion:reduce){.ob-progress i,.ob-option{transition:none}.ob-panel{animation:none}}
</style>
