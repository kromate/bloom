import { computed, reactive, type ComputedRef } from 'vue'
import type { RuntimeIdentityState } from './runtimeIdentity.js'
import { activeIdentitySnapshot, subscribeRuntimeIdentity } from './runtimeIdentity.js'
import { clone, demoCourses } from './data/demo.js'
import type { Course, CourseAttempt, CourseColor, CourseNote, CourseSource, Lesson, LessonKind, RuntimePrincipal, StoredRecord, UnknownRecord } from './domain.js'
import { isRecord } from './domain.js'
import { copyExperience, copyExpectations, validateExperience, validateExpectations } from './lessonExperience.js'
import type { SessionResult, TrackEnrollment } from './tracks/types.js'
import { DAYS_PER_WEEK, WEEKS_PER_TRACK, dayId, trackSummary } from './tracks/registry.js'
import { createCourseRecord, createInterestsRecord, createLearningRecord, isLive, listCourses, listInterestRecords, needsApproval, readableError, requireSession, updateCourseRecord, updateInterestsRecord } from './runtime.js'

export type BloomMode = 'live' | 'demo'
export type BloomStatus = 'loading' | 'ready' | 'error'
export type InterestStatus = 'idle' | 'loading' | 'ready' | 'error'
export interface InterestItem { id: string; label: string; addedAt: string }
export interface InterestsState { status: InterestStatus; error: string; saving: boolean; items: InterestItem[]; recordId: string; revision: number | undefined }
export interface UnmatchedRecord { kind: 'courses' | 'notes' | 'attempts'; record: StoredRecord; reason: string }
export interface BloomState { mode: BloomMode; status: BloomStatus; error: string; warning: string; openingMessage: string; unmatchedRecords: UnmatchedRecord[]; courses: Course[]; account: RuntimePrincipal | null; user: RuntimePrincipal | null; fromSnapshot: boolean; scopeKey: string; generation: number; interests: InterestsState }
export interface DueAttempt extends CourseAttempt { course: Course }
export interface ImportResult { added: number; copied: number }
export interface BloomStore {
  state: BloomState
  init: () => Promise<void> | null
  saveCourse: (value: unknown) => Promise<Course>
  addAttempt: (courseId: string, lesson: Lesson, answer: number, hintUsed: boolean, intentId?: string) => Promise<Course | undefined>
  addNote: (courseId: string, title: string, text: string) => Promise<Course | undefined>
  importCourses: (text: string) => ImportResult
  getCourse: (id: string) => Course | undefined
  confirmScope: (generation: number, scopeKey: string, message?: string) => Promise<void>
  loadInterests: () => Promise<void>
  interests: InterestsState
  addInterest: (label: string) => Promise<void>
  removeInterest: (id: string) => Promise<void>
  courses: ComputedRef<Course[]>
  dueAttempts: ComputedRef<DueAttempt[]>
  exportJson: () => string
  trackCourses: () => Course[]
  trackCourse: (trackId: string) => Course | undefined
  startTrack: (input: Omit<TrackEnrollment, 'schemaVersion' | 'enrolledAt'>) => Promise<Course>
  addTrackSession: (courseId: string, dayId: string, result: SessionResult) => Promise<void>
}

interface PendingWrite { fingerprint: string; key: string; updatedAt: string }
interface PendingInterest extends PendingWrite { item?: InterestItem }
interface PendingAttempt { kind: 'attempts'; fingerprint: string; item: CourseAttempt }
interface PendingNote { kind: 'notes'; fingerprint: string; item: CourseNote }
type PendingMutation = PendingAttempt | PendingNote
interface Boot { generation: number; expectedKey: string; identityKey: string; staleRestarts: number; controller: AbortController; promise: Promise<void> | null }

const emptyInterests = (): InterestsState => ({ status: 'idle', error: '', saving: false, items: [], recordId: '', revision: undefined })
const state = reactive<BloomState>({ mode: isLive ? 'live' : 'demo', status: 'loading', error: '', warning: '', openingMessage: 'Opening your learning space…', unmatchedRecords: [], courses: [], account: null, user: null, fromSnapshot: false, scopeKey: '', generation: 0, interests: emptyInterests() })
const pendingSaves = new Map<string, PendingWrite>()
const pendingMutations = new Map<string, PendingMutation>()
let pendingInterest: PendingInterest | null = null
let activeBoot: Boot | null = null
const MAX_STALE_RESTARTS = 1
function resetInterests(): void { Object.assign(state.interests, emptyInterests()); pendingInterest = null }

class StaleBootError extends Error {
  readonly stale = true
  constructor() { super('Your account changed while Bloom was opening.'); this.name = 'StaleBootError' }
}
function stopBoot(): void { const boot = activeBoot; if (!boot) return; activeBoot = null; boot.controller.abort(new StaleBootError()) }
function assertBoot(boot: Boot): void { if (activeBoot !== boot || boot.controller.signal.aborted || state.generation !== boot.generation) throw new StaleBootError() }
function markReconnect(boot: Boot): void { if (activeBoot === boot && state.generation === boot.generation) state.openingMessage = 'Still opening your learning space… reconnecting.' }
function currentIdentityKey(): string { try { const current = activeIdentitySnapshot(); return current.blocked ? '' : current.identity?.key || '' } catch { return '' } }
async function readBootIdentity(boot: Boot): Promise<{ user: RuntimePrincipal; account: RuntimePrincipal; key: string }> {
  const { user, account } = await requireSession({ signal: boot.controller.signal, onRetry: () => markReconnect(boot) })
  assertBoot(boot)
  const opened = user.id && account.id ? `${account.id}:${user.id}` : ''
  const current = activeIdentitySnapshot()
  if (current.blocked) throw new StaleBootError()
  if (!opened || !current.identity || opened !== current.identity.key) throw new Error('Your account changed. Reload Bloom before continuing.')
  return { user, account, key: opened }
}

const STRUCTURE_ID = /^[a-z0-9][a-z0-9-]{0,39}$/
const LESSON_KINDS = new Set<LessonKind>(['lesson', 'checkpoint', 'project'])
const COURSE_COLORS = new Set<CourseColor>(['leaf', 'sky', 'sun', 'coral', 'lilac'])
const CATALOG_ID = /^[a-z0-9][a-z0-9.-]{2,59}$/
const CATALOG_KEYS = ['schemaVersion', 'catalogId', 'catalogRevision', 'enrolledAt'] as const
type TextValidator = (value: unknown, max: number, label: string, required?: boolean) => void

