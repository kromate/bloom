import { bloom } from '../store.js'
import { courseActivity } from '../learning.js'
import { referenceSources } from './references.js'
import { loadCatalogCourse } from './loaders.js'
import { getCatalogEntry, isAvailable } from './manifest.js'
import { deepFreeze } from './validate.js'
import { copyExpectations } from '../lessonExperience.js'
import { copyExperience } from '../lessonExperience.js'
import type { CatalogCourse, CatalogEntry, Course, Lesson } from '../domain.js'

export interface EnrollmentResult { course: Course; created: boolean }
export interface PracticeUpdateResult { changed: number; course: Course }

// A library copy is an ordinary course the learner owns, saved through bloom.saveCourse so the store's scope, revision and
// idempotency fences all apply. Nothing here talks to storage directly.
export function findEnrolled(catalogId: string): Course | null {
  // Marketplace imports use an entitlement-derived ID; direct Library snapshots use a UUID.
  // Keep origin metadata for rights and attribution without treating a third-party copy as an enrolment.
  return bloom.state.courses.filter(course => course.catalog?.catalogId === catalogId && !/^market-[A-Za-z0-9_-]{4,120}$/.test(course.id)).sort((a, b) => courseActivity(b) - courseActivity(a))[0] || null
}

// Pending snapshots live in memory only, keyed by workspace and course. The key carries the store generation and scope, so a
// workspace change discards them, and the map can never hold more than one entry per library course.
const pending = new Map<string, Course>()
const inflight = new Map<string, Promise<EnrollmentResult>>()
const scopeOf = (): string => `${bloom.state.generation}:${bloom.state.scopeKey}`
function prune(scope: string): void { for (const key of [...pending.keys()]) if (!key.startsWith(`${scope}|`)) pending.delete(key) }

function snapshotOf(source: CatalogCourse, entry: CatalogEntry): Course {
  const now = new Date().toISOString()
  return deepFreeze({
    schemaVersion: 1, id: crypto.randomUUID(), title: source.title, subject: source.subject, goal: source.goal, pathName: source.pathName, color: source.color,
    modules: source.modules.map(module => ({ ...module })),
    expectations: copyExpectations(source.expectations || { version: 1, level: entry.level, prerequisites: entry.prerequisites, outcomes: entry.outcomes, assessment: 'Knowledge checks save your first answer. Writing, speaking and projects are self-reviewed. Course completion does not certify language proficiency, professional competence or an exam band.' }),
    lessons: source.lessons.map(lesson => ({ ...lesson, options: [...lesson.options], sourceRefs: [...lesson.sourceRefs], evidence: [], version: 1 })),
    sources: referenceSources(entry.referenceIds),
    notes: [], attempts: [],
    catalog: { schemaVersion: 1, catalogId: entry.catalogId, catalogRevision: entry.revision, enrolledAt: now },
    createdAt: now, updatedAt: now,
  })
}

// Returns { course, created }. An existing copy is returned untouched (the caller shows Resume). Otherwise one frozen snapshot with a
// fresh UUID is saved; if the save is uncertain the same snapshot, and so the same id and save fingerprint, is reused by the retry.
export function enrollCatalogCourse(catalogId: string): Promise<EnrollmentResult> {
  const entry = getCatalogEntry(catalogId)
  if (!isAvailable(entry)) return Promise.reject(new Error('This course is not open for enrolment yet.'))
  const existing = findEnrolled(entry.catalogId)
  if (existing) return Promise.resolve({ course: existing, created: false })
  const scope = scopeOf(); const key = `${scope}|${entry.catalogId}`
  prune(scope)
  const active = inflight.get(key)
  if (active) return active
  const run = (async () => {
    let snapshot = pending.get(key)
    if (!snapshot) {
      const source = await loadCatalogCourse(entry.catalogId)
      if (scopeOf() !== scope) throw new Error('Your account changed. Open the library again to continue.')
      const copied = findEnrolled(entry.catalogId)
      if (copied) return { course: copied, created: false }
      snapshot = snapshotOf(source, entry); pending.set(key, snapshot)
    }
    const saved = await bloom.saveCourse(snapshot)
    pending.delete(key)
    return { course: saved, created: true }
  })().finally(() => { inflight.delete(key) })
  inflight.set(key, run)
  return run
}

// A learner explicitly adds supplementary practice to an older copy. Only lessons whose teaching and question
// still match the library receive media; personal edits, notes and attempt history are kept.
export async function addLibraryPractice(courseId: string): Promise<PracticeUpdateResult> {
  const original = bloom.getCourse(courseId)
  if (!original?.catalog) throw new Error('Open a saved Library course to add its practice activities.')
  const scope = scopeOf()
  const source = await loadCatalogCourse(original.catalog.catalogId)
  if (scopeOf() !== scope || bloom.getCourse(courseId) !== original) throw new Error('Your course changed while loading. Reopen it before adding practice.')
  const teachingKeys = ['title', 'explanation', 'example', 'question', 'options', 'correctAnswer', 'answerExplanation', 'hint'] as const
  const teaching = (lesson: Lesson): string => JSON.stringify(teachingKeys.map(key => lesson[key]))
  let changed = 0
  const lessons = original.lessons.map(lesson => {
    const next = source.lessons.find(item => item.id === lesson.id)
    if (!next?.experience || lesson.experience || teaching(next) !== teaching(lesson)) return lesson
    changed++
    return { ...lesson, experience: copyExperience(next.experience) }
  })
  if (!changed) return { changed: 0, course: original }
  return { changed, course: await bloom.saveCourse({ ...original, lessons }) }
}
