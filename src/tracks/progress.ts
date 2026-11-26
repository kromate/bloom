// Pure progress maths for Bloom's language tracks: XP, streak, daily goal, completed days, the next day and week unlocking.
// Everything is derived from saved attempts (CourseAttempt.session) and the enrolment (Course.track). No DOM, no storage.
import type { Course, CourseAttempt } from '../domain.js'

/** XP an old-style attempt (saved before sessions existed) is worth. */
export const LEGACY_ATTEMPT_XP = 10
/** Days a learner must finish in a week before the next ready week opens. */
export const WEEK_UNLOCK_DAYS = 4
export const DEFAULT_GOAL_MINUTES = 10

/** Minimal week/day shape shared by TrackContent and TrackOutline. */
export interface WeekLike { number: number; status: 'ready' | 'planned'; days: ReadonlyArray<{ id: string }> }
export interface TrackLike { weeks: ReadonlyArray<WeekLike> }

const time = (value: string | undefined): number => { const parsed = Date.parse(value || ''); return Number.isFinite(parsed) ? parsed : Number.NaN }

/** Local calendar day key, e.g. "2026-11-25". */
export function localDayKey(at: number | Date): string {
  const date = at instanceof Date ? at : new Date(at)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}
function dayKeyBack(now: number, offset: number): string { const today = new Date(now); return localDayKey(new Date(today.getFullYear(), today.getMonth(), today.getDate() - offset)) }

const allAttempts = (courses: readonly Course[]): CourseAttempt[] => courses.flatMap(course => course.attempts)

// ---- XP ----
export function attemptXp(attempt: CourseAttempt): number {
  const xp = attempt.session?.xp
  return typeof xp === 'number' && Number.isFinite(xp) && xp >= 0 ? Math.round(xp) : LEGACY_ATTEMPT_XP
}
export function totalXp(courses: readonly Course[]): number { return allAttempts(courses).reduce((sum, attempt) => sum + attemptXp(attempt), 0) }
export function xpToday(courses: readonly Course[], now = Date.now()): number {
  const today = localDayKey(now)
  return allAttempts(courses).filter(attempt => Number.isFinite(time(attempt.timestamp)) && localDayKey(time(attempt.timestamp)) === today).reduce((sum, attempt) => sum + attemptXp(attempt), 0)
}

// ---- Streak ----
export interface StreakState {
  /** Active days in the current run (rest days are bridged but not counted). */
  days: number
  /** The learner has practised today. */
  activeToday: boolean
  /** Local day keys bridged as rest days inside the current run, most recent first. */
  restDays: string[]
  /** Yesterday was bridged as a rest day, so today keeps the run going. */
  restedYesterday: boolean
  /** Local day keys of the last 7 days (oldest first) with whether each was practised or rested. */
  week: Array<{ key: string; active: boolean; rest: boolean; today: boolean }>
}

/**
 * Consecutive local days with at least one practice. One missed day in any rolling 7 days is forgiven as a rest day,
 * as long as the day before it was practised. Today never breaks the run: it is simply not done yet.
 * There is no "lost" state: a broken run just starts again from the next practice.
 */
export function streak(courses: readonly Course[], now = Date.now()): StreakState {
  const active = new Set(allAttempts(courses).map(attempt => time(attempt.timestamp)).filter(Number.isFinite).map(localDayKey))
  const restDays: string[] = []
  let days = 0
  let lastRestOffset = Number.NEGATIVE_INFINITY
  for (let offset = 0; offset < 3660; offset++) {
    const key = dayKeyBack(now, offset)
    if (active.has(key)) { days++; continue }
    if (offset === 0) continue
    const forgivable = offset - lastRestOffset >= 7 && active.has(dayKeyBack(now, offset + 1))
    if (!forgivable) break
    restDays.push(key); lastRestOffset = offset
  }
  const bridged = days > 0 ? restDays : []
  const restSet = new Set(bridged)
  const today = localDayKey(now)
  const week = Array.from({ length: 7 }, (_, index) => { const key = dayKeyBack(now, 6 - index); return { key, active: active.has(key), rest: restSet.has(key), today: key === today } })
  return { days, activeToday: active.has(today), restDays: bridged, restedYesterday: restSet.has(dayKeyBack(now, 1)), week }
}

// ---- Daily goal ----
export interface DailyGoal { seconds: number; goalMinutes: number; goalSeconds: number; percent: number; met: boolean }

/** The goal of the most recently active language, else the default. */
export function goalMinutesFor(courses: readonly Course[]): number {
  const tracked = courses.filter(course => course.track).sort((a, b) => lastActivity(b) - lastActivity(a))
  const minutes = tracked[0]?.track?.goalMinutes
  return typeof minutes === 'number' && minutes > 0 ? minutes : DEFAULT_GOAL_MINUTES
}

