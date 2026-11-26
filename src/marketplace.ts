import { getCurrentInstance, onBeforeUnmount, shallowReactive, watch } from 'vue'
import { bloom } from './store.js'
import { execute, isLive } from './runtime.js'
import { MARKETPLACE_ENABLED } from './marketplaceRelease.js'
import { copyExperience, copyExpectations } from './lessonExperience.js'
import type { Course, CourseColor, CourseExpectations, Lesson, LessonExperience, RuntimeScope, UnknownRecord } from './domain.js'
import './marketplace.css'

export type Currency = 'NGN' | 'USD'
export type OfferKind = 'digital-content' | 'appointment'
export type OfferPricing = 'free' | 'paid'
export type Provider = 'BACHS' | 'PAYSTACK'
export type MarketplaceState = 'not_configured' | 'live_disabled' | 'ready'
type OrderStatus = 'awaiting_payment' | 'provider_pending' | 'confirmed' | 'payment_failed' | 'expired' | 'cancelled' | 'needs_attention'
type PaymentState = 'not_required' | 'intent_persisted' | 'initializing' | 'checkout_ready' | 'provider_unknown' | 'verified' | 'failed'
type RefundState = 'none' | 'pending' | 'partial' | 'full'
type RevisionStatus = 'draft' | 'submitted' | 'published' | 'rejected' | 'withdrawn' | 'superseded'
type SellerStatus = 'pending' | 'approved' | 'restricted'

export interface Price { currency: Currency; priceMinor: number }
export interface PriceLimits { readonly currencies: readonly Currency[]; readonly priceMinorMax: number; readonly minimumMinor: Readonly<Partial<Record<Currency, number>>> }
export interface MoneyConfig { currencies: Currency[]; provider: Provider; platformFeeBps: number; priceMinorMax: number; minimumMinor: Partial<Record<Currency, number>> }
export interface MarketplaceStatus {
  state: MarketplaceState
  channel: string
  role: { operator: boolean }
  config: null | { refundPolicy: unknown; cancellationPolicy: unknown; policyVersion: unknown; paymentsEnabled: boolean; revision: unknown; money: MoneyConfig | null }
  setup: string[]
  capabilities: { freeOffers: boolean; appointments: boolean; paidOffers: boolean }
  limits: UnknownRecord
}
export interface Seller { sellerId: string; status: SellerStatus; displayName: string; bio: string; subjects: string[]; restrictionReason: string; profileRevision: number; settlement: { state: 'bound' | 'unbound' } }
export interface PublicOffer { offerId: string; kind: OfferKind; revision: number; title: string; summary: string; pricing: OfferPricing; prices: Price[]; durationMinutes: number | null; publishedAt: string; seller: { displayName: string; bio: string; subjects: string[] } }
export interface MarketplaceSlot { slotId: string; startsAt: string; endsAt: string; timezone: string; holdExpiresAt?: string; holdExpired?: boolean }
export interface MarketplaceOrder {
  orderId: string; status: OrderStatus; kind: OfferKind
  offer: { offerId: string; revision: number; title: string; priceMinor: number; currency: Currency | null; pricing: OfferPricing }
  seller: { displayName: string }; grossMinor: number; currency: Currency | null
  payment: { state: PaymentState; provider: Provider | ''; checkoutUrl: string; providerStatus: string }
  slot: MarketplaceSlot | null; entitlementId: string
  attention: { reason: string; refundRequired: boolean; refundDueMinor: number } | null
  cancellation: { refundDueMinor: number } | null
  refund: { state: RefundState; refundedMinor: number; pendingMinor: number }
  nextAction: string; updatedAt: string
}
export interface OfferSummary { offerId: string; kind: OfferKind; latestRevision: number; latestStatus: RevisionStatus; publishedRevision: number | null; title: string; pricing: OfferPricing; prices: Price[]; durationMinutes: number | null; sellerName: string }
export interface OfferRevision { offerId: string; revision: number; status: RevisionStatus; kind: OfferKind; durationMinutes: number | null; title: string; summary: string; pricing: OfferPricing; prices: Price[]; protectedPayload: UnknownRecord; rejectionReason: string; sellerName: string }
export interface SellerOrder { orderId: string; status: 'confirmed' | 'cancelled'; kind: 'appointment'; offer: { offerId: string; revision: number; title: string }; learner: { displayName: string }; slot: MarketplaceSlot; confirmedAt: string; cancellation: { at: string; by: 'buyer' | 'operator'; reason: string; beforeCutoff: boolean | null } | null }
export interface MarketplaceCallOptions { scope: RuntimeScope; signal?: AbortSignal; idempotencyKey?: string; timeoutMs?: number }
export interface MarketplaceWriteOptions extends MarketplaceCallOptions { slot: string; fingerprint?: unknown }
export interface RequestContext { scope: RuntimeScope; signal?: AbortSignal }
export interface EarningsSummary { currency: Currency; allocatedMinor: number; reversedMinor: number; netAllocatedMinor: number; refundedGrossMinor: number; recoveryDueMinor: number; pendingSettlementObservationMinor: number; settlementObserved: { state: 'not_observed' | 'partial' | 'observed' | 'attention'; observedMinor: number | null } }
export type ImportedCourse = Omit<Course, 'schemaVersion' | 'createdAt' | 'updatedAt'>
interface RetryIntent { generation: number; fingerprint: string; key: string }
interface ProviderInfo { name: string; host: string }
interface PagerWirePage { state: MarketplaceState; items: unknown[]; nextCursor?: string | null; scanLimited?: boolean; searchBounded?: boolean; [key: string]: unknown }
export interface PagerState<T> { status: 'idle' | 'loading' | 'ready' | 'error'; items: T[]; nextCursor: string | null; scanLimited: boolean; searchBounded: boolean; serverState: string; error: string; moreError: string; loadingMore: boolean; stalled: boolean; skipped: number; bindingStale: boolean }
interface PagerOptions<T> { name: MarketplaceOperationName; buildInput(params: UnknownRecord): UnknownRecord; normalize(raw: unknown): T | null | false; key(item: T): string; onPage?(page: PagerWirePage): void; limit?: number; maxEmptyRun?: number; maxItems?: number }
interface SharedLink { id: string; title: string; author: string; url: string }
interface ProjectedLesson extends Omit<Lesson, 'id' | 'version' | 'sourceRefs' | 'evidence' | 'experience'> { id: string; linkRefs: string[]; experience?: LessonExperience }
interface BuildPayloadChoice { linkIds?: string[]; rights?: keyof typeof RIGHTS_OPTIONS; ai?: keyof typeof AI_OPTIONS }
interface ProtectedCoursePayload { version: 1; data: { format: 'bloom-course'; schemaVersion: 1; course: { title: string; topic: string; goal: string; pathName: string; color: CourseColor; expectations?: CourseExpectations; lessons: ProjectedLesson[] }; links: SharedLink[]; disclosures: { rights: string; aiAssistance: string }; catalogOrigin?: { catalogId: string; catalogRevision: number } } }
type MarketplaceOperationName = 'status' | 'seller-get' | 'seller-save' | 'seller-list' | 'seller-review' | 'offer-review' | 'offer-list' | 'offer-get' | 'offer-save' | 'offer-submit' | 'offer-withdraw' | 'offer-manage-list' | 'offer-preview' | 'slot-save' | 'slot-list' | 'checkout' | 'order-refresh' | 'order-get' | 'order-list' | 'booking-cancel' | 'entitlement-get' | 'earnings-list'
interface MarketplaceOperation { operationId: string; capabilityId: string }

// ---- Operations -------------------------------------------------------------------------------------------------
// Every call has its own capabilityId (operation id with dots -> dashes). The parent declares them in app.json.
const NAMES: MarketplaceOperationName[] = ['status', 'seller-get', 'seller-save', 'seller-list', 'seller-review', 'offer-review', 'offer-list', 'offer-get', 'offer-save', 'offer-submit', 'offer-withdraw', 'offer-manage-list', 'offer-preview', 'slot-save', 'slot-list', 'checkout', 'order-refresh', 'order-get', 'order-list', 'booking-cancel', 'entitlement-get', 'earnings-list']
export const OPS: Readonly<Record<string, MarketplaceOperation>> = Object.fromEntries(NAMES.map(name => [name, { operationId: `apps.marketplace-${name}`, capabilityId: `apps-marketplace-${name}` }]))

export class MarketplaceError extends Error {
  readonly code: string
  ambiguous: boolean
  aborted: boolean
  details: unknown
  existingOrder?: MarketplaceOrder
  constructor(code: string, message: string, extra: { ambiguous?: boolean; aborted?: boolean; details?: unknown; existingOrder?: MarketplaceOrder; cause?: unknown } = {}) {
    super(message, extra.cause === undefined ? undefined : { cause: extra.cause })
    this.name = 'MarketplaceError'; this.code = code; this.ambiguous = extra.ambiguous ?? false; this.aborted = extra.aborted ?? false; this.details = extra.details; this.existingOrder = extra.existingOrder
  }
}
export const isIgnorable = (error: unknown): boolean => error instanceof MarketplaceError && (error.aborted || error.code === 'STALE_SCOPE')

const FRIENDLY: Record<string, string> = {
  NOT_CONFIGURED: 'Community offers are being set up. Nothing has changed.',
  LIVE_DISABLED: 'Community offers are not open yet.',
  SIGN_IN_REQUIRED: 'Sign in to Goalmatic, then reopen Bloom.',
  INSTALLATION_STALE: 'Reopen Bloom from Goalmatic, then retry.',
  INSTALLATION_INACTIVE: 'Reopen Bloom from Goalmatic, then retry.',
  SELLER_BINDING_STALE: 'This device needs to be re-linked to your creator profile before you can continue.',
  SELLER_RESTRICTED: 'Your seller profile is restricted, so it cannot be changed.',
  REVISION_CONFLICT: 'This changed elsewhere. Reload to see the latest version, then try again.',
  OFFER_CHANGED: 'This offer changed after you opened it. Review the update, then try again.',
  OFFER_NOT_FOUND: 'This offer is no longer available.',
  OFFER_UNAVAILABLE: 'This offer is no longer available.',
  OFFER_UNDER_REVIEW: 'This offer is under review. Withdraw it before editing.',
  SELLER_UNAVAILABLE: 'This creator’s profile is not currently available.',
  SELLER_INSTALLATION_INACTIVE: 'This creator is not available right now.',
  SELF_PURCHASE: 'You cannot buy your own offer.',
  SLOT_NOT_FOUND: 'That time is no longer available. Choose another.',
  SLOT_IN_PAST: 'That time has passed. Choose another.',
  SLOT_UNAVAILABLE: 'That time was just taken. Choose another.',
  SLOT_OVERLAP: 'That time overlaps another open slot of yours.',
  SLOT_CONFLICT: 'A slot already starts at that time with a different length.',
  SLOT_RESERVED: 'A held or booked time cannot be closed.',
  PAYMENTS_NOT_CONNECTED: 'Paid checkout is not available yet.',
  SELLER_SETTLEMENT_UNBOUND: 'Paid checkout is not available for this creator yet.',
  FEE_BELOW_PROVIDER_MINIMUM: 'This price is too low for paid checkout.',
  BUYER_EMAIL_REQUIRED: 'Add an email address to your Goalmatic profile to pay.',
  CALLBACK_INVALID: 'Bloom could not build a secure return address, so checkout did not start.',
  CALLBACK_ORIGIN_UNAVAILABLE: 'Bloom could not build a secure return address, so checkout did not start.',
  PAYLOAD_TOO_LARGE: 'The course is too large for an offer. Shorten it and try again.',
  PAYLOAD_IDENTITY_REJECTED: 'The course contains something that looks like a personal identifier. Remove it and try again.',
  CURSOR_INVALID: 'The list changed. Search again.',
  IDEMPOTENCY_CONFLICT: 'This retry no longer matches the original request. Reload, then try again.',
  PLATFORM_APPROVAL_REQUIRED: 'This action needs an approval Bloom cannot request.',
  ORDER_NOT_FOUND: 'Bloom could not find this order in this workspace.',
  ENTITLEMENT_NOT_FOUND: 'Access has not been granted yet.',
}
const STALE_MESSAGE = 'Your workspace changed. Reopen Bloom before continuing; nothing was sent.'
const staleScope = () => new MarketplaceError('STALE_SCOPE', STALE_MESSAGE, { aborted: true })
const isObj = (value: unknown): value is UnknownRecord => value !== null && typeof value === 'object' && !Array.isArray(value)
const nested = (value: unknown, ...path: string[]): unknown => {
  let current = value
  for (const part of path) { if (!isObj(current)) return undefined; current = current[part] }
  return current
}

