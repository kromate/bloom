<script setup lang="ts">
import { computed } from 'vue'
import type { LessonKit, Outcome } from '../../tracks/engine/lesson.js'
import BloomIcon from '../home/BloomIcon.vue'
import AudioButton from './AudioButton.vue'
// Introduces one new word or phrase: big text, audio (auto-plays once), meaning, literal meaning, how to say it, a tip.
// The card is the screen's one feature panel: the language's tint with its band on top (BRAND.md §10.2, §12).
const props = defineProps<{ kit: LessonKit; itemId: string }>()
const emit = defineEmits<{ ready: [value: boolean] }>()
const item = computed(() => props.kit.item(props.itemId))
const hasAudio = computed(() => props.kit.audio.has(props.itemId))
emit('ready', true)
function check(): Outcome { return { result: 'neutral', missedItemIds: [], skipFeedback: true } }
function replay() { if (hasAudio.value) void props.kit.audio.play(props.itemId) }
defineExpose({ check, replay })
</script>
<template>
  <article v-if="item" class="tl-teach">
    <p class="kind">New {{ item.pos === 'phrase' || item.pos === 'question' ? 'phrase' : 'word' }}</p>
    <h1 class="word" :lang="kit.content.locale">{{ item.text }}</h1>
    <p class="gloss">{{ item.gloss }}</p>
    <div v-if="hasAudio" class="listen">
      <AudioButton :audio="kit.audio" :clip-id="itemId" size="md" :autoplay="kit.listening" label="Hear it" />
      <AudioButton :audio="kit.audio" :clip-id="itemId" size="sm" slow />
    </div>
    <dl v-if="item.literal || item.sayItLike || item.example" class="facts">
      <div v-if="item.literal"><dt>Word for word</dt><dd>{{ item.literal }}</dd></div>
      <div v-if="item.sayItLike"><dt>Say it like</dt><dd class="say">{{ item.sayItLike }}</dd></div>
      <div v-if="item.example"><dt>Example</dt><dd><span :lang="kit.content.locale" class="ex">{{ item.example.text }}</span><span class="ex-gloss">{{ item.example.gloss }}</span></dd></div>
    </dl>
    <p v-if="item.note" class="note"><BloomIcon name="info" class="note-icon" />{{ item.note }}</p>
    <p v-if="item.register" class="register"><span class="dot" aria-hidden="true" />{{ item.register === 'respectful' ? 'Respectful' : 'Casual' }}</p>
  </article>
</template>
<style scoped>
.tl-teach{position:relative;display:grid;justify-items:start;gap:var(--s-2);padding:calc(16px + var(--s-6)) var(--s-6) var(--s-6);border-radius:var(--r-xl);overflow:hidden;background:var(--lang-tint,var(--forest-50));box-shadow:inset 0 0 0 1px var(--lang-edge,var(--forest-100));animation:tl-card-in var(--dur-swap) var(--ease-out) both}
.tl-teach::before{content:"";position:absolute;inset:0 0 auto 0;height:16px;background-color:var(--lang,var(--forest));background-image:var(--band,none);background-size:48px 16px}
.kind{margin:0;font:700 var(--t-small)/1.4 var(--font-body);color:var(--lang,var(--forest))}
.word{margin:0;font:900 clamp(3rem,2rem + 3vw,4rem)/1.15 var(--font-display);letter-spacing:-.02em;color:var(--ink);overflow-wrap:anywhere;overflow:visible}
.gloss{margin:0;font:600 1.375rem/1.4 var(--font-body);color:var(--ink-2)}
.listen{display:flex;align-items:center;gap:var(--s-3);margin-top:var(--s-3)}
.facts{display:grid;gap:var(--s-3);width:100%;margin:var(--s-4) 0 0;padding-top:var(--s-4);border-top:1px solid var(--lang-edge,var(--line))}
.facts div{display:grid;grid-template-columns:128px minmax(0,1fr);gap:var(--s-3);align-items:baseline}
dt{font:600 var(--t-label)/1.4 var(--font-body);color:var(--ink-2)}
dd{margin:0;line-height:1.45;color:var(--ink)}
.say{font-style:italic}
.ex{display:block;font:800 var(--t-body-lg)/1.3 var(--font-display)}.ex-gloss{display:block;color:var(--ink-2);font-size:var(--t-small)}
.note{display:flex;gap:var(--s-3);align-items:flex-start;width:100%;margin:var(--s-2) 0 0;padding:var(--s-3) var(--s-4);border-radius:var(--r-md);background:var(--surface);color:var(--ink-2);font-size:var(--t-small);line-height:1.5}
.note-icon{flex:none;width:20px;height:20px;color:var(--lang,var(--forest))}
.register{display:inline-flex;align-items:center;gap:var(--s-2);min-height:24px;margin:var(--s-2) 0 0;padding:2px 10px;border-radius:var(--r-pill);background:color-mix(in srgb,var(--surface) 80%,transparent);color:var(--lang,var(--forest));font:600 var(--t-label)/1.2 var(--font-body)}
.dot{width:8px;height:8px;border-radius:50%;background:currentColor}
@keyframes tl-card-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media (max-width:599px){.tl-teach{padding:calc(16px + var(--s-5)) var(--s-5) var(--s-5);border-radius:var(--r-lg)}.word{font-size:var(--t-h1);line-height:1.2}.facts div{grid-template-columns:1fr;gap:2px}}
@media (prefers-reduced-motion:reduce){.tl-teach{animation:none}}
</style>
