<script setup lang="ts">
import { computed } from 'vue'
// Confetti from the centre of its parent. `count` pieces spread evenly round the circle; `far` scales how far they fly.
const props = withDefaults(defineProps<{ active?: boolean; count?: number; far?: number }>(), { active: false, count: 18, far: 1 })
const pieces = computed(() => {
  const total = Math.max(1, Math.round(props.count))
  return Array.from({ length: total }, (_, index) => ({ index, angle: `${(360 / total) * index}deg` }))
})
</script>
<template><span class="burst" :class="{ active }" :style="{ '--k': far }" aria-hidden="true"><i v-for="piece in pieces" :key="piece.index" :style="{ '--i': piece.index, '--a': piece.angle }"></i></span></template>
<style scoped>
.burst{position:absolute;inset:50% auto auto 50%;width:1px;height:1px;pointer-events:none}.burst i{--far:calc(-128px * var(--k,1));position:absolute;width:10px;height:18px;margin:-9px 0 0 -5px;border-radius:5px;background:var(--sun);opacity:0;transform:rotate(var(--a)) translateY(0)}.burst i:nth-child(3n+1){background:var(--coral);--far:calc(-164px * var(--k,1))}.burst i:nth-child(3n+2){background:var(--leaf);--far:calc(-104px * var(--k,1));border-radius:50%;height:10px}.burst i:nth-child(6n+4){background:var(--sky)}.active i{animation:burst-piece .9s cubic-bezier(.12,.74,.34,1) calc(var(--i)*14ms) 1 both}@keyframes burst-piece{0%{opacity:1;transform:rotate(var(--a)) translateY(-24px) scale(.5)}70%{opacity:1}100%{opacity:0;transform:rotate(calc(var(--a) + 28deg)) translateY(var(--far)) scale(1)}}:global([data-motion='reduced'] .burst.active i){animation:none;display:none}@media(prefers-reduced-motion:reduce){.active i{animation:none;display:none}}
</style>