function classify(cause: unknown, signal?: AbortSignal): MarketplaceError {
  if (cause instanceof MarketplaceError) return cause
  if (signal?.aborted) return new MarketplaceError('ABORTED', 'Cancelled.', { aborted: true, ambiguous: true })
  const raw = nested(cause, 'code') ?? nested(cause, 'error', 'code') ?? nested(cause, 'details', 'code')
  const code = typeof raw === 'string' ? raw.replace(/^MARKETPLACE_/, '') : ''
  const name = nested(cause, 'name')
  const timedOut = name === 'TimeoutError' || name === 'AbortError'
  const status = Number(nested(cause, 'status') ?? nested(cause, 'statusCode') ?? nested(cause, 'error', 'status'))
  const transportUnknown = name === 'GoalmaticRuntimeError' && (status === 0 || ['SDK_ERROR', 'INVALID_RESPONSE', 'REQUEST_SUPERSEDED'].includes(code))
  const ambiguous = timedOut || transportUnknown || !code || nested(cause, 'retryable') === true || nested(cause, 'error', 'retryable') === true || status >= 500
  const base = FRIENDLY[code] || ((timedOut || transportUnknown) ? 'The request did not return a final answer. Retry; Bloom will reuse the same request so nothing is duplicated.' : (cause instanceof Error && cause.message) || 'This request did not finish. Try again.')
  return new MarketplaceError(code || (timedOut ? 'TIMEOUT' : 'UNKNOWN'), base, { ambiguous, details: nested(cause, 'details') ?? nested(cause, 'error', 'details'), cause })
}

// ---- Scope fence ------------------------------------------------------------------------------------------------
export const marketplaceAvailable = () => isLive && bloom.state.mode === 'live'
export function currentScope() {
  if (!marketplaceAvailable()) throw new MarketplaceError('EXAMPLE_MODE', 'Community offers need your live Bloom workspace. Example mode never shows marketplace data.')
  if (bloom.state.status !== 'ready' || !bloom.state.scopeKey) throw new MarketplaceError('SCOPE_UNAVAILABLE', 'Bloom is still opening your workspace. Retry in a moment.')
  return { generation: bloom.state.generation, scopeKey: bloom.state.scopeKey }
}
export const sameScope = (scope: RuntimeScope | null | undefined): scope is RuntimeScope => scope !== null && scope !== undefined && scope.generation === bloom.state.generation && scope.scopeKey === bloom.state.scopeKey && bloom.state.status === 'ready'
const scopeToken = () => `${bloom.state.generation}:${bloom.state.scopeKey}:${bloom.state.status}`

// Aborts every request owned by a component when the workspace changes or the component unmounts.
export function useMarketplaceLife(onReset?: () => void) {
  let controller = new AbortController()
  const stop = watch(scopeToken, () => { controller.abort(); controller = new AbortController(); onReset?.() })
  onBeforeUnmount(() => { stop(); controller.abort() })
  return { signal: () => controller.signal, renew() { controller.abort(); controller = new AbortController(); return controller.signal } }
}

export async function mcall(name: MarketplaceOperationName, input: UnknownRecord, { scope, signal, idempotencyKey, timeoutMs = 15000 }: MarketplaceCallOptions): Promise<unknown> {
  if (!MARKETPLACE_ENABLED) throw new MarketplaceError('NOT_CONFIGURED', FRIENDLY.NOT_CONFIGURED ?? 'Community offers are not configured.')
  const op = OPS[name]
  if (!op) throw new Error('Unknown marketplace operation.')
  if (!sameScope(scope)) throw staleScope()
  if (signal?.aborted) throw classify(null, signal)
  let result
  try {
    await bloom.confirmScope(scope.generation, scope.scopeKey, STALE_MESSAGE)
    if (!sameScope(scope)) throw staleScope()
    if (signal?.aborted) throw classify(null, signal)
    result = await execute(op.operationId, input, { capabilityId: op.capabilityId, signal, timeoutMs, ...(idempotencyKey ? { idempotencyKey } : {}) })
  } catch (cause) { throw sameScope(scope) ? classify(cause, signal) : staleScope() }
  if (!sameScope(scope)) throw staleScope()
  if (signal?.aborted) throw classify(null, signal)
  if (isObj(result) && result.success === false) throw classify(result.error ?? {}, signal)
  return result
}

// ---- Retry intents (memory only; browser storage is not used) ---------------------------------------------------
// A retry key lives only until a definitive answer or a changed input. A page reload loses ambiguous keys; the
// Purchases return flow then recovers paid orders by marketplace_order, order-get and order-refresh.
const intents = new Map<string, RetryIntent>()
const INTENT_LIMIT = 60
export function intentKey(scope: RuntimeScope, slot: string, fingerprint: unknown): string {
  for (const [id, entry] of intents) if (entry.generation !== scope.generation) intents.delete(id)
  const id = `${scope.generation}:${scope.scopeKey}:${slot}`
  const text = typeof fingerprint === 'string' ? fingerprint : JSON.stringify(fingerprint)
  let entry = intents.get(id)
  if (!entry || entry.fingerprint !== text) entry = { generation: scope.generation, fingerprint: text, key: `bloom-mkt-${crypto.randomUUID()}` }
  intents.delete(id); intents.set(id, entry)
  while (intents.size > INTENT_LIMIT) { const oldest = intents.keys().next(); if (oldest.done) break; intents.delete(oldest.value) }
  return entry.key
}
const settleIntent = (scope: RuntimeScope, slot: string) => intents.delete(`${scope.generation}:${scope.scopeKey}:${slot}`)

export async function writeCall(name: MarketplaceOperationName, input: UnknownRecord, { scope, slot, signal, timeoutMs, fingerprint = input }: MarketplaceWriteOptions): Promise<unknown> {
  const idempotencyKey = intentKey(scope, slot, fingerprint)
  try {
    const result = await mcall(name, input, { scope, signal, idempotencyKey, timeoutMs })
    settleIntent(scope, slot)
    return result
  } catch (error) {
    if (!(error instanceof MarketplaceError) || !error.ambiguous) settleIntent(scope, slot)
    throw error
  }
}

// ---- Money contract ---------------------------------------------------------------------------------------------
// Bloom supports exactly these currencies. Offers carry independent exact prices; nothing is converted, inferred or summed.
export const SUPPORTED_CURRENCIES: Currency[] = ['NGN', 'USD']
// Defensive structural bound for public responses and the example-gated fallback only. Live authoring and checkout use the
// `priceMinorMax` and per-currency minimum that status.limits returns, via config.money.
export const PRICE_MAX_MINOR = 100000000
export const FEE_BPS_MAX = 5000
// Payment providers and the one checkout host each may redirect to.
const PROVIDERS: Record<Provider, ProviderInfo> = { BACHS: { name: 'Bachs', host: 'checkout.bachs.io' }, PAYSTACK: { name: 'Paystack', host: 'checkout.paystack.com' } }
const providerInfo = (provider: unknown): ProviderInfo | null => provider === 'BACHS' ? PROVIDERS.BACHS : provider === 'PAYSTACK' ? PROVIDERS.PAYSTACK : null
export const providerName = (provider: unknown): string => providerInfo(provider)?.name || 'the payment provider'
export const sortPrices = <T extends { currency: Currency }>(prices: T[]): T[] => [...prices].sort((a, b) => SUPPORTED_CURRENCIES.indexOf(a.currency) - SUPPORTED_CURRENCIES.indexOf(b.currency))
export const findPrice = (offer: Pick<PublicOffer, 'prices'> | Pick<OfferSummary, 'prices'> | null | undefined, currency: unknown): Price | null => (Array.isArray(offer?.prices) ? offer.prices : []).find(price => price.currency === currency) || null
export const bpsLabel = (bps: number): string => `${Number((bps / 100).toFixed(2))}%`
// Fictional values for example mode only. They are never read from, or mixed with, live marketplace configuration.
export const EXAMPLE_MONEY: Readonly<PriceLimits & { provider: ''; platformFeeBps: number }> = Object.freeze({ currencies: Object.freeze<Currency[]>(['NGN', 'USD']), provider: '', platformFeeBps: 1000, priceMinorMax: PRICE_MAX_MINOR, minimumMinor: Object.freeze({ NGN: 10000, USD: 100 }) })

// ---- Formatting -------------------------------------------------------------------------------------------------
export function currencyExponent(currency: string): number { try { return new Intl.NumberFormat('en', { style: 'currency', currency }).resolvedOptions().maximumFractionDigits ?? 2 } catch { return 2 } }
export function formatMoney(minor: number, currency: string): string {
  const digits = currencyExponent(currency)
  try { return new Intl.NumberFormat(undefined, { style: 'currency', currency, minimumFractionDigits: digits, maximumFractionDigits: digits }).format(minor / 10 ** digits) } catch { return `${minor} ${currency} (minor units)` }
}
// `max` is the live priceMinorMax from config.money; the structural constant is only the default for non-live callers.
export function parseMinor(text: unknown, currency: string, max = PRICE_MAX_MINOR): number | null {
  const digits = currencyExponent(currency); const value = String(text).trim()
  if (!/^\d{1,15}(\.\d+)?$/.test(value)) return null
  const [whole = '', fraction = ''] = value.split('.')
  if (fraction.length > digits) return null
  const minor = Number(whole) * 10 ** digits + Number(fraction.padEnd(digits, '0') || 0)
  return Number.isSafeInteger(minor) && Number.isSafeInteger(max) && minor <= max ? minor : null
}
export const minorToInput = (minor: number, currency: string): string => { const digits = currencyExponent(currency); return digits ? (minor / 10 ** digits).toFixed(digits) : String(minor) }
export const deviceZone = () => Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'
export function formatInstant(iso: string, zone = deviceZone()): string {
  const date = new Date(iso)
  if (!Number.isFinite(date.getTime())) return 'Unknown time'
  try { return new Intl.DateTimeFormat(undefined, { year: 'numeric', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: zone, timeZoneName: 'short' }).format(date) } catch { return date.toUTCString() }
}
export function formatSlot(slot: Pick<MarketplaceSlot, 'startsAt' | 'endsAt'>): string {
  const end = new Date(slot.endsAt)
  const endText = Number.isFinite(end.getTime()) ? new Intl.DateTimeFormat(undefined, { timeStyle: 'short', timeZone: deviceZone() }).format(end) : ''
  return `${formatInstant(slot.startsAt)} – ${endText}`
}
export function toUtcIso(date: string, time: string): string {
  const value = new Date(`${date}T${time}:00`)
  return Number.isFinite(value.getTime()) ? value.toISOString().replace(/\.\d{3}Z$/, 'Z') : ''
}
// Free, or every published exact price ("₦5,000.00 or $4.00"). Never converts or sums currencies.
export const priceLabel = (offer: Pick<PublicOffer, 'pricing' | 'prices'> | Pick<OfferSummary, 'pricing' | 'prices'> | null | undefined): string => offer?.pricing === 'free' ? 'Free' : (offer?.pricing === 'paid' && Array.isArray(offer.prices) && offer.prices.length ? offer.prices.map(price => formatMoney(price.priceMinor, price.currency)).join(' or ') : 'Price unavailable')
export const kindLabel = (kind: OfferKind): string => kind === 'appointment' ? 'Mentoring session' : 'Course'

