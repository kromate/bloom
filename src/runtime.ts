import { errorName, errorStatus, isRecord, type RuntimePrincipal, type RuntimeSession, type StoredRecord, type UnknownRecord } from './domain.js'

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '::1'])
export const isLive = !LOCAL_HOSTS.has(window.location.hostname)

export function readableError(error: unknown): string { return error instanceof Error && error.message ? error.message : 'This request did not finish. Try again.' }

// Bloom was updated with permissions this learner's install hasn't approved yet: the install predates a release that
// asked for them, or a staged rollout held it back, while this host serves the newest code. Retrying or reloading can't
// fix that. Signing in again approves the current release on the same install, so saved learning stays as it is.
const NEEDS_APPROVAL_CODES = new Set(['PLATFORM_OPERATION_SCOPE_DENIED', 'APP_INSTALL_REVIEW_REQUIRED'])
/** The shell listens for this and offers "Sign in again" on every screen, not only where the refusal surfaced. */
export const NEEDS_APPROVAL_EVENT = 'bloom:needs-approval'
export const NEEDS_APPROVAL_MESSAGE = 'Bloom was updated. Sign in again to carry on.'
function platformCode(error: unknown): string {
  if (!isRecord(error)) return ''
  const code = error.code ?? (isRecord(error.details) ? error.details.code : undefined)
  return typeof code === 'string' ? code : ''
}
export function needsApproval(error: unknown): boolean { return NEEDS_APPROVAL_CODES.has(platformCode(error)) }
/** Keeps the platform's code, status and details, so callers that classify failures still see a 403 refusal. */
export class NeedsApprovalError extends Error {
  readonly code: string
  readonly status: number
  readonly details: unknown
  constructor(cause: unknown) {
    super(NEEDS_APPROVAL_MESSAGE, { cause })
    this.name = 'NeedsApprovalError'; this.code = platformCode(cause); this.status = errorStatus(cause); this.details = isRecord(cause) ? cause.details : undefined
  }
}
export function announceNeedsApproval(): void {
  try { window.dispatchEvent(new CustomEvent(NEEDS_APPROVAL_EVENT)) } catch { /* no DOM events here */ }
}
function approvalAware(error: unknown): unknown {
  if (!needsApproval(error)) return error
  announceNeedsApproval()
  return error instanceof NeedsApprovalError ? error : new NeedsApprovalError(error)
}
function abortReason(signal?: AbortSignal): Error { return signal?.reason instanceof Error ? signal.reason : new DOMException('The request was canceled', 'AbortError') }
function throwIfAborted(signal?: AbortSignal): void { if (signal?.aborted) throw abortReason(signal) }

export function withTimeout<T>(promise: Promise<T>, timeoutMs = 12000, message = 'Bloom took too long to answer. Retry when your connection is stable.', externalSignal?: AbortSignal): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined
  let removeAbort = () => {}
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new DOMException(message, 'TimeoutError')), timeoutMs)
    if (externalSignal) {
      const abort = () => reject(abortReason(externalSignal))
      if (externalSignal.aborted) abort()
      else { externalSignal.addEventListener('abort', abort, { once: true }); removeAbort = () => externalSignal.removeEventListener('abort', abort) }
    }
  })
  return Promise.race([promise, timeout]).finally(() => { if (timer) clearTimeout(timer); removeAbort() })
}

function linkedSignal(externalSignal?: AbortSignal, timeoutMs = 18000) {
  const controller = new AbortController()
  const timeoutError = new DOMException('The request timed out', 'TimeoutError')
  let timedOut = false
  const timer = setTimeout(() => { timedOut = true; controller.abort(timeoutError) }, timeoutMs)
  const abort = () => controller.abort(abortReason(externalSignal))
  if (externalSignal) externalSignal.aborted ? abort() : externalSignal.addEventListener('abort', abort, { once: true })
  return { signal: controller.signal, timeoutError, timedOut: () => timedOut, clear: () => { clearTimeout(timer); externalSignal?.removeEventListener('abort', abort) } }
}

