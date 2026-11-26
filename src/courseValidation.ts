import { isRecord, type Course, type CourseColor, type CourseSource, type Lesson, type LessonEvidence, type UnknownRecord } from './domain.js'
import { validateExperience, validateExpectations } from './lessonExperience.js'

export function normalizeForQuote(value: unknown): string { return String(value ?? '').normalize('NFKC').replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim() }
export function quoteInExcerpt(excerpt: unknown, quote: unknown): boolean { const needle = normalizeForQuote(quote); return Boolean(needle) && normalizeForQuote(excerpt).includes(needle) }
export const CITABLE_KINDS: Array<CourseSource['kind']> = ['learner-note', 'captured-page']

const LINK_PATTERN = /[a-z][a-z0-9+.-]*:\/\/[^\s<>"'`]*/gi
const LESSON_ID = /^[a-z0-9][a-z0-9-]{0,79}$/
const COURSE_COLORS: CourseColor[] = ['leaf', 'sky', 'sun', 'coral', 'lilac']
const parseLink = (value: string): URL | null => { try { return new URL(value) } catch { return null } }
const hostOf = (url: URL): string => url.hostname.toLowerCase().replace(/^www\./, '')
const linkKey = (url: URL): string => `${url.protocol}//${hostOf(url)}${url.pathname.replace(/\/+$/, '')}${url.search}`
const shortLink = (value: string): string => value.length > 70 ? `${value.slice(0, 70)}…` : value

export function assertSuppliedLinks(label: string, values: unknown[], sources: CourseSource[]): void {
  const captured = sources.filter(source => source.kind === 'captured-page').map(source => ({ final: parseLink(String(source.finalUrl || source.url || '')), own: parseLink(String(source.url || '')), excerpt: String(source.excerpt || '') }))
  const urls = captured.flatMap(source => [source.final, source.own]).filter((url): url is URL => Boolean(url) && url?.protocol === 'https:' && !url.username && !url.password)
  const exact = new Set(urls.map(linkKey))
  for (const value of values) {
    if (typeof value !== 'string') continue
    for (const found of value.match(LINK_PATTERN) || []) {
      const raw = found.replace(/[.,;:!?)\]}]+$/, '')
      const url = parseLink(raw)
      if (!url) throw new Error(`${label} contains a malformed web address (${shortLink(raw)}). Bloom rejects links the tutor made up.`)
      if (!['http:', 'https:'].includes(url.protocol)) throw new Error(`${label} contains a link that is not a web address (${shortLink(raw)}).`)
      if (url.username || url.password) throw new Error(`${label} contains a web address with credentials. Bloom rejects it.`)
      if (exact.has(linkKey(url))) continue
      if (captured.some(source => source.final && hostOf(source.final) === hostOf(url) && source.excerpt.includes(raw))) continue
      throw new Error(captured.length ? `${label} contains a web address that was not supplied by the captured pages (${shortLink(raw)}). Bloom rejects links the tutor made up.` : `${label} contains a web address (${shortLink(raw)}), but no pages were captured. Generated lessons must not contain links.`)
    }
  }
}

export function normalizeCorrectAnswers(input: unknown): unknown {
  if (!isRecord(input) || !Array.isArray(input.lessons)) return input
  return { ...input, lessons: input.lessons.map((candidate, index) => {
    if (!isRecord(candidate) || !Array.isArray(candidate.options) || typeof candidate.correctAnswer !== 'string') return candidate
    if (/^[+-]?\d+$/.test(candidate.correctAnswer.trim())) throw new Error(`Lesson ${index + 1} returned correctAnswer as text. It must be a zero-based integer option index.`)
    const matches: number[] = []
    candidate.options.forEach((option, optionIndex) => { if (option === candidate.correctAnswer) matches.push(optionIndex) })
    if (matches.length === 1) return { ...candidate, correctAnswer: matches[0] }
    if (matches.length > 1) throw new Error(`Lesson ${index + 1} returned an answer text that matches more than one option. Options must be distinct and correctAnswer must be a zero-based integer.`)
    throw new Error(`Lesson ${index + 1} has an invalid correctAnswer. Use a zero-based integer option index; an exact, unique option-text match is the only text answer Bloom can safely recover.`)
  }) }
}

