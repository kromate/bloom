<script setup lang="ts">
import { computed, inject, onBeforeUnmount, ref, watch } from 'vue'
import { RATINGS_SERVICE_KEY, describeAggregateScope, ratings as defaultRatings, resolveRatingTarget, targetKey } from '../ratings.js'
import type { CatalogEntry, Course } from '../domain.js'
import type { RatingTarget } from '../ratings.js'
import '../ratings.css'
// Compact aggregate for cards and list rows. Pass exactly one of: target (canonical), entry (Library catalog entry) or course (saved course).
const props = withDefaults(defineProps<{ target?: RatingTarget; entry?: CatalogEntry; course?: Course; label?: string }>(), { label: '' })
const service = inject(RATINGS_SERVICE_KEY, defaultRatings)
const resolved = computed(() => resolveRatingTarget({ target: props.target, entry: props.entry, course: props.course }))
type SummaryView = Parameters<Parameters<typeof defaultRatings.subscribeSummary>[1]>[0]
const view = ref<SummaryView>({ status: 'loading', target: { scope: 'package', namespace: '', key: '' }, summary: null, error: '' })
const scope = computed(() => describeAggregateScope(resolved.value.target))
let stop: (() => void) | null = null
const release = () => { if (stop) stop(); stop = null }
watch(() => (resolved.value.target ? targetKey(resolved.value.target) : ''), () => {
  release()
  // While the feature gate is closed compact surfaces render nothing and make no request. A blocked service is hidden too (G-17).
  if (!service.isAvailable()) { view.value = { ...view.value, status: 'unavailable', summary: null, error: '' }; return }
  const target = resolved.value.target
  if (!target) { view.value = { ...view.value, status: 'error', summary: null, error: resolved.value.error }; return }
  stop = service.subscribeSummary(target, next => { view.value = next })
}, { immediate: true })
onBeforeUnmount(release)
const retry = () => { if (resolved.value.target) service.refreshSummary(resolved.value.target) }
const plural = (count: number, one: string, many: string): string => `${count.toLocaleString()} ${count === 1 ? one : many}`
const average = (value: number | null): string => value === null ? '—' : value.toFixed(1)
</script>

<template>
  <div v-if="view.status !== 'unavailable' && view.status !== 'blocked'" class="rt-summary" :aria-busy="view.status === 'loading' || view.status === 'idle'">
    <template v-if="view.status === 'ready' && view.summary">
      <span v-if="view.summary.count === 0">No ratings yet</span>
      <template v-else>
        <span class="rt-star" aria-hidden="true">★</span>
        <strong>{{ average(view.summary.average) }}</strong><span class="sr-only"> out of 5 stars</span>
        <span>({{ plural(view.summary.count, 'rating', 'ratings') }})</span>
      </template>
      <span v-if="scope.label && !scope.label.toLowerCase().includes('workspace')">{{ scope.label }}</span>
      <span v-if="scope.short" class="rt-short">{{ scope.short }}</span>
    </template>
    <template v-else-if="view.status === 'error'">
      <span role="status">Ratings could not load.</span>
      <button class="rt-link" type="button" :aria-label="label ? `Retry loading ratings for ${label}` : 'Retry loading ratings'" @click="retry">Retry</button>
    </template>
    <span v-else role="status">Loading ratings…</span>
  </div>
</template>
