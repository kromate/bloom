<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Exercise } from '../../tracks/types.js'
import type { LessonKit, Outcome } from '../../tracks/engine/lesson.js'
import { seededOrder } from '../../tracks/engine/lesson.js'
import { feedback, playSfx, vibrateFor, type SfxName, type SfxOptions } from '../../sound/sfx.js'
import BloomIcon from '../home/BloomIcon.vue'
import { displayNameOf } from './names.js'
// Two columns: target text and English meaning. Tap one, then its pair. Matched pairs settle, tick and fade; a wrong
// pair nudges. A target tile plays its clip, and the clip is the response: then only the vibration happens.
const props = defineProps<{ kit: LessonKit; exercise: Exercise; seed: string }>()
const emit = defineEmits<{ ready: [value: boolean] }>()
interface Tile { side: 'target' | 'gloss'; itemId: string; text: string }
const ids = computed(() => (props.exercise.kind === 'match-pairs' ? props.exercise.itemIds.filter(id => props.kit.item(id)) : []))
const left = computed<Tile[]>(() => seededOrder(ids.value.length, `${props.seed}:l`).map(at => ids.value[at] ?? '').map(id => ({ side: 'target', itemId: id, text: props.kit.item(id)?.text ?? '' })))
const right = computed<Tile[]>(() => seededOrder(ids.value.length, `${props.seed}:r`).map(at => ids.value[at] ?? '').map(id => ({ side: 'gloss', itemId: id, text: props.kit.item(id)?.gloss ?? '' })))
const all = computed(() => [...left.value, ...right.value])
const active = ref<Tile | null>(null)
const matched = ref<string[]>([])
const flash = ref<string[]>([])
const missed = ref<string[]>([])
const tileKey = (tile: Tile) => `${tile.side}:${tile.itemId}`
const done = computed(() => ids.value.length > 0 && matched.value.length === ids.value.length)

/** Sound and vibration, or the vibration alone when this tap also started a clip (clips always win). */
function cue(name: SfxName, clip: boolean, options?: SfxOptions) {
  if (clip) vibrateFor(name)
  else feedback(name, options)
}
function tap(tile: Tile) {
  if (matched.value.includes(tile.itemId) || done.value) return
  const clip = tile.side === 'target' && props.kit.listening && props.kit.audio.has(tile.itemId)
  if (clip) void props.kit.audio.play(tile.itemId)
  const current = active.value
  if (!current || current.side === tile.side) {
    const deselect = Boolean(current && tileKey(current) === tileKey(tile))
    active.value = deselect ? null : tile
    if (!clip) { if (deselect) playSfx('untap'); else feedback('tap', { step: 2 }) }
    return
  }
  if (current.itemId === tile.itemId) {
    // Pairs climb the scale: each one sounds a step higher than the last.
    cue('pair', clip, { step: matched.value.length })
    matched.value = [...matched.value, tile.itemId]
    active.value = null
    if (done.value) emit('ready', true)
    return
  }
  // Wrong pair: both items count as missed for review weighting.
  cue('softWrong', clip)
  missed.value = [...new Set([...missed.value, current.itemId, tile.itemId])]
  flash.value = [tileKey(current), tileKey(tile)]
  active.value = null
  window.setTimeout(() => { flash.value = [] }, 320)
}
/** 1–9 (and 0 for 10): left column first, then right. */
function pick(position: number) { const tile = all.value[position - 1]; if (tile) tap(tile) }
function check(): Outcome | null {
  if (!done.value) return null
  return { result: missed.value.length ? 'almost' : 'correct', missedItemIds: missed.value, skipFeedback: true }
}
const stateOf = (tile: Tile) => (matched.value.includes(tile.itemId) ? 'matched' : flash.value.includes(tileKey(tile)) ? 'flash' : active.value && tileKey(active.value) === tileKey(tile) ? 'active' : '')
defineExpose({ check, pick })
</script>
<template>
  <section class="tl-match">
    <h2 class="prompt">Match the pairs</h2>
    <div class="columns">
      <div class="col" role="group" :aria-label="`${displayNameOf(kit.content)} words`">
        <button v-for="(tile, position) in left" :key="tileKey(tile)" type="button" class="tile target" :class="stateOf(tile)" :lang="kit.content.locale" :disabled="stateOf(tile) === 'matched'" :aria-pressed="stateOf(tile) === 'active'" @click="tap(tile)">
          <span class="num" aria-hidden="true"><BloomIcon v-if="stateOf(tile) === 'matched'" name="check" /><template v-else>{{ position + 1 }}</template></span><span class="text">{{ tile.text }}</span>
        </button>
      </div>
      <div class="col" role="group" aria-label="Meanings">
        <button v-for="(tile, position) in right" :key="tileKey(tile)" type="button" class="tile" :class="stateOf(tile)" lang="en" :disabled="stateOf(tile) === 'matched'" :aria-pressed="stateOf(tile) === 'active'" @click="tap(tile)">
          <span class="num" aria-hidden="true"><BloomIcon v-if="stateOf(tile) === 'matched'" name="check" /><template v-else>{{ (left.length + position + 1) % 10 }}</template></span><span class="text">{{ tile.text }}</span>
        </button>
      </div>
    </div>
    <p class="status" aria-live="polite">{{ done ? (missed.length ? 'All matched. The tricky ones will come back later.' : 'All matched.') : `${matched.length} of ${ids.length} matched` }}</p>
  </section>
