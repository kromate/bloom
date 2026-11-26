// Course ratings client. Wire contract: docs/reviews/ratings-wire-contract.md.
// Everything here is gated by RATINGS_AVAILABLE (ratingsRelease.js): while the gate is false no rating request is ever made.
// Ratings state lives only in memory. Nothing is written to a course document or to browser storage.
import { watch } from 'vue'
import { bloom } from './store.js'
import { execute as runtimeExecute, readableError } from './runtime.js'
import { RATINGS_AVAILABLE } from './ratingsRelease.js'
import { getCatalogEntry } from './catalog/manifest.js'
import { activeIdentitySnapshot, readActiveIdentity, subscribeRuntimeIdentity } from './runtimeIdentity.js'
import type { CatalogEntry, Course, RuntimeIdentity, RuntimeScope, UnknownRecord } from './domain.js'

type RatingScope = 'package' | 'workspace'
type RatingStar = '1' | '2' | '3' | '4' | '5'
type RatingWriteKind = 'upsert' | 'remove'
type Readiness = 'unavailable' | 'blocked' | 'ok'
type EntryStatus = 'unavailable' | 'blocked' | 'idle' | 'loading' | 'ready' | 'error'
type WriteStatus = 'saving' | 'ambiguous' | 'conflict' | 'rejected' | 'saved' | 'invalid'
type ReportStatus = 'draft' | 'sending' | 'ambiguous' | 'invalid' | 'error' | 'sent'

export interface RatingTarget { scope: RatingScope; namespace: string; key: string; version?: string }
export interface RatingSummary { target: RatingTarget; average: number | null; count: number; reviewCount: number; distribution: Readonly<Record<RatingStar, number>>; updatedAt: string | null }
export interface OwnRating { reviewId: string; score: number; review: string; version: string | null; revision: number; createdAt: string; updatedAt: string; reviewVisible: boolean; ratingIncluded: boolean }
export interface PublicReview { reviewId: string; score: number; review: string; version: string | null; revision: number; updatedAt: string }
interface MineResult { rating: OwnRating | null; revision: number }
interface ReviewsPage { summary: RatingSummary; reviews: PublicReview[]; nextCursor: string | null }
interface RatingSnapshot { blocked: boolean; identity: RuntimeIdentity | null }
interface RatingOperation extends RuntimeScope { epoch: number; signal: AbortSignal; identityKey: string }
interface StoreScope { read(): RuntimeScope; confirm(generation: number, scopeKey: string): Promise<unknown>; subscribe(listener: () => void): (() => void) | void }
interface IdentitySource { snapshot(): RatingSnapshot; subscribe(listener: () => void): (() => void) | void; read(): Promise<RuntimeIdentity> }
type RatingExecute = (operationId: string, input: UnknownRecord, options: UnknownRecord) => Promise<unknown>
interface RatingsDependencies { execute?: RatingExecute; identity?: IdentitySource; scope?: StoreScope; randomId?: () => string; available?: boolean | (() => boolean) }
interface SummaryView { status: EntryStatus; target: RatingTarget; summary: RatingSummary | null; error: string }
type SummaryListener = (view: SummaryView) => void
interface SummaryEntry extends SummaryView { key: string; fetchedAt: number; seq: number; listeners: Set<SummaryListener> }
interface SummaryQueueItem { key: string; target: RatingTarget; epoch: number; promise: Promise<RatingSummary>; resolve(value: RatingSummary): void; reject(reason: unknown): void }
interface WriteIntentBase { kind: RatingWriteKind; key: string; fingerprint: string; expectedRevision: number; sent: boolean }
interface UpsertIntent extends WriteIntentBase { kind: 'upsert'; score: number; review: string; rawReview: string }
interface RemoveIntent extends WriteIntentBase { kind: 'remove' }
type WriteIntent = UpsertIntent | RemoveIntent
interface ReportIntent { kind: 'report'; key: string; fingerprint: string; reviewId: string; reason: string; rawReason: string; sent: boolean }
export interface WriteView { status: WriteStatus; kind: RatingWriteKind; message: string }
export interface ReportView { reviewId: string; reason: string; status: ReportStatus; message: string }
interface RatingState {
  status: EntryStatus
  error: string
  summary: RatingSummary | null
  mine: { loaded: boolean; fresh: boolean; rating: OwnRating | null; revision: number }
  draft: { score: number; review: string }
  mode: 'edit' | 'view'
  write: WriteView | null
  refreshError: string
  reviews: { items: PublicReview[]; nextCursor: string | null; loading: boolean; loaded: boolean; error: string }
  report: ReportView | null
  reported: string[]
}
interface RatingController { rescope(): void; dispose(): void }
export interface RatingView {
  status: EntryStatus
  error: string
  target: RatingTarget
  summary: RatingSummary | null
  mine: RatingState['mine']
  saved: OwnRating | null
  draft: RatingState['draft']
  mode: RatingState['mode']
  write: WriteView | null
  refreshError: string
  reviewCheck: { length: number; error: string }
  scoreOk: boolean
  dirty: boolean
  locked: boolean
  waiting: boolean
  canSave: boolean
  canRemove: boolean
  reviews: Omit<RatingState['reviews'], 'items'> & { items: Array<PublicReview & { own: boolean; reported: boolean }> }
  report: ReportView | null
}

const RATING_STARS: readonly RatingStar[] = ['1', '2', '3', '4', '5']

// Operation and capability ids, kept together so they are easy to align with manifest ownership.
export const RATINGS_VERSION = '1.0.0'
export const RATINGS_READ_OPERATION = 'apps.ratings-read'
export const RATINGS_COMMAND_OPERATION = 'apps.ratings-command'
export const RATINGS_READ_CAPABILITY = 'ratings-read'
export const RATINGS_COMMAND_CAPABILITY = 'ratings-command'
export const RATINGS_READ_ACTIONS = Object.freeze({ summary: 'summary', summaries: 'summaries', mine: 'mine', reviews: 'reviews' })
export const RATINGS_COMMAND_ACTIONS = Object.freeze({ upsert: 'upsert', remove: 'remove', report: 'report' })

export const SUMMARY_BATCH_LIMIT = 50
export const REVIEW_PAGE_SIZE = 10
export const TEXT_LIMIT = 500
const SUMMARY_STALE_MS = 5 * 60 * 1000

export const RATINGS_UNAVAILABLE_MESSAGE = 'Ratings are not available yet.'
export const RATINGS_BLOCKED_MESSAGE = 'Ratings are paused until your account is ready.'
export const RATINGS_SERVICE_KEY = Symbol('bloom.ratings')

