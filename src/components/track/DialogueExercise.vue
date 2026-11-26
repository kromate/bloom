<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import type { Exercise } from '../../tracks/types.js'
import type { LessonKit, Outcome } from '../../tracks/engine/lesson.js'
import { seededOrder } from '../../tracks/engine/lesson.js'
import { characterById } from '../../tracks/characters.js'
import { motion } from '../../motion.js'
import { feedback } from '../../sound/sfx.js'
import AudioButton from './AudioButton.vue'
import CharacterDisc from '../CharacterDisc.vue'
// A short conversation. Character lines appear one by one (with audio); on your turn, choose the right reply.
const props = defineProps<{ kit: LessonKit; exercise: Exercise; seed: string }>()
const emit = defineEmits<{ ready: [value: boolean] }>()
const dialogue = computed(() => (props.exercise.kind === 'dialogue' ? props.kit.dialogue(props.exercise.dialogueId) : undefined))
const lines = computed(() => dialogue.value?.lines ?? [])
const revealed = ref(0)
const waiting = computed(() => { const line = lines.value[revealed.value]; return line?.speaker === 'learner' ? line : null })
const done = computed(() => lines.value.length > 0 && revealed.value >= lines.value.length)
const wrongPicks = ref<string[]>([])
const flash = ref('')
const missed = ref<string[]>([])
const chat = ref<HTMLElement | null>(null)
let alive = true
// Reactive, so the reply choices appear the moment a character's line finishes (a plain flag never re-rendered).
const running = ref(false)

const choices = computed(() => {
  const line = waiting.value
  if (!line) return []
  const ids = [line.textId, ...(line.distractorIds ?? [])]
  return seededOrder(ids.length, `${props.seed}:${revealed.value}`).map(at => ids[at] ?? '').filter(Boolean)
})
const speakers = computed(() => [...new Set(lines.value.map(line => line.speaker).filter(id => id !== 'learner'))])
const lastSpeaker = computed(() => { for (let at = revealed.value - 1; at >= 0; at -= 1) { const line = lines.value[at]; if (line && line.speaker !== 'learner') return line } return null })
const itemIdsOf = (textId: string) => (props.kit.item(textId) ? [textId] : props.kit.sentence(textId)?.itemIds ?? [])
const wait = (ms: number) => new Promise(resolve => window.setTimeout(resolve, ms))

async function scrollDown() {
  await nextTick()
  const last = chat.value?.lastElementChild
  if (last instanceof HTMLElement) last.scrollIntoView({ block: 'nearest', behavior: motion.reduced ? 'auto' : 'smooth' })
}
async function playLine(textId: string) {
  if (props.kit.listening && props.kit.audio.has(textId)) await props.kit.audio.play(textId)
  else await wait(motion.reduced ? 350 : 900)
}
async function advance() {
  if (running.value) return
  running.value = true
  try {
    while (alive && revealed.value < lines.value.length) {
      const line = lines.value[revealed.value]
      if (!line || line.speaker === 'learner') break
      revealed.value += 1
      void scrollDown()
      await wait(motion.reduced ? 0 : 180)
      await playLine(line.textId)
    }
    if (alive && done.value) emit('ready', true)
    void scrollDown()
  } finally { running.value = false }
}
async function answer(textId: string) {
  const line = waiting.value
  if (!line || running.value) return
  if (textId !== line.textId) {
    // A wrong reply plays no clip, so it gets the soft wrong sound. A right reply's own clip is its response.
    if (!isWrong(textId)) feedback('softWrong')
    wrongPicks.value = [...wrongPicks.value, `${revealed.value}:${textId}`]
    missed.value = [...new Set([...missed.value, ...itemIdsOf(line.textId)])]
    flash.value = textId
    window.setTimeout(() => { if (flash.value === textId) flash.value = '' }, 320)
    return
  }
  revealed.value += 1
  void scrollDown()
  running.value = true
  try { if (props.kit.listening && props.kit.audio.has(textId)) await props.kit.audio.play(textId) } finally { running.value = false }
  await advance()
}
function pick(position: number) { const id = choices.value[position - 1]; if (id) void answer(id) }
function replay() { const line = lastSpeaker.value; if (line && props.kit.audio.has(line.textId)) void props.kit.audio.play(line.textId) }
function check(): Outcome | null {
  if (!done.value) return null
  return { result: missed.value.length ? 'almost' : 'correct', missedItemIds: missed.value, skipFeedback: true }
}
const isWrong = (textId: string) => wrongPicks.value.includes(`${revealed.value}:${textId}`)
const nameOf = (id: string) => (id === 'learner' ? 'You' : characterById(id)?.name ?? id)
onMounted(() => { void wait(350).then(advance) })
onBeforeUnmount(() => { alive = false; props.kit.audio.stop() })
defineExpose({ check, pick, replay })
</script>
<template>
  <section v-if="dialogue" class="tl-dialogue">
    <div class="scene">
      <span class="cast" aria-hidden="true"><CharacterDisc v-for="id in speakers" :id="id" :key="id" :size="44" :lang="kit.content.trackId" /></span>
      <p>{{ dialogue.scene }}</p>
    </div>
    <ol ref="chat" class="chat" aria-live="polite">
      <li v-for="(line, index) in lines.slice(0, revealed)" :key="index" class="msg" :class="line.speaker === 'learner' ? 'me' : 'them'">
        <CharacterDisc v-if="line.speaker !== 'learner'" :id="line.speaker" :size="44" :lang="kit.content.trackId" :mood="lastSpeaker === line ? 'happy' : 'neutral'" :label="nameOf(line.speaker)" />
        <div class="bubble">
          <span class="who">{{ nameOf(line.speaker) }}</span>
          <span class="said" :lang="kit.content.locale">{{ kit.textOf(line.textId) }}</span>
          <span class="meaning">{{ kit.glossOf(line.textId) }}</span>
        </div>
        <AudioButton :audio="kit.audio" :clip-id="line.textId" size="sm" :label="`Hear ${nameOf(line.speaker)} again`" />
      </li>
      <li v-if="running && !waiting && !done" class="typing" aria-hidden="true"><i /><i /><i /></li>
    </ol>
    <div v-if="waiting && !running" class="reply">
      <p class="your-turn">Your turn. Choose your reply.</p>
      <div class="options" role="group" aria-label="Your reply">
        <button v-for="(id, position) in choices" :key="id" type="button" class="tile" :class="{ wrong: isWrong(id), flash: flash === id }" :disabled="isWrong(id)" :lang="kit.content.locale" @click="answer(id)">
          <span class="num" aria-hidden="true">{{ position + 1 }}</span><span class="text">{{ kit.textOf(id) }}</span>
        </button>
      </div>
    </div>
    <p v-if="done" class="finished">{{ missed.length ? 'Conversation complete. You found every reply.' : 'Conversation complete. Every reply right first time.' }}</p>
  </section>
