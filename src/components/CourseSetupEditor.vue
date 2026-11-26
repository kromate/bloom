<script setup lang="ts">
import type { Course, CourseExpectations } from '../domain.js'
const props = defineProps<{ course: Course }>()
function add() {
  props.course.expectations = { version: 1, level: 'Beginner', prerequisites: ['No prior knowledge required.'], outcomes: [props.course.goal || 'Apply the ideas taught in this course.'], assessment: 'Knowledge checks give feedback. Writing, speaking and projects use self-review; this course does not award a qualification.' }
}
function lines(field: 'prerequisites' | 'outcomes', event: Event) {
  if (!props.course.expectations || !(event.currentTarget instanceof HTMLTextAreaElement)) return
  const value: CourseExpectations[typeof field] = event.currentTarget.value.split('\n').map(line => line.trim()).filter(Boolean)
  props.course.expectations[field] = value
}
</script>
<template>
  <details class="course-setup" :open="!!course.expectations">
    <summary>Before learners start <span>Level, prerequisites and outcomes</span></summary>
    <template v-if="course.expectations">
      <div class="field"><label for="expectation-level">Starting level</label><input id="expectation-level" v-model="course.expectations.level" required maxlength="80" placeholder="e.g. Foundation, Intermediate, Advanced"></div>
      <div class="field"><label for="expectation-prerequisites">What learners need first</label><textarea id="expectation-prerequisites" :value="course.expectations.prerequisites.join('\n')" required maxlength="1806" @change="lines('prerequisites',$event)"></textarea><small>One prerequisite per line; up to six, 300 characters each.</small></div>
      <div class="field"><label for="expectation-outcomes">What learners will be able to do</label><textarea id="expectation-outcomes" :value="course.expectations.outcomes.join('\n')" required maxlength="2408" @change="lines('outcomes',$event)"></textarea><small>One specific outcome per line; up to eight, 300 characters each.</small></div>
      <div class="field"><label for="expectation-assessment">How practice is assessed</label><textarea id="expectation-assessment" v-model="course.expectations.assessment" required maxlength="800"></textarea></div>
    </template>
    <template v-else><p>Learners will see the goal, lesson time and available activities. Add specific expectations to help them decide whether this course fits.</p><button type="button" class="btn secondary small" @click="add">Add course expectations</button></template>
  </details>
</template>
<style scoped>
.course-setup{margin:20px 0;padding:16px 18px;border:1px solid var(--border);border-radius:16px;background:#f4f8ed}.course-setup summary{cursor:pointer;min-height:32px;font-weight:800}.course-setup summary span{display:block;font-size:.8rem;color:var(--muted);font-weight:500;margin-top:4px}.course-setup .field{margin-top:15px}.course-setup small,.course-setup p{color:var(--muted)}
</style>