export class RatingsError extends Error {
  readonly code: string
  constructor(message: string, code: string) { super(message); this.name = 'RatingsError'; this.code = code }
}
const staleError = () => new RatingsError('Your account changed, so this answer was discarded.', 'stale')
const malformed = () => new RatingsError('Bloom received an incomplete answer from the ratings service, so nothing was shown or saved from it.', 'malformed')
const isRecord = (value: unknown): value is UnknownRecord => value !== null && typeof value === 'object' && !Array.isArray(value)
const nested = (value: unknown, ...path: string[]): unknown => {
  let current = value
  for (const part of path) {
    if (!isRecord(current)) return undefined
    current = current[part]
  }
  return current
}
const messageOf = (error: unknown): string => isRecord(error) && typeof error.message === 'string' && error.message.trim() ? error.message.trim().slice(0, 300) : readableError(error)

// ---- Targets -------------------------------------------------------------------------------------------------------

const NAMESPACE = /^[a-z][a-z0-9_-]{0,39}$/
const TARGET_KEY = /^[A-Za-z0-9][A-Za-z0-9._:-]{0,159}$/
const PROTOTYPE_NAMES = new Set(['__proto__', 'prototype', 'constructor'])
const isInt = (value: unknown, min = 0, max = Number.MAX_SAFE_INTEGER): value is number => typeof value === 'number' && Number.isInteger(value) && value >= min && value <= max
const invalidTarget = () => new RatingsError('Ratings are not available for this course.', 'invalid-target')

export function canonicalTarget(input: unknown): Readonly<RatingTarget> {
  if (!isRecord(input)) throw invalidTarget()
  const { scope, namespace, key, version } = input
  if (scope !== 'package' && scope !== 'workspace') throw invalidTarget()
  if (typeof namespace !== 'string' || !NAMESPACE.test(namespace) || PROTOTYPE_NAMES.has(namespace)) throw invalidTarget()
  if (typeof key !== 'string' || !TARGET_KEY.test(key) || key.split(/[.:]/).some(part => PROTOTYPE_NAMES.has(part))) throw invalidTarget()
  if (version !== undefined && version !== null) {
    if (typeof version !== 'string' || !version || version !== version.normalize('NFC') || countCodePoints(version) > 80) throw invalidTarget()
    return Object.freeze({ scope, namespace, key, version })
  }
  return Object.freeze({ scope, namespace, key })
}

export const targetKey = (target: RatingTarget): string => JSON.stringify([target.scope, target.namespace, target.key, target.version ?? null])
const baseKey = (target: RatingTarget): string => JSON.stringify([target.scope, target.namespace, target.key])

// A catalog course, either its Library preview or an enrolled copy that still carries its catalog marker.
export function catalogRatingTarget(catalogId: string, catalogRevision: number): Readonly<RatingTarget> {
  if (typeof catalogId !== 'string' || !catalogId || !isInt(catalogRevision, 1)) throw invalidTarget()
  return canonicalTarget({ scope: 'package', namespace: 'courses', key: `catalog:${catalogId}`, version: String(catalogRevision) })
}
export const catalogEntryRatingTarget = (entry: CatalogEntry | null | undefined): Readonly<RatingTarget> => catalogRatingTarget(entry?.catalogId ?? '', entry?.revision ?? Number.NaN)

// A saved catalog copy rates as its Library course only while it is still that course: a valid marker for a catalog id the
// manifest knows, never flagged adapted, with the same title, subject and lesson count, and not an imported marketplace
// course. An older catalog revision alone does not make a copy adapted. Every other saved or custom course (including an
// unknown or invalid marker) rates in this workspace by course document id, never _recordId or a table record id.
function isPristineCatalogCopy(course: Course) {
  const marker = course.catalog
  if (!isRecord(marker) || typeof marker.catalogId !== 'string' || !marker.catalogId || !isInt(marker.catalogRevision, 1)) return null
  if (course.catalogAdapted === true || course.id.startsWith('market-')) return null
  const entry = getCatalogEntry(marker.catalogId)
  if (!entry || entry.catalogId !== marker.catalogId) return null
  if (course.title !== entry.title || course.subject !== entry.subject || !Array.isArray(course.lessons) || course.lessons.length !== entry.lessonCount) return null
  return marker
}
export function courseRatingTarget(course: Course | null | undefined): Readonly<RatingTarget> {
  if (typeof course?.id !== 'string' || !course.id) throw invalidTarget()
  const marker = course.catalog ? isPristineCatalogCopy(course) : null
  if (marker) return catalogRatingTarget(marker.catalogId, marker.catalogRevision)
  return canonicalTarget({ scope: 'workspace', namespace: 'courses', key: `course:${course.id}` })
}

// Components pass exactly one of target, entry (catalog manifest entry) or course. Returns {target} or {error}.
export function resolveRatingTarget({ target, entry, course }: { target?: unknown; entry?: CatalogEntry | null; course?: Course | null } = {}): { target: Readonly<RatingTarget>; error?: never } | { target?: never; error: string } {
  try {
    if (target) return { target: canonicalTarget(target) }
    if (entry) return { target: catalogEntryRatingTarget(entry) }
    if (course) return { target: courseRatingTarget(course) }
    throw invalidTarget()
  } catch (error) { return { error: messageOf(error) } }
}

export function describeAggregateScope(target: RatingTarget | null | undefined) {
  return target?.scope === 'workspace'
    ? { label: 'on your account', short: '', visibility: 'Your rating and optional review stay on your account.', note: 'You are rating your saved copy. The rating stays on your account.' }
    : { label: '', short: 'May include earlier revisions', visibility: 'Your rating and optional review are visible to learners of this Library course.', note: 'You are rating the original Library course, not changes made to your own copy. The aggregate may include earlier revisions of this course.' }
}

// ---- Text ----------------------------------------------------------------------------------------------------------

export function countCodePoints(text: string): number { let count = 0; for (const _ of text) count++; return count }

const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F\u2028\u2029]/

function hasLoneSurrogate(text: string): boolean {
  for (let at = 0; at < text.length; at++) {
    const unit = text.charCodeAt(at)
    if (unit >= 0xD800 && unit <= 0xDBFF) { const next = text.charCodeAt(at + 1); if (next >= 0xDC00 && next <= 0xDFFF) at++; else return true }
    else if (unit >= 0xDC00 && unit <= 0xDFFF) return true
  }
  return false
}