</template>
<style scoped>
.tl-dialogue{display:grid;gap:var(--s-4)}
.scene{display:flex;align-items:center;gap:var(--s-3);padding:var(--s-3) var(--s-4);border-radius:var(--r-lg);background:var(--sunken);color:var(--ink-2)}
.scene p{margin:0;line-height:1.45}
.cast{display:flex;flex:none}.cast>*+*{margin-left:-12px}
.chat{display:grid;gap:var(--s-3);margin:0;padding:0;list-style:none}
.msg{display:flex;align-items:flex-end;gap:var(--s-2);animation:tl-msg-in var(--dur-swap) var(--ease-out) both}
.msg.me{flex-direction:row-reverse}
.bubble{display:grid;gap:2px;max-width:min(78%,460px);padding:var(--s-3) var(--s-4);border-radius:var(--r-lg) var(--r-lg) var(--r-lg) 6px;background:var(--surface);box-shadow:inset 0 0 0 1px var(--line)}
.me .bubble{border-radius:var(--r-lg) var(--r-lg) 6px var(--r-lg);background:var(--forest-50);box-shadow:inset 0 0 0 1px var(--forest-100)}
.who{font:600 var(--t-label)/1.4 var(--font-body);color:var(--ink-3)}
.me .who{color:var(--forest)}
.said{font:800 var(--t-h3)/1.3 var(--font-display);color:var(--lang,var(--ink));overflow-wrap:anywhere}
.me .said{color:var(--ink)}
.meaning{color:var(--ink-2);font-size:var(--t-small)}
.typing{display:flex;gap:var(--s-1);padding:var(--s-2) 0 var(--s-2) 56px}
.typing i{width:8px;height:8px;border-radius:50%;background:var(--line-strong);animation:tl-dot 1s ease-in-out infinite}
.typing i:nth-child(2){animation-delay:.15s}.typing i:nth-child(3){animation-delay:.3s}
.reply{display:grid;gap:var(--s-3);padding-top:var(--s-1)}
.your-turn{margin:0;font:600 var(--t-small)/1.4 var(--font-body);color:var(--forest)}
.options{display:grid;gap:var(--s-3)}
.tile{--rim:var(--line);display:flex;align-items:center;gap:var(--s-3);min-height:56px;padding:var(--s-3) var(--s-4);border:0;border-radius:var(--r-md);background:var(--surface);color:var(--ink);text-align:left;cursor:pointer;
  box-shadow:inset 0 0 0 1.5px var(--rim),0 3px 0 var(--rim);-webkit-tap-highlight-color:transparent;
  transition:transform var(--dur-press) var(--ease-out),box-shadow var(--dur-press) var(--ease-out),background-color var(--dur-ui) ease}
.tile:active:not(:disabled){transform:translateY(3px);box-shadow:inset 0 0 0 1.5px var(--rim),0 0 0 var(--rim)}
.tile .num{display:grid;place-items:center;flex:none;width:24px;height:24px;border-radius:var(--r-xs);box-shadow:inset 0 0 0 1.5px var(--line-strong);color:var(--ink-3);font:600 var(--t-label)/1 var(--font-body);font-variant-numeric:tabular-nums}
.tile .text{font:800 var(--t-body-lg)/1.3 var(--font-display);overflow-wrap:anywhere}
.tile.wrong{opacity:.55;cursor:default;text-decoration:line-through;text-decoration-color:var(--danger)}
.tile.flash{--rim:color-mix(in srgb,var(--danger) 35%,var(--danger-tint));background:var(--danger-tint);color:var(--danger-ink);box-shadow:inset 0 0 0 2px var(--danger),0 3px 0 var(--rim);animation:tl-nudge 320ms var(--ease-out)}
.finished{margin:0;font-weight:600;color:var(--success-ink)}
@media (hover:hover) and (pointer:fine){.tile:hover:not(:disabled):not(.flash){background:var(--sunken)}}
@keyframes tl-msg-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes tl-dot{0%,100%{opacity:.3;transform:translateY(0)}50%{opacity:1;transform:translateY(-3px)}}
@media (max-width:480px){.bubble{max-width:calc(100% - 112px)}}
@media (prefers-reduced-motion:reduce){.msg,.typing i,.tile.flash{animation:none}.tile{transition:none}}
</style>
