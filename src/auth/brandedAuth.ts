// Client for Bloom's own sign-in (email code + Google), served by the platform on the same origin.
// No passwords. Firebase is only loaded when someone presses "Continue with Google".

export type AuthProvider = 'email-code' | 'google'

export interface AuthFirebaseConfig {
  apiKey: string
  authDomain: string
  projectId: string
}

export interface AuthConfig {
  appName: string
  providers: AuthProvider[]
  firebase?: AuthFirebaseConfig
  termsVersion: string
}

export type AuthErrorCode =
  | 'AUTH_INVALID_EMAIL'
  | 'AUTH_CODE_INVALID'
  | 'AUTH_CODE_EXPIRED'
  | 'AUTH_RATE_LIMITED'
  | 'AUTH_TERMS_REQUIRED'
  | 'AUTH_UNAVAILABLE'
  | 'AUTH_NOT_CONFIGURED'
  | 'AUTH_NETWORK'
  | 'AUTH_TIMEOUT'
  | 'AUTH_GOOGLE_UNSUPPORTED'
  | 'AUTH_POPUP_CLOSED'
  | 'AUTH_POPUP_BLOCKED'
  | 'AUTH_UNKNOWN'

const FRIENDLY: Record<AuthErrorCode, string> = {
  AUTH_INVALID_EMAIL: 'That email address doesn’t look right. Check it and try again.',
  AUTH_CODE_INVALID: 'That code doesn’t match. Check the latest email from Bloom and try again.',
  AUTH_CODE_EXPIRED: 'That code has expired. Send yourself a new one.',
  AUTH_RATE_LIMITED: 'Too many tries in a row. Wait a minute, then try again.',
  AUTH_TERMS_REQUIRED: 'Please accept the Terms and Privacy Policy to continue.',
  AUTH_UNAVAILABLE: 'Sign-in is having trouble right now. Try again in a few minutes.',
  AUTH_NOT_CONFIGURED: 'Sign-in isn’t available on this address.',
  AUTH_NETWORK: 'Bloom couldn’t reach the internet. Check your connection and try again.',
  AUTH_TIMEOUT: 'This is taking too long, which usually means a slow connection. Try again, or move somewhere with better signal.',
  AUTH_GOOGLE_UNSUPPORTED: 'Google sign-in doesn’t work in this browser. Use your email below, or open Bloom in Chrome or Safari.',
  AUTH_POPUP_CLOSED: 'The Google window closed before you finished. Try again when you’re ready.',
  AUTH_POPUP_BLOCKED: 'Your browser blocked the Google window. Allow pop-ups for this site, or use your email instead.',
  AUTH_UNKNOWN: 'Something went wrong while signing you in. Try again.',
}

const KNOWN_CODES = new Set<string>(Object.keys(FRIENDLY))

export class BrandedAuthError extends Error {
  readonly code: AuthErrorCode
  readonly status: number
  /** Seconds to wait before retrying, when the server says so. */
  readonly retryAfterSeconds?: number

  constructor(code: AuthErrorCode, options: { status?: number; retryAfterSeconds?: number; detail?: string } = {}) {
    super(FRIENDLY[code])
    this.name = 'BrandedAuthError'
    this.code = code
    this.status = options.status ?? 0
    if (options.retryAfterSeconds !== undefined) this.retryAfterSeconds = options.retryAfterSeconds
    if (options.detail) this.cause = options.detail
  }
}