function validateStructure(input: UnknownRecord, text: TextValidator): void {
  if (input.catalogAdapted !== undefined && typeof input.catalogAdapted !== 'boolean') throw new Error('A course adaptation flag must be true or false.')
  if (input.modules !== undefined) {
    if (!Array.isArray(input.modules) || input.modules.length > 12) throw new Error('This version supports up to 12 modules per course.')
    const ids = new Set<string>()
    for (const module of input.modules) {
      if (!isRecord(module) || typeof module.id !== 'string' || !STRUCTURE_ID.test(module.id) || ids.has(module.id)) throw new Error('Every module needs a unique short ID.')
      ids.add(module.id); text(module.title, 80, 'Module title', true); text(module.summary, 240, 'Module summary')
    }
  }
  if (Array.isArray(input.lessons)) for (const lesson of input.lessons) {
    if (!isRecord(lesson)) throw new Error('A lesson must be an object.')
    if (lesson.moduleId !== undefined && (typeof lesson.moduleId !== 'string' || !STRUCTURE_ID.test(lesson.moduleId))) throw new Error('A lesson module reference is not valid.')
    if (lesson.kind !== undefined && (typeof lesson.kind !== 'string' || !LESSON_KINDS.has(lesson.kind as LessonKind))) throw new Error('A lesson kind must be lesson, checkpoint or project.')
    text(lesson.practice, 40, 'Lesson practice label')
  }
  const catalog = input.catalog
  if (catalog === undefined) return
  const valid = isRecord(catalog) && Object.keys(catalog).length === CATALOG_KEYS.length && CATALOG_KEYS.every(key => Object.hasOwn(catalog, key))
    && catalog.schemaVersion === 1 && typeof catalog.catalogId === 'string' && CATALOG_ID.test(catalog.catalogId)
    && Number.isInteger(catalog.catalogRevision) && Number(catalog.catalogRevision) >= 1 && Number(catalog.catalogRevision) <= 9999
    && typeof catalog.enrolledAt === 'string' && catalog.enrolledAt.length <= 40 && Number.isFinite(Date.parse(catalog.enrolledAt))
  if (!valid) throw new Error('This course has unreadable library details, so Bloom did not change it.')
}

function validateBounds(input: UnknownRecord): void {
  for (const [key, limit] of [['sources', 20], ['lessons', 30]] as const) if (input[key] !== undefined && (!Array.isArray(input[key]) || input[key].length > limit)) throw new Error(`This version supports up to ${limit} ${key} per course. Keep your draft and split it into smaller courses.`)
  if (new TextEncoder().encode(JSON.stringify({ ...input, notes: [], attempts: [] })).length > 450000) throw new Error('This course is larger than the 450 KB save limit. Keep your draft and divide the material into smaller courses.')
  const text: TextValidator = (value, max, label, required = false) => {
    if ((value !== undefined && typeof value !== 'string') || (required && (typeof value !== 'string' || !value.trim()))) throw new Error(`${label} needs plain text.`)
    if ((typeof value === 'string' ? value : '').length > max) throw new Error(`${label} must be at most ${max.toLocaleString()} characters. Your draft is still here.`)
  }
  text(input.title, 120, 'Course title', true); text(input.subject, 80, 'Subject'); text(input.goal, 240, 'Learning goal'); text(input.pathName, 80, 'Path name')
  validateExpectations(input.expectations)
  if (Array.isArray(input.lessons)) for (const lesson of input.lessons) {
    if (!isRecord(lesson)) throw new Error('A lesson must be an object.')
    if (lesson.id !== undefined && (typeof lesson.id !== 'string' || !lesson.id.trim() || lesson.id.length > 80)) throw new Error('Lesson IDs must be non-empty text of at most 80 characters.')
    if (lesson.version !== undefined && (!Number.isSafeInteger(lesson.version) || Number(lesson.version) < 1)) throw new Error('A lesson version must be a positive whole number.')
    validateExperience(lesson.experience)
    for (const [key, max] of [['title', 120], ['explanation', 6000], ['example', 3000], ['question', 1000], ['answerExplanation', 2000]] as const) text(lesson[key], max, `Lesson ${key}`, true)
    text(lesson.hint, 1000, 'Lesson hint')
    if (!Array.isArray(lesson.options) || lesson.options.length > 6) throw new Error('Each question needs 2–6 answer options.')
    lesson.options.forEach(option => text(option, 500, 'Answer option', true))
    if (lesson.sourceRefs !== undefined && (!Array.isArray(lesson.sourceRefs) || lesson.sourceRefs.length > 12)) throw new Error('A lesson can refer to at most 12 sources.')
    if (lesson.evidence !== undefined) {
      if (!Array.isArray(lesson.evidence) || lesson.evidence.length > 2) throw new Error('A lesson can include at most two source quotes.')
      for (const item of lesson.evidence) { if (!isRecord(item)) throw new Error('A source quote must be an object.'); text(item.sourceRef, 80, 'Quote source', true); text(item.quote, 300, 'Source quote', true) }
    }
  }
  if (Array.isArray(input.attempts)) for (const attempt of input.attempts) {
    if (!isRecord(attempt)) throw new Error('A saved attempt must be an object.')
    if (attempt.lessonVersion !== undefined && (!Number.isSafeInteger(attempt.lessonVersion) || Number(attempt.lessonVersion) < 1)) throw new Error('A saved attempt version must be a positive whole number.')
  }
  validateStructure(input, text)
  if (Array.isArray(input.notes)) for (const note of input.notes) { if (!isRecord(note)) throw new Error('A note must be an object.'); text(note.title, 120, 'Note title'); text(note.text, 100000, 'Note text', true) }
  if (Array.isArray(input.sources)) for (const source of input.sources) {
    if (!isRecord(source)) throw new Error('A source must be an object.')
    text(source.excerpt, 6000, 'Source excerpt'); text(source.title, 160, 'Source title', true); text(source.owner, 120, 'Source author'); text(source.summary, 1000, 'Source description')
    if (source.url) { let url: URL; try { url = new URL(String(source.url)) } catch { throw new Error('Source links must be full HTTP or HTTPS URLs.') }; if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) throw new Error('Source links must use HTTP or HTTPS and contain no credentials.') }
    if (source.kind === 'captured-page') {
      text(source.excerpt, 6000, 'Captured excerpt', true); text(source.fetchedAt, 40, 'Capture time', true); text(source.textHash, 80, 'Capture fingerprint'); text(source.finalUrl, 2048, 'Captured address', true)
      let final: URL; try { final = new URL(String(source.finalUrl)) } catch { throw new Error('A captured page needs a full HTTPS address.') }
      if (final.protocol !== 'https:' || final.username || final.password) throw new Error('A captured page must use HTTPS and contain no credentials.')
      if (source.cached !== undefined && typeof source.cached !== 'boolean') throw new Error('A captured page needs a valid saved-copy flag.')
      if (source.warnings !== undefined && (!Array.isArray(source.warnings) || source.warnings.length > 16)) throw new Error('A captured page can keep at most 16 warnings.')
      if (Array.isArray(source.warnings)) source.warnings.forEach(warning => text(warning, 300, 'Capture warning', true))
    }
  }
}

