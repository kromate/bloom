<script setup lang="ts">
// One of Bloom's flat characters on a coloured disc (BRAND.md §9). Replaces the 3D Pip video everywhere.
import { computed, ref } from 'vue'
import { characterById } from '../tracks/characters.js'
type DiscSize = 44 | 64 | 96 | 132 | 296
type DiscMood = 'neutral' | 'happy' | 'thinking'
const props = withDefaults(defineProps<{ id: string; size?: DiscSize; lang?: string; mood?: DiscMood; label?: string }>(), { size: 64, lang: undefined, mood: 'neutral', label: '' })
const failed = ref(false)
const character = computed(() => characterById(props.id))
const initial = computed(() => (character.value?.name || props.id || '?').trim().slice(0, 1).toUpperCase())
</script>
<template>
  <span class="character-disc" :class="[`is-${mood}`]" v-bind="lang ? { 'data-lang': lang } : {}" :style="{ '--disc': `${size}px` }" :role="label ? 'img' : undefined" :aria-label="label || undefined" :aria-hidden="label ? undefined : 'true'">
    <img v-if="!failed" :src="`/characters/${id}.svg`" alt="" :width="size" :height="size" loading="lazy" decoding="async" @error="failed = true">
    <span v-else class="character-disc__initial">{{ initial }}</span>
  </span>
</template>
<style scoped>
.character-disc{--disc:64px;position:relative;display:inline-grid;place-items:end center;flex:none;width:var(--disc);height:var(--disc);border-radius:50%;overflow:hidden;background:var(--lang-tint,var(--forest-50));box-shadow:inset 0 0 0 2px var(--lang-edge,var(--forest-100))}
.character-disc img{display:block;width:100%;height:100%;object-fit:cover;object-position:center bottom;transform:translateY(6%) scale(1.04)}
.character-disc__initial{place-self:center;font:900 calc(var(--disc) * .42)/1 var(--font-display);color:var(--lang,var(--forest))}
.character-disc.is-happy img{animation:disc-bob var(--dur-swap,320ms) var(--ease-out,ease-out)}
.character-disc.is-thinking img{transform:translateY(6%) scale(1.04) rotate(-4deg);transition:transform var(--dur-ui,200ms) var(--ease-out,ease-out)}
@keyframes disc-bob{0%{transform:translateY(6%) scale(1.04)}45%{transform:translateY(0) scale(1.06)}100%{transform:translateY(6%) scale(1.04)}}
@media (prefers-reduced-motion:reduce){.character-disc img{animation:none!important;transition:none!important}}
</style>
