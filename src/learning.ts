import type { Course, CourseAttempt, CourseModule, Lesson } from './domain.js'

export function latestAttempt(course: Course, lesson: Lesson): CourseAttempt | null {
  return course.attempts.filter(attempt => attempt.lessonId === lesson.id && attempt.lessonVersion === lesson.version)
    .reduce<CourseAttempt | null>((latest, attempt) => !latest || attempt.timestamp > latest.timestamp ? attempt : latest, null)
}

export function lessonProgress(course: Course) {
  const total = course.lessons.length
  const tried = course.lessons.filter(lesson => latestAttempt(course, lesson)).length
  return { tried, total, percent: total ? Math.round(tried / total * 100) : 0 }
}

export interface CourseReviewDue { course: Course; lesson: Lesson; attempt: CourseAttempt; dueAt: string }
export function courseReviews(course: Course): CourseReviewDue[] {
  return course.lessons.flatMap(lesson => {
    const attempt = latestAttempt(course, lesson)
    return attempt && Number.isFinite(Date.parse(attempt.dueAt)) ? [{ course, lesson, attempt, dueAt: attempt.dueAt }] : []
  }).sort((a, b) => Date.parse(a.dueAt) - Date.parse(b.dueAt))
}

export function nextCourseStep(course: Course, now = Date.now()): { lesson: Lesson; review: boolean } | null {
  const due = courseReviews(course).find(item => Date.parse(item.dueAt) <= now)
  if (due) return { lesson: due.lesson, review: true }
  const lesson = course.lessons.find(item => !latestAttempt(course, item))
  return lesson ? { lesson, review: false } : null
}

export interface ModuleGroup { module: CourseModule; number: number; added: boolean; entries: Array<{ lesson: Lesson; index: number }>; total: number; tried: number }
export function moduleGroups(course: Course): ModuleGroup[] {
  const modules = course.modules || []
  if (!modules.length) return []
  const groups: Array<Omit<ModuleGroup, 'total' | 'tried'>> = modules.map((module, index) => ({ module, number: index + 1, added: false, entries: [] }))
  const added: Omit<ModuleGroup, 'total' | 'tried'> = { module: { id: 'added-by-you', title: 'Added by you', summary: '' }, number: 0, added: true, entries: [] }
  course.lessons.forEach((lesson, index) => { (groups.find(group => group.module.id === lesson.moduleId) || added).entries.push({ lesson, index }) })
  return [...groups, added].filter(group => group.entries.length).map(group => ({ ...group, total: group.entries.length, tried: group.entries.filter(({ lesson }) => latestAttempt(course, lesson)).length }))
}

export function lessonContext(course: Course, lesson: Lesson) {
  const group = moduleGroups(course).find(item => item.entries.some(entry => entry.lesson.id === lesson.id))
  const position = group ? group.entries.findIndex(entry => entry.lesson.id === lesson.id) + 1 : 0
  return { group, module: group && !group.added ? group.module : null, moduleNumber: group?.number || 0, moduleCount: (course.modules || []).length, position, moduleTotal: group?.total || 0, kind: lesson.kind || 'lesson', practice: lesson.practice || '' }
}

export const KIND_LABELS = { lesson: 'Lesson', checkpoint: 'Checkpoint', project: 'Project step' } as const
export function courseActivity(course: Course): number {
  const times = [...course.attempts.map(attempt => Date.parse(attempt.timestamp)), Date.parse(course.catalog?.enrolledAt || '')].filter(Number.isFinite)
  return times.length ? Math.max(...times) : 0
}
export function resumeTarget(course: Course, now = Date.now()) { const step = nextCourseStep(course, now); return step ? { ...step, context: lessonContext(course, step.lesson) } : null }
export function resumeRoute(course: Course, now = Date.now()) { const step = nextCourseStep(course, now); return step ? { path: `/courses/${encodeURIComponent(course.id)}/lessons/${encodeURIComponent(step.lesson.id)}`, query: step.review ? { review: '1' } : undefined } : { path: `/courses/${encodeURIComponent(course.id)}` } }
export function nextAcrossCourses(courses: Course[], now = Date.now()) {
  const due = courses.flatMap(courseReviews).filter(item => Date.parse(item.dueAt) <= now).sort((a, b) => Date.parse(a.dueAt) - Date.parse(b.dueAt))[0]
  if (due) return { course: due.course, lesson: due.lesson, review: true }
  const ranked = courses.map((course, index) => ({ course, index, activity: courseActivity(course) })).sort((a, b) => b.activity - a.activity || a.index - b.index)
  for (const { course } of ranked) { const step = nextCourseStep(course, now); if (step) return { course, ...step } }
  return null
}
export function reviewLabel(value: string, now = Date.now()): string {
  const date = new Date(value)
  if (!Number.isFinite(date.getTime())) return 'Not scheduled'
  if (date.getTime() <= now) return 'Ready now'
  const today = new Date(now)
  const days = Math.round((new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime() - new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime()) / 86400000)
  if (days === 0) return 'Later today'
  if (days === 1) return 'Tomorrow'
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}
