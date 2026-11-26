import { ALLOWED_REFERENCE_URLS } from './references.js'
import { validateExperience, validateExpectations } from '../lessonExperience.js'
import { isRecord, type CatalogCourse, type CatalogEntry, type LessonKind, type UnknownRecord } from '../domain.js'

// Strict, read-only checks run on a library course before it is previewed or copied. Library content is bundled app code,
// so a failure here means a bad build, not bad learner data: the course is refused rather than repaired.
export const CATALOG_LIMITS = { lessons: 28, modules: 12, sources: 20, bytes: 160000 }
const TEXT_LIMITS = { title: 120, explanation: 2400, example: 1200, question: 400, option: 160, answerExplanation: 800, hint: 240, practice: 40, moduleTitle: 80, moduleSummary: 240, goal: 240, pathName: 80, subject: 80 }
const ID = /^[a-z0-9][a-z0-9-]{2,79}$/
const KINDS: LessonKind[] = ['lesson', 'checkpoint', 'project']
const COLORS = ['leaf', 'sky', 'sun', 'coral', 'lilac'] as const
const TOP_KEYS = ['catalogId', 'title', 'subject', 'goal', 'pathName', 'color', 'modules', 'lessons', 'sources']
const LESSON_KEYS = ['id', 'version', 'moduleId', 'kind', 'practice', 'title', 'duration', 'explanation', 'example', 'question', 'options', 'correctAnswer', 'answerExplanation', 'hint', 'sourceRefs', 'evidence']

