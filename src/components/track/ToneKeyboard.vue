<script setup lang="ts">
import { computed, ref } from 'vue'
import { letterCase, toneKeyInfo } from '../../tracks/engine/keyboard.js'
// Special letters and tone marks for typing answers. Keys never take focus from the text field on touch or mouse,
// so the phone keyboard stays open; keyboard users can Tab here and the field gets focus back after each key.
const props = defineProps<{ letters: string[]; toneMarks: string[]; tonal: boolean; locale: string }>()
const emit = defineEmits<{ insert: [text: string]; tone: [mark: string] }>()
const upper = ref(false)
const keys = computed(() => props.letters.map(letter => letterCase(letter, upper.value)))
const tones = computed(() => (props.tonal ? props.toneMarks.map(toneKeyInfo) : []))
</script>
<template>
  <div v-if="keys.length || tones.length" class="tl-keys" role="group" aria-label="Special letters">
    <button v-if="keys.length" type="button" class="key shift" :class="{ on: upper }" :aria-pressed="upper" aria-label="Capital letters" @pointerdown.prevent @click="upper = !upper">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4l7 8h-4v7H9v-7H5z" /></svg>
    </button>
    <button v-for="key in keys" :key="key" type="button" class="key" :lang="locale" :aria-label="`Type ${key}`" @pointerdown.prevent @click="emit('insert', key)">{{ key }}</button>
    <span v-if="tones.length && keys.length" class="sep" aria-hidden="true" />
    <button v-for="tone in tones" :key="tone.mark" type="button" class="key tone" :aria-label="`${tone.name}: add to the last vowel`" :title="`${tone.name} on the last vowel`" @pointerdown.prevent @click="emit('tone', tone.mark)">
      <span class="mark" aria-hidden="true">{{ tone.preview }}</span>
    </button>
  </div>
</template>
<style scoped>
.tl-keys{display:flex;flex-wrap:wrap;align-items:center;gap:var(--s-2);padding:var(--s-3);border-radius:var(--r-lg);background:var(--sunken)}
.key{display:grid;place-items:center;min-width:44px;height:44px;padding:0 var(--s-3);border:0;border-radius:var(--r-sm);background:var(--surface);color:var(--ink);font:800 var(--t-h3)/1 var(--font-display);cursor:pointer;
  box-shadow:inset 0 0 0 1.5px var(--line),0 3px 0 var(--line);-webkit-tap-highlight-color:transparent;
  transition:transform var(--dur-press) var(--ease-out),box-shadow var(--dur-press) var(--ease-out)}
.key:active{transform:translateY(3px);box-shadow:inset 0 0 0 1.5px var(--line),0 0 0 var(--line)}
.key.shift svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round}
.key.shift.on{background:var(--forest-50);color:var(--forest);box-shadow:inset 0 0 0 2px var(--forest),0 3px 0 var(--forest-100)}
.key.tone{background:var(--lang-tint,var(--forest-50));color:var(--lang,var(--forest));box-shadow:inset 0 0 0 1.5px var(--lang-edge,var(--forest-100)),0 3px 0 var(--lang-edge,var(--forest-100))}
.key.tone:active{box-shadow:inset 0 0 0 1.5px var(--lang-edge,var(--forest-100)),0 0 0 var(--lang-edge,var(--forest-100))}
.mark{font-size:1.5rem;line-height:1.2}
.sep{width:1px;height:32px;background:var(--line-strong);margin:0 var(--s-1)}
@media (hover:hover) and (pointer:fine){.key:hover:not(.on):not(.tone){background:var(--sunken)}}
@media (prefers-reduced-motion:reduce){.key{transition:none}}
</style>