// Trimmed NFC plain text, measured in Unicode code points. Returns {value, length, error}; an empty error means valid.
export function normalizePlainText(input: unknown, { max = TEXT_LIMIT, required = false, label = 'This text' }: { max?: number; required?: boolean; label?: string } = {}) {
  if (input !== undefined && input !== null && typeof input !== 'string') return { value: '', length: 0, error: `${label} needs plain text.` }
  const raw = String(input ?? '')
  if (hasLoneSurrogate(raw) || CONTROL.test(raw)) return { value: '', length: 0, error: `${label} contains characters Bloom cannot send.` }
  const value = raw.normalize('NFC').replace(/\r\n?/g, '\n').trim()
  const length = countCodePoints(value)
  if (required && !length) return { value, length, error: `${label} is required.` }
  if (length > max) return { value, length, error: `${label} must be at most ${max} characters. It is ${length} now.` }
  return { value, length, error: '' }
}

// ---- Response validation: malformed or partial data becomes an error, never a zero rating ----------------------------

function parseSummary(raw: unknown, target: RatingTarget): RatingSummary {
  if (!isRecord(raw) || !isRecord(raw.target)) throw malformed()
  const echoed = raw.target
  if (echoed.scope !== target.scope || echoed.namespace !== target.namespace || echoed.key !== target.key) throw malformed()
  if (echoed.version !== undefined && echoed.version !== null && echoed.version !== target.version) throw malformed()
  const { count, reviewCount, average, distribution, updatedAt } = raw
  if (!isInt(count, 0, 1e9) || !isInt(reviewCount, 0, count) || !isRecord(distribution)) throw malformed()
  const buckets: Record<RatingStar, number> = { '1': 0, '2': 0, '3': 0, '4': 0, '5': 0 }; let total = 0
  for (const star of RATING_STARS) {
    if (!isInt(distribution[star], 0, count)) throw malformed()
    buckets[star] = distribution[star]; total += distribution[star]
  }
  if (total !== count) throw malformed()
  let parsedAverage: number | null
  if (count === 0) { if (average !== null) throw malformed(); parsedAverage = null }
  else { if (!(typeof average === 'number' && Number.isFinite(average) && average >= 1 && average <= 5)) throw malformed(); parsedAverage = average }
  if (updatedAt !== null && !(typeof updatedAt === 'string' && Number.isFinite(Date.parse(updatedAt)))) throw malformed()
  return Object.freeze({ target, average: parsedAverage, count, reviewCount, distribution: Object.freeze(buckets), updatedAt })
}

function reviewText(value: unknown): string {
  if (value === undefined || value === null) return ''
  if (typeof value !== 'string' || countCodePoints(value) > TEXT_LIMIT) throw malformed()
  return value
}

function parseOwnRating(raw: unknown): OwnRating {
  if (!isRecord(raw) || typeof raw.reviewId !== 'string' || !raw.reviewId || raw.reviewId.length > 200) throw malformed()
  if (!isInt(raw.score, 1, 5) || !isInt(raw.revision, 1) || typeof raw.updatedAt !== 'string') throw malformed()
  if (raw.version !== undefined && raw.version !== null && typeof raw.version !== 'string') throw malformed()
  const moderation = raw.moderation
  if (!isRecord(moderation) || typeof moderation.reviewVisible !== 'boolean' || typeof moderation.ratingIncluded !== 'boolean') throw malformed()
  return Object.freeze({
    reviewId: raw.reviewId, score: raw.score, review: reviewText(raw.review), version: raw.version ?? null, revision: raw.revision,
    createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : '', updatedAt: raw.updatedAt,
    reviewVisible: moderation.reviewVisible, ratingIncluded: moderation.ratingIncluded,
  })
}

function parseMine(raw: unknown): MineResult {
  if (!isRecord(raw) || !isInt(raw.revision, 0)) throw malformed()
  if (raw.rating === null) return { rating: null, revision: raw.revision }
  const rating = parseOwnRating(raw.rating)
  if (rating.revision !== raw.revision) throw malformed()
  return { rating, revision: raw.revision }
}

function parsePublicReview(raw: unknown): PublicReview {
  if (!isRecord(raw) || typeof raw.reviewId !== 'string' || !raw.reviewId || !isInt(raw.score, 1, 5) || !isInt(raw.revision, 1) || typeof raw.updatedAt !== 'string') throw malformed()
  if (raw.version !== undefined && raw.version !== null && typeof raw.version !== 'string') throw malformed()
  return Object.freeze({ reviewId: raw.reviewId, score: raw.score, review: reviewText(raw.review), version: raw.version ?? null, revision: raw.revision, updatedAt: raw.updatedAt })
}

function parseReviewsPage(raw: unknown, target: RatingTarget, limit: number): ReviewsPage {
  if (!isRecord(raw) || !Array.isArray(raw.reviews) || raw.reviews.length > limit) throw malformed()
  if (raw.nextCursor !== null && !(typeof raw.nextCursor === 'string' && raw.nextCursor && raw.nextCursor.length <= 2000)) throw malformed()
  const summary = parseSummary(raw.summary, target)
  const seen = new Set()
  const reviews = raw.reviews.map(parsePublicReview)
  for (const review of reviews) { if (seen.has(review.reviewId)) throw malformed(); seen.add(review.reviewId) }
  return { summary, reviews, nextCursor: raw.nextCursor }
}

// A command acknowledgement, replayed or not, must acknowledge exactly the intent that was sent: one revision after the
// expected revision, and for an upsert the same score and normalized review. Anything else is treated as unconfirmed.
function parseWriteAck(raw: unknown, intent: WriteIntent, target: RatingTarget): { rating: OwnRating | null; revision: number; summary: RatingSummary; replayed: boolean } {
  if (!isRecord(raw) || typeof raw.replayed !== 'boolean' || raw.revision !== intent.expectedRevision + 1) throw malformed()
  const summary = parseSummary(raw.summary, target)
  if (intent.kind === 'upsert') {
    const rating = parseOwnRating(raw.rating)
    if (rating.revision !== raw.revision || rating.score !== intent.score || normalizePlainText(rating.review, { max: TEXT_LIMIT }).value !== intent.review) throw malformed()
    return { rating, revision: raw.revision, summary, replayed: raw.replayed }
  }
  if (raw.rating !== null) throw malformed()
  return { rating: null, revision: raw.revision, summary, replayed: raw.replayed }
}

function parseReportAck(raw: unknown): { replayed: boolean } {
  if (!isRecord(raw) || Object.keys(raw).sort().join() !== 'replayed,reported' || raw.reported !== true || typeof raw.replayed !== 'boolean') throw malformed()
  return { replayed: raw.replayed }
}

// ---- Failure classification ----------------------------------------------------------------------------------------

