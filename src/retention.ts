import { reactive } from 'vue'
import { execute, isLive, needsApproval, readableError, withTimeout } from './runtime.js'
import { activeIdentitySnapshot as snapshot, readActiveIdentity, subscribeRuntimeIdentity, type RuntimeIdentityState } from './runtimeIdentity.js'
import { isRecord, type RuntimeIdentity, type UnknownRecord } from './domain.js'

export { isLive }

// Study routine: the logical workflow id is resolved to the installed flow by the platform. Bloom never sees or stores a physical flow id.
export const STUDY_FLOW = 'study-reminders'
const ROUTINE_CAPABILITY = 'study-reminders-schedule'
const READ_CAPABILITY = 'collaboration-read'
const COMMAND_CAPABILITY = 'collaboration-command'

// The schedule the installed workflow starts with. A status equal to this while off means the learner has not chosen anything yet.
export const INSTALLED_DEFAULT = { cron: '0 19 * * 1,3,5', timezone: 'Etc/UTC' }
export const DEFAULT_DAYS = [1, 3, 5]
export const DEFAULT_TIME = '19:00'
export const WEEKDAYS = [
  { value: 1, short: 'Mon', long: 'Monday' }, { value: 2, short: 'Tue', long: 'Tuesday' }, { value: 3, short: 'Wed', long: 'Wednesday' },
  { value: 4, short: 'Thu', long: 'Thursday' }, { value: 5, short: 'Fri', long: 'Friday' }, { value: 6, short: 'Sat', long: 'Saturday' },
  { value: 0, short: 'Sun', long: 'Sunday' },
]
const DAY_ORDER = [1, 2, 3, 4, 5, 6, 0]
const DAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export const CHECKIN_LIMIT = 160
export const PAIR_NAME_LIMIT = 60
const SPACE_ID = /^[a-zA-Z0-9_-]{1,200}$/
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type NoticeKind = 'status' | 'warning' | 'error' | 'success'
type Phase = 'loading' | 'preview' | 'ready' | 'error'
type FailureKind = 'rejected' | 'unknown'
type PairAction = 'create' | 'invite' | 'accept' | 'decline' | 'leave' | 'block' | 'close' | 'mute' | 'publish' | 'withdraw'
type PinStatus = 'ready' | 'sending' | 'failed' | 'unknown'

export interface WeeklyCron { kind: 'weekly'; cron: string; days: number[]; time: string }
export interface EmptyCron { kind: 'empty'; cron: '' }
export interface UnsupportedCron { kind: 'unsupported'; cron: string }
export type DecodedCron = WeeklyCron | EmptyCron | UnsupportedCron
export interface RoutineStatus { enabled: boolean; cron: string; timezone: string; decoded: DecodedCron }
export interface RoutineServer extends RoutineStatus { untouched: boolean; checkedAt: number }
export interface RoutineForm { days: number[]; time: string; timezone: string }
export interface RoutineErrors { days?: string; time?: string; timezone?: string }
export interface ValidRoutine { ok: true; errors: RoutineErrors; cron: string; timezone: string; plainText: string }
export interface InvalidRoutine { ok: false; errors: RoutineErrors }
export type RoutineValidation = ValidRoutine | InvalidRoutine
export interface RoutinePin {
  key: string; identityKey: string; enabled: boolean; cron: string; timezone: string; plainText: string
  status: PinStatus; message: string; sent: boolean; rejected: boolean; failure: string
}
export interface RoutineState {
  live: boolean; phase: Phase; error: string; server: RoutineServer | null; pin: RoutinePin | null; busy: string
  notice: string; noticeKind: NoticeKind; errors: RoutineErrors; form: RoutineForm; dirty: boolean; proposal: boolean
  replacing: boolean; discarding: boolean; zoneFallback: boolean; epoch: number; confirmed: number
}

export interface CheckinFields { practised: string; nextStep: string; helpWanted?: string }
export interface ConversationFields { type: 'conversation'; courseTitle: string; catalogId: string; catalogRevision: number; message: string }
export type SharedFields = CheckinFields | ConversationFields
export interface CheckinInput { practised?: unknown; nextStep?: unknown; helpWanted?: unknown }
export interface ConversationInput { courseTitle?: unknown; catalogId?: unknown; catalogRevision?: unknown; message?: unknown; type?: unknown }
export interface CheckinErrors { practised?: string; nextStep?: string; helpWanted?: string }
export type CheckinResult = { ok: true; errors: CheckinErrors; fields: CheckinFields } | { ok: false; errors: CheckinErrors }
export type ConversationResult = { ok: true; fields: ConversationFields } | { ok: false; error: string }
export interface PairFormErrors { name?: string; email?: string }
export interface PairFormResult { ok: boolean; errors: PairFormErrors; name: string; email: string }
export type PairFormAttempt = PairFormResult | { ok: false; errors: PairFormErrors }
export interface PartnerMember { subjectId: string; name: string; status: string }
export interface PartnerPost { id: string; subjectId: string; authorName: string; createdAt: string; fields: SharedFields }
export interface PartnerSpace {
  id: string; revision: number; name: string; capacity: number; ownerSubjectId: string; ownerName: string; status: string
  membership: string; muted: boolean; members: PartnerMember[]; posts: PartnerPost[]
  usage: { posts: number; members: number }; limits: { posts: number; members: number }
}
export interface PairPayload { name?: string; capacity?: 2; email?: string; muted?: boolean; postId?: string; fields?: SharedFields }
export interface PairPin {
  key: string; identityKey: string; action: PairAction; payload: PairPayload; status: PinStatus; message: string; sent: boolean
  spaceId?: string; expectedRevision?: number; label?: string; followUp?: { email: string }; afterCreate?: boolean; setupName?: string
}
interface NewPairPin extends Omit<PairPin, 'key' | 'status' | 'message' | 'sent'> { key?: string; status?: PinStatus; message?: string; sent?: boolean }
export interface PairSetup { spaceId?: string; revision?: number; name?: string; email?: string }
export interface PairDone { action: PairAction; spaceId: string; key: string; publishType: string; n: number }
export interface PartnersState {
  live: boolean; phase: Phase; error: string; refreshError: string; refreshing: boolean; spaces: PartnerSpace[]; complete: boolean
  pin: PairPin | null; setup: PairSetup | null; busy: string; notice: string; noticeKind: NoticeKind; discarding: boolean
  epoch: number; done: PairDone | null
}

interface ScopeState { key: string; userId: string; generation: number }
interface ScopeRunContext { signal: AbortSignal; identity: RuntimeIdentity; check: () => Promise<void>; verify: () => void }
interface ScopeRunOptions { settle?: boolean }
type ScopeListener = (identity: RuntimeIdentity | null, previous: string, reason: string) => void
interface PinStore {
  load(kind: string, key: string): unknown
  save(kind: string, key: string, record: unknown): void
  clear(kind: string, key: string): void
}
interface RuntimeCache { get(key: string): unknown; set(key: string, value: unknown): void; remove(key: string): void }
interface PairReadContext { signal: AbortSignal; check: () => Promise<void> }
interface PairAck { spaceId: string; revision: number }

function property(value: unknown, key: string): unknown { return isRecord(value) ? value[key] : undefined }
function stringProperty(value: unknown, key: string): string { const item = property(value, key); return typeof item === 'string' ? item : '' }
function numberProperty(value: unknown, key: string): number { const item = property(value, key); return typeof item === 'number' ? item : Number.NaN }
function runtimeCache(): RuntimeCache | null {
  const candidate = property(window.GoalmaticApp, 'cache')
  if (!isRecord(candidate) || typeof candidate.get !== 'function' || typeof candidate.set !== 'function' || typeof candidate.remove !== 'function') return null
  const get = candidate.get, set = candidate.set, remove = candidate.remove
  return {
    get: key => { const result: unknown = Reflect.apply(get, candidate, [key]); return result },
    set: (key, value) => { Reflect.apply(set, candidate, [key, value]) },
    remove: key => { Reflect.apply(remove, candidate, [key]) },
  }
}

