<script setup lang="ts">
import { computed } from 'vue'
import { comboHeading } from '../../tracks/engine/lesson.js'
import BloomIcon from '../home/BloomIcon.vue'
import SoundToggle from '../SoundToggle.vue'
import AiVoiceLabel from './AiVoiceLabel.vue'
// Close, a flat progress bar in the language's colour, the sound switch, the one honesty chip and a quiet "in a row" counter.
// A right answer sends one shine across the fill; 5 and 10 in a row light the fill a little more; a milestone pulses the
// chip once and is the only time the count is announced to screen readers.
const props = withDefaults(defineProps<{
  progress: number
  /** Right answers in a row. */
  streak: number
  label: string
  honesty: { label: string; detail: string } | null
  /** Goes up by one on each right answer; the shine is re-keyed on it. */
  pulse?: number
  /** The count when a milestone was just reached (3, 5, 10, 15…), else 0. */
  milestone?: number
}>(), { pulse: 0, milestone: 0 })
const emit = defineEmits<{ close: [] }>()
const filled = computed(() => Math.max(0.02, Math.min(1, props.progress)))
const peak = computed(() => props.milestone > 0 && props.streak >= 3)
const announcement = computed(() => (peak.value ? comboHeading(props.streak) : ''))
</script>
<template>
  <header class="tl-top" :class="{ 'has-chip': honesty }">
    <button type="button" class="close" aria-label="Leave lesson" @click="emit('close')"><BloomIcon name="close" /></button>
    <div
      class="bar" :class="{ 'combo-5': streak >= 5, 'combo-10': streak >= 10 }" :style="{ '--filled': filled }"
      role="progressbar" :aria-label="label" aria-valuemin="0" aria-valuemax="100" :aria-valuenow="Math.round(progress * 100)"
    >
      <span class="fill" :style="{ transform: `scaleX(${filled})` }" />
      <!-- The filled part, as a window: it slides with the fill while its frame slides back, so the cloth and the shine
           stay still and are only seen on the fill (transforms only, both on the fill's own timing). -->
      <span class="lit" aria-hidden="true" :style="{ transform: `translateX(${(filled - 1) * 100}%)` }">
        <span class="frame" :style="{ transform: `translateX(${(1 - filled) * 100}%)` }">
          <span class="cloth" />
          <span v-if="pulse > 0" :key="pulse" class="shine" />
        </span>
      </span>
    </div>
    <div class="meta">
      <span :key="peak ? `peak-${streak}` : 'chip'" class="streak" :class="{ on: streak >= 3, peak }">
        <template v-if="streak >= 3"><BloomIcon name="streak" /><b :key="streak">{{ streak }}</b><span class="words"> in a row</span></template>
      </span>
      <AiVoiceLabel v-if="honesty" class="honesty" :label="honesty.label" :detail="honesty.detail" />
    </div>
    <SoundToggle class="sound" />
    <!-- Screen readers hear the count at milestones only (3, 5, 10, then every 5), not at every answer. -->
    <span class="sr-only" aria-live="polite">{{ announcement }}</span>
  </header>
</template>
<style scoped>
.tl-top{display:grid;grid-template-columns:44px minmax(0,1fr) auto 44px;grid-template-areas:'close bar meta sound';align-items:center;min-height:64px}
.close{grid-area:close;display:grid;place-items:center;width:44px;height:44px;margin-right:var(--s-3);padding:0;border:0;border-radius:var(--r-sm);background:transparent;color:var(--ink-3);cursor:pointer;transition:background-color var(--dur-ui) ease,color var(--dur-ui) ease}
.close :deep(svg){width:24px;height:24px}
.sound{grid-area:sound;margin-left:var(--s-2)}
.bar{grid-area:bar;position:relative;height:16px;border-radius:var(--r-pill);background:var(--sunken);box-shadow:inset 0 0 0 1px var(--line);overflow:hidden}
.fill{position:absolute;inset:0;transform-origin:left center;border-radius:var(--r-pill);background:var(--lang,var(--forest));transition:transform 480ms var(--ease-out)}
/* a lighter strip along the top of the fill, like the lit edge of a button; brighter from 5 in a row */
.fill::after{content:"";position:absolute;inset:3px 8px auto 8px;height:4px;border-radius:var(--r-pill);background:#fff;opacity:.28;transition:opacity var(--dur-ui) var(--ease-out)}
.combo-5 .fill::after{opacity:.45}
.lit,.frame{position:absolute;inset:0;transition:transform 480ms var(--ease-out)}
.lit{overflow:hidden;border-radius:var(--r-pill)}
/* From 10 in a row the fill shows the language's strip-cloth band */
.cloth{position:absolute;inset:0;background-image:var(--band,repeating-linear-gradient(-45deg,rgb(255 255 255 / .55) 0 1.5px,transparent 1.5px 5.657px));background-size:48px 16px;background-repeat:repeat;opacity:0;transition:opacity var(--dur-ui) var(--ease-out)}
.combo-10 .cloth{opacity:.5}
/* One shine per right answer: a solid white bar, skewed, crossing the fill once. Hidden unless it is animating. */
.shine{position:absolute;top:0;bottom:0;left:0;width:max(48px,calc(var(--filled) * 20%));opacity:0;animation:tl-shine 700ms var(--ease-in-out) both}
.shine::before{content:"";position:absolute;top:-4px;bottom:-4px;left:50%;width:24px;margin-left:-12px;background:rgb(255 255 255 / .28);transform:skewX(-20deg)}
@keyframes tl-shine{from{opacity:1;transform:translateX(-120%)}to{opacity:1;transform:translateX(520%)}}
.meta{grid-area:meta;display:flex;align-items:center;gap:var(--s-3);min-width:0}
.meta:has(.streak.on),.meta:has(.honesty){margin-left:var(--s-3)}
.streak{position:relative;isolation:isolate;display:inline-flex;align-items:center;gap:var(--s-1);min-height:28px;padding:2px 10px 2px 6px;border-radius:var(--r-pill);background:var(--sun-tint);font:600 var(--t-label)/1.2 var(--font-body);color:var(--sun-ink);white-space:nowrap;opacity:0;transition:opacity var(--dur-ui) var(--ease-out)}
/* the milestone ground: full sun for 1.2 s, faded in and out with opacity */
.streak::before{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;background:var(--sun);opacity:0}
.streak :deep(svg){width:16px;height:16px;color:var(--ember)}
.streak.on{opacity:1}
.streak:empty{display:none}
.streak b{display:inline-block;font:800 var(--t-body)/1 var(--font-display);color:var(--sun-ink);font-variant-numeric:tabular-nums;animation:pop 260ms var(--ease-out) both}
.streak.peak{animation:tl-chip-pulse 400ms var(--ease-out)}
.streak.peak::before{animation:tl-chip-sun 1600ms var(--ease-out) both}
@keyframes tl-chip-pulse{0%,100%{transform:none}40%{transform:scale(1.12)}}
@keyframes tl-chip-sun{0%{opacity:0}12.5%,87.5%{opacity:1}100%{opacity:0}}
/* dark theme: --sun-ink is the sun itself, so the ground stays a deeper amber the count can be read on */
:root[data-theme="dark"] .streak::before{background:color-mix(in srgb,var(--sun) 22%,var(--sun-tint))}
.honesty{flex:none}
@media (hover:hover) and (pointer:fine){.close:hover{background:var(--sunken);color:var(--ink)}}
/* Phone: close, bar and sound on the first row; the count (left) and the honesty chip (right) on a fixed second row,
   so nothing moves when the count appears. */
@media (max-width:599px){
  .tl-top{grid-template-columns:44px minmax(0,1fr) 44px;grid-template-rows:44px 28px;grid-template-areas:'close bar sound' 'meta meta meta';row-gap:var(--s-1);min-height:0;padding:var(--s-2) 0 var(--s-1)}
  .close{margin-right:var(--s-2)}
  .meta,.meta:has(.streak.on),.meta:has(.honesty){height:28px;margin:0;justify-content:space-between}
  .streak{flex:0 1 auto;min-width:0;overflow:hidden}
  .honesty{margin:-8px 0 -8px auto}
  /* the chip sits at the right edge here, so its note opens towards the left */
  .honesty :deep(.note){left:auto;right:0}
}
/* Narrow phones with the honesty chip: the count shows its flame and number only (the words stay for screen readers),
   so the honesty chip is never squeezed. */
@media (max-width:459px){
  .has-chip .streak{gap:2px;padding:2px 7px 2px 5px}
  .has-chip .streak .words{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap}
}
@media (max-width:379px){.has-chip .meta{gap:var(--s-1)}}
@media (prefers-reduced-motion:reduce){.fill,.fill::after,.lit,.frame,.cloth,.streak{transition:none}.streak b,.streak.peak,.streak.peak::before,.shine{animation:none}}
</style>