export function friendlyAuthMessage(error: unknown): string {
  if (error instanceof BrandedAuthError) return error.message
  return FRIENDLY.AUTH_UNKNOWN
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function toErrorCode(value: unknown): AuthErrorCode | undefined {
  return typeof value === 'string' && KNOWN_CODES.has(value) ? (value as AuthErrorCode) : undefined
}

const ENDPOINTS = {
  config: '/_goalmatic/auth/config',
  emailStart: '/_goalmatic/auth/email/start',
  emailVerify: '/_goalmatic/auth/email/verify',
  firebase: '/_goalmatic/auth/firebase',
  warm: '/_goalmatic/auth/warm',
} as const

async function readJson(response: Response): Promise<unknown> {
  const text = await response.text()
  if (!text) return null
  try {
    return JSON.parse(text) as unknown
  } catch {
    return null
  }
}

function retryAfter(response: Response, body: unknown): number | undefined {
  if (isRecord(body) && isRecord(body.error)) {
    const fromBody = body.error.retryAfterSeconds
    if (typeof fromBody === 'number' && Number.isFinite(fromBody) && fromBody >= 0) return Math.ceil(fromBody)
  }
  const header = response.headers.get('Retry-After')
  if (header && /^\d+$/.test(header.trim())) return Number(header.trim())
  return undefined
}

interface RequestOptions {
  /** Give up after this long (slow or stalled connections otherwise leave a button spinning forever). */
  timeoutMs?: number
  /** Try once more after a network failure or timeout. Only for requests that are safe to repeat. */
  retry?: boolean
}
const sleep = (ms: number) => new Promise<void>(resolve => { window.setTimeout(resolve, ms) })
const offline = () => typeof navigator !== 'undefined' && navigator.onLine === false

/** One fetch with a time limit. Network failures become AUTH_NETWORK, a time-out AUTH_TIMEOUT. */
async function send(method: 'GET' | 'POST', url: string, payload: Record<string, unknown> | undefined, timeoutMs: number): Promise<Response> {
  if (offline()) throw new BrandedAuthError('AUTH_NETWORK', { detail: 'offline' })
  const controller = typeof AbortController === 'function' ? new AbortController() : null
  let timedOut = false
  const timer = controller ? window.setTimeout(() => { timedOut = true; controller.abort() }, timeoutMs) : undefined
  try {
    return await fetch(url, {
      method,
      credentials: 'same-origin',
      cache: 'no-store',
      headers: {
        Accept: 'application/json',
        'X-Requested-With': 'bloom',
        ...(payload ? { 'Content-Type': 'application/json' } : {}),
      },
      ...(payload ? { body: JSON.stringify(payload) } : {}),
      ...(controller ? { signal: controller.signal } : {}),
    })
  } catch (error) {
    throw new BrandedAuthError(timedOut ? 'AUTH_TIMEOUT' : 'AUTH_NETWORK', { detail: error instanceof Error ? error.message : undefined })
  } finally {
    if (timer !== undefined) window.clearTimeout(timer)
  }
}

/** True when the last request() needed its retry (its first try may still have reached the server). */
let lastRequestRetried = false
export function lastRequestWasRetried(): boolean { return lastRequestRetried }

async function request(method: 'GET' | 'POST', url: string, payload?: Record<string, unknown>, options: RequestOptions = {}): Promise<unknown> {
  const timeoutMs = options.timeoutMs ?? 30_000
  lastRequestRetried = false
  let response: Response
  try {
    response = await send(method, url, payload, timeoutMs)
  } catch (error) {
    const transient = error instanceof BrandedAuthError && (error.code === 'AUTH_NETWORK' || error.code === 'AUTH_TIMEOUT')
    if (!options.retry || !transient || offline()) throw error
    await sleep(1500)
    lastRequestRetried = true
    response = await send(method, url, payload, timeoutMs)
  }
  const body = await readJson(response).catch(() => null)
  if (response.ok) return body
  const serverError = isRecord(body) && isRecord(body.error) ? body.error : undefined
  const serverCode = toErrorCode(serverError?.code)
  const detail = typeof serverError?.message === 'string' ? serverError.message : undefined
  const code: AuthErrorCode = serverCode
    ?? (response.status === 404 ? 'AUTH_NOT_CONFIGURED' : response.status === 429 ? 'AUTH_RATE_LIMITED' : response.status >= 500 ? 'AUTH_UNAVAILABLE' : 'AUTH_UNKNOWN')
  const wait = retryAfter(response, body)
  throw new BrandedAuthError(code, { status: response.status, ...(wait !== undefined ? { retryAfterSeconds: wait } : {}), ...(detail ? { detail } : {}) })
}

function parseConfig(value: unknown): AuthConfig {
  if (!isRecord(value)) throw new BrandedAuthError('AUTH_NOT_CONFIGURED')
  const providers = Array.isArray(value.providers)
    ? value.providers.filter((item): item is AuthProvider => item === 'email-code' || item === 'google')
    : []
  const config: AuthConfig = {
    appName: typeof value.appName === 'string' && value.appName ? value.appName : 'Bloom',
    providers,
    termsVersion: typeof value.termsVersion === 'string' ? value.termsVersion : '',
  }
  const firebase = value.firebase
  if (isRecord(firebase) && typeof firebase.apiKey === 'string' && typeof firebase.authDomain === 'string' && typeof firebase.projectId === 'string') {
    config.firebase = { apiKey: firebase.apiKey, authDomain: firebase.authDomain, projectId: firebase.projectId }
  }
  return config
}

let configPromise: Promise<AuthConfig> | null = null

/** Reads which sign-in methods this host offers. Rejects with AUTH_NOT_CONFIGURED (404) on hosts without Bloom sign-in. */
/** The platform puts the sign-in settings into the page (GoalmaticAuth.config.brandedAuth), so no request is needed. */
export function injectedAuthConfig(): AuthConfig | null {
  const auth: unknown = window.GoalmaticAuth
  const config = isRecord(auth) && isRecord(auth.config) ? auth.config.brandedAuth : undefined
  if (!isRecord(config) || config.enabled !== true || !Array.isArray(config.providers)) return null
  try { return parseConfig(config) } catch { return null }
}

/** Wakes the servers sign-in depends on while the person types. Fire and forget. */
let lastWarmAt = 0
export function warmSignIn(): void {
  if (!injectedAuthConfig()) return
  // Focus and visibility often fire together; one warm-up every 30 seconds is plenty.
  const now = Date.now()
  if (now - lastWarmAt < 30_000) return
  lastWarmAt = now
  void fetch(ENDPOINTS.warm, { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'bloom' }, body: '{}', keepalive: true }).catch(() => undefined)
}