// ---------------------------------------------------------------------------
// Workspace scope. Everything live goes through scope.run so a response from one workspace can never reach another.

class StaleScopeError extends Error {
  readonly stale = true
  constructor(message = 'Your account changed, so nothing from the previous one is shown.') { super(message); this.name = 'StaleScopeError' }
}
export const isStale = (error: unknown): error is StaleScopeError => property(error, 'stale') === true

// Runtime subscriptions use the same full identity as the synchronous and async helpers: signed-in user plus active account.
function identityOf(context: unknown): RuntimeIdentity | null {
  const userId = stringProperty(property(context, 'user'), 'id')
  const accountId = stringProperty(property(context, 'account'), 'id')
  return userId && accountId ? Object.freeze({ userId, accountId, key: `${accountId}:${userId}` }) : null
}

// `settle` asks the runtime to settle or refresh its authenticated projection before the shared helper compares the
// async session with the synchronous active identity. Core still authorizes every operation server-side.
export async function readIdentity({ settle = false }: ScopeRunOptions = {}): Promise<RuntimeIdentity> {
  if (settle && window.GoalmaticAuth?.getUser) {
    const pending: unknown = Reflect.apply(window.GoalmaticAuth.getUser, window.GoalmaticAuth, [true])
    await withTimeout(Promise.resolve(pending))
  }
  return readActiveIdentity()
}

// Synchronous, run immediately before a command is handed to the SDK: the current full user/account identity must still be the one it was composed under.
function assertCurrent(identity: RuntimeIdentity): void {
  const now = snapshot()
  if (now.blocked || !now.identity || now.identity.key !== identity.key) throw new StaleScopeError()
}

// Unresolved command intents (exact action, target, revision, payload, key) are kept through the SDK cache and, best effort,
// an explicit sessionStorage copy. Both are namespaced by identity. Nothing else is stored: no schedule status, saved/enabled
// flag, pair data or feed. Cache durability varies by runtime; sessionStorage lasts only for this browser tab's session and can
// be unavailable (blocked or sandboxed origins throw), in which case the pin remains wherever the SDK cache supports it.
const PIN_STORAGE_PREFIX = 'bloom:retention:pin:v1:'
function sessionBox() { try { return window.sessionStorage || null } catch { return null } }

function pinStore(): PinStore {
  const cache = runtimeCache
  const id = (kind: string, key: string): string => `${kind}:${key}`
  const remember = (name: string, record: unknown): void => { try { cache()?.set(`retention:${name}`, record) } catch { /* memory cache unavailable */ } }
  return {
    load(kind: string, key: string): unknown {
      if (!key) return null
      const name = id(kind, key)
      try { const hit = cache()?.get(`retention:${name}`); if (isRecord(hit) && hit.identityKey === key) return hit } catch { /* fall through to the session copy */ }
      try {
        const raw = sessionBox()?.getItem(PIN_STORAGE_PREFIX + name)
        const parsed: unknown = raw ? JSON.parse(raw) : null
        if (isRecord(parsed) && parsed.identityKey === key) { remember(name, parsed); return parsed }
      } catch { /* unreadable or blocked storage: treat as no saved request */ }
      return null
    },
    save(kind: string, key: string, record: unknown): void {
      if (!key) return
      const name = id(kind, key)
      let copy: unknown
      try { copy = JSON.parse(JSON.stringify(record)) } catch { return }
      remember(name, copy)
      try { sessionBox()?.setItem(PIN_STORAGE_PREFIX + name, JSON.stringify(copy)) } catch { /* the request stays pinned in memory */ }
    },
    clear(kind: string, key: string): void {
      if (!key) return
      const name = id(kind, key)
      try { cache()?.remove(`retention:${name}`) } catch { /* nothing else to clear */ }
      try { sessionBox()?.removeItem(PIN_STORAGE_PREFIX + name) } catch { /* nothing else to clear */ }
    },
  }
}

export function createScope() {
  const state = reactive<ScopeState>({ key: '', userId: '', generation: 0 })
  const listeners = new Set<ScopeListener>()
  const pins = pinStore()
  let controller = new AbortController()
  let disposed = false
  let bound = false
  let stopWatching: (() => void) | null = null

  function reset(identity: RuntimeIdentity | null, reason = ''): void {
    const previous = state.key
    controller.abort(new StaleScopeError())
    controller = new AbortController()
    state.generation++; state.key = identity?.key || ''; state.userId = identity?.userId || ''
    for (const listener of [...listeners]) listener(identity || null, previous, reason)
  }
  async function open(settle: boolean): Promise<RuntimeIdentity> {
    const identity = await readIdentity({ settle })
    if (disposed) throw new StaleScopeError()
    if (identity.key !== state.key) {
      // The first binding is not a workspace change: nothing was shown yet, so listeners are not told.
      if (bound) reset(identity)
      else { state.key = identity.key; state.userId = identity.userId; state.generation++ }
    }
    bound = true
    return identity
  }
  // Checked after every await that can return scoped data: same generation, same signed-in user, same active account.
  async function fence(generation: number, identity: RuntimeIdentity): Promise<void> {
    if (disposed || generation !== state.generation) throw new StaleScopeError()
    let current
    try { current = await readIdentity() }
    catch (error) { if (disposed || generation !== state.generation) throw new StaleScopeError(); throw error }
    if (disposed || generation !== state.generation) throw new StaleScopeError()
    if (current.key !== identity.key) { reset(current); throw new StaleScopeError() }
  }
  async function run<T>(task: (context: ScopeRunContext) => Promise<T> | T, { settle = false }: ScopeRunOptions = {}): Promise<T> {
    const identity = await open(settle)
    const generation = state.generation
    const signal = controller.signal
    // `verify` is synchronous so it can sit directly before a dispatch with no await in between.
    const verify = () => { if (disposed || generation !== state.generation) throw new StaleScopeError(); assertCurrent(identity) }
    let result: T
    try { result = await task({ signal, identity, check: () => fence(generation, identity), verify }) }
    catch (error) { if (disposed || generation !== state.generation) throw new StaleScopeError(); throw error }
    await fence(generation, identity)
    return result
  }
  // The current SDK reports full runtime states. installed-app-runtime-v2 reports the same completed auth changes through
  // GoalmaticAuth.onAuthChange; its callback user contains the active account and its getters have already been updated.
  function onRuntimeState(runtime: RuntimeIdentityState): void {
    if (disposed || !bound) return
    const status = runtime?.status
    if (status === 'ready') {
      const next = identityOf(runtime.context)
      if ((next?.key || '') !== state.key) reset(next)
    } else if (status === 'signed-out' || status === 'switching-workspace' || status === 'destroyed') {
      if (state.key) reset(null, status)
    } else if (status === 'error' && !identityOf(window.GoalmaticApp?.context)) {
      if (state.key) reset(null, 'signed-out')
    }
    // bootstrapping, authorizing, refreshing and error: ignored while an identity is active
  }
  if (isLive) {
    try { stopWatching = subscribeRuntimeIdentity(runtime => { try { onRuntimeState(runtime) } catch { /* never throw into the SDK's listener loop */ } }) }
    catch { stopWatching = null }
  }
  return {
    state, run, pins,
    watch(listener: ScopeListener) { listeners.add(listener); return () => listeners.delete(listener) },
    dispose() { disposed = true; controller.abort(new StaleScopeError()); try { stopWatching?.() } catch { /* already stopped */ } listeners.clear() },
  }
}

