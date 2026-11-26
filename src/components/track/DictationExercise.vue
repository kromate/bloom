<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from 'vue'
import type { Exercise } from '../../tracks/types.js'
import type { LessonKit, Outcome } from '../../tracks/engine/lesson.js'
import { whyFromItem } from '../../tracks/engine/lesson.js'
import { gradeTyped } from '../../tracks/engine/grade.js'
import { applyToneMark, insertText } from '../../tracks/engine/keyboard.js'
import AudioButton from './AudioButton.vue'
import BloomIcon from '../home/BloomIcon.vue'
import { displayNameOf } from './names.js'
import ToneKeyboard from './ToneKeyboard.vue'
// Type what you hear (or, without audio, write the phrase from its meaning). Tone marks and special letters matter.
// Typing is silent on purpose; after Check the field shows the result (a tick at its edge, or one nudge).
const props = defineProps<{ kit: LessonKit; exercise: Exercise }>()
const emit = defineEmits<{ ready: [value: boolean] }>()
const ex = computed(() => (props.exercise.kind === 'dictation' ? props.exercise : null))
const clipId = computed(() => ex.value?.itemId ?? ex.value?.sentenceId ?? '')
const item = computed(() => (ex.value?.itemId ? props.kit.item(ex.value.itemId) : undefined))
const sentence = computed(() => (ex.value?.sentenceId ? props.kit.sentence(ex.value.sentenceId) : undefined))
const target = computed(() => props.kit.textOf(clipId.value))
const gloss = computed(() => props.kit.glossOf(clipId.value))
const listenMode = computed(() => props.kit.listening && props.kit.audio.has(clipId.value))
const languageName = computed(() => displayNameOf(props.kit.content))
const value = ref('')
const checked = ref(false)
const result = ref<Outcome['result'] | null>(null)
const right = computed(() => result.value === 'correct' || result.value === 'almost')
const input = ref<HTMLInputElement | null>(null)
let selection: [number, number] = [0, 0]
const inputId = `tl-dict-${Math.random().toString(36).slice(2, 8)}`

function remember() { const el = input.value; if (el) selection = [el.selectionStart ?? el.value.length, el.selectionEnd ?? el.value.length] }
function update(next: string, caret: number) {
  value.value = next
  emit('ready', next.trim().length > 0)
  void nextTick(() => {
    const el = input.value
    if (!el) return
    el.focus({ preventScroll: true })
    el.setSelectionRange(caret, caret)
    selection = [caret, caret]
  })
}
function onInput(event: Event) {
  const el = event.target
  if (!(el instanceof HTMLInputElement)) return
  value.value = el.value
  remember()
  emit('ready', el.value.trim().length > 0)
}
function insert(text: string) { if (checked.value) return; const result = insertText(value.value, selection[0], selection[1], text); update(result.value, result.caret) }
function tone(mark: string) { if (checked.value) return; const result = applyToneMark(value.value, selection[1], mark); update(result.value, result.caret) }
function onFocus() {
  remember()
  // Keep the field and the letter keys in view above the phone keyboard.
  window.setTimeout(() => input.value?.scrollIntoView({ block: 'center', behavior: 'smooth' }), 260)
}
function replay() { if (listenMode.value) void props.kit.audio.play(clipId.value) }
function check(): Outcome | null {
  if (!value.value.trim()) return null
  checked.value = true
  const expected = [target.value, ...(item.value?.accept ?? [])]
  const grade = gradeTyped(value.value, expected, { tonal: props.kit.content.tonal })
  const itemIds = item.value ? [item.value.id] : sentence.value?.itemIds ?? []
  result.value = grade.result
  // A grading note (tones, letters) is the better explanation; otherwise the item's own word-for-word or note.
  const why = grade.result === 'wrong' && !grade.note ? whyFromItem(item.value) : undefined
  return {
    result: grade.result, note: grade.note, why, answer: target.value, gloss: gloss.value,
    replayId: props.kit.audio.has(clipId.value) ? clipId.value : undefined,
    missedItemIds: grade.result === 'correct' ? [] : itemIds,
  }
}
onMounted(() => { if (!listenMode.value) window.setTimeout(() => input.value?.focus({ preventScroll: true }), 120) })
defineExpose({ check, replay })
</script>
<template>
  <section v-if="ex" class="tl-dict">
    <h2 class="prompt">{{ listenMode ? 'Type what you hear' : kit.english ? 'Type the phrase that means' : `Write this in ${languageName}` }}</h2>
    <div v-if="listenMode" class="listen">
      <AudioButton :audio="kit.audio" :clip-id="clipId" size="lg" autoplay label="Play the audio" />
      <AudioButton :audio="kit.audio" :clip-id="clipId" size="sm" slow />
    </div>
    <p v-else class="meaning">“{{ gloss }}”</p>
    <label :for="inputId" class="sr-only">Your answer</label>
    <div class="field">
      <input
        :id="inputId" ref="input" class="answer-input" :class="{ done: checked, 'is-right': right, 'is-wrong': result === 'wrong' }" type="text" :value="value" :readonly="checked" :lang="kit.content.locale"
        autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" :placeholder="listenMode ? 'Type it here' : `In ${languageName}`"
        @input="onInput" @focus="onFocus" @click="remember" @keyup="remember" @select="remember"
      >
      <span v-if="right" class="mark" aria-hidden="true"><BloomIcon name="check" /></span>
    </div>
    <ToneKeyboard :letters="kit.content.letters" :tone-marks="kit.content.toneMarks" :tonal="kit.content.tonal" :locale="kit.content.locale" @insert="insert" @tone="tone" />
    <p v-if="kit.content.tonal && kit.content.toneMarks.length" class="help">Type the letter, then tap a tone key to mark it.</p>
  </section>
