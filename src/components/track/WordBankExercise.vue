<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Exercise } from '../../tracks/types.js'
import type { LessonKit, Outcome } from '../../tracks/engine/lesson.js'
import { gradeTokens, tokenParts } from '../../tracks/engine/grade.js'
import { feedback, playSfx } from '../../sound/sfx.js'
import AudioButton from './AudioButton.vue'
import { displayNameOf } from './names.js'
// Build the translation from word tiles. Tap a tile to place it, tap a placed tile to send it back.
const props = defineProps<{ kit: LessonKit; exercise: Exercise }>()
const emit = defineEmits<{ ready: [value: boolean] }>()
const ex = computed(() => (props.exercise.kind === 'word-bank' ? props.exercise : null))
const sentence = computed(() => (ex.value ? props.kit.sentence(ex.value.sentenceId) : undefined))
const toEnglish = computed(() => ex.value?.direction === 'to-en')
const tiles = computed(() => ex.value?.tiles ?? [])
const placed = ref<number[]>([])
const checked = ref(false)
/** Set by check(): drives the answer row's success lift or wrong nudge. */
const result = ref<Outcome['result'] | null>(null)
/** Tiles show the word without the sentence's punctuation ("mma." → "mma"); grading ignores edge punctuation too. */
const face = (text: string) => tokenParts(text).core || text
const bank = computed(() => tiles.value.map((text, index) => ({ text: face(text), index, used: placed.value.includes(index) })))
const languageName = computed(() => displayNameOf(props.kit.content))

function place(index: number) {
  if (checked.value || placed.value.includes(index)) return
  // Each placed tile is one note higher, so building a sentence plays a rising run.
  feedback('tap', { step: placed.value.length })
  placed.value = [...placed.value, index]
  emit('ready', placed.value.length > 0)
}
function unplace(position: number) {
  if (checked.value) return
  playSfx('untap')
  placed.value = placed.value.filter((_, at) => at !== position)
  emit('ready', placed.value.length > 0)
}
/** 1–9 pick the n-th tile still in the bank. */
function pick(position: number) {
  const available = bank.value.filter(tile => !tile.used)
  const tile = available[position - 1]
  if (tile) place(tile.index)
}
function backspace() { if (placed.value.length) unplace(placed.value.length - 1) }
function replay() { if (toEnglish.value && sentence.value && props.kit.audio.has(sentence.value.id)) void props.kit.audio.play(sentence.value.id) }
function check(): Outcome | null {
  const current = sentence.value
  if (!current || !placed.value.length) return null
  checked.value = true
  const answerTokens = placed.value.map(index => tiles.value[index] ?? '')
  const expected = toEnglish.value ? current.glossTokens : current.tokens
  const grade = gradeTokens(answerTokens, expected, { tonal: !toEnglish.value && props.kit.content.tonal })
  const replayId = props.kit.audio.has(current.id) ? current.id : undefined
  const answer = toEnglish.value ? current.gloss : props.kit.textOf(current.id)
  const gloss = toEnglish.value ? props.kit.textOf(current.id) : current.gloss
  result.value = grade.result
  return {
    result: grade.result, note: grade.note, answer, gloss, replayId,
    missedItemIds: grade.result === 'correct' ? [] : current.itemIds,
  }
}
defineExpose({ check, pick, backspace, replay })
</script>
<template>
  <section v-if="ex && sentence" class="tl-bank">
    <h2 class="prompt">{{ toEnglish ? 'Translate this sentence' : `Say this in ${languageName}` }}</h2>
    <div class="source">
      <template v-if="toEnglish">
        <AudioButton :audio="kit.audio" :clip-id="sentence.id" size="md" :autoplay="kit.listening" />
        <p class="text" :lang="kit.content.locale">{{ kit.textOf(sentence.id) }}</p>
      </template>
      <p v-else class="text english">“{{ sentence.gloss }}”</p>
    </div>
    <div class="answer" :class="{ 'is-empty': !placed.length, 'is-right': result === 'correct' || result === 'almost', 'is-wrong': result === 'wrong' }" aria-label="Your answer" role="list">
      <TransitionGroup name="tl-tile">
        <button v-for="(tileIndex, position) in placed" :key="tileIndex" type="button" role="listitem" class="tile placed" :disabled="checked" :lang="toEnglish ? 'en' : kit.content.locale" :aria-label="`${face(tiles[tileIndex] ?? '')}, remove`" :style="{ '--i': position }" @click="unplace(position)">{{ face(tiles[tileIndex] ?? '') }}</button>
      </TransitionGroup>
      <span v-if="!placed.length" class="hint">Tap the words below in order</span>
    </div>
    <div class="bank" role="group" aria-label="Word tiles">
      <span v-for="(tile, position) in bank" :key="tile.index" class="slot">
        <button type="button" class="tile" :class="{ used: tile.used }" :disabled="tile.used || checked" :aria-hidden="tile.used" :tabindex="tile.used ? -1 : 0" :lang="toEnglish ? 'en' : kit.content.locale" @click="place(tile.index)">{{ tile.text }}<span class="sr-only"> (tile {{ position + 1 }})</span></button>
      </span>
    </div>
  </section>