// ---------------------------------------------------------------------------
// Errors

const codeOf = (error: unknown): string => String(property(error, 'code') || '')

export function friendlyError(error: unknown, area: 'routine' | 'pairs'): string {
  if (isStale(error)) return ''
  const code = codeOf(error)
  const message = readableError(error)
  // Bloom was updated with permissions this install hasn't approved: signing in again fixes it, waiting does not.
  if (needsApproval(error)) return area === 'routine'
    ? 'Bloom was updated. Sign in again to set study reminders.'
    : 'Bloom was updated. Sign in again to use Friends.'
  const denied = ['PLATFORM_OPERATION_SCOPE_DENIED', 'APP_RESOURCE_BINDING_REQUIRED', 'APP_RESOURCE_BINDING_DENIED'].includes(code) || /not authorized for this operation|not an installation binding/i.test(message)
  if (denied) return area === 'routine'
    ? 'Study reminders aren’t switched on for your Bloom account yet. Please try again later.'
    : 'Friends aren’t switched on for your Bloom account yet. Please try again later.'
  if (code === 'APP_WORKFLOW_NOT_FOUND' || /installed App workflow is unavailable/i.test(message)) return 'Study reminders aren’t available for your Bloom account yet. Please try again later.'
  if (['PERSONAL_INSTALLATION_REQUIRED', 'PERSONAL_OWNER_REQUIRED', 'PERSONAL_INSTALLATION_CHANGED'].includes(code)) return 'Friends work only when you’re signed in to your own Bloom account. Sign in again and try once more.'
  if (['COLLABORATION_POST_LIMIT', 'COLLABORATION_SPACE_FULL'].includes(code)) return 'This pair is full. Nothing was removed. Start a new pair to keep sharing.'
  const name = stringProperty(error, 'name')
  if (name === 'TimeoutError' || name === 'AbortError') return 'Bloom took too long to respond.'
  return message
}

// A request that may have reached the server (timeout, dropped connection, 5xx, 408/429) is ambiguous. Plain 4xx answers are definite rejections.
export function classifyFailure(error: unknown): FailureKind {
  const status = Number(property(error, 'status'))
  return Number.isInteger(status) && status >= 400 && status < 500 && status !== 408 && status !== 429 ? 'rejected' : 'unknown'
}
const isRevisionConflict = (error: unknown): boolean => codeOf(error) === 'COLLABORATION_REVISION_CONFLICT' || (Number(property(error, 'status')) === 409 && /space changed/i.test(readableError(error)))
const isAccessEnded = (error: unknown): boolean => codeOf(error) === 'COLLABORATION_ACCESS_ENDED' || (Number(property(error, 'status')) === 403 && /no longer available/i.test(readableError(error)))

// ---------------------------------------------------------------------------
// Study routine helpers

export function isValidTimezone(zone: unknown): zone is string {
  if (typeof zone !== 'string' || zone.length > 100 || !/^[A-Za-z][A-Za-z0-9_+-]*(?:\/[A-Za-z0-9_+-]+){0,2}$/.test(zone)) return false
  try { new Intl.DateTimeFormat('en-US', { timeZone: zone }); return true } catch { return false }
}

export function browserZone(): { zone: string; fallback: boolean } {
  try { const zone = Intl.DateTimeFormat().resolvedOptions().timeZone; if (isValidTimezone(zone)) return { zone, fallback: false } } catch { /* fall through to UTC */ }
  return { zone: 'Etc/UTC', fallback: true }
}

export function zoneChoices(): string[] {
  try { return typeof Intl.supportedValuesOf === 'function' ? [...new Set(['Etc/UTC', ...Intl.supportedValuesOf('timeZone')])] : ['Etc/UTC'] } catch { return ['Etc/UTC'] }
}

export const describeZone = (zone: string): string => zone === 'Etc/UTC' || zone === 'UTC' ? 'UTC' : zone
export function describeWeekly(days: number[], time: string): string {
  const chosen = DAY_ORDER.filter(day => days.includes(day))
  return `${chosen.length === 7 ? 'Every day' : chosen.map(day => DAY_SHORT[day] || '').join(', ')} at ${time}`
}
const normalizeCron = (cron: unknown): string => String(cron || '').trim().split(/\s+/).join(' ')

// Only plain weekly forms are understood: "M H * * days" where days is *, a list, or ascending ranges (0 or 7 = Sunday).
export function decodeCron(cron: unknown): DecodedCron {
  const text = normalizeCron(cron)
  if (!text) return { kind: 'empty', cron: '' }
  const unsupported: UnsupportedCron = { kind: 'unsupported', cron: text }
  const parts = text.split(' ')
  if (parts.length !== 5) return unsupported
  const minute = parts[0] || '', hour = parts[1] || '', dayOfMonth = parts[2] || '', month = parts[3] || '', dayOfWeek = parts[4] || ''
  if (!/^\d{1,2}$/.test(minute) || !/^\d{1,2}$/.test(hour) || Number(minute) > 59 || Number(hour) > 23 || dayOfMonth !== '*' || month !== '*') return unsupported
  const days = new Set<number>()
  if (dayOfWeek === '*') for (let day = 0; day < 7; day++) days.add(day)
  else for (const token of dayOfWeek.split(',')) {
    const match = /^([0-7])(?:-([0-7]))?$/.exec(token)
    if (!match) return unsupported
    const from = Number(match[1]); const to = match[2] === undefined ? from : Number(match[2])
    if (to < from) return unsupported
    for (let day = from; day <= to; day++) days.add(day % 7)
  }
  return { kind: 'weekly', cron: text, days: [...days].sort((a, b) => a - b), time: `${hour.padStart(2, '0')}:${minute.padStart(2, '0')}` }
}

export function validateRoutine({ days, time, timezone }: RoutineForm): RoutineValidation {
  const errors: RoutineErrors = {}
  const list = [...new Set((Array.isArray(days) ? days : []).map(Number))].filter(day => Number.isInteger(day) && day >= 0 && day <= 6).sort((a, b) => a - b)
  if (!list.length) errors.days = 'Choose at least one day.'
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(String(time || ''))
  if (!match) errors.time = 'Enter a time such as 19:00.'
  const zone = String(timezone || '').trim()
  if (!isValidTimezone(zone)) errors.timezone = 'Enter a timezone name such as Africa/Lagos, or Etc/UTC.'
  if (Object.keys(errors).length) return { ok: false, errors }
  const minute = match?.[2], hour = match?.[1]
  if (minute === undefined || hour === undefined) return { ok: false, errors: { ...errors, time: errors.time || 'Enter a time such as 19:00.' } }
  return { ok: true, errors, cron: `${Number(minute)} ${Number(hour)} * * ${list.join(',')}`, timezone: zone, plainText: `${describeWeekly(list, time)} (${describeZone(zone)})` }
}

function parseStatus(result: unknown): RoutineStatus {
  if (!isRecord(result) || typeof result.enabled !== 'boolean' || typeof result.cron !== 'string' || typeof result.timezone !== 'string') {
    throw new Error('Bloom could not read your reminder status. Nothing was changed.')
  }
  return { enabled: result.enabled, cron: normalizeCron(result.cron), timezone: result.timezone, decoded: decodeCron(result.cron) }
}

export function readStudyStatus({ signal }: { signal?: AbortSignal }): Promise<RoutineStatus> {
  return execute('workflows.schedule-status', { flowId: STUDY_FLOW }, { capabilityId: ROUTINE_CAPABILITY, signal, timeoutMs: 20000 }).then(parseStatus)
}