const RETRYABLE_READ_STATUS = new Set([408, 429, 502, 503, 504])
const RETRY_DELAYS_MS = [250, 750] as const
function transientReadFailure(error: unknown): boolean { return errorName(error) === 'TimeoutError' || error instanceof TypeError || error instanceof SyntaxError || RETRYABLE_READ_STATUS.has(errorStatus(error)) }
function waitForRetry(delayMs: number, signal?: AbortSignal): Promise<void> {
  throwIfAborted(signal)
  return new Promise((resolve, reject) => {
    const timer = setTimeout(done, delayMs)
    function done() { signal?.removeEventListener('abort', canceled); resolve() }
    function canceled() { clearTimeout(timer); signal?.removeEventListener('abort', canceled); reject(abortReason(signal)) }
    signal?.addEventListener('abort', canceled, { once: true })
  })
}

interface RetryDetail { attempt: number; delayMs: number; error: unknown }
interface RetryOptions { signal?: AbortSignal; deadlineAt?: number; onRetry?: (detail: RetryDetail) => void }
async function retryTransientRead<T>(task: (attempt: number, remainingMs?: number) => Promise<T>, { signal, deadlineAt, onRetry }: RetryOptions = {}): Promise<T> {
  let lastError: unknown
  for (let attempt = 1; attempt <= RETRY_DELAYS_MS.length + 1; attempt++) {
    throwIfAborted(signal)
    try { return await task(attempt, deadlineAt ? Math.max(1, deadlineAt - Date.now()) : undefined) }
    catch (error) {
      throwIfAborted(signal); lastError = error
      const delayMs = RETRY_DELAYS_MS[attempt - 1]
      if (!delayMs || !transientReadFailure(error) || (deadlineAt !== undefined && Date.now() + delayMs >= deadlineAt)) throw error
      onRetry?.({ attempt, delayMs, error }); await waitForRetry(delayMs, signal)
    }
  }
  throw lastError
}

function principal(value: unknown): RuntimePrincipal | null {
  if (!isRecord(value) || typeof value.id !== 'string' || !value.id) return null
  return value as RuntimePrincipal
}

export interface SessionOptions { signal?: AbortSignal; onRetry?: (detail: RetryDetail) => void }
export async function requireSession(options: SessionOptions = {}): Promise<RuntimeSession> {
  const { signal } = options
  const deadlineAt = Date.now() + 40000
  return retryTransientRead(async (_attempt, remainingMs) => {
    throwIfAborted(signal)
    const auth = window.GoalmaticAuth, app = window.GoalmaticApp
    if (!auth?.getUser || !app?.execute || auth.config?.installationAuth !== true) throw new Error('You need to sign in to use Bloom. Sign in, then retry.')
    const timeoutMs = Math.min(12000, remainingMs || 12000)
    const user = principal(await withTimeout(auth.getUser(), timeoutMs, 'Bloom took too long to answer. Retry when your connection is stable.', signal))
    throwIfAborted(signal)
    if (!user) throw new Error('Your session has ended. Sign in again to continue.')
    const account = principal(await withTimeout(app.getAccount?.() ?? Promise.resolve(null), Math.min(12000, Math.max(1, deadlineAt - Date.now())), 'Bloom took too long to answer. Retry when your connection is stable.', signal))
    throwIfAborted(signal)
    if (!account) throw new Error('Bloom could not confirm your account. Reload the page, or sign in again.')
    return { user, account }
  }, { signal, deadlineAt, onRetry: options.onRetry }).catch((error: unknown) => { throw approvalAware(error) })
}