export function getAuthConfig(): Promise<AuthConfig> {
  const injected = injectedAuthConfig()
  if (injected) return Promise.resolve(injected)
  if (!configPromise) {
    configPromise = request('GET', ENDPOINTS.config, undefined, { timeoutMs: 15_000, retry: true }).then(parseConfig)
    // Don't cache failures, so a retry after a network blip can succeed.
    configPromise.catch(() => { configPromise = null })
  }
  return configPromise
}

export function normaliseEmail(email: string): string {
  return email.trim().toLowerCase()
}

export function looksLikeEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())
}

/**
 * Emails a 6-digit code. Resolves with how long to wait before another code can be sent.
 * `alreadySent` means a first try got through on a bad connection (its reply was lost) and the retry was told to wait:
 * the code is on its way, so the learner should go to the code step rather than see an error.
 */
export async function startEmailCode(email: string): Promise<{ resendAfterSeconds: number; alreadySent?: boolean }> {
  const clean = normaliseEmail(email)
  if (!looksLikeEmail(clean)) throw new BrandedAuthError('AUTH_INVALID_EMAIL')
  try {
    // The server sends the email before it answers (a few seconds, more on a cold start).
    const body = await request('POST', ENDPOINTS.emailStart, { email: clean }, { timeoutMs: 30_000, retry: true })
    const seconds = isRecord(body) && typeof body.resendAfterSeconds === 'number' && Number.isFinite(body.resendAfterSeconds) ? Math.max(0, Math.ceil(body.resendAfterSeconds)) : 30
    return { resendAfterSeconds: seconds }
  } catch (error) {
    if (lastRequestRetried && error instanceof BrandedAuthError && error.code === 'AUTH_RATE_LIMITED') return { resendAfterSeconds: 30, alreadySent: true }
    throw error
  }
}