// How a status reads to the learner; only the weekly forms Bloom understands are described in words.
export function describeStatus(status: RoutineStatus): string {
  if (status.decoded?.kind === 'weekly') return `${describeWeekly(status.decoded.days, status.decoded.time)} (${describeZone(status.timezone)})`
  return `${status.cron} (${describeZone(status.timezone)})`
}

// The only thing kept for an unresolved schedule request is its exact intent and key.
const routineRecord = (pin: RoutinePin): UnknownRecord => ({ key: pin.key, identityKey: pin.identityKey, enabled: pin.enabled, cron: pin.cron, timezone: pin.timezone, plainText: pin.plainText || '' })

function readRoutinePin(raw: unknown, key: string): RoutinePin | null {
  if (!isRecord(raw)) return null
  if (raw.identityKey !== key || typeof raw.key !== 'string' || !raw.key || typeof raw.enabled !== 'boolean'
    || typeof raw.cron !== 'string' || normalizeCron(raw.cron).split(' ').length !== 5 || raw.cron.length > 100 || typeof raw.timezone !== 'string' || !raw.timezone || raw.timezone.length > 100) return null
  // A saved request was necessarily sent once, so it can never be treated as "nothing happened".
  return { key: raw.key, identityKey: key, enabled: raw.enabled, cron: raw.cron, timezone: raw.timezone, plainText: typeof raw.plainText === 'string' ? raw.plainText.slice(0, 200) : '', status: 'unknown', message: 'A change you started earlier was never confirmed.', sent: true, rejected: false, failure: '' }
}

// ---------------------------------------------------------------------------
// Study routine controller

export function createRoutineController() {
  const scope = createScope()
  const zone = browserZone()
  const proposal = (): RoutineForm => ({ days: [...DEFAULT_DAYS], time: DEFAULT_TIME, timezone: zone.zone })
  const state = reactive<RoutineState>({
    live: isLive, phase: isLive ? 'loading' : 'preview', error: '', server: null, pin: null, busy: '', notice: '', noticeKind: 'status',
    errors: {}, form: proposal(), dirty: false, proposal: true, replacing: false, discarding: false, zoneFallback: zone.fallback, epoch: 0, confirmed: 0,
  })
  let loadSeq = 0
  let opSeq = 0
  const begin = (label: string): number => { state.busy = label; return ++opSeq }
  const end = (token: number): void => { if (token === opSeq) state.busy = '' }
  const say = (notice: string, kind: NoticeKind = 'status'): void => { state.notice = notice; state.noticeKind = kind }

  function applyServer(status: RoutineStatus, resetForm: boolean): void {
    // Reminders off with the schedule the workflow was installed with means the learner has not chosen anything yet.
    const untouched = !status.enabled && (!status.cron || (status.cron === INSTALLED_DEFAULT.cron && status.timezone === INSTALLED_DEFAULT.timezone))
    state.server = { ...status, untouched, checkedAt: Date.now() }
    if (!resetForm) return
    if (status.decoded.kind === 'weekly' && !untouched) { state.form = { days: [...status.decoded.days], time: status.decoded.time, timezone: status.timezone }; state.proposal = false }
    else { state.form = proposal(); state.proposal = true }
    state.dirty = false; state.errors = {}; state.replacing = false
  }

  async function load() {
    if (!isLive) return
    const seq = ++loadSeq
    state.phase = 'loading'; state.error = ''
    try {
      const status = await scope.run(({ signal }) => readStudyStatus({ signal }))
      if (seq !== loadSeq) return
      applyServer(status, !state.dirty)
      if (!state.pin) {
        const key = scope.state.key
        const pin = readRoutinePin(scope.pins.load('routine', key), key)
        if (pin) { state.pin = pin; say('A change from earlier is still unconfirmed. Check it or retry the same request before changing anything else.', 'warning') }
      }
      state.phase = 'ready'
    } catch (error) {
      if (isStale(error) || seq !== loadSeq) return
      state.phase = 'error'; state.error = friendlyError(error, 'routine')
    }
  }

  scope.watch((identity, _previous, reason) => {
    loadSeq++; opSeq++
    Object.assign(state, { server: null, pin: null, busy: '', notice: '', noticeKind: 'status', errors: {}, form: proposal(), dirty: false, proposal: true, replacing: false, discarding: false, error: '' })
    state.epoch++
    if (identity) { state.phase = 'loading'; queueMicrotask(load) }
    else { state.phase = 'error'; state.error = reason === 'switching-workspace' ? 'Bloom is reloading your account. Your reminders will be checked again when it finishes.' : 'You’ve been signed out. Sign in to Bloom to continue.' }
  })

  const matches = (status: RoutineStatus, pin: RoutinePin): boolean => status.enabled === pin.enabled && status.cron === normalizeCron(pin.cron) && status.timezone === pin.timezone

  // Read-back is the only thing that can present a schedule as confirmed.
  async function confirm(pin: RoutinePin): Promise<void> {
    const token = begin('checking')
    try {
      const status = await scope.run(({ signal }) => readStudyStatus({ signal }))
      if (matches(status, pin)) {
        state.pin = null; state.discarding = false; scope.pins.clear('routine', pin.identityKey)
        applyServer(status, true)
        state.confirmed++
        say(status.enabled
          ? `Reminders are on: ${describeStatus(status)}.`
          : 'Study reminders are paused. Your schedule is kept, so you can turn them back on.', 'success')
      } else {
        applyServer(status, false)
        pin.status = 'unknown'
        pin.message = `${pin.failure ? `${pin.failure} ` : ''}Bloom currently has reminders ${status.enabled ? 'on' : 'off'} (${describeStatus(status)}), which is not what this request asked for. Nothing here is confirmed.`
        scope.pins.save('routine', pin.identityKey, routineRecord(pin))
        say(pin.rejected
          ? 'The request was rejected, but the schedule may have changed first. Bloom checked what is saved now (shown above). Check it again, retry the same request, or discard it.'
          : 'Your request is not confirmed. Check it again, retry the same request, or discard it.', 'warning')
      }
    } catch (error) {
      if (isStale(error)) return
      pin.status = 'unknown'; pin.message = `${pin.failure ? `${pin.failure} ` : ''}Bloom could not read the schedule back to confirm it. ${friendlyError(error, 'routine')}`
      scope.pins.save('routine', pin.identityKey, routineRecord(pin))
      say('Your request is not confirmed. Nothing is shown as saved or paused until Bloom confirms it.', 'warning')
    } finally { end(token) }
  }

  async function send(): Promise<void> {
    const pin = state.pin
    if (!pin || state.busy) return
    const token = begin(pin.enabled ? 'saving' : 'pausing')
    say('')
    let dispatched = false
    try {
      await scope.run(async ({ signal, identity, check, verify }) => {
        // The request was composed under one user and account. It is sent only under that same identity and is never restamped.
        if (!pin.identityKey || pin.identityKey !== identity.key) throw new StaleScopeError()
        verify()
        pin.status = 'sending'; pin.message = ''; pin.failure = ''; pin.rejected = false
        scope.pins.save('routine', pin.identityKey, routineRecord(pin))
        dispatched = true; pin.sent = true
        const ack = await execute('workflows.schedule-configure', {
          flowId: STUDY_FLOW, cron: pin.cron, timezone: pin.timezone, enabled: pin.enabled, ...(pin.plainText ? { plainText: pin.plainText } : {}),
        }, { capabilityId: ROUTINE_CAPABILITY, idempotencyKey: pin.key, signal, timeoutMs: 30000 })
        await check()
        if (!isRecord(ack) || ack.enabled !== pin.enabled) throw new Error('Bloom did not get a recognisable answer.')
      }, { settle: true })
    } catch (error) {
      end(token)
      if (isStale(error)) return
      if (!dispatched) {
        // Nothing left this browser during this attempt.
        if (pin.sent) {
          pin.status = 'unknown'; pin.failure = ''
          pin.message = `${friendlyError(error, 'routine')} Bloom did not send this retry. Your earlier request is still unconfirmed.`
          scope.pins.save('routine', pin.identityKey, routineRecord(pin))
          say('Not sent. Your earlier request is still kept, unconfirmed. Check the status, or retry the exact same request.', 'warning')
        } else {
          state.pin = null; scope.pins.clear('routine', pin.identityKey)
          say(`${friendlyError(error, 'routine')} Nothing was sent, so nothing was changed.`, 'error')
        }
        return
      }
      // Dispatched. Core deactivates and rewrites the schedule before it activates it, so even a 4xx or 409 can leave the
      // schedule changed. Nothing is claimed until the status has been read back.
      pin.status = 'unknown'; pin.rejected = classifyFailure(error) === 'rejected'
      pin.failure = pin.rejected ? `Bloom answered: ${friendlyError(error, 'routine')}` : `${friendlyError(error, 'routine')} This request may or may not have been applied.`
      pin.message = pin.failure
      scope.pins.save('routine', pin.identityKey, routineRecord(pin))
      await confirm(pin)
      return
    }
    end(token)
    await confirm(pin)
  }

  function submit(request: Pick<RoutinePin, 'enabled' | 'cron' | 'timezone' | 'plainText'>): Promise<void> | undefined {
    if (state.phase !== 'ready' || state.busy || !state.server) return
    if (state.pin) { say('Finish or discard the unconfirmed request first.', 'warning'); return }
    state.pin = { key: crypto.randomUUID(), identityKey: scope.state.key, status: 'ready', message: '', sent: false, rejected: false, failure: '', ...request }
    return send()
  }

  return {
    state,
    start() { return load() },
    dispose() { loadSeq++; opSeq++; scope.dispose() },
    reload: load,
    touch() { state.dirty = true; state.errors = {} },
    startReplace() { state.replacing = true; state.form = proposal(); state.proposal = true; state.dirty = true },
    // Closes an edit without sending anything: the form returns to what Goalmatic last reported (or the visible proposal).
    cancelEdit() {
      if (state.busy || state.pin || !state.server) return
      applyServer(state.server, true); say('')
    },
    save() {
      say('')
      const checked = validateRoutine(state.form)
      state.errors = checked.errors
      if (!checked.ok) { say('Fix the highlighted details before turning reminders on.', 'error'); return }
      if (state.server?.decoded.kind === 'unsupported' && !state.replacing) { say('Choose “Replace this schedule” first, so the existing schedule is not changed by accident.', 'error'); return }
      return submit({ enabled: true, cron: checked.cron, timezone: checked.timezone, plainText: checked.plainText })
    },
    // Pausing never reads the form or a remembered snapshot: it reads the schedule Goalmatic holds right now and submits
    // that same cron and timezone with reminders off. A five-part cron Bloom cannot describe is still paused unchanged.
    async pause() {
      if (state.phase !== 'ready' || state.busy || !state.server) return
      if (state.pin) { say('Finish or discard the unconfirmed request first.', 'warning'); return }
      const token = begin('pausing'); say('')
      let status
      try { status = await scope.run(({ signal }) => readStudyStatus({ signal })) }
      catch (error) { end(token); if (!isStale(error)) say(`${friendlyError(error, 'routine')} Bloom could not read the current schedule, so nothing was sent and nothing was changed.`, 'error'); return }
      end(token)
      applyServer(status, !state.dirty)
      if (!status.enabled) { say('Study reminders are already paused. Nothing was changed.', 'success'); return }
      if (normalizeCron(status.cron).split(' ').length !== 5) { say('Bloom cannot pause this schedule from here. Please contact support.', 'error'); return }
      return submit({ enabled: false, cron: status.cron, timezone: status.timezone, plainText: status.decoded.kind === 'weekly' ? describeStatus(status) : '' })
    },
    retry: send,
    check() { const pin = state.pin; if (pin && !state.busy) return confirm(pin) },
    async refresh() {
      if (state.busy || state.phase !== 'ready') return
      const token = begin('checking'); say('')
      try { applyServer(await scope.run(({ signal }) => readStudyStatus({ signal })), !state.dirty && !state.pin); say('Status checked just now.', 'status') }
      catch (error) { if (!isStale(error)) say(friendlyError(error, 'routine'), 'error') }
      finally { end(token) }
    },
    discard() {
      const pin = state.pin
      if (!pin || state.busy) return
      if (!state.discarding) { state.discarding = true; return }
      state.pin = null; state.discarding = false; scope.pins.clear('routine', pin.identityKey)
      say('Request discarded. It may already have been applied, so check the status above before changing anything.', 'warning')
    },
    cancelDiscard() { state.discarding = false },
  }
}

