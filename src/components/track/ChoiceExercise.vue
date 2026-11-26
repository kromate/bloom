<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Exercise } from '../../tracks/types.js'
import type { LessonKit, Outcome } from '../../tracks/engine/lesson.js'
import { whyFromItem } from '../../tracks/engine/lesson.js'
import { tokenParts } from '../../tracks/engine/grade.js'
import { feedback } from '../../sound/sfx.js'
import AudioButton from './AudioButton.vue'
import BloomIcon from '../home/BloomIcon.vue'
import { displayNameOf } from './names.js'
// listen-tap (hear, tap the words), meaning (to-en / from-en) and fill-blank (pick the missing word).
const props = defineProps<{ kit: LessonKit; exercise: Exercise }>()
const emit = defineEmits<{ ready: [value: boolean] }>()
interface Option { key: string; text: string; target: boolean }

const ex = computed(() => props.exercise)
const item = computed(() => (ex.value.kind === 'listen-tap' || ex.value.kind === 'meaning' ? props.kit.item(ex.value.itemId) : undefined))
const sentence = computed(() => (ex.value.kind === 'fill-blank' ? props.kit.sentence(ex.value.sentenceId) : undefined))
const blank = computed(() => {
  if (ex.value.kind !== 'fill-blank' || !sentence.value) return null
  const token = sentence.value.tokens[ex.value.blankIndex] ?? ''
  return { index: ex.value.blankIndex, ...tokenParts(token) }
})
const options = computed<Option[]>(() => {
  const value = ex.value
  if (value.kind === 'listen-tap') return value.choiceIds.map(id => ({ key: id, text: props.kit.item(id)?.text ?? '', target: true }))
  if (value.kind === 'meaning') return value.choiceIds.map(id => ({ key: id, text: value.direction === 'to-en' ? props.kit.item(id)?.gloss ?? '' : props.kit.item(id)?.text ?? '', target: value.direction === 'from-en' }))
  if (value.kind === 'fill-blank') return value.choices.map((choice, position) => ({ key: `${position}:${choice}`, text: choice, target: true }))
  return []
})
const correctKey = computed(() => {
  const value = ex.value
  if (value.kind === 'listen-tap' || value.kind === 'meaning') return value.itemId
  if (value.kind === 'fill-blank') return options.value.find(option => option.text === blank.value?.core)?.key ?? ''
  return ''
})
const selected = ref<string | null>(null)
const checked = ref(false)
function choose(key: string) {
  if (checked.value) return
  selected.value = key
  emit('ready', true)
  const value = ex.value
  // Hearing a target-language option is part of learning it (never in listen-tap, which would give the answer away).
  // When the clip plays it is the response; otherwise a soft tap confirms the choice.
  if (value.kind === 'meaning' && value.direction === 'from-en' && props.kit.listening && props.kit.audio.has(key)) void props.kit.audio.play(key)
  else feedback('tap', { step: 2 })
}
function pick(position: number) { const option = options.value[position - 1]; if (option) choose(option.key) }

const prompt = computed(() => {
  const value = ex.value
  if (value.kind === 'listen-tap') return 'Tap what you hear'
  if (value.kind === 'fill-blank') return 'Complete the sentence'
  if (value.kind === 'meaning' && value.direction === 'to-en') return props.kit.english ? 'What does this phrase mean?' : 'What does this mean?'
  return props.kit.english ? 'Which phrase fits?' : `How do you say this in ${displayNameOf(props.kit.content)}?`
})
const clipId = computed(() => {
  const value = ex.value
  if (value.kind === 'listen-tap' || value.kind === 'meaning') return value.itemId
  if (value.kind === 'fill-blank') return value.sentenceId
  return ''
})
function replay() {
  const value = ex.value
  if (value.kind === 'listen-tap' || (value.kind === 'meaning' && value.direction === 'to-en') || checked.value) {
    if (props.kit.audio.has(clipId.value)) void props.kit.audio.play(clipId.value)
  }
}
/** The item the blank stands for, matched on the word without its punctuation. */
const blankItem = computed(() => {
  const core = blank.value?.core.toLocaleLowerCase()
  if (!core) return undefined
  return (sentence.value?.itemIds ?? []).map(id => props.kit.item(id)).find(found => found?.text.toLocaleLowerCase() === core)
})
/**
 * One line on a wrong pick (PLAN §4 row 5). Meaning and listen-tap: name what the picked option really is, in the
 * other language from the one on the tile. Otherwise, or when the pick is not an item, the right item's own note.
 */
