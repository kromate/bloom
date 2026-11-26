<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import type { Outcome } from '../../tracks/engine/lesson.js'
import type { TrackAudio } from '../../tracks/engine/audio.js'
import BloomIcon from '../home/BloomIcon.vue'
import CelebrationBurst from '../CelebrationBurst.vue'
import CharacterDisc from '../CharacterDisc.vue'
import AudioButton from './AudioButton.vue'
// Slides up after Check. Success tint for correct, sun for almost, danger tint for wrong; each with an icon and a word.
// The character lifts when it went right and tilts, thinking, when it did not. A combo milestone sends a small burst
// from the badge. When asked, the answer's clip plays once, after the result sound has finished.
const props = withDefaults(defineProps<{
  outcome: Outcome; praise: string; audio: TrackAudio; characterId: string; lang: string
  /** The count when a combo milestone was just reached (3, 5, 10, 15…), else 0. */
  milestone?: number
  /** Play the answer's clip once on its own (outcome.replayId). */
  autoplayAnswer?: boolean
  /** How long the result sound lasts, so the clip waits for it. */
  sfxMs?: number
}>(), { milestone: 0, autoplayAnswer: false, sfxMs: 0 })
const emit = defineEmits<{ continue: [] }>()
const button = ref<HTMLButtonElement | null>(null)
const burst = ref(false)
let burstTimer: number | undefined
let replayTimer: number | undefined
onMounted(() => {
  void nextTick(() => button.value?.focus({ preventScroll: true }))
  // The burst leaves as the badge lands (its pop starts at 140 ms).
  if (props.milestone > 0) burstTimer = window.setTimeout(() => { burst.value = true }, 160)
  const clip = props.outcome.replayId
  if (props.autoplayAnswer && clip) {
    replayTimer = window.setTimeout(() => {
      replayTimer = undefined
      props.audio.play(clip).catch(() => undefined)
    }, Math.max(0, props.sfxMs) + 120)
  }
})
onBeforeUnmount(() => { window.clearTimeout(burstTimer); window.clearTimeout(replayTimer) })
const tone = props.outcome.result === 'wrong' ? 'wrong' : props.outcome.result === 'almost' ? 'almost' : 'correct'
const showAnswer = Boolean(props.outcome.answer) && (tone === 'wrong' || !props.outcome.note)
/** One line on why, on wrong and almost only (and never a repeat of the grading note). */
const why = tone !== 'correct' && props.outcome.why && props.outcome.why !== props.outcome.note ? props.outcome.why : ''
</script>
<template>
  <section class="tl-sheet" :class="tone" role="status" aria-live="assertive">
    <div class="inner">
      <div class="body">
        <span class="who" aria-hidden="true">
          <span class="disc" :class="tone === 'wrong' ? 'tilt' : 'lift'"><CharacterDisc :id="characterId" :size="64" :lang="lang" :mood="tone === 'wrong' ? 'thinking' : 'happy'" /></span>
          <span v-if="milestone > 0" class="burst-at"><CelebrationBurst :active="burst" :count="8" :far="0.45" /></span>
          <span class="badge">
            <BloomIcon v-if="tone === 'wrong'" name="close" />
            <BloomIcon v-else-if="tone === 'almost'" name="info" />
            <BloomIcon v-else name="check" />
          </span>
        </span>
        <div class="copy">
          <h2 v-if="tone === 'correct'">{{ praise }}</h2>
          <h2 v-else-if="tone === 'almost'">Almost. Counted as right.</h2>
          <h2 v-else>Not quite.</h2>
          <p v-if="outcome.note" class="note">{{ outcome.note }}</p>
          <!-- The replay sits beside the answer it plays, so it reads as part of that line. -->
          <div v-if="showAnswer || outcome.replayId" class="answer-row">
            <p v-if="showAnswer" class="answer"><span v-if="tone === 'wrong'">Correct answer:</span> <strong>{{ outcome.answer }}</strong></p>
            <AudioButton v-if="outcome.replayId" :audio="audio" :clip-id="outcome.replayId" size="sm" label="Hear it again" class="replay" />
          </div>
          <p v-if="outcome.gloss" class="gloss">{{ outcome.gloss }}</p>
          <p v-if="why" class="why">{{ why }}</p>
        </div>
      </div>
      <button ref="button" type="button" class="btn go" @click="emit('continue')">Continue</button>
    </div>
  </section>