// Backend codes are prefixed APP_RATINGS_. 'conflict': HTTP 409 with APP_RATINGS_REVISION_CONFLICT. 'rejected': a structured
// APP_RATINGS_* answer with a non-409 4xx status (validation or authorization). 'ambiguous': everything else, including
// timeouts, network loss, 5xx, other 409s and any error shape or message text Bloom does not recognise.
export const RATINGS_REVISION_CONFLICT_CODE = 'APP_RATINGS_REVISION_CONFLICT'
export function classifyServiceError(error: unknown): 'conflict' | 'rejected' | 'ambiguous' {
  const status = Number(nested(error, 'status') ?? nested(error, 'statusCode') ?? nested(error, 'response', 'status') ?? nested(error, 'details', 'status'))
  const code = String(nested(error, 'code') ?? nested(error, 'errorCode') ?? nested(error, 'details', 'code') ?? nested(error, 'error', 'code') ?? nested(error, 'response', 'data', 'code') ?? '')
  const name = nested(error, 'name')
  if (name === 'AbortError' || name === 'TimeoutError') return 'ambiguous'
  if (status === 409 && code === RATINGS_REVISION_CONFLICT_CODE) return 'conflict'
  if (code.startsWith('APP_RATINGS_') && Number.isInteger(status) && status >= 400 && status < 500 && ![408, 409, 425, 429].includes(status)) return 'rejected'
  return 'ambiguous'
}

const AMBIGUOUS = {
  upsert: 'Bloom could not confirm whether your rating was saved. Your draft is kept exactly as you sent it. Retrying sends the same request, so it cannot be saved twice.',
  remove: 'Bloom could not confirm whether your rating was removed. Retrying sends the same request, so it cannot be applied twice.',
  report: 'Bloom could not confirm whether your report was recorded. Your reason is kept. Retrying submits the same report, so it cannot be recorded twice.',
}

// ---- Service -------------------------------------------------------------------------------------------------------

const defaultStoreScope = () => ({
  read: () => ({ generation: bloom.state.generation, scopeKey: bloom.state.scopeKey }),
  confirm: (generation: number, scopeKey: string) => bloom.confirmScope(generation, scopeKey),
  subscribe: (listener: () => void) => watch(() => `${bloom.state.generation}|${bloom.state.scopeKey}`, listener, { flush: 'sync' }),
})