function whyWrong(pickedKey: string): string | undefined {
  const value = ex.value
  if (value.kind === 'listen-tap' || value.kind === 'meaning') {
    const picked = props.kit.item(pickedKey)
    if (picked && picked.id !== value.itemId && picked.text && picked.gloss) {
      if (value.kind === 'meaning' && value.direction === 'to-en') return `You chose “${picked.gloss}”, which is ${picked.text} in ${displayNameOf(props.kit.content)}.`
      return `You chose ${picked.text}, which means “${picked.gloss}”.`
    }
    return whyFromItem(item.value)
  }
  return whyFromItem(blankItem.value)
}
function check(): Outcome | null {
  if (!selected.value) return null
  checked.value = true
  const right = selected.value === correctKey.value
  const value = ex.value
  const replayId = props.kit.audio.has(clipId.value) ? clipId.value : undefined
  const missed = right ? [] : value.kind === 'fill-blank' ? sentence.value?.itemIds ?? [] : item.value ? [item.value.id] : []
  const why = right ? undefined : whyWrong(selected.value)
  if (value.kind === 'fill-blank') {
    return { result: right ? 'correct' : 'wrong', answer: props.kit.textOf(value.sentenceId), gloss: sentence.value?.gloss, replayId, missedItemIds: missed, why }
  }
  if (value.kind === 'meaning' && value.direction === 'to-en') {
    return { result: right ? 'correct' : 'wrong', answer: item.value?.gloss, gloss: item.value?.text, replayId, missedItemIds: missed, why }
  }
  return { result: right ? 'correct' : 'wrong', answer: item.value?.text, gloss: item.value?.gloss, replayId, missedItemIds: missed, why }
}
/** The learner's own pick was right: that tile (and only that one) settles once. */
const settled = computed(() => checked.value && selected.value === correctKey.value)
const state = (key: string) => {
  if (!checked.value) return selected.value === key ? 'selected' : ''
  if (key === correctKey.value) return 'right'
  return selected.value === key ? 'wrong' : 'dim'
}
defineExpose({ check, pick, replay })
</script>
<template>
  <section class="tl-choice" :class="ex.kind">
    <h2 class="prompt">{{ prompt }}</h2>

    <div v-if="ex.kind === 'listen-tap'" class="listen">
      <AudioButton :audio="kit.audio" :clip-id="clipId" size="lg" :autoplay="kit.listening" label="Play the audio" />
      <AudioButton :audio="kit.audio" :clip-id="clipId" size="sm" slow />
    </div>

    <div v-else-if="ex.kind === 'meaning' && ex.direction === 'to-en' && item" class="stimulus">
      <AudioButton :audio="kit.audio" :clip-id="item.id" size="md" :autoplay="kit.listening" />
      <p class="target" :lang="kit.content.locale">{{ item.text }}</p>
    </div>

    <div v-else-if="ex.kind === 'meaning' && item" class="stimulus english">
      <p class="target">“{{ item.gloss }}”</p>
    </div>

    <div v-else-if="ex.kind === 'fill-blank' && sentence && blank" class="sentence">
      <p class="line" :lang="kit.content.locale">
        <template v-for="(token, position) in sentence.tokens" :key="position">
          <span v-if="position !== blank.index" class="tok">{{ token }}</span>
          <span v-else class="tok">{{ blank.lead }}<span class="gap" :class="{ filled: selected }">{{ selected ? options.find(option => option.key === selected)?.text : '\u00a0' }}</span>{{ blank.trail }}</span>
          {{ ' ' }}
        </template>
      </p>
      <p class="gloss">{{ sentence.gloss }}</p>
    </div>

    <div class="options" role="group" :aria-label="prompt">
      <button
        v-for="(option, position) in options" :key="option.key" type="button" class="tile tl-choice-tile" :class="[state(option.key), { settle: settled && option.key === correctKey }]"
        :aria-pressed="selected === option.key" :disabled="checked && state(option.key) === 'dim'" @click="choose(option.key)"
      >
        <span class="num" aria-hidden="true">
          <BloomIcon v-if="state(option.key) === 'right'" name="check" />
          <BloomIcon v-else-if="state(option.key) === 'wrong'" name="close" />
          <template v-else>{{ position + 1 }}</template>
        </span>
        <span class="text" :lang="option.target ? kit.content.locale : 'en'">{{ option.text }}</span>
      </button>
    </div>
  </section>
