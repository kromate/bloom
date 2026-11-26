<script setup lang="ts">
import { computed } from 'vue'
import { VETTING_DISCLAIMER, vetDraft } from '../vetting.js'
import type { Course } from '../domain.js'
const props = defineProps<{ draft: Course }>()
const result = computed(() => vetDraft(props.draft))
const title = (id: string): string => props.draft.sources.find(source => source.id === id)?.title || 'Unknown source'
</script>

<template>
  <section class="vetting" aria-labelledby="vetting-title">
    <h3 id="vetting-title">Automatic checks <span>not a fact-check</span></h3>
    <ul>
      <li :class="result.structure.ok ? 'pass' : 'fail'"><strong>{{ result.structure.ok ? 'Passed' : 'Needs attention' }} · structure</strong><span>{{ result.structure.text }}</span></li>
      <li :class="result.refCheck.ok ? 'pass' : 'fail'"><strong>{{ result.refCheck.ok ? 'Passed' : 'Needs attention' }} · cited pages</strong><span>{{ result.refCheck.text }}</span></li>
      <li :class="result.quoteCheck.found === result.quoteCheck.total ? 'pass' : 'fail'"><strong>{{ result.quoteCheck.total ? `${result.quoteCheck.found} of ${result.quoteCheck.total} quotes found in captured text` : 'No quotes to match' }}</strong>
        <span v-if="!result.quoteCheck.total">Lessons do not quote captured text.</span>
        <span v-for="(item, index) in result.quoteCheck.items" :key="index" class="quote">Lesson {{ item.lesson }} · “{{ title(item.sourceRef) }}” · {{ item.found ? 'Quote found in captured text' : 'Quote not found' }}</span></li>
      <li v-if="result.diversity.summary" class="info"><strong>Source coverage · for information</strong><span>{{ result.diversity.summary }}</span><span v-for="(item, index) in result.diversity.items" :key="index">{{ item }}</span></li>
      <li v-for="capture in result.captures" :key="capture.id" :class="capture.stale || capture.warnings.length ? 'fail' : 'pass'"><strong>{{ capture.title }}</strong><span>{{ capture.text }}{{ capture.cached ? ' · saved copy' : '' }}{{ capture.stale ? ' · older than a day' : '' }}{{ capture.warnings.length ? ` · ${capture.warnings.length} ${capture.warnings.length === 1 ? 'warning' : 'warnings'}` : '' }}</span></li>
    </ul>
    <p>{{ VETTING_DISCLAIMER }}</p>
  </section>
</template>

<style scoped>
.vetting{margin-top:18px;padding:16px;border:1px solid var(--border);border-radius:16px;background:#fff}.vetting h3{margin:0 0 10px;font-size:1rem}.vetting h3 span{margin-left:6px;color:var(--muted);font-size:.74rem;font-weight:700}.vetting ul{display:grid;gap:8px;margin:0;padding:0;list-style:none}.vetting li{display:grid;gap:3px;padding:9px 11px;border-radius:11px;border-left:4px solid #74a568;background:#f1f7e9;overflow-wrap:anywhere}.vetting li.fail{border-left-color:#d7a63b;background:#fff6dd}.vetting li.info{border-left-color:#7aa6d6;background:#eef4fb}.vetting li span{color:var(--muted);font-size:.82rem}.vetting p{margin:12px 0 0;color:var(--muted);font-size:.8rem}
</style>