// ---- Validation -------------------------------------------------------------------------------------------------
const isPlain = (value: unknown): value is UnknownRecord => isObj(value) && [Object.prototype, null].includes(Object.getPrototypeOf(value))
const text = (value: unknown, max: number, min = 0): value is string => typeof value === 'string' && value.length >= min && value.length <= max
const isCurrency = (value: unknown): value is Currency => value === 'NGN' || value === 'USD'
const isOfferKind = (value: unknown): value is OfferKind => value === 'digital-content' || value === 'appointment'
const isPricing = (value: unknown): value is OfferPricing => value === 'free' || value === 'paid'
const isMarketplaceState = (value: unknown): value is MarketplaceState => value === 'not_configured' || value === 'live_disabled' || value === 'ready'
const isOrderStatus = (value: unknown): value is OrderStatus => value === 'awaiting_payment' || value === 'provider_pending' || value === 'confirmed' || value === 'payment_failed' || value === 'expired' || value === 'cancelled' || value === 'needs_attention'
const isPaymentState = (value: unknown): value is PaymentState => value === 'not_required' || value === 'intent_persisted' || value === 'initializing' || value === 'checkout_ready' || value === 'provider_unknown' || value === 'verified' || value === 'failed'
const isRefundState = (value: unknown): value is RefundState => value === 'none' || value === 'pending' || value === 'partial' || value === 'full'
const isRevisionStatus = (value: unknown): value is RevisionStatus => value === 'draft' || value === 'submitted' || value === 'published' || value === 'rejected' || value === 'withdrawn' || value === 'superseded'
const providerValue = (value: unknown): Provider | '' => value === 'BACHS' || value === 'PAYSTACK' ? value : ''
const ID = /^[A-Za-z0-9_.:-]{3,160}$/
const KINDS: OfferKind[] = ['digital-content', 'appointment']
const ORDER_STATUS: OrderStatus[] = ['awaiting_payment', 'provider_pending', 'confirmed', 'payment_failed', 'expired', 'cancelled', 'needs_attention']
const PAYMENT_STATE: PaymentState[] = ['not_required', 'intent_persisted', 'initializing', 'checkout_ready', 'provider_unknown', 'verified', 'failed']
const REFUND_STATE: RefundState[] = ['none', 'pending', 'partial', 'full']
const bad = (what: string) => new MarketplaceError('RESPONSE_INVALID', `Bloom received ${what} it could not trust, so it stopped. Nothing was changed.`)

// Currencies, provider, fee (integer 0–5000 bps) and price limits are read together. status.limits.priceMinorMax is a required
// positive safe integer; minPriceMinorByCurrency is a record whose present entry for a configured currency must be a
// nonnegative safe integer (a missing entry means at least 1 minor unit; no currency borrows another's limit). Anything
// missing, malformed or unsupported yields null, and every paid surface (checkout, pricing, previews) stays off while it is null.
export function validateMoneyConfig(config: unknown, limits: unknown): MoneyConfig | null {
  if (!isObj(config) || !isObj(limits)) return null
  const { currencies, paymentProvider, platformFeeBps } = config
  if (!Array.isArray(currencies) || !currencies.length || currencies.length > SUPPORTED_CURRENCIES.length || !currencies.every(isCurrency) || new Set(currencies).size !== currencies.length) return null
  if ((paymentProvider !== 'BACHS' && paymentProvider !== 'PAYSTACK') || typeof platformFeeBps !== 'number' || !Number.isSafeInteger(platformFeeBps) || platformFeeBps < 0 || platformFeeBps > FEE_BPS_MAX) return null
  const { priceMinorMax, minPriceMinorByCurrency } = limits
  if (typeof priceMinorMax !== 'number' || !Number.isSafeInteger(priceMinorMax) || priceMinorMax < 1 || !isObj(minPriceMinorByCurrency)) return null
  const minimumMinor: Partial<Record<Currency, number>> = {}
  for (const code of currencies) {
    const raw = Object.hasOwn(minPriceMinorByCurrency, code) ? minPriceMinorByCurrency[code] : 1
    if (typeof raw !== 'number' || !Number.isSafeInteger(raw) || raw < 0) return null
    minimumMinor[code] = Math.max(1, raw)
    if ((minimumMinor[code] ?? Number.POSITIVE_INFINITY) > priceMinorMax) return null
  }
  return { currencies: [...currencies], provider: paymentProvider, platformFeeBps, priceMinorMax, minimumMinor }
}
// How a whole-number price sits inside verified money limits: 'ok', 'currency' (not accepted now), 'malformed', 'below' or 'above'.
export function priceFit(money: PriceLimits | null | undefined, currency: unknown, minor: unknown): 'currency' | 'malformed' | 'below' | 'above' | 'ok' {
  if (!money || !isCurrency(currency) || !money.currencies.includes(currency)) return 'currency'
  if (typeof minor !== 'number' || !Number.isSafeInteger(minor) || minor < 1) return 'malformed'
  if (minor < (money.minimumMinor[currency] ?? 1)) return 'below'
  return minor > money.priceMinorMax ? 'above' : 'ok'
}
export function validateStatus(result: unknown): MarketplaceStatus {
  if (!isObj(result) || !isMarketplaceState(result.state)) throw bad('an unreadable marketplace status')
  const caps = isObj(result.capabilities) ? result.capabilities : {}
  const config = isObj(result.config) ? result.config : null
  return {
    state: result.state, channel: String(result.channel || ''), role: { operator: isObj(result.role) && result.role.operator === true },
    config: config && { refundPolicy: config.refundPolicy, cancellationPolicy: config.cancellationPolicy, policyVersion: config.policyVersion, paymentsEnabled: config.paymentsEnabled === true, revision: config.revision, money: validateMoneyConfig(config, result.limits) }, setup: Array.isArray(result.setup) ? result.setup.filter(item => typeof item === 'string').slice(0, 8) : [],
    capabilities: { freeOffers: caps.freeOffers === true, appointments: caps.appointments === true, paidOffers: caps.paidOffers === true },
    limits: isObj(result.limits) ? result.limits : {},
  }
}
export async function loadStatus({ scope, signal, force = false }: RequestContext & { force?: boolean }): Promise<MarketplaceStatus> {
  const id = `${scope.generation}:${scope.scopeKey}`
  if (!force && statusCache?.id === id && Date.now() - statusCache.at < 30000) return statusCache.value
  const value = validateStatus(await mcall('status', {}, { scope, signal }))
  if (sameScope(scope)) statusCache = { id, at: Date.now(), value }
  return value
}
let statusCache: { id: string; at: number; value: MarketplaceStatus } | null = null
export const stateNotice = (state: unknown): string => state === 'not_configured' ? 'Community offers are being set up. Check back soon.' : state === 'live_disabled' ? 'Community offers are not open yet.' : ''
export const SETUP_COPY: Record<string, string> = {
  configure_marketplace: 'The publisher still needs to configure this marketplace.', enable_live: 'The publisher has not turned on live sales.', connect_payments: 'Payments are not connected, so paid offers stay off.',
  operator_setup_pending: 'Marketplace setup is pending on the publisher side.', operator_live_pending: 'Going live is pending on the publisher side.',
}

// free = exactly prices:[]; paid = one or two unique supported currencies, each a positive integer within the price max.
export function validatePrices(prices: unknown, pricing: unknown): Price[] | null {
  if (!isPricing(pricing) || !Array.isArray(prices)) return null
  if (pricing === 'free') return prices.length === 0 ? [] : null
  if (!prices.length || prices.length > SUPPORTED_CURRENCIES.length) return null
  const seen = new Set()
  for (const price of prices) {
    if (!isObj(price) || !isCurrency(price.currency) || seen.has(price.currency) || typeof price.priceMinor !== 'number' || !Number.isSafeInteger(price.priceMinor) || price.priceMinor < 1 || price.priceMinor > PRICE_MAX_MINOR) return null
    seen.add(price.currency)
  }
  return sortPrices(prices.map(price => ({ currency: price.currency, priceMinor: price.priceMinor })))
}

export function validatePublicOffer(value: unknown): PublicOffer | null {
  if (!isObj(value) || typeof value.offerId !== 'string' || !ID.test(value.offerId) || !isOfferKind(value.kind) || typeof value.revision !== 'number' || !Number.isInteger(value.revision) || value.revision < 1) return null
  const prices = validatePrices(value.prices, value.pricing)
  if (!isPricing(value.pricing) || !text(value.title, 120, 1) || !text(value.summary, 500, 1) || !prices) return null
  if (!durationOk(value.kind, value.durationMinutes)) return null
  const minutes = value.kind === 'appointment' && typeof value.durationMinutes === 'number' ? value.durationMinutes : null
  const seller = isObj(value.seller) ? value.seller : null
  if (!seller || !text(seller.displayName, 80, 1) || !(seller.bio === undefined || seller.bio === null || text(seller.bio, 600)) || !subjectsOk(seller.subjects)) return null
  return {
    offerId: value.offerId, kind: value.kind, revision: value.revision, title: value.title, summary: value.summary, pricing: value.pricing, prices,
    durationMinutes: minutes, publishedAt: typeof value.publishedAt === 'string' ? value.publishedAt : '',
    seller: { displayName: seller.displayName, bio: seller.bio || '', subjects: seller.subjects ? [...seller.subjects] : [] },
  }
}