// deps (all optional, for browser QA fixtures):
//   execute(operationId, input, options)         defaults to the Bloom runtime wrapper
//   identity { snapshot, subscribe, read }       defaults to runtimeIdentity.js
//   scope { read, confirm, subscribe }           defaults to bloom.state / bloom.confirmScope
//   randomId()                                   idempotency keys, defaults to crypto.randomUUID
//   available                                    boolean or () => boolean, defaults to RATINGS_AVAILABLE
export function createRatingsService(deps: RatingsDependencies = {}) {
  const exec = deps.execute || runtimeExecute
  const identity = deps.identity || { snapshot: activeIdentitySnapshot, subscribe: subscribeRuntimeIdentity, read: readActiveIdentity }
  const store = deps.scope || defaultStoreScope()
  const newId = deps.randomId || (() => crypto.randomUUID())
  const gate = deps.available === undefined ? () => RATINGS_AVAILABLE : typeof deps.available === 'function' ? deps.available : () => Boolean(deps.available)
  const isAvailable = () => Boolean(gate())

  let epoch = 0; let abort = new AbortController(); let scopeStamp = ''; let stopWatching: (() => void) | null = null; let flushScheduled = false
  const entries = new Map<string, SummaryEntry>()        // targetKey -> summary entry shown by compact surfaces
  const queued = new Map<string, SummaryQueueItem>()         // targetKey -> batch item waiting for the next microtask flush
  const inflight = new Map<string, Promise<RatingSummary>>()       // targetKey -> promise shared by every caller of the same canonical target
  const pendingWrites = new Map<string, WriteIntent>()  // targetKey -> unconfirmed upsert/remove intent (same idempotency key on retry)
  const pendingReports = new Map<string, ReportIntent>() // `${targetKey}|${reviewId}` -> unconfirmed report intent
  const controllers = new Set<RatingController>()

  const readSnapshot = () => { try { return identity.snapshot() || { blocked: true, identity: null } } catch { return { blocked: true, identity: null } } }
  function computeToken() {
    const snap = readSnapshot(); const { generation, scopeKey } = store.read()
    return `${generation}|${scopeKey}|${snap.blocked ? 'blocked' : snap.identity?.key || 'none'}`
  }
  function readiness(): Readiness {
    if (!isAvailable()) return 'unavailable'
    const snap = readSnapshot()
    return !snap.blocked && snap.identity?.key ? 'ok' : 'blocked'
  }

  // Every request starts an op. Every continuation after an await must pass fence(op) before it touches any state.
  function syncScope() {
    if (!isAvailable()) return
    const next = computeToken()
    if (next !== scopeStamp) { scopeStamp = next; resetScope() }
  }
  function begin() {
    syncScope()
    const snap = readSnapshot(); const { generation, scopeKey } = store.read()
    return { epoch, signal: abort.signal, generation, scopeKey, identityKey: snap.blocked ? '' : snap.identity?.key || '' }
  }
  const fence = (op: RatingOperation): boolean => { syncScope(); return op.epoch === epoch }

  function ensureWatching() {
    if (stopWatching || !isAvailable()) return
    scopeStamp = computeToken()
    const stops = [identity.subscribe(() => syncScope()), store.subscribe(() => syncScope())]
    stopWatching = () => stops.forEach(stop => { try { if (typeof stop === 'function') stop() } catch { /* already gone */ } })
  }

  function resetScope() {
    epoch++
    abort.abort(staleError()); abort = new AbortController()
    for (const item of queued.values()) item.reject(staleError())
    queued.clear(); inflight.clear(); pendingWrites.clear(); pendingReports.clear()
    for (const entry of [...entries.values()]) {
      if (!entry.listeners.size) { entries.delete(entry.key); continue }
      entry.seq++
      setEntry(entry, { status: 'idle', summary: null, error: '', fetchedAt: 0 })
    }
    for (const entry of [...entries.values()]) requestEntry(entry)
    for (const controller of [...controllers]) controller.rescope()
  }

  const readAction = (action: string, payload: UnknownRecord, op: RatingOperation) => exec(RATINGS_READ_OPERATION, { action, ...payload }, { capabilityId: RATINGS_READ_CAPABILITY, operationVersion: RATINGS_VERSION, signal: op.signal })

  // ---- Batched summaries -------------------------------------------------------------------------------------------

  function fetchSummary(target: RatingTarget): Promise<RatingSummary> {
    const key = targetKey(target)
    const active = inflight.get(key)
    if (active) return active
    let resolveSummary: ((value: RatingSummary) => void) | undefined
    let rejectSummary: ((reason: unknown) => void) | undefined
    const promise = new Promise<RatingSummary>((resolve, reject) => { resolveSummary = resolve; rejectSummary = reject })
    if (!resolveSummary || !rejectSummary) throw new Error('Could not prepare the ratings request.')
    const item: SummaryQueueItem = { key, target, epoch, promise, resolve: resolveSummary, reject: rejectSummary }
    item.promise.catch(() => {})
    inflight.set(key, item.promise); queued.set(key, item)
    const done = () => { if (inflight.get(key) === item.promise) inflight.delete(key) }
    item.promise.then(done, done)
    if (!flushScheduled) { flushScheduled = true; Promise.resolve().then(flush) }
    return item.promise
  }

  function flush() {
    flushScheduled = false
    const items = [...queued.values()]; queued.clear()
    if (!items.length) return
    const op = begin()
    const current = items.filter(item => item.epoch === op.epoch)
    items.filter(item => item.epoch !== op.epoch).forEach(item => item.reject(staleError()))
    if (readiness() !== 'ok') { current.forEach(item => item.reject(new RatingsError(RATINGS_BLOCKED_MESSAGE, 'blocked'))); return }
    for (let at = 0; at < current.length; at += SUMMARY_BATCH_LIMIT) void sendChunk(current.slice(at, at + SUMMARY_BATCH_LIMIT), op)
  }

  async function sendChunk(chunk: SummaryQueueItem[], op: RatingOperation) {
    try {
      const raw = await readAction(RATINGS_READ_ACTIONS.summaries, { targets: chunk.map(item => item.target) }, op)
      if (!fence(op)) throw staleError()
      if (!isRecord(raw) || !Array.isArray(raw.summaries) || raw.summaries.length !== chunk.length) throw malformed()
      const summaries = raw.summaries
      chunk.forEach((item, index) => { try { item.resolve(parseSummary(summaries[index], item.target)) } catch (error) { item.reject(error) } })
    } catch (error) {
      const failure = fence(op) ? error : staleError()
      chunk.forEach(item => item.reject(failure))
    }
  }

  const viewOf = (entry: SummaryEntry): SummaryView => Object.freeze({ status: entry.status, target: entry.target, summary: entry.summary, error: entry.error })
  function setEntry(entry: SummaryEntry, patch: Partial<SummaryEntry>) {
    Object.assign(entry, patch)
    const view = viewOf(entry)
    for (const listener of [...entry.listeners]) { try { listener(view) } catch { /* a bad listener must not stop the others */ } }
  }

  function requestEntry(entry: SummaryEntry, { silent = false }: { silent?: boolean } = {}) {
    const state = readiness()
    if (state !== 'ok') { setEntry(entry, { status: state, summary: null, error: state === 'blocked' ? RATINGS_BLOCKED_MESSAGE : '' }); return }
    const op = begin(); const seq = ++entry.seq
    if (!silent) setEntry(entry, { status: 'loading', error: '' })
    fetchSummary(entry.target).then(summary => {
      if (!fence(op) || entries.get(entry.key) !== entry || seq !== entry.seq) return
      setEntry(entry, { status: 'ready', summary, error: '', fetchedAt: Date.now() })
    }, error => {
      if ((error instanceof RatingsError && error.code === 'stale') || !fence(op) || entries.get(entry.key) !== entry || seq !== entry.seq) return
      if (silent && entry.status === 'ready') return
      setEntry(entry, { status: 'error', summary: null, error: messageOf(error) })
    })
  }

  // A confirmed server summary (a write acknowledgement or a read) replaces the cached one. After a write, entries for the
  // same course under another revision string are refreshed rather than guessed.
  function applyConfirmedSummary(target: RatingTarget, summary: RatingSummary, { siblings = false }: { siblings?: boolean } = {}) {
    const key = targetKey(target); const base = baseKey(target)
    for (const entry of [...entries.values()]) {
      if (entry.key === key) { entry.seq++; setEntry(entry, { status: 'ready', summary, error: '', fetchedAt: Date.now() }) }
      else if (siblings && baseKey(entry.target) === base) { if (entry.listeners.size) requestEntry(entry); else entries.delete(entry.key) }
    }
  }

  // Calls listener now and on every change with {status, target, summary, error}. status: unavailable | blocked | idle |
  // loading | ready | error. Returns unsubscribe. All subscribers in one microtask share batched `summaries` requests.
  function subscribeSummary(input: unknown, listener: SummaryListener): () => void {
    const target = canonicalTarget(input)
    if (!isAvailable()) { listener(Object.freeze({ status: 'unavailable', target, summary: null, error: '' })); return () => {} }
    ensureWatching(); syncScope()
    const key = targetKey(target)
    let entry = entries.get(key)
    if (!entry) { entry = { key, target, status: 'idle', summary: null, error: '', fetchedAt: 0, seq: 0, listeners: new Set() }; entries.set(key, entry) }
    entry.listeners.add(listener)
    if (entry.status === 'idle' || entry.status === 'blocked') requestEntry(entry)
    else {
      listener(viewOf(entry))
      if (entry.status === 'ready' && Date.now() - entry.fetchedAt > SUMMARY_STALE_MS) requestEntry(entry, { silent: true })
    }
    return () => { entry.listeners.delete(listener) }
  }

  function refreshSummary(input: unknown) {
    const entry = entries.get(targetKey(canonicalTarget(input)))
    if (entry && isAvailable()) { ensureWatching(); requestEntry(entry) }
  }

  // Promise form of the same batched request.
  function loadSummary(input: unknown): Promise<RatingSummary> {
    const target = canonicalTarget(input)
    if (!isAvailable()) return Promise.reject(new RatingsError(RATINGS_UNAVAILABLE_MESSAGE, 'unavailable'))
    ensureWatching(); syncScope()
    if (readiness() !== 'ok') return Promise.reject(new RatingsError(RATINGS_BLOCKED_MESSAGE, 'blocked'))
    return fetchSummary(target)
  }

  // ---- Writes ------------------------------------------------------------------------------------------------------

  // Before every write: the store scope and the live session must still match, and the synchronous runtime identity must
  // agree with the asynchronous session. Nothing is sent if any check fails.
  async function confirmWriteScope(op: RatingOperation) {
    await store.confirm(op.generation, op.scopeKey)
    if (!fence(op)) throw staleError()
    const active = await identity.read()
    if (!fence(op)) throw staleError()
    if (!active || active instanceof Error || !active.key || active.key !== op.identityKey) throw new RatingsError('Your account changed. Reopen Bloom before saving; nothing was sent.', 'blocked')
  }

  async function sendCommand(op: RatingOperation, intent: WriteIntent | ReportIntent, input: UnknownRecord) {
    try { await confirmWriteScope(op) } catch (error) { return { kind: fence(op) ? 'unsent' : 'stale', error } }
    intent.sent = true
    try {
      const raw = await exec(RATINGS_COMMAND_OPERATION, input, { capabilityId: RATINGS_COMMAND_CAPABILITY, operationVersion: RATINGS_VERSION, idempotencyKey: intent.key, signal: op.signal })
      return fence(op) ? { kind: 'ack', raw } : { kind: 'stale' }
    } catch (error) { return fence(op) ? { kind: 'failed', error } : { kind: 'stale' } }
  }

  // ---- Per-target rating session -----------------------------------------------------------------------------------

  // Returns a controller for the full detail surface. State snapshots are immutable and replaced on every change.
  function openRating(input: unknown) {
    const target = canonicalTarget(input)
    const key = targetKey(target)
    const listeners = new Set<(snapshot: Readonly<RatingView>) => void>()
    let disposed = false; let mineSeq = 0; let reviewSeq = 0
    const blank = (): RatingState => ({
      status: 'idle', error: '', summary: null, mine: { loaded: false, fresh: false, rating: null, revision: 0 }, draft: { score: 0, review: '' },
      mode: 'edit', write: null, refreshError: '', reviews: { items: [], nextCursor: null, loading: false, loaded: false, error: '' }, report: null, reported: [],
    })
    let s = blank()

    function snapshot(): Readonly<RatingView> {
      const review = normalizePlainText(s.draft.review, { max: TEXT_LIMIT, label: 'Your review' })
      const saved = s.mine.rating
      const scoreOk = isInt(s.draft.score, 1, 5)
      const dirty = saved ? s.draft.score !== saved.score || review.value !== saved.review : s.draft.score > 0 || review.value !== ''
      const writeStatus = s.write?.status || ''
      const locked = writeStatus === 'saving' || writeStatus === 'ambiguous'
      const waiting = writeStatus === 'conflict' && !s.mine.fresh
      const ready = s.status === 'ready' && s.mine.loaded
      return Object.freeze({
        status: s.status, error: s.error, target, summary: s.summary, mine: { ...s.mine }, saved, draft: { ...s.draft }, mode: s.mode, write: s.write, refreshError: s.refreshError,
        reviewCheck: { length: review.length, error: review.error }, scoreOk, dirty, locked, waiting,
        canSave: ready && !locked && !waiting && scoreOk && !review.error && dirty,
        canRemove: ready && !locked && !waiting && Boolean(saved),
        reviews: { ...s.reviews, items: s.reviews.items.map(item => ({ ...item, own: item.reviewId === saved?.reviewId, reported: s.reported.includes(item.reviewId) })) },
        report: s.report,
      })
    }
    const push = () => { const snap = snapshot(); for (const listener of [...listeners]) { try { listener(snap) } catch { /* isolate listeners */ } } }
    const emit = (patch: Partial<RatingState>) => { Object.assign(s, patch); push() }
    const reset = (patch: Partial<RatingState>) => { s = { ...blank(), ...patch }; push() }
    const live = (op: RatingOperation) => !disposed && fence(op)
    const rollSummary = (summary: RatingSummary) => { s.summary = summary; applyConfirmedSummary(target, summary) }

    function applyMine(parsed: MineResult, fresh: boolean) {
      const hadSaved = Boolean(s.mine.rating)
      s.mine = { loaded: true, fresh, rating: parsed.rating, revision: parsed.revision }
      // A refresh never overwrites the learner's draft while they are editing; it only re-syncs a draft nobody is editing.
      const untouched = !s.draft.score && !s.draft.review
      if (s.mode === 'view' || (untouched && !hadSaved)) {
        s.draft = parsed.rating ? { score: parsed.rating.score, review: parsed.rating.review } : { score: 0, review: '' }
        s.mode = parsed.rating ? 'view' : 'edit'
      }
    }

    async function load() {
      ensureWatching() // also while blocked, so the session becoming ready re-runs this load
      const state = readiness()
      if (state !== 'ok') { reset({ status: state, error: state === 'blocked' ? RATINGS_BLOCKED_MESSAGE : '' }); return }
      const op = begin(); mineSeq++; const seq = ++reviewSeq
      reset({ status: 'loading' })
      const [mine, page] = await Promise.allSettled([readAction(RATINGS_READ_ACTIONS.mine, { target }, op), readAction(RATINGS_READ_ACTIONS.reviews, { target, limit: REVIEW_PAGE_SIZE }, op)])
      if (!live(op) || seq !== reviewSeq) return
      let parsedMine
      try { if (mine.status === 'rejected') throw mine.reason; parsedMine = parseMine(mine.value) }
      catch (error) { emit({ status: 'error', error: messageOf(error) }); return }
      let parsedPage = null; let reviewsError = ''
      try { if (page.status === 'rejected') throw page.reason; parsedPage = parseReviewsPage(page.value, target, REVIEW_PAGE_SIZE) }
      catch (error) { reviewsError = messageOf(error) }
      const saved = parsedMine.rating; const pending = pendingWrites.get(key)
      const patch: Partial<RatingState> = {
        status: 'ready', mine: { loaded: true, fresh: true, rating: saved, revision: parsedMine.revision },
        summary: parsedPage?.summary || entries.get(key)?.summary || null,
        reviews: parsedPage ? { items: parsedPage.reviews, nextCursor: parsedPage.nextCursor, loading: false, loaded: true, error: '' } : { ...blank().reviews, error: reviewsError },
      }
      if (pending) {
        Object.assign(patch, pending.kind === 'upsert'
          ? { mode: 'edit', draft: { score: pending.score, review: pending.rawReview } }
          : { mode: 'view', draft: { score: saved?.score || 0, review: saved?.review || '' } },
        { write: { status: 'ambiguous', kind: pending.kind, message: AMBIGUOUS[pending.kind] } })
      } else if (saved) Object.assign(patch, { mode: 'view', draft: { score: saved.score, review: saved.review } })
      reset(patch)
      if (parsedPage) applyConfirmedSummary(target, parsedPage.summary)
    }

    async function loadReviews({ append = false } = {}) {
      if (append && (s.reviews.loading || !s.reviews.nextCursor)) return
      const state = readiness(); if (state !== 'ok') return
      const op = begin(); const seq = ++reviewSeq; const cursor = append ? s.reviews.nextCursor : null
      emit({ reviews: { ...s.reviews, loading: true, error: '' } })
      try {
        const raw = await readAction(RATINGS_READ_ACTIONS.reviews, { target, limit: REVIEW_PAGE_SIZE, ...(cursor ? { cursor } : {}) }, op)
        if (!live(op) || seq !== reviewSeq) return
        const page = parseReviewsPage(raw, target, REVIEW_PAGE_SIZE)
        if (cursor && page.nextCursor === cursor) throw malformed()
        const known = new Set(append ? s.reviews.items.map(item => item.reviewId) : [])
        const items = append ? [...s.reviews.items, ...page.reviews.filter(item => !known.has(item.reviewId))] : page.reviews
        s.summary = page.summary
        emit({ reviews: { items, nextCursor: page.nextCursor, loading: false, loaded: true, error: '' } })
        applyConfirmedSummary(target, page.summary)
      } catch (error) {
        if (!live(op) || seq !== reviewSeq) return
        emit({ reviews: { ...s.reviews, loading: false, error: messageOf(error) } })
      }
    }

    // Re-reads mine and the summary (and the review list). It never touches the learner's draft while they are editing.
    async function refreshState({ conflict = false } = {}) {
      if (readiness() !== 'ok') return
      const op = begin(); const seq = ++mineSeq
      emit({ refreshError: '', ...(conflict ? { mine: { ...s.mine, fresh: false } } : {}) })
      const [mine, summary] = await Promise.allSettled([readAction(RATINGS_READ_ACTIONS.mine, { target }, op), readAction(RATINGS_READ_ACTIONS.summary, { target }, op)])
      if (!live(op)) return
      const problems: string[] = []
      if (seq === mineSeq) {
        try {
          if (mine.status === 'rejected') throw mine.reason
          const parsed = parseMine(mine.value)
          if (!(s.mine.loaded && parsed.revision < s.mine.revision)) applyMine(parsed, true)
        } catch (error) { problems.push(messageOf(error)) }
      }
      try { if (summary.status === 'rejected') throw summary.reason; rollSummary(parseSummary(isRecord(summary.value) ? summary.value.summary : undefined, target)) }
      catch (error) { problems.push(messageOf(error)) }
      emit({ refreshError: problems[0] || '' })
      void loadReviews()
    }

    const unlocked = () => !disposed && s.status === 'ready' && s.write?.status !== 'saving' && s.write?.status !== 'ambiguous'

    function setScore(score: unknown) { if (unlocked() && isInt(score, 1, 5)) emit({ draft: { ...s.draft, score }, write: s.write?.status === 'conflict' ? s.write : null }) }
    function setReview(text: unknown) { if (unlocked()) emit({ draft: { ...s.draft, review: String(text ?? '') }, write: s.write?.status === 'conflict' ? s.write : null }) }
    function startEdit() { if (unlocked() && s.mine.rating) emit({ mode: 'edit', draft: { score: s.mine.rating.score, review: s.mine.rating.review }, write: null }) }
    function cancelEdit() {
      if (!unlocked() || !s.mine.rating) return
      emit({ mode: 'view', draft: { score: s.mine.rating.score, review: s.mine.rating.review }, write: null })
    }

    function makeIntent(kind: 'upsert', fields: { score: number; review: string; rawReview: string }): WriteIntent | null
    function makeIntent(kind: 'remove', fields: Record<string, never>): WriteIntent | null
    function makeIntent(kind: RatingWriteKind, fields: { score?: number; review?: string; rawReview?: string }): WriteIntent | null {
      const fingerprint = JSON.stringify([kind, key, s.mine.revision, fields.score ?? null, fields.review ?? null])
      const prior = pendingWrites.get(key)
      if (prior) return prior.fingerprint === fingerprint ? prior : null
      if (kind === 'remove') return { kind, key: newId(), fingerprint, expectedRevision: s.mine.revision, sent: false }
      if (fields.score === undefined || fields.review === undefined || fields.rawReview === undefined) return null
      return { kind, key: newId(), fingerprint, expectedRevision: s.mine.revision, sent: false, score: fields.score, review: fields.review, rawReview: fields.rawReview }
    }

    async function submitWrite(intent: WriteIntent) {
      const op = begin()
      pendingWrites.set(key, intent)
      emit({ write: { status: 'saving', kind: intent.kind, message: '' } })
      const input = intent.kind === 'upsert'
        ? { action: RATINGS_COMMAND_ACTIONS.upsert, target, expectedRevision: intent.expectedRevision, score: intent.score, review: intent.review }
        : { action: RATINGS_COMMAND_ACTIONS.remove, target, expectedRevision: intent.expectedRevision }
      const outcome = await sendCommand(op, intent, input)
      if (outcome.kind === 'stale' || !live(op)) return
      if (outcome.kind === 'unsent') {
        // Nothing left this device. A never-sent intent is dropped; an earlier ambiguous one stays pending.
        if (!intent.sent) pendingWrites.delete(key)
        emit({ write: intent.sent
          ? { status: 'ambiguous', kind: intent.kind, message: `${messageOf(outcome.error)} Nothing was sent this time. ${AMBIGUOUS[intent.kind]}` }
          : { status: 'rejected', kind: intent.kind, message: `${messageOf(outcome.error)} Nothing was sent. Your draft is kept.` } })
        return
      }
      if (outcome.kind === 'failed') {
        const verdict = classifyServiceError(outcome.error)
        if (verdict === 'conflict') {
          pendingWrites.delete(key)
          emit({ write: { status: 'conflict', kind: intent.kind, message: intent.kind === 'upsert'
            ? 'Your saved rating changed somewhere else. Your draft below is unchanged and was not saved. Check the latest saved rating, then retry your draft on top of it if you still want to.'
            : 'Your saved rating changed somewhere else, so it was not removed. Check the latest saved rating, then remove it again if you still want to.' } })
          void refreshState({ conflict: true })
        } else if (verdict === 'rejected') {
          pendingWrites.delete(key)
          emit({ write: { status: 'rejected', kind: intent.kind, message: `${messageOf(outcome.error)} Your draft is kept.` } })
        } else emit({ write: { status: 'ambiguous', kind: intent.kind, message: AMBIGUOUS[intent.kind] } })
        return
      }
      let ack
      try { ack = parseWriteAck(outcome.raw, intent, target) }
      catch { emit({ write: { status: 'ambiguous', kind: intent.kind, message: AMBIGUOUS[intent.kind] } }); return }
      // Confirmed. The response summary and top-level revision (including a tombstone revision after removal) are authoritative.
      pendingWrites.delete(key); mineSeq++
      s.mine = { loaded: true, fresh: true, rating: ack.rating, revision: ack.revision }
      s.draft = ack.rating ? { score: ack.rating.score, review: ack.rating.review } : { score: 0, review: '' }
      s.mode = ack.rating ? 'view' : 'edit'
      s.summary = ack.summary
      emit({ write: { status: 'saved', kind: intent.kind, message: intent.kind === 'upsert' ? 'Your rating was saved.' : 'Your rating was removed.' }, refreshError: '' })
      applyConfirmedSummary(target, ack.summary, { siblings: true })
      // A replayed acknowledgement is the original answer, so read the current state before trusting its aggregate.
      if (ack.replayed) void refreshState(); else void loadReviews()
    }

    function save() {
      if (!unlocked() || !s.mine.loaded) return
      if (s.write?.status === 'conflict' && !s.mine.fresh) return
      const review = normalizePlainText(s.draft.review, { max: TEXT_LIMIT, label: 'Your review' })
      if (!isInt(s.draft.score, 1, 5)) { emit({ write: { status: 'invalid', kind: 'upsert', message: 'Choose a rating from 1 to 5 stars.' } }); return }
      if (review.error) { emit({ write: { status: 'invalid', kind: 'upsert', message: review.error } }); return }
      const intent = makeIntent('upsert', { score: s.draft.score, review: review.value, rawReview: s.draft.review })
      if (!intent) { emit({ write: { status: 'rejected', kind: 'upsert', message: 'An earlier change could not be confirmed. Retry it unchanged before making another change.' } }); return }
      return submitWrite(intent)
    }

    function remove() {
      if (!unlocked() || !s.mine.loaded || !s.mine.rating) return
      if (s.write?.status === 'conflict' && !s.mine.fresh) return
      const intent = makeIntent('remove', {})
      if (!intent) { emit({ write: { status: 'rejected', kind: 'remove', message: 'An earlier change could not be confirmed. Retry it unchanged before making another change.' } }); return }
      return submitWrite(intent)
    }

    // Retries the exact unconfirmed intent (same idempotency key), or after a conflict re-submits the learner's draft or removal.
    function retry() {
      if (disposed) return
      const pending = pendingWrites.get(key)
      if (s.write?.status === 'ambiguous' && pending) return submitWrite(pending)
      if (s.write?.status === 'conflict') return s.write.kind === 'remove' ? remove() : save()
    }

    // ---- Reports (a learner reports another currently visible review; nothing is hidden by a report) ------------------

    const reportKey = (reviewId: string) => `${key}|${reviewId}`
    function startReport(reviewId: string) {
      if (disposed || s.report?.status === 'sending' || s.report?.status === 'ambiguous') return
      const review = s.reviews.items.find(item => item.reviewId === reviewId)
      if (!review || review.reviewId === s.mine.rating?.reviewId || s.reported.includes(reviewId)) return
      const pending = pendingReports.get(reportKey(reviewId))
      emit({ report: pending ? { reviewId, reason: pending.rawReason, status: 'ambiguous', message: AMBIGUOUS.report } : { reviewId, reason: '', status: 'draft', message: '' } })
    }
    function setReportReason(text: unknown) {
      if (s.report && (s.report.status === 'draft' || s.report.status === 'invalid' || s.report.status === 'error')) emit({ report: { ...s.report, reason: String(text ?? ''), status: 'draft', message: '' } })
    }
    function cancelReport() { if (!disposed && s.report?.status !== 'sending') emit({ report: null }) }

    async function submitReport() {
      const form = s.report
      if (disposed || !form || form.status === 'sending' || form.status === 'sent') return
      const reason = normalizePlainText(form.reason, { max: TEXT_LIMIT, required: true, label: 'The reason' })
      if (reason.error) { emit({ report: { ...form, status: 'invalid', message: reason.error } }); return }
      const slot = reportKey(form.reviewId)
      const fingerprint = JSON.stringify(['report', key, form.reviewId, reason.value])
      let intent = pendingReports.get(slot)
      if (intent && intent.fingerprint !== fingerprint) { emit({ report: { ...form, status: 'invalid', message: 'An earlier report could not be confirmed. Retry it unchanged first.' } }); return }
      if (!intent) intent = { kind: 'report', key: newId(), fingerprint, reviewId: form.reviewId, reason: reason.value, rawReason: form.reason, sent: false }
      const op = begin()
      pendingReports.set(slot, intent)
      emit({ report: { ...form, status: 'sending', message: '' } })
      const outcome = await sendCommand(op, intent, { action: RATINGS_COMMAND_ACTIONS.report, target, reviewId: intent.reviewId, reason: intent.reason })
      if (outcome.kind === 'stale' || !live(op)) return
      const ambiguous = () => emit({ report: { reviewId: intent.reviewId, reason: intent.rawReason, status: 'ambiguous', message: AMBIGUOUS.report } })
      if (outcome.kind === 'unsent') {
        if (!intent.sent) pendingReports.delete(slot)
        if (intent.sent) ambiguous(); else emit({ report: { reviewId: intent.reviewId, reason: intent.rawReason, status: 'error', message: `${messageOf(outcome.error)} Nothing was sent.` } })
        return
      }
      if (outcome.kind === 'failed') {
        if (classifyServiceError(outcome.error) === 'ambiguous') { ambiguous(); return }
        pendingReports.delete(slot)
        emit({ report: { reviewId: intent.reviewId, reason: intent.rawReason, status: 'error', message: `${messageOf(outcome.error)} Your reason is kept.` } })
        return
      }
      try { parseReportAck(outcome.raw) } catch { ambiguous(); return }
      pendingReports.delete(slot)
      emit({ report: { reviewId: intent.reviewId, reason: '', status: 'sent', message: '' }, reported: [...s.reported, intent.reviewId] })
    }

    const controller = {
      getState: snapshot,
      subscribe(listener: (value: Readonly<RatingView>) => void) { listeners.add(listener); listener(snapshot()); return () => { listeners.delete(listener) } },
      reload: () => load(),
      // Re-reads mine, the summary and the review list. After a failed load this restarts the load.
      refresh: () => (s.status === 'ready' ? refreshState({ conflict: s.write?.status === 'conflict' }) : load()),
      loadMore: () => loadReviews({ append: true }),
      reloadReviews: () => loadReviews(),
      setScore, setReview, startEdit, cancelEdit, save, remove, retry,
      startReport, setReportReason, cancelReport, submitReport,
      rescope() { if (disposed) return; mineSeq++; reviewSeq++; void load() },
      dispose() { disposed = true; listeners.clear(); controllers.delete(controller) },
    }
    controllers.add(controller)
    void load()
    return controller
  }

  function dispose() {
    if (stopWatching) stopWatching()
    stopWatching = null; abort.abort(staleError()); abort = new AbortController(); epoch++
    queued.clear(); inflight.clear(); entries.clear(); pendingWrites.clear(); pendingReports.clear(); controllers.clear()
  }

  return Object.freeze({ isAvailable, subscribeSummary, refreshSummary, loadSummary, openRating, dispose })
}

export const ratings = createRatingsService()
