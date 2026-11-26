<script setup lang="ts">
// A course subject as a line icon on a soft disc (BRAND §11: no letters or glyphs standing in for icons).
import { computed } from 'vue'
import BloomIcon from './home/BloomIcon.vue'
const props = defineProps({ subject: { type: String, default: '' }, tone: { type: String, default: 'leaf' }, size: { type: String, default: 'md' } })
type SubjectIcon = 'chat' | 'learn' | 'spark' | 'book' | 'explore' | 'xp'
const icon = computed<SubjectIcon>(() => {
  const value = props.subject.toLowerCase()
  if (value.includes('spanish') || value.includes('language')) return 'chat'
  if (value.includes('biology') || value.includes('garden') || value.includes('nature')) return 'learn'
  if (value.includes('stat') || value.includes('math')) return 'xp'
  if (value.includes('photo') || value.includes('travel')) return 'explore'
  if (value.includes('web') || value.includes('program') || value.includes('code')) return 'spark'
  return 'book'
})
</script>
<template><span class="subject-token" :class="[`tone-${tone}`, `size-${size}`]" aria-hidden="true"><BloomIcon :name="icon"/></span></template>
<style scoped>
.subject-token{display:grid;place-items:center;flex:none;border-radius:50%;background:var(--tone-tint,var(--forest-50));color:var(--tone,var(--forest))}
.subject-token.tone-sun{color:var(--sun-ink)}
.subject-token :deep(svg){width:24px;height:24px}
.size-sm{width:44px;height:44px}.size-sm :deep(svg){width:20px;height:20px}
.size-md{width:56px;height:56px}
.size-lg{width:96px;height:96px}
</style>
