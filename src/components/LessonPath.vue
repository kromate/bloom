<script setup lang="ts">
import { computed } from 'vue'
import { KIND_LABELS, latestAttempt, moduleGroups, nextCourseStep, reviewLabel } from '../learning.js'
import type { Course, CourseModule, Lesson } from '../domain.js'
const props = defineProps<{ course: Course; compact?: boolean }>()
const next = computed(() => nextCourseStep(props.course))
const evidence = (lesson: Lesson) => latestAttempt(props.course, lesson)
const groups = computed(() => moduleGroups(props.course))
const grouped = computed(() => groups.value.length > 0)
interface PathSection {
  id: string
  entries: Array<{ lesson: Lesson; index: number }>
  open: boolean
  current: boolean
  module: CourseModule
  number: number
  added: boolean
  total: number
  tried: number
}
// Flat courses are one unlabelled section, exactly as before. Module courses open the module that holds the next step (or the first unfinished one).
const sections = computed<PathSection[]>(() => {
  if (!grouped.value) return [{ id: 'all', entries: props.course.lessons.map((lesson, index) => ({ lesson, index })), open: true, current: false, module: { id: 'all', title: '', summary: '' }, number: 0, added: false, total: props.course.lessons.length, tried: 0 }]
  const currentId = (groups.value.find(group => group.entries.some(entry => entry.lesson.id === next.value?.lesson.id)) || groups.value.find(group => group.tried < group.total) || groups.value[0])?.module.id || ''
  return groups.value.map(group => ({ ...group, id: group.module.id, open: group.module.id === currentId, current: group.module.id === currentId }))
})
const detail = (lesson: Lesson): string => [lesson.kind && lesson.kind !== 'lesson' ? KIND_LABELS[lesson.kind] : '', `${lesson.duration} min`].filter(Boolean).join(' · ')
</script>

<template>
  <div class="path-root" :class="{ grouped }">
    <component :is="grouped ? 'details' : 'div'" v-for="section in sections" :id="grouped ? `module-${section.id}` : undefined" :key="section.id" class="path-section" :open="grouped ? section.open : undefined">
      <summary v-if="grouped"><span class="module-num" aria-hidden="true">{{ section.added ? '＋' : section.number }}</span><span class="module-copy"><strong>{{ section.added ? '' : `Module ${section.number} · ` }}{{ section.module.title }}</strong><small>{{ section.tried }} of {{ section.total }} practised<template v-if="section.current"> · Current module</template></small></span></summary>
      <ol class="learning-path" :class="{ compact }">
        <li v-for="{ lesson, index } in section.entries" :key="lesson.id" :class="{ current: next?.lesson.id === lesson.id, practised: !!evidence(lesson) }">
          <span class="path-step" aria-hidden="true">{{ evidence(lesson) ? '✓' : index + 1 }}</span>
          <div class="path-copy"><span v-if="next?.lesson.id === lesson.id" class="path-label">{{ next?.review ? 'Ready to revisit' : 'Up next' }}</span><h3>{{ lesson.title }}</h3><p>{{ detail(lesson) }}<span v-if="lesson.practice && grouped"> · {{ lesson.practice.replace(/-/g, ' ') }}</span><span v-if="evidence(lesson)"> · {{ evidence(lesson)?.correct ? 'Last answer correct' : 'Another look will help' }} · {{ reviewLabel(evidence(lesson)?.dueAt || '') }}</span></p></div>
          <RouterLink :to="{ path: `/courses/${encodeURIComponent(course.id)}/lessons/${encodeURIComponent(lesson.id)}`, query: evidence(lesson) ? { review: '1' } : undefined }" :aria-label="`${evidence(lesson) ? 'Review' : 'Start'} ${lesson.title}`" :aria-current="next?.lesson.id === lesson.id ? 'step' : undefined">{{ evidence(lesson) ? 'Review' : 'Start' }} <span aria-hidden="true">→</span></RouterLink>
        </li>
      </ol>
    </component>
  </div>
</template>

<style scoped>
.path-root.grouped{display:grid;gap:12px}.path-section.module-box,.grouped .path-section{border:1px solid var(--border);border-radius:20px;background:#fbfdf8}.grouped .path-section>summary{display:flex;align-items:center;gap:12px;min-height:56px;padding:12px 16px;cursor:pointer;list-style:none}.grouped .path-section>summary::-webkit-details-marker{display:none}.grouped .path-section>summary:focus-visible{outline:3px solid var(--primary);outline-offset:2px;border-radius:16px}.module-num{display:grid;place-items:center;width:34px;height:34px;flex:none;border-radius:11px;background:var(--leaf);font-weight:850}.module-copy{display:grid;gap:2px;min-width:0}.module-copy strong{overflow-wrap:anywhere}.module-copy small{color:var(--muted)}.grouped .path-section>summary:after{content:'+';margin-left:auto;font-size:1.3rem;font-weight:800;color:var(--primary)}.grouped .path-section[open]>summary:after{content:'−'}.grouped .learning-path{padding:4px 12px 14px}
.learning-path{position:relative;display:grid;gap:12px;padding:0;margin:0;list-style:none}.learning-path:before{content:'';position:absolute;left:35px;top:30px;bottom:30px;border-left:3px dashed #ccd9c5}.learning-path li{position:relative;display:grid;grid-template-columns:46px minmax(0,1fr) auto;align-items:center;gap:16px;padding:15px 16px;border:1px solid var(--border);border-radius:18px;background:white;box-shadow:0 3px 0 #e6ebdf}.learning-path li.current{border:2px solid #428354;background:#f2f9e9;box-shadow:0 4px 0 #c1dda5}.path-step{display:grid;place-items:center;width:42px;height:42px;border:2px solid #d4decf;border-radius:50%;background:#fff;box-shadow:0 3px 0 #d4decf;font-weight:850}.current .path-step{background:var(--leaf);border-color:#428354}.practised .path-step{background:#e5f3d5;color:var(--primary)}.path-copy{min-width:0}.path-copy h3{margin:0 0 4px;font-size:1rem;overflow-wrap:anywhere}.path-copy p{font-size:.78rem;color:var(--muted);margin:0}.path-label{display:block;font-size:.8125rem;font-weight:850;color:var(--primary);margin-bottom:4px}.learning-path a{min-height:44px;display:inline-flex;align-items:center;gap:8px;font-size:.84rem;font-weight:800;text-decoration:none;color:var(--primary)}.compact li{padding:12px;gap:12px}.compact:before{left:33px}@media(max-width:480px){.learning-path li{grid-template-columns:36px minmax(0,1fr);gap:10px;padding:12px}.path-step{width:34px;height:34px}.learning-path:before{left:29px}.learning-path a{grid-column:2;justify-self:start;min-height:44px;margin-top:-6px}.path-copy h3{font-size:1rem}}
</style>