// These checks are structural. Whether a lesson is true, fair or free of overclaiming is an editorial review decision, not a keyword filter.
// Lesson text is only ever rendered as inert text, so it may legitimately mention web addresses or terms such as certificates.
export function validateCatalogCourse(course: CatalogCourse, entry: CatalogEntry): CatalogCourse {
  function fail(message: string): never { throw new Error(`${entry.title || 'This course'} could not be opened: ${message}`) }
  function text(value: unknown, max: number, label: string): asserts value is string {
    if (typeof value !== 'string' || !value.trim()) fail(`${label} needs text.`)
    if (value.length > max) fail(`${label} is longer than ${max} characters.`)
    if (value !== value.normalize('NFC')) fail(`${label} is not in a stable Unicode form.`)
    if (value !== value.trim()) fail(`${label} has stray whitespace at an edge.`)
  }
  function exact(value: unknown, allowed: readonly string[], required: readonly string[], label: string): asserts value is UnknownRecord {
    if (!isRecord(value)) fail(`${label} must be an object.`)
    for (const key of Object.keys(value)) if (!allowed.includes(key)) fail(`${label} has an unsupported field ${key}.`)
    for (const key of required) if (!Object.hasOwn(value, key)) fail(`${label} is missing ${key}.`)
  }
  exact(course, [...TOP_KEYS, 'expectations'], TOP_KEYS, 'The course')
  validateExpectations(course.expectations)
  if (course.catalogId !== entry.catalogId) fail('its identity does not match the library entry.')
  text(course.title, TEXT_LIMITS.title, 'The title'); text(course.subject, TEXT_LIMITS.subject, 'The subject'); text(course.goal, TEXT_LIMITS.goal, 'The goal'); text(course.pathName, TEXT_LIMITS.pathName, 'The path name')
  if (!COLORS.includes(course.color)) fail('its colour is not supported.')

  if (!Array.isArray(course.modules) || !course.modules.length || course.modules.length > CATALOG_LIMITS.modules) fail(`it needs 1–${CATALOG_LIMITS.modules} modules.`)
  const moduleIds = course.modules.map(module => {
    exact(module, ['id', 'title', 'summary'], ['id', 'title', 'summary'], 'A module')
    if (typeof module.id !== 'string' || !/^[a-z0-9][a-z0-9-]{0,39}$/.test(module.id)) fail('a module ID is not valid.')
    text(module.title, TEXT_LIMITS.moduleTitle, 'A module title'); text(module.summary, TEXT_LIMITS.moduleSummary, 'A module summary')
    return module.id
  })
  if (new Set(moduleIds).size !== moduleIds.length) fail('module IDs must be unique.')
  if (moduleIds.length !== entry.moduleCount || moduleIds.some((id, index) => id !== entry.modules[index]?.id)) fail('its modules do not match the library entry.')

  if (!Array.isArray(course.lessons) || !course.lessons.length || course.lessons.length > CATALOG_LIMITS.lessons) fail(`it needs 1–${CATALOG_LIMITS.lessons} lessons.`)
  if (course.lessons.length !== entry.lessonCount) fail('its lesson count does not match the library entry.')
  const lessonIds = new Set(); let moduleCursor = -1
  course.lessons.forEach((lesson, index) => {
    const label = `Lesson ${index + 1}`
    exact(lesson, [...LESSON_KEYS, 'experience'], LESSON_KEYS, label)
    validateExperience(lesson.experience)
    if (typeof lesson.id !== 'string' || !ID.test(lesson.id) || lessonIds.has(lesson.id)) fail(`${label} needs a unique stable ID.`)
    lessonIds.add(lesson.id)
    const position = moduleIds.indexOf(lesson.moduleId)
    if (position < 0) fail(`${label} points at a module that does not exist.`)
    if (position < moduleCursor) fail(`${label} is out of module order.`)
    moduleCursor = position
    if (!KINDS.includes(lesson.kind)) fail(`${label} has an unknown kind.`)
    text(lesson.practice, TEXT_LIMITS.practice, `${label} practice label`)
    if (lesson.version !== 1) fail(`${label} must start at version 1.`)
    if (!Number.isInteger(lesson.duration) || lesson.duration < 1 || lesson.duration > 30) fail(`${label} needs a duration of 1–30 minutes.`)
    for (const key of ['title', 'explanation', 'example', 'question', 'answerExplanation', 'hint'] as const) text(lesson[key], TEXT_LIMITS[key], `${label} ${key}`)
    if (!Array.isArray(lesson.options) || lesson.options.length < 2 || lesson.options.length > 6) fail(`${label} needs 2–6 answer options.`)
    lesson.options.forEach(option => text(option, TEXT_LIMITS.option, `${label} option`))
    if (new Set(lesson.options).size !== lesson.options.length) fail(`${label} has repeated options.`)
    if (!Number.isInteger(lesson.correctAnswer) || lesson.correctAnswer < 0 || lesson.correctAnswer >= lesson.options.length) fail(`${label} needs a correct answer among its options.`)
    if (!Array.isArray(lesson.sourceRefs) || lesson.sourceRefs.length > 12 || lesson.sourceRefs.some(ref => typeof ref !== 'string' || !ID.test(ref)) || new Set(lesson.sourceRefs).size !== lesson.sourceRefs.length) fail(`${label} needs unique valid source references.`)
    if (!Array.isArray(lesson.evidence) || lesson.evidence.length) fail(`${label} must not include source quotes.`)
  })
  // Lessons already run in module order (checked above); every module must also hold at least one lesson.
  if (new Set(course.lessons.map(lesson => lesson.moduleId)).size !== moduleIds.length) fail('every module needs at least one lesson.')

  if (!Array.isArray(course.sources) || course.sources.length > CATALOG_LIMITS.sources) fail(`it can list at most ${CATALOG_LIMITS.sources} sources.`)
  const sourceIds = new Set()
  course.sources.forEach(source => {
    exact(source, ['id', 'title', 'owner', 'url', 'summary', 'kind'], ['id', 'title', 'owner', 'url', 'summary', 'kind'], 'A source')
    if (source.kind !== 'reference-link' || source.summary !== '' || typeof source.id !== 'string' || sourceIds.has(source.id)) fail('a source is not a plain reference link.')
    sourceIds.add(source.id)
    const url = (() => { try { return new URL(source.url) } catch { return fail('a source link is not a full web address.') } })()
    if (url.protocol !== 'https:' || url.username || url.password || !ALLOWED_REFERENCE_URLS.has(url.href)) fail('a source link is not an approved official address.')
    if (typeof source.title !== 'string' || !source.title.trim() || source.title.length > 160 || typeof source.owner !== 'string' || source.owner.length > 120) fail('a source label is not valid.')
  })
  if (sourceIds.size !== (entry.referenceIds || []).length || (entry.referenceIds || []).some(id => !sourceIds.has(id))) fail('its sources do not match the library entry.')
  course.lessons.forEach((lesson, index) => {
    if (lesson.sourceRefs.some(ref => !sourceIds.has(ref))) fail(`Lesson ${index + 1} cites a source that is not attached to the course.`)
  })

  const bytes = new TextEncoder().encode(JSON.stringify(course)).length
  if (bytes > CATALOG_LIMITS.bytes) fail(`it is ${bytes.toLocaleString()} bytes; library courses stay under ${CATALOG_LIMITS.bytes.toLocaleString()}.`)
  return course
}

export function deepFreeze<T>(value: T): T {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) { Object.freeze(value); Object.values(value).forEach(item => deepFreeze(item)) }
  return value
}
