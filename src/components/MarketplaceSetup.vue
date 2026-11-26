<script setup lang="ts">
import { useId } from 'vue'
defineProps({ compact: Boolean })
const headingId = useId()
</script>

<template>
  <section class="community-setup" :aria-labelledby="headingId">
    <div class="setup-copy">
      <p class="eyebrow">Community learning</p>
      <component :is="compact ? 'h2' : 'h1'" :id="headingId">A new way to learn together.</component>
      <p>Community courses, mentoring, and creator earnings are not open yet. We're connecting the services that make them work.</p>
      <p>Your AI tutor and personal courses are ready to use.</p>
      <div class="actions"><RouterLink class="btn" to="/ask">Ask Bloom</RouterLink><RouterLink class="btn secondary" to="/learning">My learning</RouterLink></div>
    </div>
  </section>
</template>

<style scoped>
.community-setup{padding:clamp(22px,4vw,38px);border:1px solid #c6dcac;border-radius:24px;background:linear-gradient(140deg,#f1f9e5,#e3f2ce);box-shadow:0 5px 0 #c9dfb4}.setup-copy{min-width:0}.setup-copy :is(h1,h2){max-width:18ch;font-size:clamp(1.8rem,3vw,2.6rem);overflow-wrap:anywhere}.setup-copy>p:not(.eyebrow){max-width:55ch;color:var(--muted);line-height:1.6}.actions{margin-top:22px}@media(max-width:700px){.actions{align-items:stretch}.actions .btn{flex:1;min-width:120px}}
</style>