</template>
<style scoped>
.tl-dict{display:grid;gap:var(--s-4)}
.prompt{margin:0;font:900 var(--t-h2)/1.2 var(--font-display);letter-spacing:-.015em}
.listen{display:flex;align-items:center;justify-content:flex-start;gap:var(--s-4);padding-bottom:var(--s-2)}
.meaning{margin:0;padding:var(--s-5);border-radius:var(--r-lg);background:var(--surface);box-shadow:inset 0 0 0 1px var(--line);font:800 var(--t-h2)/1.3 var(--font-display);color:var(--ink-2)}
.answer-input{width:100%;min-height:56px;padding:var(--s-3) var(--s-4);border:0;border-radius:var(--r-md);background:var(--surface);color:var(--ink);font:800 var(--t-h3)/1.3 var(--font-display);box-shadow:inset 0 0 0 1.5px var(--line-strong);scroll-margin:120px}
.answer-input::placeholder{color:var(--ink-3);font-weight:600;font-family:var(--font-body)}
.answer-input:focus{box-shadow:inset 0 0 0 2px var(--forest)}
.answer-input.done{background:var(--sunken)}
.field{position:relative}
/* After Check (PLAN §2): right turns the border to success and pops a tick at the right edge; wrong nudges once. */
.answer-input.is-right{padding-right:calc(var(--s-4) + 36px);box-shadow:inset 0 0 0 2px var(--success)}
.answer-input.is-wrong{box-shadow:inset 0 0 0 2px var(--danger);animation:tl-nudge 320ms var(--ease-out)}
.mark{position:absolute;top:50%;right:var(--s-4);display:grid;place-items:center;width:28px;height:28px;margin-top:-14px;border-radius:50%;background:var(--success);color:var(--surface);pointer-events:none;animation:tl-tick 220ms var(--ease-out) both}
.mark :deep(svg){width:18px;height:18px;stroke-width:2.6}
.help{margin:0;color:var(--ink-2);font-size:var(--t-small)}
@media (min-width:700px){.prompt{font-size:var(--t-word)}}
.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media (prefers-reduced-motion:reduce){.answer-input.is-wrong,.mark{animation:none}}
</style>