export function validateOrder(value: unknown): MarketplaceOrder | null {
  if (!isObj(value) || typeof value.orderId !== 'string' || !ID.test(value.orderId) || !isOrderStatus(value.status) || !isOfferKind(value.kind)) return null
  const offer = value.offer; const payment = value.payment
  // An order is frozen scalar money: one currency, one amount, one provider. Anything malformed rejects the whole order.
  // A free order has priceMinor 0 and a null currency in both offer and pricing; a paid order needs a supported, non-null currency.
  if (!isObj(offer) || typeof offer.offerId !== 'string' || !ID.test(offer.offerId) || typeof offer.revision !== 'number' || !Number.isInteger(offer.revision) || !isPricing(offer.pricing)) return null
  const free = offer.pricing === 'free'
  if (typeof offer.priceMinor !== 'number' || !Number.isSafeInteger(offer.priceMinor) || offer.priceMinor < 0 || offer.priceMinor > PRICE_MAX_MINOR || free !== (offer.priceMinor === 0)) return null
  if (free ? offer.currency !== null : !isCurrency(offer.currency)) return null
  if (!isObj(value.pricing) || typeof value.pricing.grossMinor !== 'number' || !Number.isSafeInteger(value.pricing.grossMinor) || value.pricing.grossMinor !== offer.priceMinor) return null
  if (free ? value.pricing.currency !== null : value.pricing.currency !== offer.currency) return null
  if (!isObj(payment) || !isPaymentState(payment.state) || (offer.pricing === 'paid' && !providerInfo(payment.provider))) return null
  const slot = isObj(value.slot) ? value.slot : null
  if (value.kind === 'appointment' && !slot) return null
  const rawRefund = isObj(value.refund) && isRefundState(value.refund.state) ? value.refund : null
  const minor = (amount: unknown): number => amount === undefined || amount === null ? 0 : (typeof amount === 'number' && Number.isSafeInteger(amount) && amount >= 0 ? amount : Number.NaN)
  const refundState: RefundState = rawRefund && isRefundState(rawRefund.state) ? rawRefund.state : 'none'
  const refund = { state: refundState, refundedMinor: minor(rawRefund?.refundedMinor), pendingMinor: minor(rawRefund?.pendingMinor) }
  const attentionDue = isObj(value.attention) ? minor(value.attention.refundDueMinor) : 0
  const cancellationDue = isObj(value.cancellation) ? minor(value.cancellation.refundDueMinor) : 0
  if ([refund.refundedMinor, refund.pendingMinor, attentionDue, cancellationDue].some(Number.isNaN)) return null
  return {
    orderId: value.orderId, status: value.status, kind: value.kind,
    offer: { offerId: offer.offerId, revision: offer.revision, title: String(offer.title || ''), priceMinor: offer.priceMinor, currency: free ? null : (isCurrency(offer.currency) ? offer.currency : null), pricing: offer.pricing },
    seller: { displayName: String(isObj(value.seller) ? value.seller.displayName || '' : '') },
    grossMinor: value.pricing.grossMinor, currency: free ? null : (isCurrency(offer.currency) ? offer.currency : null),
    payment: { state: payment.state, provider: providerValue(payment.provider), checkoutUrl: typeof payment.checkoutUrl === 'string' ? payment.checkoutUrl : '', providerStatus: typeof payment.providerStatus === 'string' ? payment.providerStatus : '' },
    slot: slot ? { slotId: String(slot.slotId || ''), startsAt: String(slot.startsAt || ''), endsAt: String(slot.endsAt || ''), timezone: String(slot.timezone || ''), holdExpiresAt: slot.holdExpiresAt ? String(slot.holdExpiresAt) : '', holdExpired: slot.holdExpired === true } : null,
    entitlementId: typeof value.entitlementId === 'string' && value.entitlementId ? value.entitlementId : '',
    attention: isObj(value.attention) ? { reason: String(value.attention.reason || ''), refundRequired: value.attention.refundRequired === true, refundDueMinor: attentionDue } : null,
    cancellation: isObj(value.cancellation) ? { refundDueMinor: cancellationDue } : null,
    refund,
    nextAction: String(value.nextAction || 'none'), updatedAt: String(value.updatedAt || ''),
  }
}
// The order must belong to the offer the buyer was shown: same offer, revision, kind and chosen slot, and its frozen scalar
// money must be exactly one of the offer's published prices (a free offer needs a free order). The returned order may still
// be in a different published currency than the one just selected; startCheckout reports that instead of hiding it.
export function orderMatches(order: MarketplaceOrder, offer: PublicOffer, slot: MarketplaceSlot | null): boolean {
  const frozen = offer.pricing === 'free' ? order.offer.pricing === 'free' && order.offer.currency === null : order.offer.pricing === 'paid' && offer.prices.some(price => price.currency === order.offer.currency && price.priceMinor === order.offer.priceMinor)
  const same = order.offer.offerId === offer.offerId && order.offer.revision === offer.revision && order.kind === offer.kind && frozen && order.grossMinor === order.offer.priceMinor
  if (!same) return false
  if (offer.kind === 'appointment') return Boolean(slot && order.slot && order.slot.slotId === slot.slotId && order.slot.startsAt === slot.startsAt && order.slot.endsAt === slot.endsAt)
  return order.slot === null
}
export const isUnlocked = (order: MarketplaceOrder): boolean => order.status === 'confirmed' && ['verified', 'not_required'].includes(order.payment.state) && Boolean(order.entitlementId)