function normalizeSource(value: unknown): CourseSource {
  if (!isRecord(value)) throw new Error('A source must be an object.')
  const kind = value.kind === 'learner-note' || value.kind === 'captured-page' ? value.kind : 'reference-link'
  const base: CourseSource = { id: String(value.id || crypto.randomUUID()), title: String(value.title || '').slice(0, 160), owner: String(value.owner || '').slice(0, 120), url: /^https?:\/\//i.test(String(value.url || '')) ? String(value.url) : '', summary: String(value.summary || '').slice(0, 1000), excerpt: String(value.excerpt || ''), kind }
  if (kind !== 'captured-page') return base
  return { ...base, url: String(value.finalUrl), finalUrl: String(value.finalUrl), fetchedAt: String(value.fetchedAt).slice(0, 40), cached: Boolean(value.cached), warnings: Array.isArray(value.warnings) ? value.warnings.slice(0, 16).map(warning => String(warning).slice(0, 300)) : [], textHash: String(value.textHash || '').slice(0, 80) }
}

function lessonContent(lesson: Lesson): string { const { id: _id, version: _version, duration: _duration, moduleId: _moduleId, kind: _kind, practice: _practice, ...content } = lesson; return JSON.stringify(content) }
function ratingContent(course: Course): string { return JSON.stringify({ title: course.title, subject: course.subject, goal: course.goal, modules: course.modules || [], expectations: course.expectations || null, lessons: course.lessons.map(({ version: _version, ...lesson }) => lesson), sources: course.sources }) }

const TRACK_REASONS = new Set<string>(['family', 'travel', 'work', 'heritage', 'friends', 'curiosity'])
const GOAL_MINUTES = new Set<number>([5, 10, 15, 20])
function readTrack(value: unknown): TrackEnrollment | undefined {
  if (value === undefined || value === null) return undefined
  const summary = isRecord(value) && typeof value.trackId === 'string' ? trackSummary(value.trackId) : undefined
  if (!isRecord(value) || !summary || value.schemaVersion !== 1) throw new Error('This language course has unreadable details, so Bloom did not change it.')
  const startWeek = Number(value.startWeek)
  return {
    schemaVersion: 1, trackId: summary.trackId, language: summary.language,
    enrolledAt: typeof value.enrolledAt === 'string' && Number.isFinite(Date.parse(value.enrolledAt)) ? value.enrolledAt.slice(0, 40) : new Date().toISOString(),
    reason: TRACK_REASONS.has(String(value.reason)) ? value.reason as TrackEnrollment['reason'] : 'curiosity',
    goalMinutes: GOAL_MINUTES.has(Number(value.goalMinutes)) ? Number(value.goalMinutes) as TrackEnrollment['goalMinutes'] : 10,
    startWeek: Number.isInteger(startWeek) && startWeek >= 1 && startWeek <= WEEKS_PER_TRACK ? startWeek : 1,
  }
}
/** Track courses keep stub lessons (one per day) so progress, resume and attempt records keep working; real content loads from src/tracks. */
function trackLessons(trackId: string): Lesson[] {
  const name = trackSummary(trackId)?.name || 'Language'
  const lessons: Lesson[] = []
  for (let week = 1; week <= WEEKS_PER_TRACK; week++) for (let day = 1; day <= DAYS_PER_WEEK; day++) {
    lessons.push({ id: dayId(trackId, week, day), version: 1, title: `Week ${week} · Day ${day}`, duration: 10, explanation: `${name} — week ${week}, day ${day}.`, example: 'Open the lesson to practise.', question: 'Ready to practise?', options: ['Yes', 'Later'], correctAnswer: 0, answerExplanation: 'Open the lesson to practise.', hint: '', sourceRefs: [], evidence: [] })
  }
  return lessons
}
function readSession(value: unknown): SessionResult | undefined {
  if (!isRecord(value) || value.schemaVersion !== 1) return undefined
  const count = (input: unknown, max: number): number => Math.max(0, Math.min(max, Math.round(Number(input) || 0)))
  const ids = (input: unknown): string[] => Array.isArray(input) ? input.filter((item): item is string => typeof item === 'string').slice(0, 120).map(item => item.slice(0, 80)) : []
  return { schemaVersion: 1, xp: count(value.xp, 1000), exercises: count(value.exercises, 300), firstTryCorrect: count(value.firstTryCorrect, 300), seconds: count(value.seconds, 21600), missedItemIds: ids(value.missedItemIds), practisedItemIds: ids(value.practisedItemIds), spoke: count(value.spoke, 300) }
}

export function normalizeCourse(value: unknown): Course {
  if (!isRecord(value)) throw new Error('Course data must be an object.')
  const track = readTrack(value.track)
  const input: UnknownRecord = track ? { ...value, lessons: trackLessons(track.trackId), modules: undefined } : value
  validateBounds(input)
  const sources = Array.isArray(input.sources) ? input.sources.slice(0, 20).map(normalizeSource) : []
  const sourceIds = new Set(sources.map(source => source.id))
  if (sourceIds.size !== sources.length) throw new Error('Every course source needs a unique stable ID.')
  const modules = Array.isArray(input.modules) ? input.modules.map(value => { if (!isRecord(value) || typeof value.id !== 'string') throw new Error('Every module needs a unique short ID.'); return { id: value.id, title: String(value.title).trim(), summary: String(value.summary || '').trim() } }) : []
  const moduleIds = new Set(modules.map(module => module.id))
  const lessons: Lesson[] = Array.isArray(input.lessons) ? input.lessons.slice(0, 30).map((value, index): Lesson | null => {
    if (!isRecord(value)) throw new Error('A lesson must be an object.')
    const experience = copyExperience(value.experience)
    const lessonKind = typeof value.kind === 'string' && LESSON_KINDS.has(value.kind as LessonKind) ? value.kind as LessonKind : undefined
    const evidence = Array.isArray(value.evidence) ? value.evidence.slice(0, 2).map(item => { if (!isRecord(item)) throw new Error('A source quote must be an object.'); return { sourceRef: String(item.sourceRef).slice(0, 80), quote: String(item.quote).slice(0, 300) } }) : []
    const lesson: Lesson = { id: typeof value.id === 'string' ? value.id : `lesson-${index + 1}`, version: typeof value.version === 'number' ? value.version : 1, title: String(value.title || '').trim().slice(0, 120), duration: Math.max(1, Math.min(90, Number(value.duration) || 8)), explanation: String(value.explanation || '').trim().slice(0, 6000), example: String(value.example || '').trim().slice(0, 3000), question: String(value.question || '').trim().slice(0, 1000), options: Array.isArray(value.options) ? value.options.slice(0, 6).map(option => String(option).slice(0, 500)) : [], correctAnswer: Number(value.correctAnswer), answerExplanation: String(value.answerExplanation || '').trim().slice(0, 2000), hint: String(value.hint || '').trim().slice(0, 1000), sourceRefs: Array.isArray(value.sourceRefs) ? value.sourceRefs.slice(0, 12).map(String) : [], evidence, ...(typeof value.moduleId === 'string' && moduleIds.has(value.moduleId) ? { moduleId: value.moduleId } : {}), ...(lessonKind ? { kind: lessonKind } : {}), ...(typeof value.practice === 'string' && value.practice.trim() ? { practice: value.practice.trim().slice(0, 40) } : {}), ...(experience ? { experience } : {}) }
    return lesson.title ? lesson : null
  }).filter((lesson): lesson is Lesson => lesson !== null) : []
  if (!String(input.title || '').trim() || !lessons.length) throw new Error('A course needs a title and at least one lesson.')
  if (new Set(lessons.map(lesson => lesson.id)).size !== lessons.length) throw new Error('Every lesson needs a unique stable ID.')
  for (const lesson of lessons) {
    if (lesson.options.length < 2 || !Number.isInteger(lesson.correctAnswer) || lesson.correctAnswer < 0 || lesson.correctAnswer >= lesson.options.length) throw new Error(`${lesson.title} needs a valid answer among its options.`)
    if (lesson.sourceRefs.some(ref => !sourceIds.has(ref))) throw new Error(`${lesson.title} cites a source that is not attached to this course.`)
    if (lesson.evidence?.some(item => !sourceIds.has(item.sourceRef))) throw new Error(`${lesson.title} quotes a source that is not attached to this course.`)
  }
  const expectations = copyExpectations(input.expectations)
  const catalog = isRecord(input.catalog) ? { schemaVersion: 1 as const, catalogId: String(input.catalog.catalogId), catalogRevision: Number(input.catalog.catalogRevision), enrolledAt: String(input.catalog.enrolledAt) } : undefined
  const notes: CourseNote[] = Array.isArray(input.notes) ? input.notes.map(value => { if (!isRecord(value)) throw new Error('A note must be an object.'); return { id: String(value.id || crypto.randomUUID()), title: String(value.title || 'Study note').slice(0, 120), text: String(value.text || '').slice(0, 100000), createdAt: String(value.createdAt || new Date().toISOString()) } }) : []
  const attempts: CourseAttempt[] = Array.isArray(input.attempts) ? input.attempts.map(value => {
    if (!isRecord(value)) throw new Error('A saved attempt must be an object.')
    const questionSnapshot = isRecord(value.questionSnapshot) ? { question: String(value.questionSnapshot.question || ''), options: Array.isArray(value.questionSnapshot.options) ? value.questionSnapshot.options.map(String) : [], correctAnswer: Number(value.questionSnapshot.correctAnswer), answerExplanation: String(value.questionSnapshot.answerExplanation || '') } : null
    return { id: String(value.id || crypto.randomUUID()), lessonId: String(value.lessonId || ''), lessonVersion: typeof value.lessonVersion === 'number' ? value.lessonVersion : 1, questionSnapshot, firstAnswer: Number(value.firstAnswer), correct: Boolean(value.correct), hintUsed: Boolean(value.hintUsed), timestamp: String(value.timestamp || new Date().toISOString()), dueAt: String(value.dueAt || ''), ...(readSession(value.session) ? { session: readSession(value.session) } : {}) }
  }) : []
  const color = typeof input.color === 'string' && COURSE_COLORS.has(input.color as CourseColor) ? input.color as CourseColor : 'leaf'
  return { schemaVersion: 1, id: String(input.id || crypto.randomUUID()), title: String(input.title).trim().slice(0, 120), subject: String(input.subject || 'Personal study').trim().slice(0, 80), goal: String(input.goal || '').trim().slice(0, 240), pathName: String(input.pathName || '').trim().slice(0, 80), color, lessons, sources, ...(expectations ? { expectations } : {}), ...(modules.length ? { modules } : {}), ...(catalog ? { catalog } : {}), ...(track ? { track } : {}), ...(catalog && (input.catalogAdapted === true || lessons.some(lesson => lesson.version > 1)) ? { catalogAdapted: true } : {}), notes, attempts, createdAt: String(input.createdAt || new Date().toISOString()), updatedAt: String(input.updatedAt || new Date().toISOString()), ...(input._recordId ? { _recordId: String(input._recordId) } : {}), ...(typeof input._revision === 'number' ? { _revision: input._revision } : {}) }
}

function parseStoredDocument(record: StoredRecord, label: string): UnknownRecord {
  try {
    const document: unknown = typeof record.document === 'string' ? JSON.parse(record.document) : record.document
    if (!isRecord(document)) throw new Error('Invalid document')
    return document
  } catch { throw new Error(`A saved ${label} could not be read. Your stored data is unchanged. Retry, or contact support with record ${String(record.id || 'unknown').slice(0, 80)}.`) }
}
function unpackRecord(record: StoredRecord): Course { return normalizeCourse({ ...parseStoredDocument(record, 'course'), _recordId: record.id, _revision: record.revision ?? record._revision }) }
function isStaleBootError(error: unknown): error is StaleBootError { return error instanceof StaleBootError }

// ---- Last-known learning, for an instant start ----
// The signed-in app shows the learner's last loaded courses straight away and refreshes them in the background.
// Stored only in this browser, keyed by the signed-in identity, and cleared on sign-out.
const SNAPSHOT_KEY = 'bloom:snapshot:v1'
const SNAPSHOT_MAX_AGE_MS = 14 * 86400000
interface Snapshot { v: 1; key: string; savedAt: number; courses: unknown[]; account: RuntimePrincipal | null; user: RuntimePrincipal | null }
function readSnapshot(): Snapshot | null {
  if (!isLive) return null
  try {
    const raw = localStorage.getItem(SNAPSHOT_KEY)
    if (!raw) return null
    const value: unknown = JSON.parse(raw)
    if (!isRecord(value) || value.v !== 1 || typeof value.key !== 'string' || !value.key || !Array.isArray(value.courses)) return null
    if (typeof value.savedAt !== 'number' || Date.now() - value.savedAt > SNAPSHOT_MAX_AGE_MS) return null
    const principal = (input: unknown): RuntimePrincipal | null => isRecord(input) && typeof input.id === 'string' ? input as RuntimePrincipal : null
    return { v: 1, key: value.key, savedAt: value.savedAt, courses: value.courses, account: principal(value.account), user: principal(value.user) }
  } catch { return null }
}
let snapshotTimer: ReturnType<typeof setTimeout> | undefined
function saveSnapshot(): void {
  if (!isLive) return
  if (snapshotTimer !== undefined) clearTimeout(snapshotTimer)
  snapshotTimer = setTimeout(() => {
    snapshotTimer = undefined
    if (state.status !== 'ready' || !state.scopeKey) return
    try {
      const json = JSON.stringify({ v: 1, key: state.scopeKey, savedAt: Date.now(), courses: state.courses, account: state.account, user: state.user })
      if (json.length < 1_500_000) localStorage.setItem(SNAPSHOT_KEY, json)
      else localStorage.removeItem(SNAPSHOT_KEY)
    } catch { /* storage full or unavailable */ }
  }, 300)
}
/** Writes wait for the background refresh after an instant start, so they never act on (or get replaced by) stale data. */
async function freshState(): Promise<void> {
  const boot = activeBoot
  if (state.fromSnapshot && boot?.promise) await boot.promise.catch(() => undefined)
}
export function hasSnapshot(): boolean { return readSnapshot() !== null }
export function clearSnapshot(): void { try { localStorage.removeItem(SNAPSHOT_KEY) } catch { /* unavailable */ } }
/** Show the last-known learning at once. Returns true when something was shown. */
function showSnapshot(): boolean {
  const snapshot = readSnapshot()
  if (!snapshot) return false
  try {
    const courses = snapshot.courses.map(normalizeCourse)
    state.courses = courses; state.account = snapshot.account; state.user = snapshot.user; state.scopeKey = snapshot.key
    state.fromSnapshot = true
    return true
  } catch { clearSnapshot(); return false }
}

async function runBoot(boot: Boot): Promise<void> {
  let restartKey = ''
  try {
    if (!isLive) { state.courses = clone(demoCourses).map(normalizeCourse); state.status = 'ready'; return }
    const opened = await readBootIdentity(boot)
    boot.identityKey = opened.key
    // Someone else signed in on this browser: never show the previous person's cached learning.
    if (state.fromSnapshot && state.scopeKey && state.scopeKey !== opened.key) { state.courses = []; state.fromSnapshot = false; state.status = 'loading' }
    if (boot.expectedKey && boot.expectedKey !== opened.key) throw new StaleBootError()
    const records = await listCourses(boot.controller.signal, { onRetry: () => markReconnect(boot) })
    assertBoot(boot)
    const current = await readBootIdentity(boot)
    if (opened.key !== current.key) throw new StaleBootError()
    assertBoot(boot)
    const courses: Course[] = []
    const unmatchedRecords: UnmatchedRecord[] = []
    for (const record of records.courses) {
      try { courses.push(unpackRecord(record)) }
      catch (error) { unmatchedRecords.push({ kind: 'courses', record, reason: readableError(error) }) }
    }
    for (const kind of ['notes', 'attempts'] as const) {
      for (const record of records[kind]) {
        const course = courses.find(item => item.id === record.course_id)
        if (!course) { unmatchedRecords.push({ kind, record, reason: 'Course not found' }); continue }
        try {
          const document = parseStoredDocument(record, kind === 'notes' ? 'note' : 'attempt')
          const timestamp = kind === 'notes' ? document.createdAt : document.timestamp
          if (typeof document.id !== 'string' || typeof timestamp !== 'string' || !Number.isFinite(Date.parse(timestamp))) throw new Error('This learning record is missing its ID or date.')
          if (kind === 'attempts' && (!Number.isInteger(document.firstAnswer) || Number(document.firstAnswer) < 0 || typeof document.correct !== 'boolean' || !document.lessonId)) throw new Error('This attempt has incomplete answer evidence.')
          const normalized = normalizeCourse({ ...course, notes: kind === 'notes' ? [document] : [], attempts: kind === 'attempts' ? [document] : [] })
          if (kind === 'notes') { const note = normalized.notes[0]; if (note && !course.notes.some(item => item.id === note.id)) course.notes.push(note) }
          else { const attempt = normalized.attempts[0]; if (attempt && !course.attempts.some(item => item.id === attempt.id)) course.attempts.push(attempt) }
        } catch (error) { unmatchedRecords.push({ kind, record, reason: readableError(error) }) }
      }
    }
    courses.forEach(course => { course.notes.sort((a, b) => a.createdAt.localeCompare(b.createdAt)); course.attempts.sort((a, b) => a.timestamp.localeCompare(b.timestamp)) })
    assertBoot(boot)
    state.scopeKey = opened.key; state.account = opened.account; state.user = opened.user; state.courses = courses; state.unmatchedRecords = unmatchedRecords
    state.warning = unmatchedRecords.length ? `${unmatchedRecords.length} saved records could not be loaded or matched to a course. They remain stored and are included in your export. Contact support to recover them.` : ''
    state.status = 'ready'; state.fromSnapshot = false
    saveSnapshot()
  } catch (error) {
    const current = activeBoot === boot && !boot.controller.signal.aborted && boot.generation === state.generation
    if (isStaleBootError(error)) {
      if (!current) return
      const nextKey = currentIdentityKey()
      if (nextKey && boot.staleRestarts < MAX_STALE_RESTARTS) restartKey = nextKey
      else { state.courses = []; state.status = 'error'; state.error = 'Bloom could not confirm your account. Reload the page, or sign in again.' }
      return
    }
    if (!current) return
    // An unapproved update is not a connection problem: the shell already says to sign in again.
    if (state.fromSnapshot && state.status === 'ready') { state.warning = needsApproval(error) ? '' : 'Showing your last saved progress. Bloom will refresh it when your connection is back.'; return }
    state.courses = []; state.status = 'error'; state.error = readableError(error)
  } finally {
    const current = activeBoot === boot
    if (current) activeBoot = null
    if (current && restartKey && state.status === 'loading') void startBoot(restartKey, boot.staleRestarts + 1)
  }
}

function startBoot(expectedKey = '', staleRestarts = 0): Promise<void> | null {
  const key = expectedKey || currentIdentityKey()
  if (activeBoot && !activeBoot.controller.signal.aborted) {
    const currentKey = activeBoot.identityKey || activeBoot.expectedKey
    if (!key || !currentKey || key === currentKey) { if (key && !activeBoot.expectedKey) activeBoot.expectedKey = key; return activeBoot.promise }
    stopBoot()
  }
  const boot: Boot = { generation: ++state.generation, expectedKey: key, identityKey: '', staleRestarts, controller: new AbortController(), promise: null }
  activeBoot = boot
  const instant = state.status !== 'ready' && showSnapshot()
  state.status = instant ? 'ready' : 'loading'; state.error = ''; state.warning = ''; state.openingMessage = 'Opening your learning space…'; state.unmatchedRecords = []; resetInterests()
  boot.promise = runBoot(boot)
  return boot.promise
}
function init(): Promise<void> | null { return startBoot() }
async function confirmScope(generation: number, scopeKey: string, message = 'Your account changed. Reload Bloom before saving; your current draft has not been sent.'): Promise<void> {
  const { user, account } = await requireSession()
  if (!scopeKey || generation !== state.generation || scopeKey !== state.scopeKey || scopeKey !== `${account.id}:${user.id}`) throw new Error(message)
}

const INTEREST_LIMIT = 12
function readInterestItems(document: UnknownRecord): InterestItem[] {
  const items = document.schemaVersion === 1 && Array.isArray(document.items) ? document.items : null
  if (!items || items.length > INTEREST_LIMIT) throw new Error('Your saved interests could not be read. Nothing was changed.')
  const seen = new Set<string>()
  return items.map(value => {
    if (!isRecord(value)) throw new Error('Your saved interests could not be read. Nothing was changed.')
    const label = typeof value.label === 'string' ? value.label.trim() : ''
    if (!value.id || !label || label.length > 60 || seen.has(label.toLowerCase())) throw new Error('Your saved interests could not be read. Nothing was changed.')
    seen.add(label.toLowerCase()); return { id: String(value.id).slice(0, 80), label, addedAt: String(value.addedAt || '').slice(0, 40) }
  })
}
async function loadInterests(): Promise<void> {
  const box = state.interests
  if (!isLive) { if (box.status === 'idle') box.status = 'ready'; return }
  if (box.status === 'loading' || box.status === 'ready' || state.status !== 'ready') return
  const generation = state.generation; const scopeKey = state.scopeKey
  box.status = 'loading'; box.error = ''
  try {
    await confirmScope(generation, scopeKey, 'Your account changed. Reload Bloom to see your interests.')
    const records = await listInterestRecords()
    if (generation !== state.generation || scopeKey !== state.scopeKey) return
    if (records.length > 1) throw new Error('Bloom found more than one saved interests list, so it did not choose one. Nothing was changed or shown. Retry, or contact support to combine them.')
    const record = records[0]
    const items = record ? readInterestItems(parseStoredDocument(record, 'interests list')) : []
    if (generation !== state.generation || scopeKey !== state.scopeKey) return
    Object.assign(box, { items, recordId: record ? String(record.id) : '', revision: record ? (record.revision ?? record._revision) : undefined, status: 'ready' as const, error: '' })
  } catch (error) { if (generation !== state.generation || scopeKey !== state.scopeKey) return; box.status = 'error'; box.error = readableError(error) }
}

async function changeInterests(kind: 'add' | 'remove', value: string): Promise<void> {
  const box = state.interests
  if (box.saving) throw new Error('Wait for the current change to finish.')
  if (box.status !== 'ready') throw new Error('Your interests have not loaded yet. Retry loading them first.')
  let next: InterestItem[]
  if (kind === 'add') {
    const label = value.trim()
    if (!label || label.length > 60) throw new Error('An interest needs 1–60 characters.')
    if (box.items.some(existing => existing.label.toLowerCase() === label.toLowerCase())) throw new Error('That interest is already in your list.')
    if (box.items.length >= INTEREST_LIMIT) throw new Error('You can keep up to 12 interests. Remove one to add another.')
    const fingerprint = JSON.stringify({ kind, label: label.toLowerCase(), recordId: box.recordId, revision: box.revision })
    if (pendingInterest?.fingerprint !== fingerprint) pendingInterest = { fingerprint, key: crypto.randomUUID(), updatedAt: new Date().toISOString(), item: { id: crypto.randomUUID(), label, addedAt: new Date().toISOString() } }
    const item = pendingInterest.item
    if (!item) throw new Error('Bloom could not prepare the interest change. Retry it.')
    next = [...box.items, item]
  } else {
    if (!box.items.some(existing => existing.id === value)) throw new Error('That interest is no longer in your list.')
    const fingerprint = JSON.stringify({ kind, id: value, recordId: box.recordId, revision: box.revision })
    if (pendingInterest?.fingerprint !== fingerprint) pendingInterest = { fingerprint, key: crypto.randomUUID(), updatedAt: new Date().toISOString() }
    next = box.items.filter(existing => existing.id !== value)
  }
  if (!isLive) { box.items = next; pendingInterest = null; return }
  const generation = state.generation; const scopeKey = state.scopeKey; const pending = pendingInterest
  if (!pending) throw new Error('Bloom could not prepare the interest change. Retry it.')
  box.saving = true
  try {
    await confirmScope(generation, scopeKey, 'Your account changed. Reload Bloom before changing interests; nothing was saved.')
    const data = { document: JSON.stringify({ schemaVersion: 1, items: next, updatedAt: pending.updatedAt }), updated_at: pending.updatedAt }
    const record = box.recordId ? await updateInterestsRecord(box.recordId, data, box.revision, pending.key) : await createInterestsRecord(data, pending.key)
    if (generation !== state.generation || scopeKey !== state.scopeKey) throw new Error('Your account changed while saving. Reload Bloom to check your interests.')
    Object.assign(box, { items: next, recordId: String(record.id), revision: record.revision ?? record._revision }); pendingInterest = null
  } finally { if (generation === state.generation && scopeKey === state.scopeKey) box.saving = false }
}

async function saveCourse(value: unknown): Promise<Course> {
  if (!isRecord(value)) throw new Error('Course data must be an object.')
  await freshState()
  const fingerprint = JSON.stringify({ ...value, updatedAt: undefined, _recordId: undefined, _revision: undefined })
  const courseId = String(value.id)
  const prior = pendingSaves.get(courseId)
  const pending = prior?.fingerprint === fingerprint ? prior : { fingerprint, key: crypto.randomUUID(), updatedAt: new Date().toISOString() }
  pendingSaves.set(courseId, pending)
  const course = normalizeCourse({ ...value, updatedAt: pending.updatedAt })
  const previous = getCourse(course.id)
  if (previous) course.lessons.forEach(lesson => { const before = previous.lessons.find(item => item.id === lesson.id); if (before) lesson.version = before.version + (lessonContent(before) === lessonContent(lesson) ? 0 : 1) })
  if (course.catalog && previous && (previous.catalogAdapted || ratingContent(previous) !== ratingContent(course))) course.catalogAdapted = true
  if (!isLive) {
    const index = state.courses.findIndex(item => item.id === course.id); if (index >= 0) state.courses[index] = course; else state.courses.unshift(course)
    pendingSaves.delete(courseId); return course
  }
  const generation = state.generation; const scopeKey = state.scopeKey
  await confirmScope(generation, scopeKey)
  const data = { title: course.title, subject: course.subject, document: JSON.stringify({ ...course, notes: [], attempts: [], _recordId: undefined, _revision: undefined }), updated_at: course.updatedAt }
  const record = course._recordId ? await updateCourseRecord(course._recordId, data, course._revision, pending.key) : await createCourseRecord(data, pending.key)
  if (generation !== state.generation || scopeKey !== state.scopeKey) throw new Error('Your account changed while saving. Reload this course before trying again.')
  const saved: Course = { ...unpackRecord(record), notes: course.notes, attempts: course.attempts }
  const index = state.courses.findIndex(item => item.id === saved.id); if (index >= 0) state.courses[index] = saved; else state.courses.unshift(saved)
  pendingSaves.delete(courseId); saveSnapshot(); return saved
}
function getCourse(id: string): Course | undefined { return state.courses.find(course => course.id === id) }

async function persistMutation(courseId: string, pending: PendingMutation): Promise<Course | undefined> {
  await freshState()
  const course = getCourse(courseId); if (!course) throw new Error('Course not found.')
  const updated = pending.kind === 'attempts' ? normalizeCourse({ ...course, attempts: [...course.attempts, pending.item] }) : normalizeCourse({ ...course, notes: [...course.notes, pending.item] })
  if (isLive) {
    const generation = state.generation; const scopeKey = state.scopeKey
    await confirmScope(generation, scopeKey); await createLearningRecord(pending.kind, courseId, pending.item, pending.item.id)
    if (generation !== state.generation || scopeKey !== state.scopeKey) throw new Error('Your account changed while saving. Reopen the course to check the result.')
    const current = getCourse(courseId)
    if (current && pending.kind === 'attempts' && !current.attempts.some(item => item.id === pending.item.id)) current.attempts.push(pending.item)
    if (current && pending.kind === 'notes' && !current.notes.some(item => item.id === pending.item.id)) current.notes.push(pending.item)
  } else { const index = state.courses.findIndex(item => item.id === courseId); if (index >= 0) state.courses[index] = updated }
  saveSnapshot()
  return getCourse(courseId)
}

async function addAttempt(courseId: string, lesson: Lesson, answer: number, hintUsed: boolean, intentId: string = crypto.randomUUID()): Promise<Course | undefined> {
  const key = `${state.generation}:${courseId}:attempts:${intentId}`; const fingerprint = JSON.stringify({ lesson, answer, hintUsed }); const prior = pendingMutations.get(key)
  let pending: PendingAttempt
  if (prior?.kind === 'attempts' && prior.fingerprint === fingerprint) pending = prior
  else { const timestamp = new Date(); const dueAt = new Date(timestamp.getTime() + (answer === lesson.correctAnswer ? 3 : 1) * 86400000); pending = { kind: 'attempts', fingerprint, item: { id: crypto.randomUUID(), lessonId: lesson.id, lessonVersion: lesson.version, questionSnapshot: { question: lesson.question, options: [...lesson.options], correctAnswer: lesson.correctAnswer, answerExplanation: lesson.answerExplanation }, firstAnswer: answer, correct: answer === lesson.correctAnswer, hintUsed, timestamp: timestamp.toISOString(), dueAt: dueAt.toISOString() } }; pendingMutations.set(key, pending) }
  const result = await persistMutation(courseId, pending); pendingMutations.delete(key); return result
}
async function addNote(courseId: string, title: string, text: string): Promise<Course | undefined> {
  const key = `${state.generation}:${courseId}:notes:draft`; const fingerprint = JSON.stringify({ title, text }); const prior = pendingMutations.get(key)
  const pending: PendingNote = prior?.kind === 'notes' && prior.fingerprint === fingerprint ? prior : { kind: 'notes', fingerprint, item: { id: crypto.randomUUID(), title, text, createdAt: new Date().toISOString() } }
  pendingMutations.set(key, pending); const result = await persistMutation(courseId, pending); pendingMutations.delete(key); return result
}

function importCourses(text: string): ImportResult {
  if (isLive) throw new Error('Course import is available in Example mode only.')
  if (text.length > 1500000) throw new Error('Bloom JSON must be smaller than 1.5 MB.')
  const parsed: unknown = JSON.parse(text)
  if (!isRecord(parsed) || parsed.format !== 'bloom-courses' || parsed.schemaVersion !== 1) throw new Error('Choose a version 1 Bloom course export.')
  const values = parsed.courses
  if (!Array.isArray(values) || !values.length || values.length > 100) throw new Error('Choose a Bloom export containing 1–100 courses.')
  const imported = values.map(value => isRecord(value) ? normalizeCourse({ ...value, _recordId: undefined, _revision: undefined }) : normalizeCourse(value))
  if (new Set(imported.map(course => course.id)).size !== imported.length) throw new Error('This export contains duplicate course IDs.')
  const existingIds = new Set(state.courses.map(course => course.id)); let copied = 0
  const fresh = imported.map(course => { if (!existingIds.has(course.id)) return course; copied++; return { ...course, id: crypto.randomUUID(), title: `${course.title.slice(0, 108)} (imported)` } })
  state.courses = [...fresh, ...state.courses]; return { added: fresh.length, copied }
}

function lastActivity(course: Course): string { return course.attempts.reduce((latest, attempt) => attempt.timestamp > latest ? attempt.timestamp : latest, course.track?.enrolledAt || course.createdAt) }
function trackCourses(): Course[] { return state.courses.filter(course => course.track).sort((a, b) => lastActivity(b).localeCompare(lastActivity(a))) }
function trackCourse(trackId: string): Course | undefined { return state.courses.find(course => course.track?.trackId === trackId) }
const startingTracks = new Map<string, Promise<Course>>()
function startTrack(input: Omit<TrackEnrollment, 'schemaVersion' | 'enrolledAt'>): Promise<Course> {
  // After an instant start the course list may be stale: check for an existing enrolment on fresh data.
  if (state.fromSnapshot) return freshState().then(() => startTrackNow(input))
  return startTrackNow(input)
}
function startTrackNow(input: Omit<TrackEnrollment, 'schemaVersion' | 'enrolledAt'>): Promise<Course> {
  const existing = trackCourse(input.trackId)
  if (existing) return Promise.resolve(existing)
  const inFlight = startingTracks.get(input.trackId)
  if (inFlight) return inFlight
  const summary = trackSummary(input.trackId)
  if (!summary) return Promise.reject(new Error('This language is not available yet.'))
  const now = new Date().toISOString()
  const track: TrackEnrollment = { schemaVersion: 1, trackId: summary.trackId, language: summary.language, enrolledAt: now, reason: input.reason, goalMinutes: input.goalMinutes, startWeek: input.startWeek }
  const promise = saveCourse({ id: crypto.randomUUID(), title: summary.nativeName, subject: 'Language', goal: `Speak ${summary.name} a few minutes a day`, pathName: 'Bloom languages', color: summary.color, sources: [], notes: [], attempts: [], createdAt: now, updatedAt: now, track, lessons: trackLessons(summary.trackId) })
    .finally(() => startingTracks.delete(input.trackId))
  startingTracks.set(input.trackId, promise)
  return promise
}
async function addTrackSession(courseId: string, dayIdValue: string, result: SessionResult): Promise<void> {
  const course = getCourse(courseId)
  if (!course?.track) throw new Error('Start this language before saving a lesson.')
  if (!course.lessons.some(lesson => lesson.id === dayIdValue)) throw new Error('This lesson is not part of the course.')
  const session = readSession(result)
  if (!session) throw new Error('This lesson result could not be read.')
  const fingerprint = JSON.stringify({ dayIdValue, session })
  const key = `${state.generation}:${courseId}:attempts:session:${dayIdValue}`
  const prior = pendingMutations.get(key)
  const pending: PendingAttempt = prior?.kind === 'attempts' && prior.fingerprint === fingerprint ? prior : { kind: 'attempts', fingerprint, item: { id: crypto.randomUUID(), lessonId: dayIdValue, lessonVersion: 1, questionSnapshot: null, firstAnswer: 0, correct: session.exercises ? session.firstTryCorrect / session.exercises >= 0.8 : true, hintUsed: false, timestamp: new Date().toISOString(), dueAt: '', session } }
  pendingMutations.set(key, pending)
  await persistMutation(courseId, pending)
  pendingMutations.delete(key)
}

const courses = computed<Course[]>(() => state.courses)
const dueAttempts = computed<DueAttempt[]>(() => state.courses.flatMap(course => {
  const latest = new Map<string, CourseAttempt>()
  course.attempts.forEach(attempt => { const current = latest.get(attempt.lessonId); if (!current || current.timestamp < attempt.timestamp) latest.set(attempt.lessonId, attempt) })
  return [...latest.values()].filter(attempt => course.lessons.some(lesson => lesson.id === attempt.lessonId && lesson.version === attempt.lessonVersion) && Boolean(attempt.dueAt) && new Date(attempt.dueAt) <= new Date()).map(attempt => ({ ...attempt, course }))
}))
export const bloom: BloomStore = { state, init, saveCourse, addAttempt, addNote, importCourses, getCourse, confirmScope, loadInterests, interests: state.interests, addInterest: label => changeInterests('add', label), removeInterest: id => changeInterests('remove', id), courses, dueAttempts, trackCourses, trackCourse, startTrack, addTrackSession, exportJson: () => JSON.stringify({ format: 'bloom-courses', schemaVersion: 1, exportedAt: new Date().toISOString(), unmatchedRecords: state.unmatchedRecords, courses: state.courses.map(({ _recordId: _recordId, _revision: _revision, ...course }) => course) }, null, 2) }

if (isLive) {
  function clearScope(status: BloomStatus, error = ''): void { stopBoot(); state.generation++; state.courses = []; state.scopeKey = ''; state.account = null; state.user = null; state.warning = ''; state.openingMessage = 'Opening your learning space…'; state.unmatchedRecords = []; pendingSaves.clear(); pendingMutations.clear(); resetInterests(); state.fromSnapshot = false; if (status === 'error') clearSnapshot(); state.status = status; state.error = error }
  function onRuntimeState(runtime: RuntimeIdentityState): void {
    const status = runtime.status
    if (status === 'ready') {
      const userId = runtime.context?.user.id; const accountId = runtime.context?.account.id
      if (!userId || !accountId) return
      const key = `${accountId}:${userId}`
      if (key === state.scopeKey && state.status === 'ready') { state.account = runtime.context?.account ?? null; return }
      if (activeBoot) { const bootKey = activeBoot.identityKey || activeBoot.expectedKey; if (!bootKey || bootKey === key) { void startBoot(key); return } }
      clearScope('loading'); void startBoot(key)
    } else if (status === 'switching-workspace') clearScope('loading')
    else if (status === 'signed-out' || status === 'destroyed') clearScope('error', 'You have been signed out. Sign in again to continue.')
    else if (status === 'error' && !runtime.context) clearScope('error', 'Your session could not be restored. Sign in again to continue.')
  }
  try { subscribeRuntimeIdentity(runtime => { try { onRuntimeState(runtime) } catch { /* never throw into the SDK's listener loop */ } }) }
  catch { /* no live identity updates; init() and confirmScope still check the session */ }
}
