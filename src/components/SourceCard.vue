<script setup lang="ts">
import { computed } from 'vue'
import { ageLabel } from '../vetting.js'
const props = defineProps({ source: { type: Object, required: true }, removable: Boolean, disabled: Boolean })
defineEmits(['remove'])
const age = computed(() => ageLabel(props.source.fetchedAt))
const when = computed(() => { const date = new Date(props.source.fetchedAt); return Number.isFinite(date.getTime()) ? date.toLocaleString() : 'time unknown' })
</script>

<template>
  <article class="source-card-block">
    <span class="pill">Captured page · what Bloom read</span>
    <h3>{{ source.title }}</h3>
    <p class="meta">{{ source.siteName || source.owner }} · {{ age.text }}<template v-if="source.cached"> · saved copy</template></p>
    <p class="meta"><a :href="source.finalUrl" target="_blank" rel="noopener noreferrer">{{ source.finalUrl }} <span aria-hidden="true">↗</span></a></p>
    <p v-if="source.warnings?.length" class="warn">{{ source.warnings.length }} capture {{ source.warnings.length === 1 ? 'warning' : 'warnings' }} — see details.</p>
    <details>
      <summary>Source details</summary>
      <dl>
        <dt>Captured</dt><dd>{{ when }}<template v-if="source.cached"> (a saved copy from within the last day)</template></dd>
        <dt>Final address</dt><dd>{{ source.finalUrl }}</dd>
        <template v-if="source.warnings?.length"><dt>Warnings</dt><dd><ul><li v-for="(warning, index) in source.warnings" :key="index">{{ warning }}</li></ul></dd></template>
        <dt>Exact excerpt kept ({{ source.excerpt.length.toLocaleString() }} characters)</dt><dd><pre>{{ source.excerpt }}</pre></dd>
      </dl>
      <p class="meta">Bloom shows this text exactly as stored. It has not been checked for accuracy, and the tutor was not independently verified against it.</p>
    </details>
    <button v-if="removable" class="remove" type="button" :disabled="disabled" @click="$emit('remove')">Remove this page</button>
  </article>
</template>

<style scoped>
.source-card-block{min-width:0;padding:15px;border:1px solid var(--border);border-radius:16px;background:#fff}.source-card-block h3{margin:9px 0 4px;font-size:1rem;overflow-wrap:anywhere}.meta{margin:4px 0;color:var(--muted);font-size:.8rem;overflow-wrap:anywhere}.meta a{color:var(--primary);word-break:break-all}.warn{margin:6px 0;padding:6px 9px;border-radius:9px;background:#fff3cf;font-size:.8rem}details{margin-top:10px}summary{display:flex;align-items:center;min-height:44px;cursor:pointer;font-weight:800}dl{display:grid;gap:4px;margin:0}dt{font-weight:800;font-size:.8rem}dd{margin:0 0 8px;color:var(--muted);font-size:.82rem;overflow-wrap:anywhere}dd ul{margin:0;padding-left:18px}pre{max-height:220px;overflow:auto;margin:0;padding:10px;border-radius:10px;background:#f3f5f0;color:var(--ink);font:inherit;font-size:.8rem;white-space:pre-wrap;overflow-wrap:anywhere}.remove{min-height:44px;padding:8px 4px;border:0;background:transparent;color:#9a4638;font-weight:800;text-decoration:underline}
</style>
