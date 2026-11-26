<script setup lang="ts">
import { computed } from 'vue'
const props = withDefaults(defineProps<{ percent: number; size?: number; stroke?: number; label?: string }>(), { size: 44, stroke: 5, label: '' })
const radius = computed(() => (props.size - props.stroke) / 2)
const circumference = computed(() => 2 * Math.PI * radius.value)
const offset = computed(() => circumference.value * (1 - Math.max(0, Math.min(100, props.percent)) / 100))
</script>
<template>
  <span class="goal-ring" :class="{ met: percent >= 100 }" :style="{ width: `${size}px`, height: `${size}px` }" role="img" :aria-label="label || `Daily goal ${Math.round(percent)}% done`">
    <svg :viewBox="`0 0 ${size} ${size}`" :width="size" :height="size" aria-hidden="true">
      <circle class="track" :cx="size / 2" :cy="size / 2" :r="radius" :stroke-width="stroke" fill="none"/>
      <circle class="fill" :cx="size / 2" :cy="size / 2" :r="radius" :stroke-width="stroke" fill="none" :stroke-dasharray="circumference" :stroke-dashoffset="offset" stroke-linecap="round" :transform="`rotate(-90 ${size / 2} ${size / 2})`"/>
    </svg>
    <span class="goal-ring__inner"><slot/></span>
  </span>
</template>
<style scoped>
.goal-ring{position:relative;display:inline-grid;place-items:center;flex:none}.goal-ring svg{position:absolute;inset:0}.track{stroke:var(--line)}.fill{stroke:var(--forest);transition:stroke-dashoffset var(--dur-swap) var(--ease-out)}.goal-ring.met .fill{stroke:var(--success)}.goal-ring__inner{position:relative;display:grid;place-items:center;font:800 var(--t-label) var(--font-display);color:var(--ink);line-height:1;font-variant-numeric:tabular-nums}
</style>