function text(value: unknown, max: number, label: string, required = true): asserts value is string {
  if (typeof value !== 'string' || (required && !value.trim()) || value.length > max) throw new Error(`${label} must be ${required ? 'non-empty ' : ''}text no longer than ${max.toLocaleString()} characters.`)
}
function hasColor(value: unknown): value is CourseColor { return typeof value === 'string' && COURSE_COLORS.includes(value as CourseColor) }
function exactLessonKeys(lesson: UnknownRecord, n: number): void {
  const required = ['id', 'version', 'title', 'duration', 'explanation', 'example', 'question', 'options', 'correctAnswer', 'answerExplanation', 'hint', 'sourceRefs']
  const optional = ['evidence', 'experience']
  for (const key of required) if (!Object.hasOwn(lesson, key)) throw new Error(`Lesson ${n} is missing ${key}.`)
  for (const key of Object.keys(lesson)) if (!required.includes(key) && !optional.includes(key)) throw new Error(`Lesson ${n} returned an unsupported field: ${key}.`)
}

export function validateGenerated(value: unknown, sources: CourseSource[], { requireExperience = false }: { requireExperience?: boolean } = {}): Course {
  const normalized = normalizeCorrectAnswers(value)
  if (!isRecord(normalized)) throw new Error('The tutor did not return a course object.')
  const input = normalized
  const allowed = ['title', 'subject', 'goal', 'pathName', 'color', 'lessons', 'sources']
  for (const key of allowed) if (!Object.hasOwn(input, key)) throw new Error(`The tutor draft is missing ${key}.`)
  for (const key of Object.keys(input)) if (!allowed.includes(key) && key !== 'expectations') throw new Error(`The tutor returned an unsupported field: ${key}.`)
  if (requireExperience && input.expectations === undefined) throw new Error('The tutor draft is missing course expectations.')
  validateExpectations(input.expectations)
  if (input.expectations) assertSuppliedLinks('Course expectations', [JSON.stringify(input.expectations)], sources)
  text(input.title, 120, 'Course title'); text(input.subject, 80, 'Course subject'); text(input.goal, 240, 'Course goal'); text(input.pathName, 80, 'Course path name', false)
  assertSuppliedLinks('The course details', [input.title, input.subject, input.goal, input.pathName], sources)
  if (!hasColor(input.color)) throw new Error('Course color must be leaf, sky, sun, coral, or lilac.')
  if (!Array.isArray(input.sources) || input.sources.length) throw new Error('The tutor must return sources as an empty array. Bloom attaches supplied material separately.')
  if (!Array.isArray(input.lessons) || input.lessons.length < 3 || input.lessons.length > 6) throw new Error('The tutor draft needs 3–6 lessons.')
  const lessonIds = new Set<string>()
  const citable = sources.filter(source => CITABLE_KINDS.includes(source.kind))
  const allowedRefs = new Set(citable.map(source => source.id)); const excerpts = new Map(citable.map(source => [source.id, String(source.excerpt || '')]))
  let activityCount = 0
  const lessons = input.lessons.map((candidate, index): Lesson => {
    const n = index + 1
    if (!isRecord(candidate)) throw new Error(`Lesson ${n} must be an object.`)
    const lesson = candidate
    exactLessonKeys(lesson, n)
    validateExperience(lesson.experience)
    if (lesson.experience) {
      activityCount += lesson.experience.activities.length
      if (lesson.experience.media.some(item => item.kind !== 'speech' || !/^en(?:-|$)/.test(item.locale) || ('src' in item && Boolean(item.src)) || Boolean(item.sourceUrl))) throw new Error(`Lesson ${n}: AI drafts can include English device speech, but cannot invent image or recording addresses.`)
      assertSuppliedLinks(`Lesson ${n} practice`, [JSON.stringify(lesson.experience)], sources)
    }
    if (typeof lesson.id !== 'string' || !LESSON_ID.test(lesson.id)) throw new Error(`Lesson ${n} ID must use lowercase letters, numbers and hyphens, with at most 80 characters.`)
    if (lessonIds.has(lesson.id)) throw new Error(`Lesson ${n} needs a unique stable ID.`); lessonIds.add(lesson.id)
    text(lesson.title, 120, `Lesson ${n} title`); text(lesson.explanation, 6000, `Lesson ${n} explanation`); text(lesson.example, 3000, `Lesson ${n} worked example`)
    text(lesson.question, 1000, `Lesson ${n} question`); text(lesson.answerExplanation, 2000, `Lesson ${n} answer explanation`); text(lesson.hint, 1000, `Lesson ${n} hint`)
    if (lesson.version !== 1) throw new Error(`Lesson ${n} version must be the integer 1.`)
    if (!Number.isInteger(lesson.duration) || Number(lesson.duration) < 1 || Number(lesson.duration) > 90) throw new Error(`Lesson ${n} duration must be an integer from 1 to 90 minutes.`)
    if (!Array.isArray(lesson.options) || lesson.options.length < 2 || lesson.options.length > 6) throw new Error(`Lesson ${n} needs 2–6 answer options.`)
    lesson.options.forEach(option => text(option, 500, `Lesson ${n} answer option`))
    const options = lesson.options.filter((option): option is string => typeof option === 'string')
    const evidenceCandidates = Array.isArray(lesson.evidence) ? lesson.evidence : []
    assertSuppliedLinks(`Lesson ${n}`, [lesson.id, lesson.title, lesson.explanation, lesson.example, lesson.question, lesson.answerExplanation, lesson.hint, ...options, ...evidenceCandidates.map(item => isRecord(item) ? item.quote : '')], sources)
    if (new Set(options.map(option => option.trim())).size !== options.length) throw new Error(`Lesson ${n} answer options must be distinct.`)
    if (!Number.isInteger(lesson.correctAnswer) || Number(lesson.correctAnswer) < 0 || Number(lesson.correctAnswer) >= options.length) throw new Error(`Lesson ${n} correctAnswer must be a zero-based integer from 0 to ${options.length - 1}.`)
    if (!Array.isArray(lesson.sourceRefs) || lesson.sourceRefs.length > 12 || new Set(lesson.sourceRefs).size !== lesson.sourceRefs.length || lesson.sourceRefs.some(ref => typeof ref !== 'string' || !allowedRefs.has(ref))) throw new Error(`Lesson ${n} cites material that was not supplied with this request.`)
    const sourceRefs = lesson.sourceRefs.filter((ref): ref is string => typeof ref === 'string')
    if (evidenceCandidates.length > 2) throw new Error(`Lesson ${n} can include at most two source quotes.`)
    const evidence = evidenceCandidates.map((item): LessonEvidence => {
      if (!isRecord(item)) throw new Error(`Lesson ${n} has a source quote that is not an object.`)
      for (const key of Object.keys(item)) if (key !== 'sourceRef' && key !== 'quote') throw new Error(`Lesson ${n} returned an unsupported quote field: ${key}.`)
      text(item.sourceRef, 80, `Lesson ${n} quote source`); text(item.quote, 300, `Lesson ${n} quote`)
      if (!sourceRefs.includes(item.sourceRef) || !allowedRefs.has(item.sourceRef)) throw new Error(`Lesson ${n} quotes material it does not cite.`)
      if (!quoteInExcerpt(excerpts.get(item.sourceRef), item.quote)) throw new Error(`Lesson ${n} quotes text that is not in the supplied excerpt.`)
      return { sourceRef: item.sourceRef, quote: item.quote }
    })
    return { id: lesson.id, version: 1, title: lesson.title, duration: Number(lesson.duration), explanation: lesson.explanation, example: lesson.example, question: lesson.question, options, correctAnswer: Number(lesson.correctAnswer), answerExplanation: lesson.answerExplanation, hint: lesson.hint, sourceRefs, evidence, ...(lesson.experience ? { experience: lesson.experience } : {}) }
  })
  if (requireExperience && activityCount < 1) throw new Error('The tutor draft needs at least one lesson practice activity.')
  const now = new Date().toISOString()
  return { schemaVersion: 1, id: crypto.randomUUID(), title: input.title, subject: input.subject, goal: input.goal, pathName: input.pathName, color: input.color, lessons, sources, ...(input.expectations ? { expectations: input.expectations } : {}), notes: [], attempts: [], createdAt: now, updatedAt: now }
}
