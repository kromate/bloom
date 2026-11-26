import type { Course, CourseExpectations, LessonExperience } from './domain.js'
import { isRecord, type UnknownRecord } from './domain.js'

const ID = /^[a-z0-9][a-z0-9-]{0,79}$/
const APP_IMAGE = '/learning/town-square.png'
const IMAGE_EXTENSION = /\.(?:avif|gif|jpe?g|png|svg|webp)$/i
const LOCALE = /^[a-z]{2,3}(?:-[A-Za-z0-9]{2,8}){0,2}$/
const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T
function fail(message: string): never { throw new Error(message) }

function text(value: unknown, max: number, label: string, required = true): asserts value is string {
  if (typeof value !== 'string' || (required && !value.trim()) || value.length > max) fail(`${label} needs ${required ? 'non-empty ' : ''}text of at most ${max} characters.`)
}

function keys(value: unknown, allowed: readonly string[], label: string): asserts value is UnknownRecord {
  if (!isRecord(value) || Object.keys(value).some(key => !allowed.includes(key))) fail(`${label} has an unsupported structure.`)
}

function texts(value: unknown, maxItems: number, maxChars: number, label: string): asserts value is string[] {
  if (!Array.isArray(value) || !value.length || value.length > maxItems) fail(`${label} needs 1–${maxItems} items.`)
  value.forEach(item => text(item, maxChars, label))
}

export function safeMediaUrl(value: unknown): string {
  if (typeof value !== 'string' || value.length > 2048) return ''
  if (value === APP_IMAGE) return value
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : ''
  } catch { return '' }
}

function safeSourceUrl(value: unknown): string {
  if (typeof value !== 'string' || value.length > 2048) return ''
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : ''
  } catch { return '' }
}

export function validateExperience(value: unknown): asserts value is LessonExperience | undefined {
  if (value === undefined) return
  keys(value, ['version', 'media', 'activities'], 'Lesson experience')
  if (value.version !== 1) fail('This lesson experience version is not supported.')
  const ids = new Set<string>()
  for (const name of ['media', 'activities'] as const) {
    const items = value[name]
    if (!Array.isArray(items) || items.length > 4) fail(`A lesson can have at most four ${name}.`)
    for (const item of items) {
      if (!isRecord(item) || typeof item.id !== 'string' || !ID.test(item.id) || ids.has(item.id)) fail('Media and activities need unique short IDs.')
      ids.add(item.id)
    }
  }
  const media = value.media as unknown[]
  for (const candidate of media) {
    if (!isRecord(candidate) || !['image', 'audio', 'speech'].includes(String(candidate.kind))) fail('Choose image, audio or device speech.')
    const item = candidate
    const fields = item.kind === 'image'
      ? ['id', 'kind', 'src', 'alt', 'caption', 'attribution', 'sourceUrl']
      : item.kind === 'audio'
        ? ['id', 'kind', 'src', 'transcript', 'locale', 'caption', 'attribution', 'sourceUrl']
        : ['id', 'kind', 'transcript', 'locale', 'caption', 'attribution', 'sourceUrl']
    keys(item, fields, 'Lesson media')
    text(item.caption, 160, 'Media caption')
    text(item.attribution, 160, 'Media attribution')
    if (item.sourceUrl !== undefined && !safeSourceUrl(item.sourceUrl)) fail('Media source links must use HTTPS without credentials.')
    if (item.kind === 'image') {
      if (!safeMediaUrl(item.src)) fail('Images need a full HTTPS URL or Bloom’s bundled town-square image.')
      text(item.alt, 500, 'Image description')
    } else {
      if (item.kind === 'audio') {
        const src = safeMediaUrl(item.src)
        if (!src || src === APP_IMAGE) fail('Audio needs a full HTTPS URL.')
        if (IMAGE_EXTENSION.test(new URL(src).pathname)) fail('Audio cannot use an image file as its source.')
      }
      text(item.transcript, 3000, 'Audio transcript')
      if (typeof item.locale !== 'string' || !LOCALE.test(item.locale)) fail('Audio needs a language code, such as en-GB, ig, yo or ibb.')
    }
  }
  const activities = value.activities as unknown[]
  for (const candidate of activities) {
    if (!isRecord(candidate) || !['match', 'order', 'write', 'speak'].includes(String(candidate.type))) fail('Choose matching, ordering, writing or speaking practice.')
    const item = candidate
    const fields = item.type === 'match'
      ? ['id', 'type', 'prompt', 'pairs', 'explanation']
      : item.type === 'order'
        ? ['id', 'type', 'prompt', 'items', 'explanation']
        : item.type === 'write'
          ? ['id', 'type', 'prompt', 'sample', 'rubric', 'minWords', 'durationSeconds', 'explanation']
          : ['id', 'type', 'prompt', 'sample', 'rubric', 'durationSeconds', 'explanation', 'locale']
    keys(item, fields, 'Practice activity')
    text(item.prompt, 1200, 'Practice prompt')
    text(item.explanation, 1200, 'Practice explanation')
    if (item.type === 'match') {
      if (!Array.isArray(item.pairs) || item.pairs.length < 2 || item.pairs.length > 6) fail('A matching game needs 2–6 pairs.')
      for (const pair of item.pairs) { keys(pair, ['left', 'right'], 'Matching pair'); text(pair.left, 160, 'Left matching item'); text(pair.right, 160, 'Right matching item') }
      if (new Set(item.pairs.map(pair => pair.left)).size !== item.pairs.length || new Set(item.pairs.map(pair => pair.right)).size !== item.pairs.length) fail('Each side of a matching game needs distinct items.')
    } else if (item.type === 'order') {
      texts(item.items, 8, 180, 'Ordering item')
      if (item.items.length < 2 || new Set(item.items).size !== item.items.length) fail('An ordering game needs 2–8 distinct items in the correct order.')
    } else {
      text(item.sample, 3000, 'Practice example')
      texts(item.rubric, 6, 300, 'Self-review criterion')
      if (item.minWords !== undefined && (typeof item.minWords !== 'number' || !Number.isInteger(item.minWords) || item.minWords < 0 || item.minWords > 1000)) fail('The word target must be between 0 and 1,000.')
      if (item.durationSeconds !== undefined && (typeof item.durationSeconds !== 'number' || !Number.isInteger(item.durationSeconds) || item.durationSeconds < 10 || item.durationSeconds > 3600)) fail('The practice timer must be between 10 and 3,600 seconds.')
      if (item.locale !== undefined && (typeof item.locale !== 'string' || !LOCALE.test(item.locale))) fail('Practice needs a valid language code.')
    }
  }
}