/** Checks the code. On success the platform has set the session cookies; reload into the app. */
export async function verifyEmailCode(input: { email: string; code: string; name?: string }): Promise<void> {
  const code = input.code.replace(/\D/g, '')
  if (code.length !== 6) throw new BrandedAuthError('AUTH_CODE_INVALID')
  const name = input.name?.trim()
  // A first sign-up sets up the account on the server (up to about 20 s, longer when servers are cold). Not retried:
  // the code is single-use, so the page checks for a session instead (see sessionExists).
  await request('POST', ENDPOINTS.emailVerify, {
    email: normaliseEmail(input.email),
    code,
    ...(name ? { name: name.slice(0, 80) } : {}),
    acceptTerms: true,
  }, { timeoutMs: 90_000 })
}

function firebaseErrorCode(error: unknown): string | undefined {
  return isRecord(error) && typeof error.code === 'string' ? error.code : undefined
}

/**
 * Opens Google's sign-in window, swaps the Google ID token for a Bloom session, then signs the
 * temporary Firebase client out again. Nothing is persisted in the browser by Firebase.
 */
let firebaseModules: Promise<[typeof import('firebase/app'), typeof import('firebase/auth')]> | null = null
/** Loads the Google sign-in code ahead of the click, so the popup opens straight away (and is not blocked). */
let googleLoaded = false
export function preloadGoogleSignIn(): void {
  if (!firebaseModules) {
    firebaseModules = Promise.all([import('firebase/app'), import('firebase/auth')])
    firebaseModules.then(() => { googleLoaded = true }, () => { firebaseModules = null })
  }
}
/** True once the Google sign-in code has downloaded, so a tap can open Google's window straight away. */
export function googleSignInReady(): boolean { return googleLoaded }
/** Downloads the Google sign-in code, giving up after `timeoutMs` on a slow connection. */
export async function loadGoogleSignIn(timeoutMs = 25_000): Promise<void> {
  if (googleLoaded) return
  preloadGoogleSignIn()
  const loading = firebaseModules
  if (!loading) throw new BrandedAuthError('AUTH_NETWORK')
  let timer: number | undefined
  try {
    await Promise.race([
      loading,
      new Promise<never>((_, reject) => { timer = window.setTimeout(() => reject(new BrandedAuthError('AUTH_TIMEOUT')), timeoutMs) }),
    ])
  } catch (error) {
    throw error instanceof BrandedAuthError ? error : new BrandedAuthError('AUTH_NETWORK', { detail: error instanceof Error ? error.message : undefined })
  } finally {
    if (timer !== undefined) window.clearTimeout(timer)
  }
}

/**
 * The browser built into another app (WhatsApp, Instagram, Facebook, TikTok…). Google refuses to sign people in
 * there and its pop-up window often never opens, so the page suggests email or a real browser instead.
 */
export function inAppBrowserName(userAgent = typeof navigator === 'undefined' ? '' : navigator.userAgent): string | null {
  const known: Array<[RegExp, string]> = [
    [/WhatsApp/i, 'WhatsApp'], [/FBAN|FBAV|FB_IAB|FBIOS/i, 'Facebook'], [/Instagram/i, 'Instagram'], [/musical_ly|TikTok|BytedanceWebview/i, 'TikTok'],
    [/Snapchat/i, 'Snapchat'], [/LinkedInApp/i, 'LinkedIn'], [/Twitter|TwitterAndroid/i, 'X'], [/\bLine\//i, 'LINE'], [/Telegram/i, 'Telegram'],
  ]
  for (const [pattern, name] of known) if (pattern.test(userAgent)) return name
  // Android WebView marks itself with "; wv)".
  if (/Android/i.test(userAgent) && /;\s*wv\)/i.test(userAgent)) return 'this app'
  return null
}
export const isAndroid = (userAgent = typeof navigator === 'undefined' ? '' : navigator.userAgent) => /Android/i.test(userAgent)