// ---------------------------------------------------------------------------
// Learn together helpers

export function validatePairForm({ name, email }: { name?: unknown; email?: unknown }): PairFormResult {
  const errors: PairFormErrors = {}
  const pairName = String(name || '').trim()
  const address = String(email || '').trim().toLowerCase()
  if (!pairName) errors.name = 'Give your pair a short name.'
  else if (pairName.length > PAIR_NAME_LIMIT) errors.name = `Keep the name to ${PAIR_NAME_LIMIT} characters or fewer.`
  if (!address || address.length > 254 || !EMAIL.test(address)) errors.email = 'Enter the email your friend uses for Bloom.'
  return { ok: !Object.keys(errors).length, errors, name: pairName, email: address }
}

export function validateEmail(email: unknown): string {
  const address = String(email || '').trim().toLowerCase()
  return address && address.length <= 254 && EMAIL.test(address) ? address : ''
}

// The projection a partner sees is exactly this object, and nothing else is ever attached.
export function buildCheckin({ practised, nextStep, helpWanted }: CheckinInput): CheckinResult {
  const fields = { practised: String(practised || '').trim(), nextStep: String(nextStep || '').trim(), helpWanted: String(helpWanted || '').trim() }
  const errors: CheckinErrors = {}
  const checks: Array<[keyof typeof fields, string, boolean]> = [['practised', 'What you practised', true], ['nextStep', 'Your next step', true], ['helpWanted', 'Help you would like', false]]
  for (const [key, label, required] of checks) {
    if (required && !fields[key]) errors[key] = `${label} is required.`
    else if (fields[key].length > CHECKIN_LIMIT) errors[key] = `${label} must be ${CHECKIN_LIMIT} characters or fewer.`
  }
  if (Object.keys(errors).length) return { ok: false, errors }
  return { ok: true, errors, fields: { practised: fields.practised, nextStep: fields.nextStep, ...(fields.helpWanted ? { helpWanted: fields.helpWanted } : {}) } }
}