export function copyExperience(value: unknown): LessonExperience | undefined { validateExperience(value); return value === undefined ? undefined : clone(value) }

export function validateExpectations(value: unknown): asserts value is CourseExpectations | undefined {
  if (value === undefined) return
  keys(value, ['version', 'level', 'prerequisites', 'outcomes', 'assessment'], 'Course expectations')
  if (value.version !== 1) fail('This course expectations version is not supported.')
  text(value.level, 80, 'Course level')
  texts(value.prerequisites, 6, 300, 'Prerequisite')
  texts(value.outcomes, 8, 300, 'Learning outcome')
  text(value.assessment, 800, 'Assessment description')
}

export function copyExpectations(value: unknown): CourseExpectations | undefined { validateExpectations(value); return value === undefined ? undefined : clone(value) }

interface ExpectationFallback { level?: string; prerequisites?: string[]; outcomes?: string[]; minutes?: number; lessonCount?: number }
export function expectationsFor(course: Pick<Course, 'expectations' | 'lessons' | 'goal'>, entry?: ExpectationFallback | null) {
  const declared = course.expectations
  const lessons = course.lessons
  const formats = new Set<string>(['Reading', 'Knowledge checks'])
  for (const lesson of lessons) {
    for (const mediaItem of lesson.experience?.media || []) formats.add(mediaItem.kind === 'image' ? 'Illustrations' : 'Listening')
    for (const activity of lesson.experience?.activities || []) formats.add({ match: 'Matching games', order: 'Ordering games', write: 'Writing', speak: 'Speaking' }[activity.type])
  }
  return {
    level: declared?.level || entry?.level || 'Set your own pace',
    prerequisites: declared?.prerequisites || entry?.prerequisites || ['Read the course goal and first lesson to decide whether this is a useful starting point.'],
    outcomes: declared?.outcomes || entry?.outcomes || [course.goal || 'Work through the lessons, practise the ideas and review your answers.'],
    assessment: declared?.assessment || 'Knowledge checks save your first answer. Games give practice feedback. Writing and speaking use a self-review checklist; Bloom does not certify proficiency or issue an exam band.',
    minutes: lessons.reduce((sum, lesson) => sum + (Number(lesson.duration) || 0), 0) || entry?.minutes || 0,
    lessons: lessons.length || entry?.lessonCount || 0,
    formats: [...formats],
  }
}