</template>
<style scoped>
.tl-sheet{--tone:var(--success);--tone-ink:var(--success-ink);--tone-tint:var(--success-tint);
  position:fixed;left:0;right:0;bottom:var(--tl-kb,0px);z-index:40;padding:var(--s-5) var(--s-4) calc(var(--s-5) + env(safe-area-inset-bottom));
  background:var(--tone-tint);color:var(--tone-ink);box-shadow:inset 0 1px 0 color-mix(in srgb,var(--tone-ink) 20%,transparent);
  animation:tl-sheet-in var(--dur-swap) var(--ease-out) both}
.tl-sheet.almost{--tone:var(--sun-ink);--tone-ink:var(--sun-ink);--tone-tint:var(--sun-tint)}
.tl-sheet.wrong{--tone:var(--danger);--tone-ink:var(--danger-ink);--tone-tint:var(--danger-tint)}
.inner{width:min(100%,760px);margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:var(--s-5)}
.body{display:flex;align-items:center;gap:var(--s-4);min-width:0;flex:1}
.who{position:relative;flex:none}
.badge{position:absolute;right:-6px;bottom:-6px;display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:var(--tone);color:var(--surface);box-shadow:0 0 0 3px var(--tone-tint);animation:pop 320ms var(--ease-out) 140ms both}
.badge :deep(svg){width:18px;height:18px;stroke-width:3}
/* the character reacts once, after the sheet has landed: a lift when right, a thinking tilt when not */
.disc{display:block}
.disc.lift{animation:tl-lift 400ms var(--ease-out) 200ms both}
.disc.tilt{transform-origin:50% 85%;animation:fb-tilt 500ms var(--ease-out) 200ms both}
@keyframes fb-tilt{0%,100%{transform:none}45%{transform:rotate(-6deg)}}
/* the milestone burst leaves from the badge's centre, under the badge */
.burst-at{position:absolute;right:10px;bottom:10px;width:0;height:0}
.copy{min-width:0}
h2{margin:0 0 var(--s-1);font:900 var(--t-h2)/1.2 var(--font-display);letter-spacing:-.015em;color:var(--tone-ink)}
.copy{animation:rise 360ms var(--ease-out) 60ms both}
p{margin:0 0 2px;line-height:1.45}
.answer span{font-weight:600}
.answer strong{font:800 var(--t-body-lg)/1.3 var(--font-display)}
.gloss{color:var(--ink-2)}
.note{font-weight:600}
.why{margin-top:var(--s-1);color:var(--ink-2)}
.answer-row{display:flex;align-items:center;flex-wrap:wrap;gap:var(--s-1) var(--s-3);margin:2px 0}
.answer-row .answer{margin:0}
.replay{flex:none}
.go{flex:none;min-width:184px;min-height:56px;font-size:1.1875rem;background:var(--success);color:var(--surface);box-shadow:0 4px 0 var(--success-ink)}
.go:active{transform:translateY(3px);box-shadow:0 1px 0 var(--success-ink)}
.almost .go{background:var(--sun-ink);box-shadow:0 4px 0 color-mix(in srgb,var(--sun-ink) 70%,var(--ink))}
.almost .go:active{box-shadow:0 1px 0 color-mix(in srgb,var(--sun-ink) 70%,var(--ink))}
.wrong .go{background:var(--danger);box-shadow:0 4px 0 color-mix(in srgb,var(--danger) 70%,var(--ink))}
.wrong .go:active{box-shadow:0 1px 0 color-mix(in srgb,var(--danger) 70%,var(--ink))}
@media (hover:hover) and (pointer:fine){.go:hover{background:color-mix(in srgb,var(--tone) 88%,var(--ink))}}
@keyframes tl-sheet-in{from{transform:translateY(100%)}to{transform:none}}
@media (max-width:600px){.inner{flex-direction:column;align-items:stretch;gap:var(--s-4)}.go{width:100%}.tl-sheet{padding-top:var(--s-4)}}
@media (prefers-reduced-motion:reduce){.tl-sheet,.badge,.copy,.disc{animation:none}}
</style>