export interface ExecuteOptions extends Record<string, unknown> { capabilityId?: string; idempotencyKey?: string; signal?: AbortSignal; timeoutMs?: number }
export async function execute<T = unknown>(operationId: string, input: unknown, options: ExecuteOptions = {}): Promise<T> {
  const app = window.GoalmaticApp
  if (!app?.execute) throw new Error('You need to sign in to use Bloom. Sign in, then retry.')
  const linked = linkedSignal(options.signal, options.timeoutMs)
  try { return await app.execute(operationId, input, { ...options, signal: linked.signal }) as T }
  catch (error) { if (linked.timedOut() && errorName(error) === 'AbortError') throw linked.timeoutError; throw approvalAware(error) }
  finally { linked.clear() }
}

export async function credits(): Promise<unknown> { await requireSession(); return execute('billing.credits-status', {}, { capabilityId: 'billing-credits-status' }) }
export interface AppChatOptions { clientRequestId?: string; conversationId?: string; expectedRevision?: number; idempotencyKey?: string; signal?: AbortSignal }
export async function appChat(message: string, options: AppChatOptions = {}): Promise<unknown> {
  await requireSession()
  if (String(message).length > 12000) throw new Error('This request is too long. Shorten the note excerpt or reference list and try again.')
  return execute('agents.app-chat', { logicalAgentId: 'tutor', message: String(message), clientRequestId: options.clientRequestId, conversationId: options.conversationId, expectedRevision: options.expectedRevision }, { capabilityId: 'agents-app-chat', idempotencyKey: options.idempotencyKey, signal: options.signal, timeoutMs: 90000 })
}
export interface WebSearchInput { query: string; numResults?: number }
export async function webSearch(input: WebSearchInput, options: Pick<ExecuteOptions, 'idempotencyKey' | 'signal'> = {}): Promise<unknown> {
  await requireSession(); const query = String(input?.query || '').trim()
  if (!query || query.length > 1000) throw new Error('Search needs a question or topic of 1–1,000 characters.')
  const numResults = Math.min(10, Math.max(1, Math.floor(Number(input.numResults) || 5)))
  return execute('tools.web-search', { query, numResults }, { capabilityId: 'tools-web-search', idempotencyKey: options.idempotencyKey, signal: options.signal, timeoutMs: 30000 })
}
export async function websiteEvidence(url: string, options: Pick<ExecuteOptions, 'idempotencyKey' | 'signal'> = {}): Promise<unknown> { await requireSession(); return execute('tools.website-evidence', { url: String(url), purpose: 'facts' }, { capabilityId: 'tools-website-evidence', idempotencyKey: options.idempotencyKey, signal: options.signal, timeoutMs: 45000 }) }

interface ListOptions { deadlineAt?: number; onRetry?: (detail: RetryDetail & { tableId?: string; page?: number }) => void }
async function listRecords(tableId: string, signal?: AbortSignal, { deadlineAt, onRetry }: ListOptions = {}): Promise<StoredRecord[]> {
  const records: StoredRecord[] = []; const seenCursors = new Set<string>(); const seenIds = new Set<string>(); let cursor: string | undefined
  for (let page = 0; page < 100; page++) {
    throwIfAborted(signal)
    const raw = await retryTransientRead((_attempt, remainingMs) => execute('tables.records-list', { tableId, query: { limit: 100, ...(cursor ? { cursor } : {}) } }, { capabilityId: tableId === 'courses' ? 'tables' : tableId, signal, timeoutMs: Math.min(18000, remainingMs || 18000) }), { signal, deadlineAt, onRetry: detail => onRetry?.({ ...detail, tableId, page }) })
    throwIfAborted(signal)
    if (!isRecord(raw)) throw new Error('Bloom could not confirm a complete library. Retry before making changes.')
    const hasMore = raw.hasMore ?? raw.has_more, nextCursor = raw.nextCursor ?? raw.next_cursor
    if (!Array.isArray(raw.records) || typeof hasMore !== 'boolean' || raw.records.length > 100 || (raw.complete === false && !hasMore)) throw new Error('Bloom could not confirm a complete library. Retry before making changes.')
    for (const candidate of raw.records) {
      if (!isRecord(candidate) || typeof candidate.id !== 'string' || !candidate.id || seenIds.has(candidate.id)) throw new Error('The library changed while loading. Retry to get a consistent copy.')
      seenIds.add(candidate.id); records.push(candidate as StoredRecord)
    }
    if (!hasMore) return records
    if (typeof nextCursor !== 'string' || !nextCursor || seenCursors.has(nextCursor)) throw new Error('Bloom could not continue loading the library. Your saved data has not changed.')
    seenCursors.add(nextCursor); cursor = nextCursor
  }
  throw new Error('This library exceeds the current 10,000-record loading limit. Your saved data is intact; contact support to load it safely.')
}
export async function listCourses(signal?: AbortSignal, options: Pick<ListOptions, 'onRetry'> = {}): Promise<{ courses: StoredRecord[]; notes: StoredRecord[]; attempts: StoredRecord[] }> {
  const deadlineAt = Date.now() + 60000
  const [courses, notes, attempts] = await Promise.all([
    listRecords('courses', signal, { deadlineAt, onRetry: options.onRetry }),
    listRecords('notes', signal, { deadlineAt, onRetry: options.onRetry }),
    listRecords('attempts', signal, { deadlineAt, onRetry: options.onRetry }),
  ])
  return { courses, notes, attempts }
}