// Redirect target is bound to the order's own provider: BACHS only https://checkout.bachs.io/..., PAYSTACK only
// https://checkout.paystack.com/.... No credentials, port, fragment, backslash or whitespace; a missing or unknown provider
// never yields a URL.
export function safeCheckoutUrl(value: unknown, provider: unknown): string {
  const info = providerInfo(provider)
  const raw = String(value)
  if (!info || raw.length > 2048 || !raw.startsWith(`https://${info.host}/`) || /[#\\\s]/.test(raw)) return ''
  try {
    const url = new URL(raw)
    if (url.protocol !== 'https:' || url.username || url.password || url.hash || url.port || url.hostname !== info.host) return ''
    return url.href
  } catch { return '' }
}

// The provider-bound payment page Bloom may offer for an order right now, or '' when there is none to continue. Same rule as
// the order card's "Continue" button.
export const resumeUrl = (order: MarketplaceOrder): string => order.status === 'awaiting_payment' && order.payment.state === 'checkout_ready' && !order.slot?.holdExpired ? safeCheckoutUrl(order.payment.checkoutUrl, order.payment.provider) : ''

export function orderSummary(order: MarketplaceOrder) {
  // A free order has no currency, so it never reaches a currency formatter.
  const money = (minor: number) => order.currency ? formatMoney(minor, order.currency) : String(minor)
  const refund = order.refund.state === 'pending' ? `A refund of up to ${money(order.refund.pendingMinor)} is in progress.` : order.refund.state === 'partial' ? `${money(order.refund.refundedMinor)} has been refunded.` : order.refund.state === 'full' ? 'This order has been fully refunded.' : ''
  if (order.status === 'cancelled') {
    const due = order.cancellation?.refundDueMinor || order.attention?.refundDueMinor || 0
    const remaining = Math.max(0, due - order.refund.refundedMinor - order.refund.pendingMinor)
    return { tone: 'neutral', title: 'Cancelled', detail: remaining ? `A refund of ${money(remaining)} is still due. The publisher must issue it.` : (refund ? 'The refund status is shown below.' : 'No refund is due.'), refund }
  }
  if (order.status === 'confirmed') return { tone: 'good', title: order.kind === 'appointment' ? 'Booked' : order.payment.state === 'not_required' ? 'Access confirmed' : 'Payment confirmed', detail: order.kind === 'appointment' ? 'This time is reserved for you. Bloom has not sent a calendar invitation or email.' : 'Your access is ready.', refund }
  if (order.status === 'awaiting_payment') return { tone: 'wait', title: 'Waiting for payment', detail: order.slot?.holdExpiresAt ? `This time is held until ${formatInstant(order.slot.holdExpiresAt)}.` : 'Finish paying to get access.', refund }
  if (order.status === 'provider_pending') return { tone: 'wait', title: 'Confirming payment', detail: 'The payment provider has not given a final answer yet. This is not a failure; check again shortly.', refund }
  if (order.status === 'payment_failed') return { tone: 'bad', title: 'Payment did not go through', detail: 'Nothing was granted. You can start again from the offer.', refund }
  if (order.status === 'expired') return { tone: 'neutral', title: 'Hold expired', detail: 'The time was released. Choose a time again from the offer.', refund }
  const reasons: Record<string, string> = { late_payment_after_hold_expiry: 'Payment arrived after the hold expired, so no booking was made.', duplicate_purchase: 'This looks like a duplicate purchase, so no access was granted.', slot_unavailable: 'The time was no longer available when payment arrived, so no booking was made.', verification_mismatch: 'The payment could not be matched to this order, so no access was granted.', split_mismatch: 'The payment could not be matched to this order, so no access was granted.', cancellation_refund_due: 'A refund is due and has not been issued yet.' }
  const reason = order.attention ? reasons[order.attention.reason] : undefined
  return { tone: 'bad', title: 'Needs the publisher’s attention', detail: `${reason || 'Bloom could not finish this order.'} Contact the publisher for help.`, refund }
}
export function policyLines(config: unknown, kind: OfferKind): string[] {
  if (!isObj(config)) return []
  if (kind === 'digital-content') {
    const policy = nested(config, 'refundPolicy', 'digitalContent')
    if (!isObj(policy)) return []
    return [policy.refundable === true && typeof policy.windowDays === 'number' && policy.windowDays > 0 ? `Refund requests are considered for ${policy.windowDays} days after purchase.` : 'Discretionary refunds are not offered for courses.']
  }
  const policy = nested(config, 'cancellationPolicy', 'appointment')
  if (!isObj(policy)) return []
  const pct = (bps: unknown) => `${Math.round(Number(bps) / 100)}%`
  return [`Cancel at least ${policy.freeCancellationHoursBefore} hours before the start for ${pct(policy.refundBpsBeforeCutoff)} back; later cancellations get ${pct(policy.refundBpsAfterCutoff)}.`, 'Cancelling reports a refund due; the publisher issues it.']
}

const REVISION_STATUS: RevisionStatus[] = ['draft', 'submitted', 'published', 'rejected', 'withdrawn', 'superseded']
export const statusWords = { draft: 'Draft', submitted: 'In review', published: 'Live', rejected: 'Not approved', withdrawn: 'Withdrawn', superseded: 'Replaced' }
const subjectsOk = (value: unknown): value is string[] | undefined => value === undefined || (Array.isArray(value) && value.length <= 10 && value.every(item => text(item, 40, 1)))
const durationOk = (kind: OfferKind, minutes: unknown): boolean => kind === 'appointment' ? typeof minutes === 'number' && Number.isInteger(minutes) && minutes >= 5 && minutes <= 480 : minutes === null || minutes === undefined
export function validateOfferSummary(value: unknown): OfferSummary | null {
  if (!isObj(value) || typeof value.offerId !== 'string' || !ID.test(value.offerId) || !isOfferKind(value.kind) || typeof value.latestRevision !== 'number' || !Number.isInteger(value.latestRevision) || value.latestRevision < 1 || !isRevisionStatus(value.latestStatus)) return null
  const prices = validatePrices(value.prices, value.pricing)
  if (!text(value.title, 120, 1) || !prices || !durationOk(value.kind, value.durationMinutes)) return null
  if (!isPricing(value.pricing)) return null
  const published = value.publishedRevision ?? null
  if (published !== null && !(typeof published === 'number' && Number.isInteger(published) && published >= 1 && published <= value.latestRevision)) return null
  if (value.seller !== undefined && !(isObj(value.seller) && text(value.seller.displayName, 80, 1))) return null
  return { offerId: value.offerId, kind: value.kind, latestRevision: value.latestRevision, latestStatus: value.latestStatus, publishedRevision: published, title: value.title, pricing: value.pricing, prices, durationMinutes: value.kind === 'appointment' && typeof value.durationMinutes === 'number' ? value.durationMinutes : null, sellerName: isObj(value.seller) && typeof value.seller.displayName === 'string' ? value.seller.displayName : '' }
}
export function validateRevision(value: unknown, offerId: string): OfferRevision | null {
  if (!isObj(value) || value.offerId !== offerId || typeof value.revision !== 'number' || !Number.isInteger(value.revision) || value.revision < 1 || !isRevisionStatus(value.status) || !isOfferKind(value.kind) || !durationOk(value.kind, value.durationMinutes)) return null
  const prices = validatePrices(value.prices, value.pricing)
  if (!isPricing(value.pricing) || !text(value.title, 120, 1) || !text(value.summary, 500, 1) || !prices) return null
  const payload = value.protectedPayload
  if (!isPlain(payload) || Object.keys(payload).length !== 2 || payload.version !== 1 || !isPlain(payload.data) || byteLength(payload) > PAYLOAD_LIMIT) return null
  if (!(value.rejectionReason === undefined || value.rejectionReason === null || text(value.rejectionReason, 300))) return null
  return { offerId, revision: value.revision, status: value.status, kind: value.kind, durationMinutes: value.kind === 'appointment' && typeof value.durationMinutes === 'number' ? value.durationMinutes : null, title: value.title, summary: value.summary, pricing: value.pricing, prices, protectedPayload: payload, rejectionReason: typeof value.rejectionReason === 'string' ? value.rejectionReason : '', sellerName: isObj(value.seller) && text(value.seller.displayName, 80, 1) ? value.seller.displayName : '' }
}

// ---- Seller ---------------------------------------------------------------------------------------------------
export function validateSeller(value: unknown): Seller | null {
  if (!isObj(value) || (value.status !== 'pending' && value.status !== 'approved' && value.status !== 'restricted') || !text(value.displayName, 80, 1) || typeof value.profileRevision !== 'number' || !Number.isInteger(value.profileRevision) || value.profileRevision < 1) return null
  if (!(value.bio === undefined || value.bio === null || text(value.bio, 600)) || !subjectsOk(value.subjects) || !(value.restrictionReason === undefined || value.restrictionReason === null || text(value.restrictionReason, 300))) return null
  return {
    sellerId: String(value.sellerId || ''), status: value.status, displayName: value.displayName, bio: value.bio || '',
    subjects: value.subjects ? [...value.subjects] : [], restrictionReason: value.restrictionReason || '',
    profileRevision: value.profileRevision, settlement: { state: nested(value, 'settlement', 'state') === 'bound' ? 'bound' : 'unbound' },
  }
}

// Seller fulfilment projection (order-list, audience seller). Only what a mentor needs: who, which session, when, and its state.
const validZone = (zone: unknown): zone is string => { if (typeof zone !== 'string') return false; try { new Intl.DateTimeFormat('en', { timeZone: zone }); return zone.length > 0 && zone.length <= 64 } catch { return false } }
const validDate = (value: unknown): value is string => typeof value === 'string' && value.length <= 40 && Number.isFinite(Date.parse(value))
// Returns the item, null when malformed, or false for digital fulfilment (deliberately not listed in Bookings).
export function validateSellerOrder(value: unknown): SellerOrder | false | null {
  if (!isObj(value) || typeof value.orderId !== 'string' || !ID.test(value.orderId) || (value.status !== 'confirmed' && value.status !== 'cancelled') || !isOfferKind(value.kind)) return null
  const offer = value.offer
  if (!isObj(offer) || typeof offer.offerId !== 'string' || !ID.test(offer.offerId) || typeof offer.revision !== 'number' || !Number.isInteger(offer.revision) || offer.revision < 1 || !text(offer.title, 120, 1)) return null
  if (!isObj(value.learner) || !text(value.learner.displayName, 80, 1) || !validDate(value.confirmedAt)) return null
  if (value.kind !== 'appointment') return value.slot === null ? false : null
  const slot = value.slot
  if (!isObj(slot) || !text(slot.slotId, 160, 1) || !validDate(slot.startsAt) || !validDate(slot.endsAt) || Date.parse(slot.endsAt) <= Date.parse(slot.startsAt) || !validZone(slot.timezone)) return null
  let cancellation: SellerOrder['cancellation'] = null
  if (value.status === 'cancelled' || (value.cancellation !== null && value.cancellation !== undefined)) {
    const c = value.cancellation
    if (value.status !== 'cancelled' || !isObj(c) || !validDate(c.at) || (c.by !== 'buyer' && c.by !== 'operator')) return null
    const reason = c.reason === undefined || c.reason === null ? '' : (text(c.reason, 300) ? c.reason : null)
    const beforeCutoff = c.beforeCutoff === undefined || c.beforeCutoff === null ? null : (typeof c.beforeCutoff === 'boolean' ? c.beforeCutoff : undefined)
    if (reason === null || beforeCutoff === undefined) return null
    cancellation = { at: c.at, by: c.by === 'buyer' ? 'buyer' : 'operator', reason, beforeCutoff }
  }
  return { orderId: value.orderId, status: value.status, kind: 'appointment', offer: { offerId: offer.offerId, revision: offer.revision, title: offer.title }, learner: { displayName: value.learner.displayName }, slot: { slotId: slot.slotId, startsAt: slot.startsAt, endsAt: slot.endsAt, timezone: slot.timezone }, confirmedAt: value.confirmedAt, cancellation }
}

// ---- Operator review (role-gated by the server; Bloom exposes review only, never configuration, settlement or refunds) ----
export const validateReviewSeller = (value: unknown): Seller | null => { const seller = validateSeller(value); return seller && ID.test(seller.sellerId) && seller.status === 'pending' ? seller : null }
const invalidReview = (message: string) => new MarketplaceError('INPUT_INVALID', message)
function reviewReason(action: string, rejecting: string, reason: unknown): string {
  const note = String(reason || '').trim()
  if (note.length > 300) throw invalidReview('Keep the reason to 300 characters.')
  if (action === rejecting && !note) throw invalidReview('Give a reason so the creator knows what to change.')
  return action === rejecting ? note : ''
}
export async function reviewSeller(seller: Seller, action: 'approve' | 'restrict', reason: unknown, ctx: RequestContext): Promise<Seller> {
  if (!ID.test(seller.sellerId) || !Number.isInteger(seller.profileRevision) || seller.profileRevision < 1 || (action !== 'approve' && action !== 'restrict')) throw invalidReview('This profile cannot be reviewed.')
  const note = reviewReason(action, 'restrict', reason)
  const input = { sellerId: seller.sellerId, action, expectedRevision: seller.profileRevision, ...(note ? { reason: note } : {}) }
  const result = await writeCall('seller-review', input, { ...ctx, slot: `seller-review:${seller.sellerId}:${seller.profileRevision}`, timeoutMs: 20000 })
  const next = validateSeller(isObj(result) ? result.seller : undefined)
  if (!next || next.sellerId !== seller.sellerId || next.status !== (action === 'approve' ? 'approved' : 'restricted')) throw bad('a review result that did not match the profile')
  return next
}
// The queue row is only a pointer. Review is always of the exact latest submitted revision the server returns for it.
export async function loadReviewPreview(item: OfferSummary, ctx: RequestContext): Promise<{ offer: OfferSummary; revision: OfferRevision }> {
  if (!ID.test(item.offerId) || !Number.isInteger(item.latestRevision) || item.latestRevision < 1 || item.latestStatus !== 'submitted') throw invalidReview('This offer cannot be reviewed.')
  const result = await mcall('offer-preview', { offerId: item.offerId, revision: item.latestRevision }, { ...ctx, timeoutMs: 15000 })
  if (isObj(result) && result.state && result.state !== 'ready') throw new MarketplaceError('NOT_READY', stateNotice(result.state) || 'Review is not available right now.')
  if (!isObj(result) || (result.audience !== 'seller' && result.audience !== 'operator')) throw bad('an unreadable review preview')
  const offer = validateOfferSummary(result.offer); const revision = offer && validateRevision(result.revision, item.offerId)
  if (!offer || !revision) throw bad('an unreadable review preview')
  if (offer.offerId !== item.offerId || offer.latestRevision !== item.latestRevision || revision.revision !== item.latestRevision || revision.status !== 'submitted' || revision.kind !== offer.kind) throw new MarketplaceError('PREVIEW_STALE', 'This offer changed after the queue loaded. Refresh the queue and open it again.')
  return { offer, revision }
}
export async function reviewOffer(revision: OfferRevision, action: 'publish' | 'reject', reason: unknown, ctx: RequestContext): Promise<OfferRevision> {
  if (!ID.test(revision.offerId) || !Number.isInteger(revision.revision) || revision.revision < 1 || revision.status !== 'submitted' || (action !== 'publish' && action !== 'reject')) throw invalidReview('This offer cannot be reviewed.')
  const note = reviewReason(action, 'reject', reason)
  const input = { offerId: revision.offerId, revision: revision.revision, action, ...(note ? { reason: note } : {}) }
  const result = await writeCall('offer-review', input, { ...ctx, slot: `offer-review:${revision.offerId}:${revision.revision}`, timeoutMs: 30000 })
  const offer = validateOfferSummary(isObj(result) ? result.offer : undefined); const next = offer && validateRevision(isObj(result) ? result.revision : undefined, revision.offerId)
  if (!offer || !next || next.revision !== revision.revision || next.status !== (action === 'publish' ? 'published' : 'rejected')) throw bad('a review result that did not match the offer')
  return next
}
export const SHARING_NOTICE = 'Bloom shares your Goalmatic display name with the creator or mentor for fulfillment.'
export async function loadSeller(ctx: RequestContext): Promise<{ state: MarketplaceState; seller: Seller | null }> {
  const result = await mcall('seller-get', {}, ctx)
  if (!isObj(result) || !isMarketplaceState(result.state)) throw bad('an unreadable seller profile')
  if (result.state !== 'ready' || result.seller === null) return { state: result.state, seller: null }
  const seller = validateSeller(result.seller)
  if (!seller) throw bad('an unreadable seller profile')
  return { state: result.state, seller }
}
export const profileInput = (seller: Seller) => ({ expectedRevision: seller.profileRevision, displayName: seller.displayName, bio: seller.bio, subjects: seller.subjects })
// What the server lets this seller do right now. The UI mirrors it; the server stays the authority.
export function sellerGate(status: MarketplaceStatus | null | undefined, seller: Seller | null | undefined) {
  const ready = status?.state === 'ready' && Boolean(seller)
  const caps = status?.capabilities
  const activeSeller = ready ? seller : null
  return {
    canSave: Boolean(activeSeller && activeSeller.status !== 'restricted'),
    canSubmit: Boolean(activeSeller && activeSeller.status === 'approved'),
    free: ready && caps?.freeOffers === true,
    appointment: ready && caps?.appointments === true,
    paid: ready && caps?.paidOffers === true && status?.config?.paymentsEnabled === true && Boolean(status.config.money) && seller?.settlement.state === 'bound',
  }
}
export const parseSubjects = (value: unknown): string[] => { const seen = new Set<string>(); return String(value).split(/[\n,]/).map(item => item.trim()).filter(item => item.length > 0 && !seen.has(item.toLowerCase()) && Boolean(seen.add(item.toLowerCase()))) }

// ---- Paging -----------------------------------------------------------------------------------------------------
// One pager = one filter snapshot. Cursors only ever go back with the filters that produced them.
export function createPager<T>({ name, buildInput, normalize, key, onPage, limit = 20, maxEmptyRun = 4, maxItems = 500 }: PagerOptions<T>) {
  const s = shallowReactive<PagerState<T>>({ status: 'idle', items: new Array<T>(), nextCursor: null, scanLimited: false, searchBounded: false, serverState: '', error: '', moreError: '', loadingMore: false, stalled: false, skipped: 0, bindingStale: false })
  let controller: AbortController | null = null; let scope: RuntimeScope | null = null; let epoch = 0; let params: UnknownRecord = {}; let seen = new Set<string>(); let cursors = new Set<string>()
  const abort = () => { epoch++; controller?.abort(); controller = null }
  async function run(cursor: string | null, mine: number) {
    let next = cursor; let empties = 0; let found = 0
    for (;;) {
      if (!scope || !controller) throw staleScope()
      const result = await mcall(name, { ...buildInput(params), limit, ...(next ? { cursor: next } : {}) }, { scope, signal: controller.signal })
      if (mine !== epoch) return
      if (!isObj(result) || !Array.isArray(result.items) || result.items.length > limit || !isMarketplaceState(result.state)) throw bad('an unreadable list')
      if (result.nextCursor !== null && result.nextCursor !== undefined && (typeof result.nextCursor !== 'string' || !result.nextCursor || result.nextCursor.length > 600)) throw bad('an unreadable list position')
      onPage?.({ ...result, state: result.state, items: result.items })
      s.serverState = result.state; s.scanLimited = result.scanLimited === true; s.searchBounded = result.searchBounded === true
      if (result.state !== 'ready') { s.items = []; s.nextCursor = null; s.stalled = false; return }
      let fresh = 0
      for (const raw of result.items) {
        const item = normalize(raw)
        if (item === false) continue // deliberately not listed in this view; not counted as unreadable
        if (!item) { s.skipped++; continue }
        const id = key(item)
        if (seen.has(id)) continue
        seen.add(id); s.items.push(item); fresh++
      }
      found += fresh
      next = typeof result.nextCursor === 'string' ? result.nextCursor : null
      if (next && cursors.has(next)) throw bad('a list that repeated itself')
      if (next) cursors.add(next)
      s.nextCursor = s.items.length >= maxItems ? null : next
      if (found || !next || s.items.length >= maxItems) { s.stalled = false; return }
      if (++empties > maxEmptyRun) { s.stalled = true; return }
    }
  }
  async function go(cursor: string | null, initial: boolean) {
    const mine = epoch
    try {
      await run(cursor, mine)
      if (mine === epoch) { s.status = 'ready'; s.error = ''; s.moreError = '' }
    } catch (error) {
      if (mine !== epoch || isIgnorable(error)) return
      const failure = classify(error, controller?.signal)
      s.bindingStale = failure.code === 'SELLER_BINDING_STALE'
      if (initial) { s.status = 'error'; s.error = failure.message } else s.moreError = failure.message
    } finally { if (mine === epoch) s.loadingMore = false }
  }
  function start(next: UnknownRecord = {}) {
    abort(); epoch++
    Object.assign(s, { status: 'loading', items: [], nextCursor: null, scanLimited: false, searchBounded: false, serverState: '', error: '', moreError: '', loadingMore: false, stalled: false, skipped: 0, bindingStale: false })
    seen = new Set(); cursors = new Set(); params = { ...next }
    try { scope = currentScope() } catch (error) { s.status = 'error'; s.error = error instanceof Error ? error.message : String(error); return Promise.resolve() }
    controller = new AbortController()
    return go(null, true)
  }
  function more() {
    if (s.loadingMore || !s.nextCursor || !controller) return Promise.resolve()
    s.loadingMore = true; s.moreError = ''
    return go(s.nextCursor, false)
  }
  if (getCurrentInstance()) {
    onBeforeUnmount(abort)
    watch(scopeToken, () => { if (s.status !== 'idle') { abort(); Object.assign(s, { status: 'error', error: STALE_MESSAGE, items: [], nextCursor: null, loadingMore: false }) } })
  }
  return { state: s, start, more, abort }
}

// ---- Orders -----------------------------------------------------------------------------------------------------
const ORDER_ID = /^[A-Za-z0-9_-]{4,160}$/
export const parseOrderId = (value: unknown): string => typeof value === 'string' && ORDER_ID.test(value) ? value : ''
export async function getOrder(orderId: string, ctx: RequestContext): Promise<MarketplaceOrder> {
  const result = await mcall('order-get', { orderId }, { ...ctx, timeoutMs: 15000 })
  if (isObj(result) && result.state && result.state !== 'ready') throw new MarketplaceError('NOT_READY', stateNotice(result.state) || 'Community offers are not available right now.')
  const rawOrder = isObj(result) ? result.order : undefined
  const order = validateOrder(rawOrder)
  if (!order || order.orderId !== orderId) throw rawOrder ? bad('an order that did not match your request') : new MarketplaceError('ORDER_NOT_FOUND', FRIENDLY.ORDER_NOT_FOUND ?? 'Bloom could not find this order in this workspace.')
  return order
}
export async function refreshOrder(orderId: string, tag: string, ctx: RequestContext): Promise<{ order: MarketplaceOrder; providerLookup: string }> {
  const result = await writeCall('order-refresh', { orderId }, { ...ctx, slot: `refresh:${orderId}:${tag}`, timeoutMs: 45000 })
  const order = validateOrder(isObj(result) ? result.order : undefined)
  if (!order || order.orderId !== orderId) throw bad('an order that did not match your request')
  return { order, providerLookup: String(isObj(result) ? result.providerLookup || '' : '') }
}
// Return flow: one read, then at most one provider refresh. Success is whatever the server then says; never the URL.
export async function reconcileOrder(orderId: string, tag: string, ctx: RequestContext): Promise<{ order: MarketplaceOrder; providerLookup: string }> {
  const before = await getOrder(orderId, ctx)
  if (before.status === 'confirmed' && ['verified', 'not_required'].includes(before.payment.state)) return { order: before, providerLookup: 'already_verified' }
  return refreshOrder(orderId, tag, ctx)
}
// Paid checkout sends the learner's chosen currency; free checkout omits it. The retry slot includes the currency, so an
// uncertain retry in one currency keeps its key and a different currency never reuses it.
// Returns { order, switched }. `switched` is the just-selected price when the server returned an already-started order
// frozen in a different published currency or amount; the caller must show that order and not redirect.
export async function startCheckout(offer: PublicOffer, slot: MarketplaceSlot | null, currency: unknown, ctx: RequestContext): Promise<{ order: MarketplaceOrder; switched: Price | null }> {
  const selected = offer.pricing === 'paid' ? findPrice(offer, currency) : null
  if (offer.pricing === 'paid' && !selected) throw new MarketplaceError('CURRENCY_INVALID', 'Choose one of the prices listed for this offer.')
  if (offer.kind === 'appointment' && !slot) throw new MarketplaceError('SLOT_REQUIRED', 'Choose a time to continue.')
  const input = { offerId: offer.offerId, expectedRevision: offer.revision, ...(offer.kind === 'appointment' && slot ? { slotId: slot.slotId } : {}), ...(selected ? { currency: selected.currency } : {}), returnPath: '/purchases' }
  const result = await writeCall('checkout', input, { ...ctx, slot: `checkout:${offer.offerId}:${offer.revision}:${slot?.slotId || ''}:${selected?.currency || ''}`, timeoutMs: 45000 })
  const order = validateOrder(isObj(result) ? result.order : undefined)
  if (order && order.offer.offerId === offer.offerId && order.offer.revision !== offer.revision) {
    throw new MarketplaceError('EXISTING_PURCHASE_REVISION', 'You already have an order for an earlier version of this offer. Bloom did not open or charge for the version on this page.', { existingOrder: order })
  }
  if (!order || !orderMatches(order, offer, slot)) throw new MarketplaceError('ORDER_MISMATCH', 'Bloom received an order that does not match the offer you were viewing, so it did not continue. Nothing was opened.')
  const switched = selected && (order.offer.currency !== selected.currency || order.offer.priceMinor !== selected.priceMinor) ? selected : null
  return { order, switched }
}
export async function cancelBooking(orderId: string, reason: string, ctx: RequestContext): Promise<MarketplaceOrder> {
  const input = { orderId, ...(reason ? { reason } : {}) }
  const result = await writeCall('booking-cancel', input, { ...ctx, slot: `cancel:${orderId}`, timeoutMs: 20000 })
  const order = validateOrder(isObj(result) ? result.order : undefined)
  if (!order || order.orderId !== orderId) throw bad('an order that did not match your request')
  return order
}

// ---- Earnings ---------------------------------------------------------------------------------------------------
// One summary per currency, never combined. Each item is exactly the frozen wire shape below; there is no result-level
// fallback and any malformed item rejects the whole set. settlementObserved is provider transfer observation (Bachs/provider
// balance movement) only: not a bank payout, a withdrawable balance or proof of receipt. allocatedMinor is a contractual
// allocation, not received cash. recoveryDueMinor is separate refund exposure and never enters the observation equations.
const SUMMARY_KEYS = ['currency', 'allocatedMinor', 'reversedMinor', 'netAllocatedMinor', 'refundedGrossMinor', 'recoveryDueMinor', 'pendingSettlementObservationMinor', 'settlementObserved']
const SUMMARY_AMOUNTS = SUMMARY_KEYS.filter(key => key.endsWith('Minor'))
const OBSERVATION_STATES = ['not_observed', 'partial', 'observed', 'attention']
const exactKeys = (value: unknown, keys: string[]): value is UnknownRecord => isObj(value) && Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key))
export function validateEarningsSummaries(result: unknown): EarningsSummary[] | null {
  if (!isObj(result) || result.state !== 'ready') return null
  const unreadable = () => bad('an unreadable earnings summary')
  if (!Array.isArray(result.summaries) || result.summaries.length > SUPPORTED_CURRENCIES.length) throw unreadable()
  const seen = new Set<Currency>()
  const summaries = result.summaries.map(raw => {
    if (!exactKeys(raw, SUMMARY_KEYS) || !isCurrency(raw.currency) || seen.has(raw.currency)) throw unreadable()
    if (SUMMARY_AMOUNTS.some(key => typeof raw[key] !== 'number' || !Number.isSafeInteger(raw[key]) || Number(raw[key]) < 0)) throw unreadable()
    const allocatedMinor = Number(raw.allocatedMinor); const reversedMinor = Number(raw.reversedMinor); const netAllocatedMinor = Number(raw.netAllocatedMinor)
    const refundedGrossMinor = Number(raw.refundedGrossMinor); const recoveryDueMinor = Number(raw.recoveryDueMinor); const pendingSettlementObservationMinor = Number(raw.pendingSettlementObservationMinor)
    if (reversedMinor > allocatedMinor || netAllocatedMinor !== allocatedMinor - reversedMinor) throw unreadable()
    const observation = raw.settlementObserved
    if (!exactKeys(observation, ['state', 'observedMinor']) || (observation.state !== 'not_observed' && observation.state !== 'partial' && observation.state !== 'observed' && observation.state !== 'attention')) throw unreadable()
    const { state, observedMinor } = observation
    if ((observedMinor === null) !== (state === 'not_observed') || (observedMinor !== null && (typeof observedMinor !== 'number' || !Number.isSafeInteger(observedMinor) || observedMinor < 0))) throw unreadable()
    const net = netAllocatedMinor
    if (pendingSettlementObservationMinor !== Math.max(0, net - (observedMinor ?? 0))) throw unreadable()
    if ((state === 'partial' && (typeof observedMinor !== 'number' || observedMinor >= net)) || (state === 'observed' && observedMinor !== net)) throw unreadable()
    seen.add(raw.currency)
    const summary: EarningsSummary = { currency: raw.currency, allocatedMinor, reversedMinor, netAllocatedMinor: net, refundedGrossMinor, recoveryDueMinor, pendingSettlementObservationMinor, settlementObserved: { state, observedMinor: typeof observedMinor === 'number' ? observedMinor : null } }
    return summary
  })
  return sortPrices(summaries)
}

