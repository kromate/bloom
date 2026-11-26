import type { SessionResult, TrackEnrollment } from './tracks/types.js'

export type CourseColor = 'leaf' | 'sky' | 'sun' | 'coral' | 'lilac'
export type LessonKind = 'lesson' | 'checkpoint' | 'project'
export type SourceKind = 'learner-note' | 'captured-page' | 'reference-link'

export interface CourseModule { id: string; title: string; summary: string }
export interface CourseExpectations { version: 1; level: string; prerequisites: string[]; outcomes: string[]; assessment: string }

interface MediaBase { id: string; caption: string; attribution: string; sourceUrl?: string }
export interface ImageMedia extends MediaBase { kind: 'image'; src: string; alt: string }
export interface AudioMedia extends MediaBase { kind: 'audio'; src: string; transcript: string; locale: string }
export interface SpeechMedia extends MediaBase { kind: 'speech'; transcript: string; locale: string }
export type LessonMedia = ImageMedia | AudioMedia | SpeechMedia

export interface MatchActivity { id: string; type: 'match'; prompt: string; pairs: Array<{ left: string; right: string }>; explanation: string }
export interface OrderActivity { id: string; type: 'order'; prompt: string; items: string[]; explanation: string }
export interface WrittenActivity { id: string; type: 'write' | 'speak'; prompt: string; sample: string; rubric: string[]; minWords?: number; durationSeconds?: number; explanation: string; locale?: string }
export type LessonActivity = MatchActivity | OrderActivity | WrittenActivity
export interface LessonExperience { version: 1; media: LessonMedia[]; activities: LessonActivity[] }

export interface LessonEvidence { sourceRef: string; quote: string }
export interface Lesson {
  id: string
  version: number
  title: string
  duration: number
  explanation: string
  example: string
  question: string
  options: string[]
  correctAnswer: number
  answerExplanation: string
  hint: string
  sourceRefs: string[]
  evidence?: LessonEvidence[]
  moduleId?: string
  kind?: LessonKind
  practice?: string
  experience?: LessonExperience
}

export interface CourseSource {
  id: string
  title: string
  owner?: string
  subject?: string
  level?: string
  session?: string
  url: string
  summary: string
  color?: CourseColor
  excerpt?: string
  kind?: SourceKind
  finalUrl?: string
  fetchedAt?: string
  cached?: boolean
  warnings?: string[]
  textHash?: string
}

export interface CourseNote { id: string; title: string; text: string; createdAt: string }
export interface QuestionSnapshot { question: string; options: string[]; correctAnswer: number; answerExplanation: string }
export interface CourseAttempt { id: string; lessonId: string; lessonVersion: number; questionSnapshot: QuestionSnapshot | null; firstAnswer: number; correct: boolean; hintUsed: boolean; timestamp: string; dueAt: string; session?: SessionResult }
export interface CatalogEnrollment { schemaVersion: 1; catalogId: string; catalogRevision: number; enrolledAt: string }

export interface Course {
  schemaVersion: 1
  id: string
  title: string
  subject: string
  goal: string
  pathName: string
  color: CourseColor
  lessons: Lesson[]
  sources: CourseSource[]
  notes: CourseNote[]
  attempts: CourseAttempt[]
  createdAt: string
  updatedAt: string
  expectations?: CourseExpectations
  modules?: CourseModule[]
  catalog?: CatalogEnrollment
  catalogAdapted?: boolean
  /** Set on language-track enrolments (Duolingo-style courses); lessons are stubs rebuilt from the track id. */
  track?: TrackEnrollment
  _recordId?: string
  _revision?: number
}

export interface CatalogEntry {
  catalogId: string
  pathwayId: string
  order: number
  revision: number
  availability: 'available' | 'soon'
  title: string
  subject: string
  color: CourseColor
  summary: string
  goal: string
  level: string
  minutes: number
  lessonCount: number
  moduleCount: number
  modules: CourseModule[]
  project: { title: string; summary: string }
  outcomes: string[]
  prerequisites: string[]
  referenceIds: string[]
  sourceNote?: string
}

export interface CatalogPathway { id: string; title: string; tone: string; summary: string; courseIds: string[]; kind?: 'choice' }
export interface CatalogReference { title: string; owner: string; url: string }
export interface CatalogLesson extends Lesson { moduleId: string; kind: LessonKind; practice: string; evidence: LessonEvidence[] }
export interface CatalogCourse {
  catalogId: string
  title: string
  subject: string
  goal: string
  pathName: string
  color: CourseColor
  expectations?: CourseExpectations
  modules: CourseModule[]
  lessons: CatalogLesson[]
  sources: CourseSource[]
}

export interface RuntimeIdentity { userId: string; accountId: string; key: string }
export interface RuntimeScope { generation: number; scopeKey: string }
export interface RuntimePrincipal { id: string; [key: string]: unknown }
export interface RuntimeSession { user: RuntimePrincipal; account: RuntimePrincipal }
export interface StoredRecord { id: string; revision?: number; _revision?: number; document?: unknown; course_id?: string; [key: string]: unknown }

export type UnknownRecord = Record<string, unknown>
export function isRecord(value: unknown): value is UnknownRecord { return value !== null && typeof value === 'object' && !Array.isArray(value) }
export function errorName(error: unknown): string { return isRecord(error) && typeof error.name === 'string' ? error.name : '' }
export function errorStatus(error: unknown): number { return isRecord(error) ? Number(error.status ?? error.statusCode) : Number.NaN }
