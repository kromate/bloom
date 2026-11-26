<script setup lang="ts">
import { computed } from 'vue'
import { afterCourse } from '../catalog/manifest.js'
// Shown when a library course has nothing due and every lesson has had a first attempt. "Practised for now" is a timing statement, not a result.
const props = defineProps({ catalogId: { type: String, required: true } })
const after = computed(() => afterCourse(props.catalogId))
const nextAvailable = computed(() => {
  const value = after.value
  return value.kind === 'next-available' && value.pathway && value.entry ? { pathway: value.pathway, entry: value.entry } : null
})
const nextSoon = computed(() => {
  const value = after.value
  return value.kind === 'next-soon' && value.pathway && value.entry ? { pathway: value.pathway, entry: value.entry } : null
})
</script>
<template>
  <p class="follow-up">
    <template v-if="nextAvailable">Next in the {{ nextAvailable.pathway.title }} pathway: <RouterLink :to="`/library/${nextAvailable.entry.catalogId}`">{{ nextAvailable.entry.title }}</RouterLink>.</template>
    <template v-else-if="nextSoon">Next in the {{ nextSoon.pathway.title }} pathway: {{ nextSoon.entry.title }}. It is coming soon and cannot be started yet. <RouterLink to="/library">Back to the Library</RouterLink></template>
    <template v-else>That is the end of this pathway for now. <RouterLink to="/library">Browse the Library</RouterLink></template>
  </p>
</template>
<style scoped>
.follow-up{margin:0;font-size:.85rem;color:var(--muted)}.follow-up a{color:var(--primary);font-weight:800}
</style>