// ---- Course payloads --------------------------------------------------------------------------------------------
export const PAYLOAD_LIMIT = 61440
export const RIGHTS_OPTIONS = { original: 'I created this material myself.', licensed: 'I have the rights or written permission to sell it.' }
export const AI_OPTIONS = { none: 'No AI assistance was used.', assisted: 'AI helped draft or edit parts of it, and I reviewed it.', generated: 'Most of it was AI-generated, and I reviewed it.' }
export const byteLength = (value: unknown): number => new TextEncoder().encode(typeof value === 'string' ? value : JSON.stringify(value)).length
// Structural check only (not a PII scanner): explicit identity-ID/reference keys such as subjectId, accountId, ownerId, userId,
// installationId, sellerId, buyerId, merchantAccountId or uid. Generic content keys like subject, account and owner are fine.
const IDENTITY_KEY = /^(uid|.*(subject|account|owner|user|installation|install|seller|buyer|operator|publisher|merchant|tenant)(id|ids|ref|reference|uid))$/
const isIdentityKey = (key: string) => IDENTITY_KEY.test(key.toLowerCase().replace(/[^a-z0-9]/g, ''))
const COLORS = ['leaf', 'sky', 'sun', 'coral', 'lilac']
const httpsLink = (value: unknown): string => { try { const url = new URL(String(value)); return url.protocol === 'https:' && !url.username && !url.password && url.href.length <= 2048 ? url.href : '' } catch { return '' } }
const mentionedUrls = (value: unknown): string[] => (String(value).match(/(?:https?:\/\/|www\.)[^\s<>"'`)\]]+/gi) || []).map(raw => { const clean = raw.replace(/[.,;:!?]+$/, ''); try { return new URL(/^www\./i.test(clean) ? `https://${clean}` : clean).href } catch { return clean } })
function identityValues(): Set<string> { const ids = String(bloom.state.scopeKey || '').split(':').filter(Boolean); const account = bloom.state.account; if (isObj(account) && account.id) ids.push(String(account.id)); return new Set(ids) }
function walk(value: unknown, visit: (key: string | null, value: unknown) => void, depth = 0): void {
  if (depth > 10) throw new Error('too deeply nested')
  if (Array.isArray(value)) value.forEach(item => walk(item, visit, depth + 1))
  else if (isObj(value)) for (const [key, item] of Object.entries(value)) { visit(key, item); walk(item, visit, depth + 1) }
  else visit(null, value)
}
const unlisted = (content: unknown, links: SharedLink[]): string[] => {
  const allowed = new Set(links.map(link => link.url)); const found: string[] = []
  walk(content, (key, value) => { if (key === null && typeof value === 'string') found.push(...mentionedUrls(value)) })
  return [...new Set(found.filter(url => !allowed.has(url)))]
}
const APP_MEDIA_ASSET = '/learning/town-square.png'
const mediaReferenceProblems = (experience: LessonExperience | undefined, links: SharedLink[]): Array<{ mediaId: string; field: string; value: string }> => {
  const allowed = new Set(links.map(link => link.url)); const problems: Array<{ mediaId: string; field: string; value: string }> = []
  for (const media of experience?.media || []) {
    const src = media.kind === 'speech' ? undefined : media.src
    const references: Array<{ field: string; value: string | undefined }> = [{ field: 'src', value: src }, { field: 'sourceUrl', value: media.sourceUrl }]
    for (const { field, value } of references) {
      if (value === undefined) continue
      if (media.kind === 'speech' && field === 'src') { problems.push({ mediaId: media.id, field, value: String(value) }); continue }
      if (value === APP_MEDIA_ASSET) continue
      const remote = httpsLink(value)
      if (!remote || remote !== value || !allowed.has(remote)) problems.push({ mediaId: media.id, field, value: String(value) })
    }
  }
  return problems
}

// Library provenance. A copy of a built-in Library course carries `catalog`; the payload keeps only { catalogId, catalogRevision } as
// `data.catalogOrigin` so the paid-publishing hold survives saving, reopening and importing. It holds no account, user or workspace identity.
const CATALOG_ORIGIN_ID = /^[a-z0-9][a-z0-9.-]{2,59}$/
const validCatalogOrigin = (value: unknown): value is { catalogId: string; catalogRevision: number } => isPlain(value) && Object.keys(value).length === 2 && Object.hasOwn(value, 'catalogId') && Object.hasOwn(value, 'catalogRevision')
  && typeof value.catalogId === 'string' && CATALOG_ORIGIN_ID.test(value.catalogId) && typeof value.catalogRevision === 'number' && Number.isInteger(value.catalogRevision) && value.catalogRevision >= 1 && value.catalogRevision <= 9999
// True when a protected course payload is marked as derived from the Library. Any present marker counts, even a malformed one, so the hold fails closed.
export const isCatalogDerivedPayload = (payload: unknown): boolean => isPlain(payload) && isPlain(payload.data) && Object.hasOwn(payload.data, 'catalogOrigin')
// Imported copies keep one stable stamp per access record for the session, so a retried import saves the same document.
const importStamps = new Map<string, string>()
const importStamp = (id: string): string => { const existing = importStamps.get(id); if (existing) return existing; const created = new Date().toISOString(); importStamps.set(id, created); return created }

// Seller side. Whitelist only; returns the exact wrapper that would be saved, what was left out, and any blocking problems.
export function buildCoursePayload(course: Course, choice: BuildPayloadChoice = {}) {
  const problems: string[] = []
  let origin: { catalogId: string; catalogRevision: number } | null = null
  if (course.catalog !== undefined && course.catalog !== null) {
    const source = { catalogId: course.catalog.catalogId, catalogRevision: course.catalog.catalogRevision }
    if (validCatalogOrigin(source)) origin = source
    else problems.push('This course’s Library details are unreadable, so it cannot be shared.')
  }
  const selected = new Set(choice.linkIds || [])
  const links: SharedLink[] = []; const linkIdFor = new Map<string, string>()
  for (const source of course.sources || []) {
    if (!selected.has(source.id)) continue
    const url = source.kind === 'reference-link' && !source.excerpt ? httpsLink(source.url) : ''
    if (!url) { problems.push(`“${source.title}” cannot be shared. Only plain HTTPS reference links can be included.`); continue }
    const id = `link-${links.length + 1}`; linkIdFor.set(source.id, id)
    links.push({ id, title: source.title.slice(0, 160), author: (source.owner || '').slice(0, 120), url })
  }
  let expectations: CourseExpectations | undefined
  if (course.expectations !== undefined) {
    try { expectations = copyExpectations(course.expectations) }
    catch { problems.push('This course’s expectations are unreadable. Fix them before sharing the course.') }
  }
  const lessons: ProjectedLesson[] = (course.lessons || []).map((lesson, index) => {
    const projected: ProjectedLesson = {
      id: `lesson-${index + 1}`, title: lesson.title, duration: lesson.duration, explanation: lesson.explanation, example: lesson.example, question: lesson.question, options: [...lesson.options],
      correctAnswer: lesson.correctAnswer, answerExplanation: lesson.answerExplanation, hint: lesson.hint || '', linkRefs: (lesson.sourceRefs || []).flatMap(ref => { const linked = linkIdFor.get(ref); return linked ? [linked] : [] }),
    }
    if (lesson.experience !== undefined) {
      try {
        projected.experience = copyExperience(lesson.experience)
        const blocked = mediaReferenceProblems(projected.experience, links)
        if (blocked.length) {
          const names = blocked.slice(0, 3).map(item => item.value).join(', ')
          problems.push(`“${lesson.title}” uses media that is not a selected reference link or Bloom’s shared town-square image: ${names}${blocked.length > 3 ? ' and more' : ''}. Select each remote media URL as a reference link, or remove it.`)
        }
      } catch { problems.push(`“${lesson.title}” has unreadable media or practice activities. Fix the lesson experience before sharing the course.`) }
    }
    return projected
  })
  if (!lessons.length) problems.push('This course has no lessons.')
  if (!choice.rights) problems.push('Choose the rights statement.')
  if (!choice.ai) problems.push('Choose the AI-assistance statement.')
  const outside = unlisted({ lessons, ...(expectations ? { expectations } : {}) }, links)
  if (outside.length) problems.push(`Lessons mention ${outside.slice(0, 3).join(', ')}${outside.length > 3 ? ' and more' : ''}. Select it as a reference link, or remove it from the lesson.`)
  const payload: ProtectedCoursePayload = { version: 1, data: { format: 'bloom-course', schemaVersion: 1, course: { title: course.title, topic: course.subject, goal: course.goal || '', pathName: course.pathName || '', color: course.color, ...(expectations ? { expectations } : {}), lessons }, links, disclosures: { rights: choice.rights || '', aiAssistance: choice.ai || '' }, ...(origin ? { catalogOrigin: origin } : {}) } }
  const own = identityValues()
  try { walk(payload, (_, value) => { if (typeof value === 'string' && own.has(value)) throw new Error('identifier') }) } catch { problems.push('The course contains an account identifier. Remove it before sharing.') }
  const bytes = byteLength(payload)
  if (bytes > PAYLOAD_LIMIT) problems.push(`The course is ${bytes.toLocaleString()} bytes; an offer holds at most ${PAYLOAD_LIMIT.toLocaleString()}. Split it into smaller courses.`)
  const omissions = [
    { label: 'Private notes', count: (course.notes || []).length }, { label: 'Practice attempts', count: (course.attempts || []).length },
    { label: 'Source quotes in lessons', count: (course.lessons || []).reduce((n, lesson) => n + (lesson.evidence || []).length, 0) },
    { label: 'Captured pages and note excerpts', count: (course.sources || []).filter(source => source.kind !== 'reference-link' || source.excerpt).length },
    { label: 'Reference links not selected', count: (course.sources || []).filter(source => source.kind === 'reference-link' && !source.excerpt && !selected.has(source.id)).length },
  ].filter(item => item.count > 0)
  return { payload, links, omissions, bytes, problems }
}

// Buyer side. Strict: unknown keys, identity-like keys, oversize data, or URLs without link metadata all reject the import.
interface SanitizedWireLesson { id: string; title: string; duration: number; explanation: string; example: string; question: string; options: string[]; correctAnswer: number; answerExplanation: string; hint: string; linkRefs: string[]; experience?: LessonExperience }
const isCourseColor = (value: unknown): value is CourseColor => value === 'leaf' || value === 'sky' || value === 'sun' || value === 'coral' || value === 'lilac'
const isRightsChoice = (value: unknown): value is keyof typeof RIGHTS_OPTIONS => value === 'original' || value === 'licensed'
const isAiChoice = (value: unknown): value is keyof typeof AI_OPTIONS => value === 'none' || value === 'assisted' || value === 'generated'

export const importedCourseId = (entitlementId: unknown): string => /^[A-Za-z0-9_-]{4,120}$/.test(String(entitlementId)) ? `market-${entitlementId}` : ''
export function sanitizeCoursePayload(snapshot: unknown, entitlementId: unknown): ImportedCourse {
  const fail = (why: string): never => { throw new MarketplaceError('PAYLOAD_INVALID', `This purchase cannot be added to your library: ${why} Nothing was saved.`) }
  const exact = (value: unknown, keys: string[]): value is UnknownRecord => isPlain(value) && Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key))
  const exactRecord = (value: unknown, keys: string[], why: string): UnknownRecord => {
    if (exact(value, keys)) return value
    return fail(why)
  }
  const plainRecord = (value: unknown, why: string): UnknownRecord => isPlain(value) ? value : fail(why)
  const safeText = (value: unknown, max: number, min: number, why: string): string => text(value, max, min) ? value : fail(why)
  const safeInteger = (value: unknown, min: number, max: number, why: string): number => typeof value === 'number' && Number.isInteger(value) && value >= min && value <= max ? value : fail(why)
  const id = importedCourseId(entitlementId)
  if (!id) fail('its access record is unreadable.')
  const protectedSnapshot = exactRecord(snapshot, ['version', 'data'], 'its content has an unexpected format.')
  if (protectedSnapshot.version !== 1) fail('its content has an unexpected format.')
  const data = plainRecord(protectedSnapshot.data, 'its content has an unexpected format.')
  if (byteLength(protectedSnapshot) > PAYLOAD_LIMIT) fail('its content is larger than allowed.')
  const own = identityValues()
  try { walk(data, (key, value) => { if ((key && isIdentityKey(key)) || (typeof value === 'string' && own.has(value))) throw new Error('identity') }) } catch { fail('its content contains platform identity fields or identifiers.') }
  // `catalogOrigin` is the only optional key. Older payloads without it still read; any other extra key still rejects.
  const hasOrigin = Object.hasOwn(data, 'catalogOrigin')
  if (!exact(data, hasOrigin ? ['format', 'schemaVersion', 'course', 'links', 'disclosures', 'catalogOrigin'] : ['format', 'schemaVersion', 'course', 'links', 'disclosures']) || data.format !== 'bloom-course' || data.schemaVersion !== 1) fail('it is not a Bloom course.')
  if (hasOrigin && !validCatalogOrigin(data.catalogOrigin)) fail('its Library details are unreadable.')
  const disclosures = exactRecord(data.disclosures, ['rights', 'aiAssistance'], 'its disclosures are missing.')
  if (!isRightsChoice(disclosures.rights) || !isAiChoice(disclosures.aiAssistance)) fail('its disclosures are missing.')
  const linkValues = Array.isArray(data.links) ? data.links : fail('its links are unreadable.')
  if (linkValues.length > 20) fail('its links are unreadable.')
  const linkIds = new Set<string>()
  const links: SharedLink[] = linkValues.map((link: unknown) => {
    const trusted = exactRecord(link, ['id', 'title', 'author', 'url'], 'a reference link is not safe.')
    const linkId = safeText(trusted.id, 20, 1, 'a reference link is not safe.'), title = safeText(trusted.title, 160, 1, 'a reference link is not safe.'), author = safeText(trusted.author, 120, 0, 'a reference link is not safe.'), url = safeText(trusted.url, Number.MAX_SAFE_INTEGER, 1, 'a reference link is not safe.')
    if (!/^link-\d{1,2}$/.test(linkId) || linkIds.has(linkId) || httpsLink(url) !== url) fail('a reference link is not safe.')
    linkIds.add(linkId); return { id: linkId, title, author, url }
  })
  const rawCourse = plainRecord(data.course, 'the course details are unreadable.')
  const hasExpectations = Object.hasOwn(rawCourse, 'expectations')
  const course = exactRecord(rawCourse, hasExpectations ? ['title', 'topic', 'goal', 'pathName', 'color', 'expectations', 'lessons'] : ['title', 'topic', 'goal', 'pathName', 'color', 'lessons'], 'the course details are unreadable.')
  const lessonValues = Array.isArray(course.lessons) ? course.lessons : fail('the course details are unreadable.')
  const courseTitle = safeText(course.title, 120, 1, 'the course details are unreadable.'), courseTopic = safeText(course.topic, 80, 1, 'the course details are unreadable.'), courseGoal = safeText(course.goal, 240, 0, 'the course details are unreadable.'), coursePathName = safeText(course.pathName, 80, 0, 'the course details are unreadable.')
  const courseColor = isCourseColor(course.color) ? course.color : fail('the course details are unreadable.')
  if (!lessonValues.length || lessonValues.length > 30) fail('the course details are unreadable.')
  let expectations: CourseExpectations | undefined
  if (hasExpectations) {
    try { expectations = copyExpectations(course.expectations) }
    catch { fail('its course expectations are unreadable.') }
  }
  const lessonIds = new Set<string>()
  const lessons: SanitizedWireLesson[] = lessonValues.map((lesson: unknown) => {
    const hasExperience = isPlain(lesson) && Object.hasOwn(lesson, 'experience')
    const trusted = exactRecord(lesson, hasExperience ? ['id', 'title', 'duration', 'explanation', 'example', 'question', 'options', 'correctAnswer', 'answerExplanation', 'hint', 'linkRefs', 'experience'] : ['id', 'title', 'duration', 'explanation', 'example', 'question', 'options', 'correctAnswer', 'answerExplanation', 'hint', 'linkRefs'], 'a lesson is unreadable.')
    const lessonId = safeText(trusted.id, 20, 1, 'a lesson is unreadable.')
    if (!/^lesson-\d{1,2}$/.test(lessonId) || lessonIds.has(lessonId)) fail('a lesson is unreadable.')
    lessonIds.add(lessonId)
    const title = safeText(trusted.title, 120, 1, 'a lesson is unreadable.'), explanation = safeText(trusted.explanation, 6000, 1, 'a lesson is unreadable.'), example = safeText(trusted.example, 3000, 1, 'a lesson is unreadable.'), question = safeText(trusted.question, 1000, 1, 'a lesson is unreadable.'), answerExplanation = safeText(trusted.answerExplanation, 2000, 1, 'a lesson is unreadable.'), hint = safeText(trusted.hint, 1000, 0, 'a lesson is unreadable.')
    const options = Array.isArray(trusted.options) ? trusted.options : fail(`“${String(trusted.title).slice(0, 40)}” is unreadable.`)
    if (options.length < 2 || options.length > 6) fail(`“${title.slice(0, 40)}” is unreadable.`)
    const safeOptions = options.map(option => safeText(option, 500, 1, `“${title.slice(0, 40)}” is unreadable.`))
    const duration = safeInteger(trusted.duration, 1, 90, `“${title.slice(0, 40)}” is unreadable.`), correctAnswer = safeInteger(trusted.correctAnswer, 0, safeOptions.length - 1, `“${title.slice(0, 40)}” is unreadable.`)
    const linkRefs = Array.isArray(trusted.linkRefs) ? trusted.linkRefs : fail('a lesson cites a link that is not included.')
    if (linkRefs.length > 12 || linkRefs.some((ref: unknown) => typeof ref !== 'string' || !linkIds.has(ref))) fail('a lesson cites a link that is not included.')
    let experience: LessonExperience | undefined
    if (hasExperience) {
      try { experience = copyExperience(trusted.experience) }
      catch { fail(`“${title.slice(0, 40)}” has unreadable media or practice activities.`) }
      if (mediaReferenceProblems(experience, links).length) fail(`“${title.slice(0, 40)}” has media that is not an included reference link.`)
    }
    return { id: lessonId, title, duration, explanation, example, question, options: safeOptions, correctAnswer, answerExplanation, hint, linkRefs: linkRefs.map(String), ...(experience ? { experience } : {}) }
  })
  if (unlisted({ lessons, ...(hasExpectations ? { expectations } : {}) }, links).length) fail('a lesson contains a web address that is not an included reference link.')
  return {
    id, title: courseTitle, subject: courseTopic, goal: courseGoal, pathName: coursePathName, color: courseColor,
    ...(expectations ? { expectations } : {}),
    lessons: lessons.map(lesson => ({ id: lesson.id, version: 1, title: lesson.title, duration: lesson.duration, explanation: lesson.explanation, example: lesson.example, question: lesson.question, options: [...lesson.options], correctAnswer: lesson.correctAnswer, answerExplanation: lesson.answerExplanation, hint: lesson.hint, sourceRefs: [...lesson.linkRefs], evidence: [], ...(Object.hasOwn(lesson, 'experience') ? { experience: lesson.experience } : {}) })),
    sources: links.map(link => ({ id: link.id, title: link.title, owner: link.author, url: link.url, summary: '', kind: 'reference-link' })), notes: [], attempts: [],
    // Library provenance stays on the learning copy, so a free Library-derived course cannot be listed for sale from the buyer's library either.
    ...(hasOrigin && validCatalogOrigin(data.catalogOrigin) ? { catalog: { schemaVersion: 1, catalogId: data.catalogOrigin.catalogId, catalogRevision: data.catalogOrigin.catalogRevision, enrolledAt: importStamp(id) } } : {}),
  }
}

// Booked mentoring sessions carry only the agenda and joining notes the mentor wrote. Shown as plain text, never as links.
export async function loadBookingDetails(orderId: string, { scope, signal }: RequestContext): Promise<{ agenda: string; joining: string }> {
  const order = await getOrder(orderId, { scope, signal })
  if (order.kind !== 'appointment' || !isUnlocked(order)) throw new MarketplaceError('NOT_UNLOCKED', 'The server has not confirmed this booking, so no details are shown.')
  const result = await mcall('entitlement-get', { orderId }, { scope, signal })
  const grant = isObj(result) ? result.entitlement : undefined; const snapshot = isObj(result) ? result.protectedSnapshot : undefined; const data = isObj(snapshot) ? snapshot.data : undefined
  const matches = isObj(grant) && grant.orderId === order.orderId && grant.offerId === order.offer.offerId && grant.revision === order.offer.revision && grant.kind === 'appointment' && grant.status === 'active' && grant.entitlementId === order.entitlementId
  if (!matches) throw new MarketplaceError('NOT_UNLOCKED', 'The access record does not match this booking, so no details are shown.')
  if (!isPlain(snapshot) || snapshot.version !== 1 || !isPlain(data) || data.format !== 'bloom-mentoring' || data.schemaVersion !== 1 || !text(data.agenda, 2000) || !text(data.joining, 1000) || byteLength(snapshot) > PAYLOAD_LIMIT) throw bad('session details')
  return { agenda: data.agenda, joining: data.joining }
}

const importing = new Set<string>()
function disclosureLabels(snapshot: unknown): { rights: string; ai: string } {
  if (!isObj(snapshot) || !isObj(snapshot.data) || !isObj(snapshot.data.disclosures)) throw bad('purchase disclosures')
  const rights = snapshot.data.disclosures.rights; const ai = snapshot.data.disclosures.aiAssistance
  if (!isRightsChoice(rights) || !isAiChoice(ai)) throw bad('purchase disclosures')
  return { rights: RIGHTS_OPTIONS[rights], ai: AI_OPTIONS[ai] }
}
export async function importPurchasedCourse(orderId: string, { scope, signal }: RequestContext) {
  const order = await getOrder(orderId, { scope, signal })
  if (order.kind !== 'digital-content' || !isUnlocked(order) || order.refund.state === 'full') throw new MarketplaceError('NOT_UNLOCKED', 'The server has not confirmed access to this course, so Bloom did not add it.')
  const result = await mcall('entitlement-get', { orderId }, { scope, signal })
  const grant = isObj(result) ? result.entitlement : undefined
  const matches = isObj(grant) && grant.orderId === order.orderId && grant.offerId === order.offer.offerId && grant.revision === order.offer.revision && grant.kind === 'digital-content' && grant.status === 'active' && grant.entitlementId === order.entitlementId
  if (!matches || !isObj(result) || !isObj(grant) || typeof grant.entitlementId !== 'string') throw new MarketplaceError('NOT_UNLOCKED', 'The access record does not match this order, so Bloom did not add the course.')
  const course = sanitizeCoursePayload(result.protectedSnapshot, grant.entitlementId)
  const disclosures = disclosureLabels(result.protectedSnapshot)
  const existing = bloom.getCourse(course.id)
  if (existing) return { course: existing, existing: true, disclosures }
  if (importing.has(course.id)) throw new MarketplaceError('BUSY', 'This course is already being added.')
  importing.add(course.id)
  try {
    await bloom.confirmScope(scope.generation, scope.scopeKey, STALE_MESSAGE)
    if (!sameScope(scope) || signal?.aborted) throw staleScope()
    return { course: await bloom.saveCourse(course), existing: false, disclosures }
  } catch (error) { throw classify(error, signal) } finally { importing.delete(course.id) }
}