const text = (value: unknown, max: number): string => typeof value === 'string' ? value.slice(0, max) : ''
export function buildConversation({ courseTitle, catalogId = '', catalogRevision = 0, message }: ConversationInput): ConversationResult {
  const title = String(courseTitle || '').trim(), body = String(message || '').trim()
  if (!title || title.length > 120 || !body || body.length > CHECKIN_LIMIT) return { ok: false, error: 'Write a message of 1–160 characters for this course.' }
  if (typeof catalogId !== 'string' || (catalogId && !/^[a-z0-9][a-z0-9.-]{2,59}$/.test(catalogId)) || typeof catalogRevision !== 'number' || !Number.isInteger(catalogRevision) || catalogRevision < 0 || catalogRevision > 9999 || (Boolean(catalogId) !== (catalogRevision > 0))) return { ok: false, error: 'The course reference could not be read. Reopen the course before sharing.' }
  return { ok: true, fields: { type: 'conversation', courseTitle: title, catalogId, catalogRevision, message: body } }
}
function checkinFields(fields: unknown): SharedFields | null {
  if (property(fields, 'type') === 'conversation') { const result = buildConversation(isRecord(fields) ? fields : {}); return result.ok ? result.fields : null }
  if (!isRecord(fields) || (typeof fields.practised !== 'string' && typeof fields.nextStep !== 'string')) return null
  return { practised: text(fields.practised, CHECKIN_LIMIT), nextStep: text(fields.nextStep, CHECKIN_LIMIT), helpWanted: text(fields.helpWanted, CHECKIN_LIMIT) }
}
export function isConversationFields(fields: SharedFields | undefined): fields is ConversationFields { return isRecord(fields) && fields.type === 'conversation' }

export function normalizeSpace(raw: unknown): PartnerSpace {
  if (!isRecord(raw) || typeof raw.id !== 'string' || !SPACE_ID.test(raw.id) || (!Number.isSafeInteger(raw.revision) || numberProperty(raw, 'revision') < 0) || typeof raw.name !== 'string' || typeof raw.status !== 'string') {
    throw new Error('Bloom could not read this pair. Nothing was changed.')
  }
  const members: PartnerMember[] = (Array.isArray(raw.members) ? raw.members : []).map(member => ({ subjectId: text(property(member, 'subjectId'), 200), name: text(property(member, 'name'), 80) || 'A Bloom learner', status: text(property(member, 'status'), 20) }))
  const posts: PartnerPost[] = []
  for (const post of Array.isArray(raw.posts) ? raw.posts : []) {
    if (!isRecord(post) || post.status !== 'published' || typeof post.id !== 'string') continue
    const fields = checkinFields(post.fields)
    if (fields) posts.push({ id: post.id, subjectId: text(post.subjectId, 200), authorName: text(post.authorName, 80) || 'A member', createdAt: text(post.createdAt, 40), fields })
  }
  const usage = isRecord(raw.usage) ? raw.usage : {}
  const limits = isRecord(raw.limits) ? raw.limits : {}
  return {
    id: raw.id, revision: numberProperty(raw, 'revision'), name: text(raw.name, 80), capacity: Number.isInteger(raw.capacity) ? numberProperty(raw, 'capacity') : 2,
    ownerSubjectId: text(raw.ownerSubjectId, 200), ownerName: text(raw.ownerName, 80) || 'A Bloom learner',
    status: raw.status, membership: text(raw.membership, 20), muted: raw.muted === true,
    members, posts,
    // `usage.members` counts everyone ever listed, including people who declined or left and are no longer visible. When it reaches
    // `limits.members` the pair cannot take a new partner, even though no other member is shown.
    usage: { posts: Number(usage.posts) || 0, members: Number(usage.members) || 0 },
    limits: { posts: Number(limits.posts) || 100, members: Number(limits.members) || (Number.isInteger(raw.capacity) ? numberProperty(raw, 'capacity') : 2) },
  }
}

// Follows has_more/next_cursor. A list that cannot be followed to its end is reported as incomplete, never as the whole list.
export async function readSpaces({ signal, check }: PairReadContext): Promise<{ spaces: PartnerSpace[]; complete: boolean }> {
  const spaces: PartnerSpace[] = []; const seenIds = new Set<string>(); const seenCursors = new Set<string>()
  let cursor: string | undefined
  for (let page = 0; page < 40; page++) {
    const result = await execute('apps.collaboration-read', { action: 'list', ...(cursor ? { cursor } : {}) }, { capabilityId: READ_CAPABILITY, signal, timeoutMs: 20000 })
    await check()
    if (!isRecord(result) || !Array.isArray(result.spaces) || typeof result.has_more !== 'boolean') throw new Error('Bloom could not confirm your list of pairs. Retry before making changes.')
    for (const raw of result.spaces) {
      const space = normalizeSpace(raw)
      if (seenIds.has(space.id)) throw new Error('Your pairs changed while loading. Retry to get a consistent list.')
      seenIds.add(space.id); spaces.push(space)
    }
    if (!result.has_more) return { spaces, complete: true }
    const next = result.next_cursor
    if (typeof next !== 'string' || !SPACE_ID.test(next) || seenCursors.has(next)) throw new Error('Bloom could not continue loading your pairs. Your pairs have not changed.')
    seenCursors.add(next); cursor = next
  }
  return { spaces, complete: false }
}

export async function readSpace(spaceId: string, { signal, check }: PairReadContext): Promise<PartnerSpace> {
  const result = await execute('apps.collaboration-read', { action: 'get', spaceId }, { capabilityId: READ_CAPABILITY, signal, timeoutMs: 20000 })
  await check()
  const space = normalizeSpace(property(result, 'space'))
  if (space.id !== spaceId) throw new Error('Bloom got back a different pair than the one requested. Nothing was changed.')
  return space
}

const isPairAction = (value: unknown): value is PairAction => value === 'create' || value === 'invite' || value === 'accept' || value === 'decline' || value === 'leave' || value === 'block' || value === 'close' || value === 'mute' || value === 'publish' || value === 'withdraw'
const newPin = (fields: NewPairPin): PairPin => ({ key: crypto.randomUUID(), status: 'ready', message: '', sent: false, ...fields })
const commandInput = (pin: PairPin): UnknownRecord => ({
  action: pin.action, ...(pin.action === 'create' ? {} : { spaceId: pin.spaceId, expectedRevision: pin.expectedRevision }), payload: pin.payload || {},
})

function parseAck(result: unknown, pin: PairPin): PairAck {
  const ack = isRecord(result) && typeof result.spaceId === 'string' ? result : property(result, 'ack')
  const sameSpace = pin.action === 'create' || property(ack, 'spaceId') === pin.spaceId
  if (!isRecord(ack) || typeof ack.spaceId !== 'string' || !SPACE_ID.test(ack.spaceId) || (!Number.isSafeInteger(ack.revision) || numberProperty(ack, 'revision') < 0) || ack.action !== pin.action || !sameSpace) throw new Error('Bloom did not get a recognisable answer.')
  return { spaceId: ack.spaceId, revision: numberProperty(ack, 'revision') }
}

// A saved request is rebuilt field by field, so only the exact shapes Bloom itself sends can ever be resent.
function pairPayload(action: PairAction, payload: unknown): PairPayload | null {
  if (!isRecord(payload)) return null
  if (action === 'create') {
    const name = text(payload.name, PAIR_NAME_LIMIT)
    return name && name === payload.name && payload.capacity === 2 ? { name, capacity: 2 } : null
  }
  if (action === 'invite') { const email = validateEmail(payload.email); return email && email === payload.email ? { email } : null }
  if (action === 'mute') return typeof payload.muted === 'boolean' ? { muted: payload.muted } : null
  if (action === 'withdraw') return typeof payload.postId === 'string' && payload.postId && payload.postId.length <= 200 ? { postId: payload.postId } : null
  if (action === 'publish') { const fields = payload.fields; const built = property(fields, 'type') === 'conversation' ? buildConversation(isRecord(fields) ? fields : {}) : buildCheckin(isRecord(fields) ? fields : {}); return built.ok ? { fields: built.fields } : null }
  return { }
}