</template>
<style scoped>
.tl-match{display:grid;gap:var(--s-5)}
.prompt{margin:0;font:900 var(--t-h2)/1.2 var(--font-display);letter-spacing:-.015em}
.columns{display:grid;grid-template-columns:1fr 1fr;gap:var(--s-3)}
.col{display:grid;gap:var(--s-3);align-content:start}
.tile{--rim:var(--line);position:relative;display:flex;align-items:center;gap:var(--s-3);min-height:56px;padding:var(--s-3);border:0;border-radius:var(--r-md);background:var(--surface);color:var(--ink);text-align:left;cursor:pointer;
  box-shadow:inset 0 0 0 1.5px var(--rim),0 3px 0 var(--rim);-webkit-tap-highlight-color:transparent;
  transition:transform var(--dur-press) var(--ease-out),box-shadow var(--dur-press) var(--ease-out),opacity var(--dur-swap) ease,background-color var(--dur-ui) ease}
.tile:active:not(:disabled){transform:translateY(3px);box-shadow:inset 0 0 0 1.5px var(--rim),0 0 0 var(--rim)}
.tile .num{display:grid;place-items:center;flex:none;width:24px;height:24px;border-radius:var(--r-xs);box-shadow:inset 0 0 0 1.5px var(--line-strong);color:var(--ink-3);font:600 var(--t-label)/1 var(--font-body);font-variant-numeric:tabular-nums}
.tile .text{font:600 var(--t-body)/1.3 var(--font-body);overflow-wrap:anywhere}
.tile.target .text{font:800 var(--t-body-lg)/1.25 var(--font-display)}
.tile.active{--rim:var(--lang-edge,var(--forest-100));background:var(--info-tint);box-shadow:inset 0 0 0 2px var(--lang,var(--forest)),0 3px 0 var(--rim)}
.tile.active .num{box-shadow:none;background:var(--lang,var(--forest));color:var(--surface)}
.tile.flash{--rim:color-mix(in srgb,var(--danger) 35%,var(--danger-tint));background:var(--danger-tint);color:var(--danger-ink);box-shadow:inset 0 0 0 2px var(--danger),0 3px 0 var(--rim);animation:tl-nudge 320ms var(--ease-out)}
/* A match settles once (220 ms), its number turns into a tick, then the pair fades back. */
.tile.matched{opacity:.45;background:var(--success-tint);color:var(--success-ink);box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--success) 35%,var(--success-tint));cursor:default;
  animation:tl-settle 220ms var(--ease-out);transition-delay:0ms,0ms,220ms,0ms}
.tile.matched .num{box-shadow:none;background:var(--success);color:var(--surface);animation:tl-tick 220ms var(--ease-out) both}
.tile .num :deep(svg){width:16px;height:16px;stroke-width:2.6}
.status{margin:0;color:var(--ink-3);font-size:var(--t-small)}
@media (hover:hover) and (pointer:fine){.tile:hover:not(:disabled):not(.active):not(.flash){background:var(--sunken)}}
@media (min-width:700px){.prompt{font-size:var(--t-word)}}
/* Phones hide the number keys; the tick still shows, in the corner, so the text does not move. */
@media (max-width:420px){.tile{padding:var(--s-2) var(--s-3);gap:var(--s-2)}.tile .num{display:none}.tile.matched .num{display:grid;position:absolute;top:6px;right:6px;width:20px;height:20px}.tile.matched .num :deep(svg){width:14px;height:14px}}
@media (prefers-reduced-motion:reduce){.tile{transition:none}.tile.flash,.tile.matched,.tile.matched .num{animation:none}}
</style>