</template>
<style scoped>
.tl-choice{display:grid;gap:var(--s-5)}
.prompt{margin:0;font:900 var(--t-h2)/1.2 var(--font-display);letter-spacing:-.015em}
.listen{display:flex;align-items:center;justify-content:flex-start;gap:var(--s-4)}
.stimulus{display:flex;align-items:center;gap:var(--s-4);padding:var(--s-5);border-radius:var(--r-lg);background:var(--surface);box-shadow:inset 0 0 0 1px var(--line)}
.stimulus .target{margin:0;font:900 var(--t-word)/1.25 var(--font-display);letter-spacing:-.02em;overflow-wrap:anywhere}
.stimulus.english .target{font-weight:800;font-size:var(--t-h2);line-height:1.3;color:var(--ink-2)}
.sentence{padding:var(--s-5);border-radius:var(--r-lg);background:var(--surface);box-shadow:inset 0 0 0 1px var(--line)}
.line{margin:0;font:800 var(--t-h2)/1.7 var(--font-display)}
.tok{white-space:nowrap}
.gap{display:inline-block;min-width:4ch;margin:0;padding:0 var(--s-1);border-bottom:3px solid var(--line-strong);color:var(--lang,var(--forest));text-align:center;line-height:1.3;transition:border-color var(--dur-ui) ease,background-color var(--dur-ui) ease}
.gap.filled{min-width:0;border-color:var(--lang,var(--forest));background:var(--lang-tint,var(--forest-50));border-radius:var(--r-xs) var(--r-xs) 0 0}
.sentence .gloss{margin:var(--s-2) 0 0;color:var(--ink-2)}
.options{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:var(--s-3)}
.fill-blank .options,.listen-tap .options{grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr))}
.tile{--rim:var(--line);position:relative;display:flex;align-items:center;gap:var(--s-3);min-height:56px;padding:var(--s-3) var(--s-4);border:0;border-radius:var(--r-md);background:var(--surface);color:var(--ink);text-align:left;cursor:pointer;
  box-shadow:inset 0 0 0 1.5px var(--rim),0 3px 0 var(--rim);-webkit-tap-highlight-color:transparent;
  transition:transform var(--dur-press) var(--ease-out),box-shadow var(--dur-press) var(--ease-out),background-color var(--dur-ui) ease}
.tile:active:not(:disabled){transform:translateY(3px);box-shadow:inset 0 0 0 1.5px var(--rim),0 0 0 var(--rim)}
.tile .num{display:grid;place-items:center;flex:none;width:24px;height:24px;border-radius:var(--r-xs);box-shadow:inset 0 0 0 1.5px var(--line-strong);color:var(--ink-3);font:600 var(--t-label)/1 var(--font-body);font-variant-numeric:tabular-nums}
.tile .num :deep(svg){width:16px;height:16px;stroke-width:2.6}
.tile .text{font:800 var(--t-body-lg)/1.3 var(--font-display);overflow-wrap:anywhere}
.tile[lang="en"] .text,.tile .text[lang="en"]{font:600 var(--t-body-lg)/1.35 var(--font-body)}
.tile.selected{--rim:var(--lang-edge,var(--forest-100));background:var(--info-tint);box-shadow:inset 0 0 0 2px var(--lang,var(--forest)),0 3px 0 var(--rim)}
.tile.selected .num{box-shadow:none;background:var(--lang,var(--forest));color:var(--surface)}
.tile.right{--rim:color-mix(in srgb,var(--success) 35%,var(--success-tint));background:var(--success-tint);color:var(--success-ink);box-shadow:inset 0 0 0 2px var(--success),0 3px 0 var(--rim)}
.tile.right .num{box-shadow:none;background:var(--success);color:var(--surface)}
/* A right answer gets one short response: the tile settles, its tick pops a beat later (PLAN §2). */
.tile.settle{animation:tl-settle 360ms var(--ease-out)}
.tile.settle .num{animation:tl-tick 220ms var(--ease-out) 60ms both}
.tile.wrong{--rim:color-mix(in srgb,var(--danger) 35%,var(--danger-tint));background:var(--danger-tint);color:var(--danger-ink);box-shadow:inset 0 0 0 2px var(--danger),0 3px 0 var(--rim);animation:tl-nudge 320ms var(--ease-out)}
.tile.wrong .num{box-shadow:none;background:var(--danger);color:var(--surface)}
.tile.dim{opacity:.55}
.tile:disabled{cursor:default}
@media (hover:hover) and (pointer:fine){.tile:hover:not(:disabled):not(.selected):not(.right):not(.wrong){background:var(--sunken)}}
@media (min-width:700px){.prompt{font-size:var(--t-word)}}
@media (prefers-reduced-motion:reduce){.tile,.gap{transition:none}.tile.wrong,.tile.settle,.tile.settle .num{animation:none}}
</style>