// The only thing kept for an unresolved pair request is its exact intent and key (a share keeps the exact words the learner reviewed, until it is resolved).
const pairRecord = (pin: PairPin): UnknownRecord => ({
  key: pin.key, identityKey: pin.identityKey, action: pin.action, spaceId: pin.spaceId, expectedRevision: pin.expectedRevision, payload: pin.payload,
  label: pin.label, followUp: pin.followUp, afterCreate: pin.afterCreate === true, setupName: pin.setupName,
  status: pin.status === 'failed' ? 'failed' : 'unknown', message: pin.status === 'failed' ? pin.message : '',
})

function readPairPin(raw: unknown, key: string): PairPin | null {
  if (!isRecord(raw) || raw.identityKey !== key || typeof raw.key !== 'string' || !raw.key || !isPairAction(raw.action)) return null
  const payload = pairPayload(raw.action, raw.payload)
  if (!payload) return null
  if (raw.action !== 'create' && (!SPACE_ID.test(String(raw.spaceId)) || (!Number.isSafeInteger(raw.expectedRevision) || numberProperty(raw, 'expectedRevision') < 0))) return null
  const followUp = raw.action === 'create' ? { email: validateEmail(property(raw.followUp, 'email')) } : undefined
  if (followUp && !followUp.email) return null
  const failed = raw.status === 'failed'
  return {
    key: raw.key, identityKey: key, action: raw.action, spaceId: raw.action === 'create' ? undefined : String(raw.spaceId), expectedRevision: raw.action === 'create' ? undefined : numberProperty(raw, 'expectedRevision'), payload,
    label: text(raw.label, 160), followUp, afterCreate: raw.afterCreate === true, setupName: text(raw.setupName, 80),
    status: failed ? 'failed' : 'unknown', message: failed ? text(raw.message, 300) : 'A request from earlier was never confirmed.',
    // A definite rejection was not applied; anything else saved may have been.
    sent: !failed,
  }
}

// ---------------------------------------------------------------------------
// Learn together controller

