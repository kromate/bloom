<script setup lang="ts">
import { computed } from 'vue'
import SubjectToken from './SubjectToken.vue'
import CourseRatingSummary from './CourseRatingSummary.vue'
import { courseReviews, reviewLabel } from '../learning.js'
import type { Course } from '../domain.js'
const props = defineProps<{ course: Course }>()
const nextReview = computed(() => courseReviews(props.course)[0])
const tried = computed(() => props.course.lessons.filter(lesson => props.course.attempts?.some(item => item.lessonId === lesson.id && item.lessonVersion === lesson.version)).length)
</script>
<template>
  <!-- The title link stretches over the card, so the whole card still opens the course while the rating summary stays a separate, non-nested control. -->
  <article class="course-card" :class="`tone-${course.color || 'leaf'}`">
    <div class="course-card__top"><SubjectToken :subject="course.subject" :tone="course.color || 'leaf'" size="sm"/><span>{{ course.subject }}</span></div>
    <h3><RouterLink class="course-card__link" :to="`/courses/${encodeURIComponent(course.id)}`">{{ course.title }}</RouterLink></h3><p>{{ course.goal }}</p>
    <div class="progress-track" aria-hidden="true"><span :style="{ width: `${Math.min(100, (tried / Math.max(1, course.lessons.length)) * 100)}%` }"></span></div>
    <CourseRatingSummary class="course-card__rating" :course="course" :label="course.title"/>
    <div class="course-card__meta"><span>{{ tried }} of {{ course.lessons.length }} practised</span><span>{{ nextReview ? `Review: ${reviewLabel(nextReview.dueAt)}` : `${course.lessons.reduce((n, l) => n + l.duration, 0)} min` }}</span></div>
  </article>
</template>
<style scoped>
.course-card__top{position:relative;z-index:1;justify-content:flex-start}
.course-card__link{color:inherit;text-decoration:none;overflow-wrap:anywhere}.course-card__link::after{content:'';position:absolute;inset:0;z-index:2}.course-card__link:hover,.course-card__link:focus-visible{text-decoration:underline}.course-card__link:focus-visible{outline:none}
.course-card:has(.course-card__link:focus-visible){outline:3px solid var(--focus);outline-offset:3px}
.course-card__rating{position:relative;z-index:3;align-self:flex-start;margin-top:var(--s-3)}
</style>