</template>
<style scoped>
.tl-bank{display:grid;gap:var(--s-5)}
.prompt{margin:0;font:900 var(--t-h2)/1.2 var(--font-display);letter-spacing:-.015em}
.source{display:flex;align-items:center;gap:var(--s-4);padding:var(--s-5);border-radius:var(--r-lg);background:var(--surface);box-shadow:inset 0 0 0 1px var(--line)}
.text{margin:0;font:800 var(--t-h2)/1.35 var(--font-display);overflow-wrap:anywhere}
.text.english{color:var(--ink-2)}
/* Two ruled lines, one per row of tiles (48px tiles + 12px gap). */
.answer{position:relative;display:flex;flex-wrap:wrap;align-content:flex-start;gap:var(--s-3);min-height:124px;padding:var(--s-2) 0}
.answer::before,.answer::after{content:"";position:absolute;left:0;right:0;height:2px;border-radius:1px;background:var(--line);pointer-events:none}
.answer::before{top:62px}.answer::after{top:122px}
.hint{align-self:center;min-height:48px;display:flex;align-items:center;color:var(--ink-3);font-size:var(--t-small)}
.bank{display:flex;flex-wrap:wrap;justify-content:flex-start;gap:var(--s-3)}
.slot{display:inline-flex;border-radius:var(--r-sm);background:var(--sunken)}
.tile{min-height:48px;padding:var(--s-2) var(--s-4);border:0;border-radius:var(--r-sm);background:var(--surface);color:var(--ink);font:800 var(--t-body-lg)/1.25 var(--font-display);cursor:pointer;
  box-shadow:inset 0 0 0 1.5px var(--line),0 3px 0 var(--line);-webkit-tap-highlight-color:transparent;
  transition:transform var(--dur-press) var(--ease-out),box-shadow var(--dur-press) var(--ease-out),background-color var(--dur-ui) ease,opacity var(--dur-press) ease}
.tile[lang="en"]{font:600 var(--t-body-lg)/1.25 var(--font-body)}
.tile:active:not(:disabled){transform:translateY(3px);box-shadow:inset 0 0 0 1.5px var(--line),0 0 0 var(--line)}
.tile.placed{background:var(--lang-tint,var(--forest-50));box-shadow:inset 0 0 0 1.5px var(--lang-edge,var(--forest-100)),0 3px 0 var(--lang-edge,var(--forest-100))}
.tile.used{opacity:0;pointer-events:none}
.tile.placed:disabled{opacity:1;cursor:default}
/* Checked (PLAN §2): right turns the placed tiles to the success tint and lifts the first eight, 40 ms apart;
   wrong tints them and nudges the whole row once. Reduced motion keeps the tint only. */
.answer.is-right .tile.placed{background:var(--success-tint);color:var(--success-ink);box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--success) 45%,var(--success-tint)),0 3px 0 color-mix(in srgb,var(--success) 35%,var(--success-tint))}
.answer.is-right .tile.placed:nth-child(-n+8){animation:tl-lift 280ms var(--ease-out) both;animation-delay:calc(var(--i,0) * 40ms)}
.answer.is-wrong .tile.placed{background:var(--danger-tint);color:var(--danger-ink);box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--danger) 45%,var(--danger-tint)),0 3px 0 color-mix(in srgb,var(--danger) 35%,var(--danger-tint))}
.answer.is-wrong{animation:tl-nudge 320ms var(--ease-out)}
@media (hover:hover) and (pointer:fine){.tile:hover:not(:disabled):not(.placed){background:var(--sunken)}}
@media (min-width:700px){.prompt{font-size:var(--t-word)}}
.tl-tile-enter-active{transition:opacity var(--dur-ui) var(--ease-out),transform var(--dur-ui) var(--ease-out)}
.tl-tile-leave-active{transition:opacity 160ms ease}
.tl-tile-enter-from{opacity:0;transform:translateY(8px)}
.tl-tile-leave-to{opacity:0}
.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media (prefers-reduced-motion:reduce){.tile,.tl-tile-enter-active,.tl-tile-leave-active{transition:none}.tl-tile-enter-from{transform:none}.answer.is-wrong,.answer.is-right .tile.placed{animation:none}}
</style>