export async function signInWithGoogle(): Promise<void> {
  const config = await getAuthConfig()
  if (!config.providers.includes('google') || !config.firebase) throw new BrandedAuthError('AUTH_UNAVAILABLE')
  let appModule: typeof import('firebase/app')
  let authModule: typeof import('firebase/auth')
  try {
    preloadGoogleSignIn()
    if (!firebaseModules) throw new Error('Google sign-in could not load')
    ;[appModule, authModule] = await firebaseModules
  } catch (error) {
    throw new BrandedAuthError('AUTH_NETWORK', { detail: error instanceof Error ? error.message : undefined })
  }
  const { initializeApp, getApps } = appModule
  const { initializeAuth, getAuth, inMemoryPersistence, browserPopupRedirectResolver, GoogleAuthProvider, signInWithPopup, signOut } = authModule
  const app = getApps().find(item => item.name === 'bloom-auth') ?? initializeApp(config.firebase, 'bloom-auth')
  let auth: import('firebase/auth').Auth
  try {
    auth = initializeAuth(app, { persistence: inMemoryPersistence, popupRedirectResolver: browserPopupRedirectResolver })
  } catch {
    auth = getAuth(app)
  }
  const provider = new GoogleAuthProvider()
  provider.setCustomParameters({ prompt: 'select_account' })
  try {
    let idToken: string
    try {
      const credential = await signInWithPopup(auth, provider, browserPopupRedirectResolver)
      idToken = await credential.user.getIdToken()
    } catch (error) {
      const code = firebaseErrorCode(error)
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request' || code === 'auth/user-cancelled') throw new BrandedAuthError('AUTH_POPUP_CLOSED')
      if (code === 'auth/popup-blocked') throw new BrandedAuthError('AUTH_POPUP_BLOCKED')
      if (code === 'auth/network-request-failed') throw new BrandedAuthError('AUTH_NETWORK')
      if (code === 'auth/too-many-requests') throw new BrandedAuthError('AUTH_RATE_LIMITED')
      if (code === 'auth/operation-not-supported-in-this-environment' || code === 'auth/web-storage-unsupported' || code === 'auth/unauthorized-domain') throw new BrandedAuthError('AUTH_GOOGLE_UNSUPPORTED', { detail: code })
      throw new BrandedAuthError('AUTH_UNKNOWN', { ...(code ? { detail: code } : {}) })
    }
    await request('POST', ENDPOINTS.firebase, { idToken, acceptTerms: true }, { timeoutMs: 90_000 })
  } finally {
    await signOut(auth).catch(() => undefined)
  }
}

/** True when the platform says this host runs Bloom's own branded sign-in. Synchronous. */
export function isBrandedHost(): boolean {
  if (typeof window === 'undefined') return false
  const config: unknown = window.GoalmaticAuth?.config
  if (!isRecord(config)) return false
  const branded = config.brandedAuth
  return isRecord(branded) && branded.enabled === true
}

/** Same-origin path only, so `next` can't send people to another site. */
export function safeNextPath(value: string | null | undefined): string | null {
  if (!value) return null
  const trimmed = value.trim()
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || trimmed.startsWith('/\\')) return null
  if (/[\u0000-\u001f]/.test(trimmed)) return null
  if (trimmed.startsWith('/signin') || trimmed.startsWith('/_goalmatic')) return null
  return trimmed
}

export const SIGNED_IN_HINT_KEY = 'bloom:signed-in'

export function rememberSignedIn(): void {
  try { window.localStorage.setItem(SIGNED_IN_HINT_KEY, '1') } catch { /* storage blocked; the session cookie still works */ }
}
