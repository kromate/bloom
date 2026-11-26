<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import BloomIcon from '../home/BloomIcon.vue'
// The lesson's one honesty chip (BRAND.md §1): "AI voice · speaker review pending" in the top bar, with the full
// sentence on tap. One chip per screen replaces the two labels that used to sit under every exercise.
defineProps<{ label: string; detail: string }>()
const open = ref(false)
const root = ref<HTMLElement | null>(null)
const detailId = `tl-honesty-${Math.random().toString(36).slice(2, 8)}`
function onDocument(event: PointerEvent) {
  if (root.value && event.target instanceof Node && !root.value.contains(event.target)) close()
}
function toggle() {
  open.value = !open.value
  if (open.value) document.addEventListener('pointerdown', onDocument)
  else document.removeEventListener('pointerdown', onDocument)
}
function close() { open.value = false; document.removeEventListener('pointerdown', onDocument) }
/** Escape closes the note first; the lesson's own Escape (leave) only runs when the note is closed. */
function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && open.value) { event.preventDefault(); event.stopPropagation(); close() }
}
function onFocusOut(event: FocusEvent) {
  if (root.value && event.relatedTarget instanceof Node && root.value.contains(event.relatedTarget)) return
  if (event.relatedTarget) close()
}
onBeforeUnmount(() => document.removeEventListener('pointerdown', onDocument))
</script>
<template>
  <span ref="root" class="tl-honesty" @keydown="onKeydown" @focusout="onFocusOut">
    <button type="button" class="chip" :aria-expanded="open" :aria-controls="detailId" @click="toggle">
      <span class="dot" aria-hidden="true" />{{ label }}<BloomIcon name="info" class="info" />
    </button>
    <span v-show="open" :id="detailId" class="note" role="note">{{ detail }}</span>
  </span>
</template>
<style scoped>
.tl-honesty{position:relative;display:inline-flex;min-width:0}
.chip{position:relative;isolation:isolate;display:inline-flex;align-items:center;gap:var(--s-2);min-height:44px;max-width:100%;padding:0 var(--s-3);border:0;background:none;color:var(--sun-ink);font:600 var(--t-label)/1.2 var(--font-body);white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent}
.chip::before{content:"";position:absolute;inset:10px 0;z-index:-1;border-radius:var(--r-pill);background:var(--sun-tint);transition:background-color var(--dur-ui) var(--ease-out)}
.dot{flex:none;width:8px;height:8px;border-radius:50%;box-shadow:inset 0 0 0 1.5px currentColor}
.info{width:16px;height:16px;opacity:.8}
.note{position:absolute;top:calc(100% + var(--s-1));right:0;z-index:50;width:min(300px,calc(100vw - 32px));padding:var(--s-3) var(--s-4);border-radius:var(--r-md);background:var(--surface);color:var(--ink-2);font:400 var(--t-small)/1.45 var(--font-body);box-shadow:var(--float)}
@media (hover:hover) and (pointer:fine){.chip:hover::before{background:color-mix(in srgb,var(--sun-tint) 80%,var(--sun-edge))}}
@media (max-width:599px){.note{left:0;right:auto}}
@media (prefers-reduced-motion:reduce){.chip::before{transition:none}}
</style>