function confirmedRecord(raw: unknown, message: string): StoredRecord {
  const candidate = isRecord(raw) && isRecord(raw.record) ? raw.record : raw
  if (!isRecord(candidate) || typeof candidate.id !== 'string' || !candidate.id) throw new Error(message)
  return candidate as StoredRecord
}
export async function createLearningRecord(kind: 'notes' | 'attempts', courseId: string, document: { id: string; createdAt?: string; timestamp?: string }, idempotencyKey: string): Promise<StoredRecord> {
  const raw = await execute('tables.record-create', { tableId: kind, data: { course_id: courseId, document: JSON.stringify(document), created_at: document.createdAt || document.timestamp } }, { capabilityId: kind, idempotencyKey })
  return confirmedRecord(raw, 'Bloom could not confirm the saved record. Retry the same action.')
}
export async function createCourseRecord(data: UnknownRecord, idempotencyKey: string): Promise<StoredRecord> { return confirmedRecord(await execute('tables.record-create', { tableId: 'courses', data }, { capabilityId: 'tables', idempotencyKey }), 'Bloom could not confirm the saved course. Retry the same action.') }
export async function updateCourseRecord(recordId: string, data: UnknownRecord, expectedRevision: number | undefined, idempotencyKey: string): Promise<StoredRecord> { return confirmedRecord(await execute('tables.record-update', { tableId: 'courses', recordId, data, expectedRevision }, { capabilityId: 'tables', idempotencyKey }), 'Bloom could not confirm the updated course. Retry the same action.') }
export function listInterestRecords(signal?: AbortSignal): Promise<StoredRecord[]> { return listRecords('interests', signal) }
export async function createInterestsRecord(data: UnknownRecord, idempotencyKey: string): Promise<StoredRecord> { return confirmedRecord(await execute('tables.record-create', { tableId: 'interests', data }, { capabilityId: 'interests', idempotencyKey }), 'Bloom could not confirm the saved interests. Retry the same change.') }
export async function updateInterestsRecord(recordId: string, data: UnknownRecord, expectedRevision: number | undefined, idempotencyKey: string): Promise<StoredRecord> { return confirmedRecord(await execute('tables.record-update', { tableId: 'interests', recordId, data, expectedRevision }, { capabilityId: 'interests', idempotencyKey }), 'Bloom could not confirm the updated interests. Retry the same change.') }
export function parseAgentJson(result: unknown): unknown {
  const response = isRecord(result) ? result.response : ''
  const raw = String(response || '').trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '')
  try { return JSON.parse(raw) as unknown } catch { throw new Error('The tutor returned an invalid draft. Your form is still here; retry when ready.') }
}
