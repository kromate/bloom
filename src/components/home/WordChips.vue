<script setup lang="ts">
// The actual words a day teaches. Tap (or hover) a word and its meaning shows in one shared line under the row, so chips never change width.
import { computed, ref } from 'vue'
interface ChipWord { id: string; text: string; gloss: string }
const props = withDefaults(defineProps<{ words: ReadonlyArray<ChipWord>; limit?: number; compactLimit?: number; hint?: boolean; tone?: 'paper' | 'leaf' | 'deep'; locale?: string }>(), { limit: 0, compactLimit: 0, hint: true, tone: 'paper', locale: undefined })
const picked = ref<string | null>(null)
const hovered = ref<string | null>(null)
const expanded = ref(false)
const shown = computed(() => props.limit > 0 ? props.words.slice(0, props.limit) : props.words)
const hiddenOnPhone = computed(() => !expanded.value && props.compactLimit > 0 && shown.value.length > props.compactLimit ? shown.value.length - props.compactLimit : 0)
const current = computed(() => shown.value.find(word => word.id === (hovered.value ?? picked.value)))
const toggle = (id: string): void => { picked.value = picked.value === id ? null : id }
</script>
<template>
  <div class="word-chips-wrap" :class="`word-chips--${tone}`">
    <ul class="word-chips">
      <li v-for="(word, position) in shown" :key="word.id" :class="{ 'wc-extra': hiddenOnPhone > 0 && position >= compactLimit }">
        <button type="button" class="word-chip" :aria-pressed="picked === word.id" :aria-label="`${word.text}: ${word.gloss}`" @click="toggle(word.id)" @mouseenter="hovered = word.id" @mouseleave="hovered = null" @focus="hovered = word.id" @blur="hovered = null">
          <span class="wc-text" :lang="locale">{{ word.text }}</span>
        </button>
      </li>
      <li v-if="hiddenOnPhone > 0" class="wc-more-item"><button type="button" class="wc-more" @click="expanded = true">+{{ hiddenOnPhone }} more</button></li>
      <li v-if="limit > 0 && words.length > limit" class="wc-rest">+{{ words.length - limit }} more</li>
    </ul>
    <p v-if="hint || current" class="wc-gloss" aria-hidden="true"><template v-if="current"><span class="wc-gloss__word" :lang="locale">{{ current.text }}</span> {{ current.gloss }}</template><template v-else>Tap a word to see what it means.</template></p>
  </div>
</template>
<style scoped>
.word-chips-wrap{display:grid;gap:var(--s-2);min-width:0}
.word-chips{display:flex;flex-wrap:wrap;gap:var(--s-2);margin:0;padding:0;list-style:none}
.word-chips>li{min-width:0;max-width:100%}
.word-chip{display:inline-flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;max-width:100%;padding:var(--s-2) 14px;border:0;border-radius:var(--r-sm);background:var(--surface);color:var(--ink);text-align:left;box-shadow:inset 0 0 0 1.5px var(--line),var(--edge-sm) var(--line);transition:transform var(--dur-press) var(--ease-out),box-shadow var(--dur-press) var(--ease-out),background-color var(--dur-ui) ease}
.word-chip:active{transform:translateY(2px);box-shadow:inset 0 0 0 1.5px var(--line),0 1px 0 var(--line)}
.word-chip[aria-pressed=true]{background:var(--forest-50);box-shadow:inset 0 0 0 2px var(--forest),var(--edge-sm) var(--forest-100)}
.word-chips--leaf .word-chip{box-shadow:inset 0 0 0 1.5px var(--lang-edge,var(--line)),var(--edge-sm) var(--lang-edge,var(--line))}
.word-chips--leaf .word-chip[aria-pressed=true]{background:var(--surface);box-shadow:inset 0 0 0 2px var(--lang,var(--forest)),var(--edge-sm) var(--lang-edge,var(--line))}
@media (hover:hover) and (pointer:fine){.word-chip:hover{background:var(--sunken)}}
.wc-text{font:800 1rem/1.25 var(--font-display);overflow-wrap:anywhere}
.wc-gloss{min-height:1.45em;margin:0;color:var(--ink-3);font-size:var(--t-small);line-height:1.45}
.wc-gloss__word{margin-right:var(--s-1);color:var(--ink);font:800 var(--t-small)/1.45 var(--font-display)}
.word-chips--leaf .wc-gloss{color:var(--ink-2)}
/* On a forest band */
.word-chips--deep .word-chip{background:rgb(255 255 255 / .1);color:var(--on-deep);box-shadow:inset 0 0 0 1.5px rgb(201 219 196 / .32),var(--edge-sm) var(--forest-night)}
.word-chips--deep .word-chip:active{box-shadow:inset 0 0 0 1.5px rgb(201 219 196 / .32),0 1px 0 var(--forest-night)}
.word-chips--deep .word-chip[aria-pressed=true]{background:var(--leaf);color:var(--forest-deep);box-shadow:var(--edge-sm) var(--leaf-edge)}
.word-chips--deep .wc-gloss{color:var(--on-deep-2)}
.word-chips--deep .wc-gloss__word{color:var(--on-deep)}
.word-chips--deep .wc-more{color:var(--leaf)}
.word-chips--deep .wc-rest{color:var(--on-deep-2)}
@media (hover:hover) and (pointer:fine){.word-chips--deep .word-chip:not([aria-pressed=true]):hover{background:rgb(255 255 255 / .18)}}
.wc-more-item{display:none}
.wc-more{min-height:44px;padding:var(--s-2) var(--s-3);border:0;border-radius:var(--r-sm);background:transparent;color:var(--forest);font-size:var(--t-small);font-weight:600;text-decoration:underline;text-underline-offset:4px}
.wc-rest{align-self:center;padding:0 var(--s-1);color:var(--ink-2);font-size:var(--t-small);font-weight:600}
@media (max-width:700px){.wc-extra{display:none}.wc-more-item{display:block}}
</style>