/** Today's learning seconds (from finished sessions) against the daily goal. */
export function dailyGoal(courses: readonly Course[], now = Date.now()): DailyGoal {
  const today = localDayKey(now)
  const seconds = allAttempts(courses).reduce((sum, attempt) => {
    const at = time(attempt.timestamp)
    const spent = attempt.session?.seconds
    return Number.isFinite(at) && localDayKey(at) === today && typeof spent === 'number' && Number.isFinite(spent) && spent > 0 ? sum + spent : sum
  }, 0)
  const goalMinutes = goalMinutesFor(courses)
  const goalSeconds = goalMinutes * 60
  return { seconds, goalMinutes, goalSeconds, percent: Math.min(100, Math.round(seconds / goalSeconds * 100)), met: seconds >= goalSeconds }
}

// ---- Per track ----
/** Day ids the learner has finished at least once. */
export function completedDayIds(course: Course | undefined | null): Set<string> {
  return new Set((course?.attempts || []).filter(attempt => attempt.session).map(attempt => attempt.lessonId))
}

/** When the learner last did anything in this course (latest attempt, else enrolment). */
export function lastActivity(course: Course): number {
  const times = [...course.attempts.map(attempt => time(attempt.timestamp)), time(course.track?.enrolledAt), time(course.createdAt)].filter(Number.isFinite)
  return times.length ? Math.max(...times) : 0
}

export function weekDoneCount(week: WeekLike | undefined, completed: ReadonlySet<string>): number {
  return week ? week.days.filter(day => completed.has(day.id)).length : 0
}

export type WeekAccess =
  | { state: 'open' }
  | { state: 'locked'; previous: number; done: number; needed: number }
  | { state: 'coming-soon' }

/** Week 1 (and anything up to the learner's start week) is open. A later ready week opens once 4 of the previous week's 7 days are done. */
export function weekAccess(track: TrackLike, weekNumber: number, completed: ReadonlySet<string>, startWeek = 1): WeekAccess {
  const week = track.weeks.find(item => item.number === weekNumber)
  if (!week || week.status === 'planned' || !week.days.length) return { state: 'coming-soon' }
  if (weekNumber <= Math.max(1, startWeek)) return { state: 'open' }
  const previous = track.weeks.find(item => item.number === weekNumber - 1)
  if (!previous || previous.status === 'planned') return { state: 'coming-soon' }
  const done = weekDoneCount(previous, completed)
  if (done >= WEEK_UNLOCK_DAYS) return weekAccess(track, weekNumber - 1, completed, startWeek).state === 'open' ? { state: 'open' } : { state: 'locked', previous: previous.number, done, needed: WEEK_UNLOCK_DAYS }
  return { state: 'locked', previous: previous.number, done, needed: WEEK_UNLOCK_DAYS }
}

/** The week the learner is in: the latest open week they have started, else their start week. */
export function currentWeekNumber(track: TrackLike, completed: ReadonlySet<string>, startWeek = 1): number {
  const open = track.weeks.filter(week => weekAccess(track, week.number, completed, startWeek).state === 'open')
  const started = open.filter(week => week.days.some(day => completed.has(day.id)))
  const latest = started[started.length - 1]
  if (latest) {
    // A finished week hands over to the next open week.
    if (latest.days.every(day => completed.has(day.id))) { const after = open.find(week => week.number > latest.number); if (after) return after.number }
    return latest.number
  }
  return open.find(week => week.number >= startWeek)?.number ?? open[0]?.number ?? Math.max(1, startWeek)
}

/** First unfinished day of the current week, then of the following open weeks, then any earlier open week. Null when every open day is done. */
export function nextDayId(track: TrackLike, completed: ReadonlySet<string>, startWeek = 1): string | null {
  const current = currentWeekNumber(track, completed, startWeek)
  const open = track.weeks.filter(week => weekAccess(track, week.number, completed, startWeek).state === 'open')
  const ordered = [...open.filter(week => week.number >= current), ...open.filter(week => week.number < current)]
  for (const week of ordered) { const day = week.days.find(item => !completed.has(item.id)); if (day) return day.id }
  return null
}

/** Convenience: everything a screen needs about one enrolled track. */
export function trackProgress(track: TrackLike, course: Course | undefined | null) {
  const completed = completedDayIds(course)
  const startWeek = course?.track?.startWeek ?? 1
  const currentWeek = currentWeekNumber(track, completed, startWeek)
  return { completed, startWeek, currentWeek, nextDayId: nextDayId(track, completed, startWeek), lastActivity: course ? lastActivity(course) : 0 }
}