export function createPartnersController() {
  const scope = createScope()
  const state = reactive<PartnersState>({
    live: isLive, phase: isLive ? 'loading' : 'preview', error: '', refreshError: '', refreshing: false, spaces: [], complete: true,
    pin: null, setup: null, busy: '', notice: '', noticeKind: 'status', discarding: false, epoch: 0, done: null,
  })
  let loadSeq = 0
  let opSeq = 0
  const begin = (label: string): number => { state.busy = label; return ++opSeq }
  const end = (token: number): void => { if (token === opSeq) state.busy = '' }
  const say = (notice: string, kind: NoticeKind = 'status'): void => { state.notice = notice; state.noticeKind = kind }
  const persist = (pin: PairPin): void => scope.pins.save('pair', pin.identityKey, pairRecord(pin))
  const forget = (pin: PairPin): void => scope.pins.clear('pair', pin.identityKey)

  function upsert(space: PartnerSpace): void {
    const index = state.spaces.findIndex(item => item.id === space.id)
    if (index >= 0) state.spaces[index] = space; else state.spaces.push(space)
    if (state.setup?.spaceId === space.id) state.setup.revision = space.revision
  }

  async function load() {
    if (!isLive) return
    const seq = ++loadSeq
    if (state.phase !== 'ready') state.phase = 'loading'
    state.refreshing = true; state.refreshError = ''; state.error = ''
    try {
      const result = await scope.run(({ signal, check, identity }) => {
        if (!state.pin && seq === loadSeq) {
          const pin = readPairPin(scope.pins.load('pair', identity.key), identity.key)
          if (pin) {
            state.pin = pin
            if (pin.afterCreate) state.setup = { spaceId: pin.spaceId, revision: pin.expectedRevision, name: pin.setupName, email: pin.payload.email }
            say('A request from earlier is still waiting. Review it below before doing anything else.', 'warning')
          }
        }
        return readSpaces({ signal, check })
      })
      if (seq !== loadSeq) return
      state.spaces = result.spaces; state.complete = result.complete
      const setup = state.setup
      if (setup) { const mine = result.spaces.find(item => item.id === setup.spaceId); if (mine) setup.revision = mine.revision }
      state.phase = 'ready'
    } catch (error) {
      if (isStale(error) || seq !== loadSeq) return
      const message = friendlyError(error, 'pairs')
      if (state.phase === 'ready') state.refreshError = `${message} What you see may be out of date.`
      else { state.phase = 'error'; state.error = message }
    } finally { if (seq === loadSeq) state.refreshing = false }
  }

  scope.watch((identity, _previous, reason) => {
    loadSeq++; opSeq++
    Object.assign(state, { spaces: [], complete: true, pin: null, setup: null, busy: '', notice: '', noticeKind: 'status', discarding: false, refreshError: '', refreshing: false, error: '', done: null })
    state.epoch++
    if (identity) { state.phase = 'loading'; queueMicrotask(load) }
    else { state.phase = 'error'; state.error = reason === 'switching-workspace' ? 'Bloom is reloading your account. Your pairs will load again when it finishes.' : 'You’ve been signed out. Sign in to Bloom to continue.' }
  })

  async function refreshSpace(spaceId: string): Promise<void> {
    try {
      upsert(await scope.run(({ signal, check }) => readSpace(spaceId, { signal, check })))
    } catch (error) {
      if (isStale(error)) return
      if (isAccessEnded(error)) { state.spaces = state.spaces.filter(item => item.id !== spaceId); return }
      state.refreshError = `Bloom could not refresh this pair. ${friendlyError(error, 'pairs')} What you see may be out of date.`
    }
  }

  // Returns the next request to send when one command hands off to another (create → invite), otherwise null.
  async function succeeded(pin: PairPin, ack: PairAck): Promise<PairPin | null> {
    forget(pin); state.pin = null; state.discarding = false
    if (pin.action === 'create') {
      // Nothing may be awaited between the create acknowledgement and the invitation being pinned (and saved), so no other
      // command can interleave and a reload cannot lose it. The revision comes straight from the acknowledgement.
      const email = pin.followUp?.email, pairName = pin.payload.name
      if (!email || !pairName) throw new Error('Bloom could not continue the invitation because its saved request is unreadable.')
      const invite = newPin({ identityKey: pin.identityKey, action: 'invite', spaceId: ack.spaceId, expectedRevision: ack.revision, payload: { email }, afterCreate: true, setupName: pin.payload.name, label: `Invite ${email}` })
      state.setup = { spaceId: ack.spaceId, revision: ack.revision, name: pairName, email }
      state.pin = invite
      persist(invite)
      say(`“${pin.payload.name}” was created. Sending the invitation to ${email}…`)
      return invite
    }
    if (pin.action === 'invite') state.setup = null
    // Only a confirmed command lets the screen clear the draft that produced it.
    state.done = { action: pin.action, spaceId: ack.spaceId, key: pin.key, publishType: pin.action === 'publish' ? (isConversationFields(pin.payload.fields) ? 'conversation' : 'checkin') : '', n: (state.done?.n || 0) + 1 }
    const done: Partial<Record<PairAction, string>> = {
      invite: `Invitation saved for ${pin.payload.email}. They will see it on their Friends page next time they open Bloom; no email is sent.`,
      accept: 'You joined the pair. Check-ins from your partner now appear here.',
      decline: 'You declined the invitation. The pair no longer appears for you.',
      leave: 'You left the pair. Your check-ins there were withdrawn.',
      block: 'You left the pair and blocked its owner. Your check-ins there were withdrawn.',
      close: 'The pair is closed and its check-ins were removed.',
      mute: pin.payload.muted ? 'The feed is hidden for you. Your partner is not told.' : 'The feed is showing again.',
      publish: isConversationFields(pin.payload.fields) ? 'Your message was shared with your partner.' : 'Your check-in was shared with your partner.',
      withdraw: 'Your check-in was withdrawn and its words were removed.',
    }
    say(done[pin.action] || 'Done.', 'success')
    await refreshSpace(ack.spaceId)
    return null
  }

  async function failed(error: unknown, pin: PairPin, dispatched: boolean, epoch: number): Promise<void> {
    if (isStale(error)) return
    const message = friendlyError(error, 'pairs')
    const keep = pin.afterCreate === true
    if (!dispatched) {
      // Nothing left this browser during this attempt.
      if (pin.sent) {
        pin.status = 'unknown'; pin.message = `${message} Bloom did not send this retry. Your earlier request is still unconfirmed.`; persist(pin)
        say('Not sent. Your earlier request is still kept, unconfirmed. Check what Bloom has saved, or retry the exact same request.', 'warning')
      } else if (keep) {
        pin.status = 'failed'; pin.message = message; persist(pin); say(`The pair exists, but the invitation was not sent. ${message}`, 'error')
      } else {
        state.pin = null; forget(pin)
        say(`${message} Nothing was sent, so nothing was changed.`, 'error')
      }
      return
    }
    if (classifyFailure(error) === 'unknown') {
      pin.status = 'unknown'; pin.message = `${message} This request may or may not have been applied.`; persist(pin)
      say('Not confirmed. Bloom will not tell you this was shared, invited or changed until it is confirmed. Check what Bloom has saved, or retry the exact same request.', 'warning')
      return
    }
    if (isRevisionConflict(error)) {
      state.pin = null; forget(pin)
      if (pin.spaceId) await refreshSpace(pin.spaceId)
      if (epoch === state.epoch) say('This pair changed since you last looked. Bloom refreshed it, so review it and then try again.', 'warning')
      return
    }
    // A definite rejection: Core ran the command in one transaction and applied nothing.
    pin.sent = false
    if (keep) { pin.status = 'failed'; pin.message = message; persist(pin); say(`The pair exists, but the invitation did not go through. ${message}`, 'error'); return }
    state.pin = null; forget(pin)
    say(`${message} Nothing was changed.`, 'error')
  }

  // One busy token covers the whole chain (create → invite), so the controller is never idle between its two commands.
  // After every await the scope epoch is re-checked: a workspace change abandons the chain and clears what it was showing.
  async function dispatch(first: PairPin): Promise<void> {
    if (state.busy) return
    const epoch = state.epoch
    const token = begin('command')
    let pin: PairPin | null = first
    try {
      while (pin) {
        state.pin = pin
        pin = state.pin // work on the reactive copy, so status changes reach the screen
        const current = pin
        let dispatched = false
        let ack: PairAck
        try {
          ack = await scope.run(async ({ signal, identity, check, verify }) => {
            // The request was composed under one user and account. It is sent only under that same identity and is never restamped.
            if (!current.identityKey || current.identityKey !== identity.key) throw new StaleScopeError()
            verify()
            current.status = 'sending'; current.message = ''
            persist(current)
            dispatched = true; current.sent = true
            const result = await execute('apps.collaboration-command', commandInput(current), { capabilityId: COMMAND_CAPABILITY, idempotencyKey: current.key, signal, timeoutMs: 25000 })
            await check()
            return parseAck(result, current)
          }, { settle: true })
        } catch (error) { await failed(error, current, dispatched, epoch); return }
        if (epoch !== state.epoch) return
        pin = await succeeded(current, ack)
        if (epoch !== state.epoch) return
      }
    } finally { end(token) }
  }

  function command(space: PartnerSpace, action: PairAction, payload: PairPayload, label: string): (Promise<void> & { requestKey: string }) | undefined {
    if (state.phase !== 'ready' || state.busy) return
    if (state.pin) { say('Finish or discard the unconfirmed request first.', 'warning'); return }
    say('')
    const pin = newPin({ identityKey: scope.state.key, action, spaceId: space.id, expectedRevision: space.revision, payload, label })
    return Object.assign(dispatch(pin), { requestKey: pin.key })
  }

  return {
    state, identity: scope.state,
    start() { return load() },
    dispose() { loadSeq++; opSeq++; scope.dispose() },
    reload: load,
    createPair({ name, email }: { name?: unknown; email?: unknown }): PairFormAttempt {
      const checked = validatePairForm({ name, email })
      if (!checked.ok) return checked
      if (state.phase !== 'ready' || state.busy || state.pin || state.setup) { say('Finish the request in progress first.', 'warning'); return { ok: false, errors: {} } }
      say('')
      dispatch(newPin({ identityKey: scope.state.key, action: 'create', payload: { name: checked.name, capacity: 2 }, followUp: { email: checked.email }, label: `Create “${checked.name}”` }))
      return checked
    },
    // Invites into the pair that already exists. The same email keeps the same command key; a corrected email gets a new one.
    inviteInto(space: Pick<PartnerSpace, 'id' | 'revision' | 'name'>, email: unknown): boolean {
      const address = validateEmail(email)
      if (!address) { say('Enter the email your friend uses for Bloom.', 'error'); return false }
      if (state.phase !== 'ready' || state.busy) return false
      const previous = state.pin
      if (previous && !(previous.afterCreate && previous.status === 'failed')) { say('Finish or discard the unconfirmed request first.', 'warning'); return false }
      const revision = state.setup?.spaceId === space.id ? state.setup.revision : space.revision
      const reuse = previous && previous.spaceId === space.id && previous.expectedRevision === revision && previous.payload.email === address
      say('')
      dispatch(reuse ? previous : newPin({ identityKey: scope.state.key, action: 'invite', spaceId: space.id, expectedRevision: revision, payload: { email: address }, afterCreate: state.setup?.spaceId === space.id, setupName: space.name, label: `Invite ${address}` }))
      return true
    },
    dismissSetup() { const pin = state.pin; if (pin?.status === 'failed') { state.pin = null; forget(pin) } if (!state.pin) state.setup = null },
    respond: (space: PartnerSpace, accept: boolean) => command(space, accept ? 'accept' : 'decline', {}, accept ? 'Accept invitation' : 'Decline invitation'),
    publish: (space: PartnerSpace, fields: CheckinFields) => command(space, 'publish', { fields }, 'Share check-in'),
    converse(space: PartnerSpace, input: ConversationInput) {
      const built = buildConversation(input)
      if (!built.ok) { say(built.error, 'error'); return }
      return command(space, 'publish', { fields: built.fields }, 'Share course conversation')
    },
    withdraw: (space: PartnerSpace, postId: string) => command(space, 'withdraw', { postId }, 'Withdraw check-in'),
    setMuted: (space: PartnerSpace, muted: boolean) => command(space, 'mute', { muted }, muted ? 'Hide feed' : 'Show feed'),
    leave: (space: PartnerSpace, block: boolean) => command(space, block ? 'block' : 'leave', {}, block ? 'Leave and block' : 'Leave pair'),
    close: (space: PartnerSpace) => command(space, 'close', {}, 'Close pair'),
    retry() { const pin = state.pin; if (pin && pin.status !== 'sending') return dispatch(pin) },
    async check() {
      if (state.busy) return
      await load()
      if (!state.refreshError && state.phase === 'ready') say('This is what Bloom has saved now. If your request is not reflected, retry it: the same request cannot be applied twice.', 'status')
    },
    discard() {
      const pin = state.pin
      if (!pin || state.busy) return
      if (!state.discarding) { state.discarding = true; return }
      state.pin = null; state.discarding = false; forget(pin)
      say('Request discarded. It may already have been applied, so check your pairs below before trying again.', 'warning')
    },
    cancelDiscard() { state.discarding = false },
  }
}
