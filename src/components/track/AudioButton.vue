<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import type { TrackAudio } from '../../tracks/engine/audio.js'
// Plays one clip from the week's sprite. Renders nothing when the clip has no audio.
// Colours come from the lesson's data-lang (--lang, --lang-tint, --lang-edge), so every language keeps its own key.
const props = withDefaults(defineProps<{ audio: TrackAudio; clipId: string; size?: 'sm' | 'md' | 'lg'; slow?: boolean; autoplay?: boolean; label?: string }>(), {
  size: 'md', slow: false, autoplay: false, label: '',
})
const emit = defineEmits<{ played: [] }>()
const playing = ref(false)
let alive = true
let run = 0
async function play() {
  if (!props.audio.has(props.clipId)) return
  // A newer press stops the clip that is playing; only the newest press may clear the "playing" state.
  const mine = ++run
  playing.value = true
  try { await props.audio.play(props.clipId, { slow: props.slow }) } finally { if (alive && mine === run) playing.value = false }
  if (mine === run) emit('played')
}
onMounted(() => { if (props.autoplay) window.setTimeout(() => { if (alive) void play() }, 220) })
onBeforeUnmount(() => { alive = false })
defineExpose({ play })
</script>
<template>
  <button v-if="audio.has(clipId)" type="button" class="tl-audio" :class="[size, { slow, playing }]" :aria-label="label || (slow ? 'Play slowly' : 'Play audio')" @click="play">
    <svg v-if="!slow" viewBox="0 0 24 24" aria-hidden="true"><path class="cone" d="M4.5 9.5h3l4.5-4v13l-4.5-4h-3z" /><path class="wave w1" d="M15.5 9a4.2 4.2 0 0 1 0 6" /><path class="wave w2" d="M18 6.5a7.6 7.6 0 0 1 0 11" /></svg>
    <span v-else class="slow-text" aria-hidden="true">0.75×</span>
    <span v-if="size === 'lg' && !slow" class="sr-only">{{ label || 'Play audio' }}</span>
  </button>
</template>
<style scoped>
.tl-audio{--fill:var(--lang-tint,var(--forest-50));--tone:var(--lang,var(--forest));--rim:var(--lang-edge,var(--forest-100));
  display:inline-grid;place-items:center;flex:none;width:52px;height:52px;padding:0;border:0;border-radius:var(--r-md);background:var(--fill);color:var(--tone);
  box-shadow:inset 0 0 0 1.5px var(--rim),0 4px 0 var(--rim);cursor:pointer;-webkit-tap-highlight-color:transparent;
  transition:transform var(--dur-press) var(--ease-out),box-shadow var(--dur-press) var(--ease-out),background-color var(--dur-ui) ease}
.tl-audio:active{transform:translateY(3px);box-shadow:inset 0 0 0 1.5px var(--rim),0 1px 0 var(--rim)}
.tl-audio svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.tl-audio .cone{fill:currentColor}
.tl-audio.sm{width:44px;height:44px;border-radius:var(--r-sm);box-shadow:inset 0 0 0 1.5px var(--rim),0 3px 0 var(--rim)}
.tl-audio.sm svg{width:20px;height:20px}
.tl-audio.lg{width:96px;height:96px;border-radius:var(--r-lg);background:var(--tone);color:var(--surface);box-shadow:0 4px 0 color-mix(in srgb,var(--tone) 70%,var(--ink))}
.tl-audio.lg:active{box-shadow:0 1px 0 color-mix(in srgb,var(--tone) 70%,var(--ink))}
.tl-audio.lg svg{width:32px;height:32px}
.tl-audio.slow{width:auto;height:44px;padding:0 var(--s-4);border-radius:var(--r-pill);background:var(--surface);box-shadow:inset 0 0 0 1.5px var(--rim),0 3px 0 var(--rim);font:800 var(--t-small)/1 var(--font-display);font-variant-numeric:tabular-nums}
.tl-audio.playing .w1{animation:tl-wave .9s ease-in-out infinite}.tl-audio.playing .w2{animation:tl-wave .9s ease-in-out .15s infinite}
@media (hover:hover) and (pointer:fine){
  .tl-audio:hover{background:color-mix(in srgb,var(--fill) 70%,var(--rim))}
  .tl-audio.lg:hover{background:color-mix(in srgb,var(--tone) 88%,var(--ink))}
  .tl-audio.slow:hover{background:var(--fill)}
}
@keyframes tl-wave{0%,100%{opacity:1}50%{opacity:.25}}
.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media (prefers-reduced-motion:reduce){.tl-audio{transition:none}.tl-audio.playing .wave{animation:none}}
</style>
