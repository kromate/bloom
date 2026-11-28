<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch, type ComponentPublicInstance } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BloomMark from '../components/BloomMark.vue'
import CharacterDisc from '../components/CharacterDisc.vue'
import { TRACKS } from '../tracks/registry.js'
import {
  BrandedAuthError,
  friendlyAuthMessage,
  getAuthConfig,
  injectedAuthConfig,
  looksLikeEmail,
  rememberSignedIn,
  safeNextPath,
  signInWithGoogle,
  startEmailCode,
  verifyEmailCode,
  warmSignIn,
  preloadGoogleSignIn,
  googleSignInReady,
  loadGoogleSignIn,
  inAppBrowserName,
  isAndroid,
  type AuthConfig,
} from '../auth/brandedAuth.js'

type Step = 'email' | 'code' | 'done'
type ConfigState = 'loading' | 'ready' | 'unavailable' | 'offline'
type Busy = 'email' | 'google' | 'code' | 'resend' | null

interface Panel {
  character: string
  name: string
  phrase: string
  gloss: string
  lang: string
}

const PANELS: Record<string, Panel> = {
  yoruba: { character: 'tola', name: 'Mama Tola', phrase: 'Ẹ káàbọ̀', gloss: 'Welcome', lang: 'yo' },
  igbo: { character: 'chidi', name: 'Chidi', phrase: 'Nnọọ', gloss: 'Welcome', lang: 'ig' },
  hausa: { character: 'aisha', name: 'Aisha', phrase: 'Barka da zuwa', gloss: 'Welcome', lang: 'ha' },
  swahili: { character: 'baraka', name: 'Baraka', phrase: 'Karibu', gloss: 'Welcome', lang: 'sw' },
  ibibio: { character: 'ekaette', name: 'Ekaette', phrase: 'Amesiere', gloss: 'Good morning', lang: 'ibb' },
  english: { character: 'bisi', name: 'Mrs Bisi', phrase: 'Good morning. Shall we begin?', gloss: 'Clear, polite English for work and everyday life', lang: 'en' },
}
const DEFAULT_PANEL: Panel = { character: 'pip', name: 'Pip', phrase: 'Ready when you are.', gloss: 'A few minutes a day is plenty.', lang: 'en' }
const CODE_LENGTH = 6

const route = useRoute()
const router = useRouter()

function queryString(value: unknown): string | null {
  if (typeof value === 'string') return value
  if (Array.isArray(value) && typeof value[0] === 'string') return value[0]
  return null
}

const mode = computed<'signup' | 'signin'>(() => (queryString(route.query.mode) === 'signin' ? 'signin' : 'signup'))
const track = computed(() => {
  const id = queryString(route.query.lang)
  return id ? TRACKS.find(item => item.trackId === id) : undefined
})
const panel = computed<Panel>(() => (track.value ? PANELS[track.value.trackId] : undefined) ?? DEFAULT_PANEL)
const destination = computed(() => {
  const next = safeNextPath(queryString(route.query.next))
  if (next) return next
  return track.value ? `/start?lang=${encodeURIComponent(track.value.trackId)}` : '/learn'
})
const tryWithoutAccount = computed(() => (track.value ? `/start?lang=${encodeURIComponent(track.value.trackId)}` : '/start'))

const heading = computed(() => {
  if (mode.value === 'signin') return 'Welcome back'
  return track.value ? `Start ${track.value.displayName} free` : 'Create your Bloom account'
})
const subheading = computed(() => {
  // Sent here by "Sign in again" because Bloom was updated: say why, so the learner knows nothing is lost.
  if (mode.value === 'signin' && queryString(route.query.updated) === '1') return 'Bloom was updated. Sign in to switch on what’s new and pick up where you left off.'
  if (mode.value === 'signin') return 'Sign in to pick up where you left off.'
  return 'Your progress, streak and notes are saved to your account, so you can carry on from any phone or computer.'
})

/** The side panel's disc is the hero size beside the form and a small disc above it on phones. */
const wideQuery = typeof window !== 'undefined' && typeof window.matchMedia === 'function' ? window.matchMedia('(min-width: 901px)') : null
const wide = ref(wideQuery?.matches ?? true)
function onWideChange(event: MediaQueryListEvent) { wide.value = event.matches }
wideQuery?.addEventListener('change', onWideChange)

const initialConfig = injectedAuthConfig()
const configState = ref<ConfigState>(initialConfig ? 'ready' : 'loading')
const config = ref<AuthConfig | null>(initialConfig)
const step = ref<Step>('email')
const busy = ref<Busy>(null)
const email = ref('')
const name = ref('')
const digits = ref<string[]>(Array.from({ length: CODE_LENGTH }, () => ''))
const error = ref('')
const notice = ref('')
const resendIn = ref(0)
let resendTimer: number | undefined

const digitInputs: Array<HTMLInputElement | undefined> = []
const emailInput = ref<HTMLInputElement | null>(null)
const errorBox = ref<HTMLElement | null>(null)

/** Inside WhatsApp's (or Instagram's…) own browser Google refuses to sign people in, so offer email or a real browser. */
const inApp = inAppBrowserName()
const android = isAndroid()
const browserUrl = computed(() => {
  if (typeof window === 'undefined') return ''
  const { host, pathname, search } = window.location
  const fallback = encodeURIComponent(window.location.href)
  return android ? `intent://${host}${pathname}${search}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${fallback};end` : window.location.href
})
async function copyLink() {
  try { await navigator.clipboard.writeText(window.location.href); notice.value = 'Link copied. Paste it into Chrome or Safari.' }
  catch { notice.value = `Open ${window.location.host} in Chrome or Safari.` }
}
/** After a few seconds of waiting, say so: on a slow connection a silent spinner looks broken. */
const slow = ref(false)
let slowTimer: number | undefined
watch(() => busy.value, value => {
  if (slowTimer !== undefined) window.clearTimeout(slowTimer)
  slow.value = false
  if (value) slowTimer = window.setTimeout(() => { slow.value = true }, value === 'code' ? 5000 : 6000)
})
const slowMessage = computed(() => {
  if (!slow.value) return ''
  if (busy.value === 'code') return mode.value === 'signup' ? 'Setting up your account. The first time can take up to half a minute.' : 'Still signing you in. A slow connection can make this take a little longer.'
  if (busy.value === 'google') return 'Still loading Google. Your connection seems slow.'
  return 'Still sending. Your connection seems slow, so this can take a little longer.'
})
const hasGoogle = computed(() => configState.value === 'ready' && !!config.value?.providers.includes('google') && !!config.value?.firebase)
const hasEmail = computed(() => configState.value !== 'ready' || !!config.value?.providers.includes('email-code'))
const isLocalExample = computed(() => typeof window !== 'undefined' && !window.GoalmaticApp)
const code = computed(() => digits.value.join(''))
const codeComplete = computed(() => /^\d{6}$/.test(code.value))
const switchModeLabel = computed(() => (mode.value === 'signin' ? 'New to Bloom? Create an account' : 'Already have an account? Sign in'))

function setDigitRef(element: Element | ComponentPublicInstance | null, index: number) {
  if (element instanceof HTMLInputElement) digitInputs[index] = element
}

function focusDigit(index: number) {
  const input = digitInputs[Math.max(0, Math.min(CODE_LENGTH - 1, index))]
  if (input) { input.focus(); input.select() }
}

function startResendCountdown(seconds: number) {
  if (resendTimer !== undefined) window.clearInterval(resendTimer)
  resendIn.value = Math.max(0, Math.round(seconds))
  if (resendIn.value === 0) return
  resendTimer = window.setInterval(() => {
    resendIn.value = Math.max(0, resendIn.value - 1)
    if (resendIn.value === 0 && resendTimer !== undefined) { window.clearInterval(resendTimer); resendTimer = undefined }
  }, 1000)
}

const resendLabel = computed(() => {
  const minutes = Math.floor(resendIn.value / 60)
  const seconds = String(resendIn.value % 60).padStart(2, '0')
  return `${minutes}:${seconds}`
})

async function showError(caught: unknown) {
  error.value = friendlyAuthMessage(caught)
  if (caught instanceof BrandedAuthError && caught.code === 'AUTH_RATE_LIMITED' && caught.retryAfterSeconds) startResendCountdown(caught.retryAfterSeconds)
  await nextTick()
  errorBox.value?.focus()
}

function finish() {
  step.value = 'done'
  rememberSignedIn()
  window.location.assign(destination.value)
}

async function sendCode() {
  error.value = ''
  notice.value = ''
  if (!looksLikeEmail(email.value)) {
    await showError(new BrandedAuthError('AUTH_INVALID_EMAIL'))
    emailInput.value?.focus()
    return
  }
  busy.value = 'email'
  try {
    const result = await startEmailCode(email.value)
    digits.value = Array.from({ length: CODE_LENGTH }, () => '')
    step.value = 'code'
    if (result.alreadySent) notice.value = `Your code is on its way to ${email.value.trim()}. On a slow connection it can take a minute to arrive.`
    startResendCountdown(result.resendAfterSeconds)
    await nextTick()
    focusDigit(0)
  } catch (caught) {
    await showError(caught)
  } finally {
    busy.value = null
  }
}

async function resendCode() {
  if (resendIn.value > 0 || busy.value) return
  error.value = ''
  notice.value = ''
  busy.value = 'resend'
  try {
    const result = await startEmailCode(email.value)
    digits.value = Array.from({ length: CODE_LENGTH }, () => '')
    notice.value = `We sent a new code to ${email.value.trim()}.`
    startResendCountdown(result.resendAfterSeconds)
    await nextTick()
    focusDigit(0)
  } catch (caught) {
    await showError(caught)
  } finally {
    busy.value = null
  }
}

async function submitCode() {
  if (!codeComplete.value || busy.value) return
  error.value = ''
  notice.value = ''
  busy.value = 'code'
  try {
    await verifyEmailCode({ email: email.value, code: code.value, ...(mode.value === 'signup' && name.value.trim() ? { name: name.value } : {}) })
    finish()
  } catch (caught) {
    if (caught instanceof BrandedAuthError && caught.code === 'AUTH_CODE_INVALID') {
      digits.value = Array.from({ length: CODE_LENGTH }, () => '')
      await showError(caught)
      focusDigit(0)
    } else {
      // The reply may have been lost on a bad connection after the server signed the person in.
      if (lostReply(caught)) {
        if (await resumeExistingSession()) return
        startResendCountdown(0)
        error.value = 'The connection dropped while we were signing you in. Press the button again, and if the code no longer works, send yourself a new one.'
        await nextTick()
        errorBox.value?.focus()
        return
      }
      if (caught instanceof BrandedAuthError && caught.code === 'AUTH_CODE_EXPIRED') startResendCountdown(0)
      await showError(caught)
    }
  } finally {
    if (step.value !== 'done') busy.value = null
  }
}

const lostReply = (caught: unknown) => caught instanceof BrandedAuthError && (caught.code === 'AUTH_NETWORK' || caught.code === 'AUTH_TIMEOUT')
const googleButton = ref<HTMLButtonElement | null>(null)
async function continueWithGoogle() {
  if (busy.value) return
  error.value = ''
  notice.value = ''
  busy.value = 'google'
  try {
    if (!googleSignInReady()) {
      // Google's window must open straight from a tap or the browser blocks it. If the code was still downloading,
      // finish the download, then ask for one more tap.
      await loadGoogleSignIn()
      busy.value = null
      notice.value = 'Google is ready. Tap “Continue with Google” again.'
      await nextTick()
      googleButton.value?.focus()
      return
    }
    await signInWithGoogle()
    finish()
  } catch (caught) {
    if (lostReply(caught) && await resumeExistingSession()) return
    await showError(caught)
  } finally {
    if (step.value !== 'done') busy.value = null
  }
}

function fillFrom(index: number, raw: string) {
  const incoming = raw.replace(/\D/g, '').slice(0, CODE_LENGTH - index).split('')
  if (!incoming.length) return
  const next = [...digits.value]
  incoming.forEach((digit, offset) => { next[index + offset] = digit })
  digits.value = next
  const firstEmpty = next.findIndex(value => !value)
  focusDigit(firstEmpty === -1 ? CODE_LENGTH - 1 : firstEmpty)
  if (codeComplete.value) void submitCode()
}

function onDigitInput(index: number, event: Event) {
  const target = event.target
  if (!(target instanceof HTMLInputElement)) return
  const value = target.value.replace(/\D/g, '')
  if (value.length > 1) { fillFrom(index, value); return }
  const next = [...digits.value]
  next[index] = value
  digits.value = next
  target.value = value
  if (value && index < CODE_LENGTH - 1) focusDigit(index + 1)
  if (codeComplete.value) void submitCode()
}

function onDigitKeydown(index: number, event: KeyboardEvent) {
  if (event.key === 'Backspace' && !digits.value[index] && index > 0) {
    event.preventDefault()
    const next = [...digits.value]
    next[index - 1] = ''
    digits.value = next
    focusDigit(index - 1)
  } else if (event.key === 'ArrowLeft' && index > 0) {
    event.preventDefault()
    focusDigit(index - 1)
  } else if (event.key === 'ArrowRight' && index < CODE_LENGTH - 1) {
    event.preventDefault()
    focusDigit(index + 1)
  } else if (event.key === 'Enter') {
    event.preventDefault()
    void submitCode()
  }
}

function onDigitPaste(index: number, event: ClipboardEvent) {
  const text = event.clipboardData?.getData('text') ?? ''
  if (!text) return
  event.preventDefault()
  fillFrom(index, text)
}

async function useDifferentEmail() {
  step.value = 'email'
  error.value = ''
  notice.value = ''
  digits.value = Array.from({ length: CODE_LENGTH }, () => '')
  await nextTick()
  emailInput.value?.focus()
}

function switchMode() {
  void router.replace({ query: { ...route.query, mode: mode.value === 'signin' ? 'signup' : 'signin' } })
}

async function loadConfig() {
  configState.value = 'loading'
  try {
    config.value = await getAuthConfig()
    configState.value = 'ready'
  } catch (caught) {
    config.value = null
    configState.value = caught instanceof BrandedAuthError && caught.code === 'AUTH_NETWORK' ? 'offline' : 'unavailable'
  }
}

/** Someone who already has a session (installed App launch or an earlier Bloom sign-in) skips this screen. */
async function resumeExistingSession(): Promise<boolean> {
  if (!window.GoalmaticAuth?.config?.installationAuth || !window.GoalmaticAuth.getUser) return false
  try {
    const user = await window.GoalmaticAuth.getUser()
    if (!user) return false
    finish()
    return true
  } catch { return false }
}

/** Back from the email app with the code: wake the servers again so verifying is quick. */
function onReturn(): void {
  if (step.value === 'code' && document.visibilityState === 'visible') warmSignIn()
}

onMounted(() => {
  document.title = mode.value === 'signin' ? 'Sign in · Bloom' : 'Create your account · Bloom'
  // Show the form at once; the session check and the server warm-up run alongside it.
  warmSignIn()
  document.addEventListener('visibilitychange', onReturn)
  window.addEventListener('focus', onReturn)
  if (initialConfig?.providers.includes('google')) preloadGoogleSignIn()
  void loadConfig()
  void resumeExistingSession()
})
onBeforeUnmount(() => {
  if (resendTimer !== undefined) window.clearInterval(resendTimer)
  if (slowTimer !== undefined) window.clearTimeout(slowTimer)
  wideQuery?.removeEventListener('change', onWideChange)
  document.removeEventListener('visibilitychange', onReturn)
  window.removeEventListener('focus', onReturn)
})
</script>

<template>
  <div class="signin">
    <header class="signin__top">
      <a class="signin__brand" href="/" aria-label="Bloom home"><BloomMark /><span>Bloom</span></a>
    </header>
    <main class="signin__main">

      <div class="signin__body">
        <template v-if="step === 'done'">
          <h1 class="signin__title">You’re in</h1>
          <p class="signin__sub" role="status">Taking you to your course…</p>
        </template>

        <template v-else-if="configState === 'unavailable' && isLocalExample">
          <h1 class="signin__title">Try Bloom on this preview</h1>
          <p class="signin__sub">Accounts aren’t switched on in this local preview. You can try the lessons with example data instead. Nothing you do here is saved.</p>
          <RouterLink class="btn signin__wide" :to="tryWithoutAccount">Try Bloom without an account</RouterLink>
        </template>

        <template v-else-if="configState === 'unavailable'">
          <h1 class="signin__title">Continue to Bloom</h1>
          <p class="signin__sub">Sign-in on this address is handled for you, so there’s nothing to fill in here.</p>
          <a class="btn signin__wide" :href="destination">Continue to Bloom</a>
        </template>

        <template v-else>
          <h1 class="signin__title">{{ heading }}</h1>
          <p class="signin__sub">{{ step === 'code' ? 'Check your email for a 6-digit code.' : subheading }}</p>

          <div v-if="error" ref="errorBox" class="signin__error" role="alert" tabindex="-1">{{ error }}</div>
          <div v-else-if="notice" class="signin__notice" role="status">{{ notice }}</div>
          <div v-if="configState === 'offline'" class="signin__notice" role="status">
            Bloom couldn’t reach the internet. <button type="button" class="signin__textbtn" @click="loadConfig">Try again</button>
          </div>

          <template v-if="step === 'email'">
            <div v-if="hasGoogle && inApp" class="signin__inapp" role="note">
              <p><strong>Google sign-in doesn’t work inside {{ inApp }}.</strong> Use your email below, or open Bloom in {{ android ? 'Chrome' : 'Safari or Chrome' }}.</p>
              <div class="signin__inapp-actions">
                <a v-if="android" class="btn secondary" :href="browserUrl">Open in Chrome</a>
                <button type="button" class="btn secondary" @click="copyLink">Copy link</button>
              </div>
            </div>
            <button v-else-if="hasGoogle" ref="googleButton" type="button" class="signin__google" :disabled="busy !== null" @click="continueWithGoogle">
              <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.2-.1-2.4-.4-3.5z"/></svg>
              <span>{{ busy === 'google' ? (googleSignInReady() ? 'Opening Google…' : 'Loading Google…') : 'Continue with Google' }}</span>
            </button>
            <div v-if="hasGoogle && hasEmail" class="signin__or" aria-hidden="true"><span>or use your email</span></div>

            <form v-if="hasEmail" class="signin__form" novalidate @submit.prevent="sendCode">
              <div class="signin__field">
                <label for="signin-email">Email</label>
                <input id="signin-email" ref="emailInput" v-model="email" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="you@example.com" required :disabled="busy !== null">
              </div>
              <button class="btn signin__wide" type="submit" :disabled="busy !== null">{{ busy === 'email' ? 'Sending…' : 'Send me a code' }}</button>
              <p v-if="slowMessage && (busy === 'email' || busy === 'google')" class="signin__slow" role="status">{{ slowMessage }}</p>
              <p v-else class="signin__hint">We’ll email you a 6-digit code. There’s no password to remember.</p>
            </form>
          </template>

          <form v-else-if="step === 'code'" class="signin__form" novalidate @submit.prevent="submitCode">
            <p class="signin__sent">Sent to <strong>{{ email.trim() }}</strong>. <button type="button" class="signin__textbtn" @click="useDifferentEmail">Use a different email</button></p>
            <p class="signin__sent">Not in your inbox? Look in Spam or Promotions for an email from Bloom.</p>
            <fieldset class="signin__code">
              <legend>6-digit code</legend>
              <div class="signin__digits">
                <input
                  v-for="(digit, index) in digits"
                  :key="index"
                  :ref="element => setDigitRef(element, index)"
                  :value="digit"
                  type="text"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  maxlength="6"
                  :autocomplete="index === 0 ? 'one-time-code' : 'off'"
                  :aria-label="`Digit ${index + 1} of 6`"
                  :disabled="busy === 'code'"
                  @input="onDigitInput(index, $event)"
                  @keydown="onDigitKeydown(index, $event)"
                  @paste="onDigitPaste(index, $event)"
                  @focus="($event.target as HTMLInputElement).select()"
                >
              </div>
            </fieldset>
            <div v-if="mode === 'signup'" class="signin__field">
              <label for="signin-name">First name <span>(optional)</span></label>
              <input id="signin-name" v-model="name" type="text" autocomplete="given-name" maxlength="80" placeholder="What should Bloom call you?">
            </div>
            <button class="btn signin__wide" type="submit" :disabled="!codeComplete || busy !== null">{{ busy === 'code' ? 'Checking…' : mode === 'signup' ? 'Create my account' : 'Sign in' }}</button>
            <p v-if="slowMessage && busy === 'code'" class="signin__slow" role="status">{{ slowMessage }}</p>
            <p class="signin__resend">
              <span v-if="resendIn > 0" aria-live="off">You can send a new code in {{ resendLabel }}</span>
              <button v-else type="button" class="signin__textbtn" :disabled="busy !== null" @click="resendCode">{{ busy === 'resend' ? 'Sending…' : 'Send a new code' }}</button>
            </p>
          </form>

          <p class="signin__terms">By continuing you agree to Bloom’s <a href="/terms" target="_blank" rel="noopener">Terms</a> and <a href="/privacy" target="_blank" rel="noopener">Privacy Policy</a>.</p>
          <p v-if="step === 'email'" class="signin__switch"><button type="button" class="signin__textbtn" @click="switchMode">{{ switchModeLabel }}</button></p>
        </template>
      </div>
    </main>

    <aside class="signin__panel on-dark" :aria-label="`${panel.name} says hello`" v-bind="track ? { 'data-lang': track.trackId } : {}">
      <div class="signin__scene">
        <CharacterDisc class="signin__disc" :id="panel.character" :size="wide ? 296 : 64" :lang="track?.trackId" mood="happy" />
        <div class="signin__bubble">
          <p class="signin__speaker">{{ panel.name }}</p>
          <p class="signin__phrase" :lang="panel.lang">{{ panel.phrase }}</p>
          <p class="signin__gloss">{{ panel.gloss }}</p>
        </div>
      </div>
      <p class="signin__panelnote">{{ track ? `${track.displayName} · ${track.status}` : 'Yorùbá, Igbo, Hausa, Kiswahili, Ibibio and English' }}</p>
    </aside>
  </div>
</template>

<style scoped>
.signin{--edge-x:clamp(16px,5vw,64px);min-height:100vh;min-height:100dvh;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:auto 1fr;grid-template-areas:'top panel' 'main panel';background:var(--paper)}
.signin__top{grid-area:top;padding:var(--s-5) var(--edge-x) 0}
.signin__main{grid-area:main;display:flex;flex-direction:column;padding:0 var(--edge-x) var(--s-6)}
.signin__brand{display:inline-flex;align-items:center;gap:9px;align-self:flex-start;min-height:44px;color:var(--ink);font:900 23px/1 var(--font-display);letter-spacing:-.03em;text-decoration:none}
.signin__brand :deep(.bloom-mark){width:32px;height:32px}
/* One left edge: the form starts where the logo starts (S-01). */
.signin__body{width:min(100%,420px);margin:auto 0;padding-block:var(--s-6);display:flex;flex-direction:column;gap:var(--s-4)}
.signin__title{margin:0;font:900 var(--t-h1)/1.1 var(--font-display);letter-spacing:-.025em}
.signin__sub{margin:0;color:var(--ink-2);font-size:var(--t-body)}
.signin__wide{width:100%;min-height:52px;font-family:var(--font-display);font-size:var(--t-body-lg)}
.signin__google{display:flex;align-items:center;justify-content:center;gap:var(--s-3);width:100%;min-height:52px;padding:var(--s-3) var(--s-5);border:0;border-radius:var(--r-md);background:var(--surface);color:var(--ink);font:800 var(--t-body)/1.2 var(--font-display);cursor:pointer;
  box-shadow:inset 0 0 0 1.5px var(--line),0 4px 0 var(--line);transition:transform var(--dur-press) var(--ease-out),box-shadow var(--dur-press) var(--ease-out),background-color var(--dur-ui) ease}
.signin__google:active:not(:disabled){transform:translateY(3px);box-shadow:inset 0 0 0 1.5px var(--line),0 1px 0 var(--line)}
.signin__google:disabled{color:var(--ink-disabled);cursor:default}
.signin__google svg{width:20px;height:20px}
.signin__or{display:flex;align-items:center;gap:var(--s-3);color:var(--ink-3);font:600 var(--t-label)/1.4 var(--font-body)}
.signin__or::before,.signin__or::after{content:'';flex:1;height:1px;background:var(--line)}
.signin__form{display:flex;flex-direction:column;gap:var(--s-4)}
.signin__field{display:grid;gap:var(--s-2)}
.signin__field label{font:600 var(--t-small)/1.4 var(--font-body);color:var(--ink)}
.signin__field label span{font-weight:400;color:var(--ink-2)}
.signin__field input{width:100%;min-height:52px;padding:var(--s-3) var(--s-4);border:0;border-radius:var(--r-md);background:var(--surface);color:var(--ink);font:400 var(--t-body)/1.3 var(--font-body);box-shadow:inset 0 0 0 1.5px var(--line-strong)}
.signin__field input::placeholder{color:var(--ink-3)}
.signin__field input:focus{box-shadow:inset 0 0 0 2px var(--forest)}
.signin__field input:disabled{background:var(--sunken)}
.signin__hint,.signin__terms,.signin__switch,.signin__resend,.signin__sent{margin:0;color:var(--ink-2);font-size:var(--t-small);line-height:1.5}
.signin__terms a{color:var(--forest);font-weight:600;text-underline-offset:3px;padding-block:4px}
.signin__sent strong{color:var(--ink);word-break:break-all}
.signin__textbtn{min-height:44px;padding:0 2px;border:0;background:none;color:var(--forest);font-family:var(--font-body);font-size:inherit;font-weight:600;line-height:1.2;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px;cursor:pointer}
.signin__textbtn:disabled{color:var(--ink-disabled);cursor:default}
.signin__error{padding:var(--s-3) var(--s-4);border-radius:var(--r-md);background:var(--danger-tint);color:var(--danger-ink);box-shadow:inset 0 0 0 2px var(--danger);font-weight:600;line-height:1.45}
.signin__notice{padding:var(--s-3) var(--s-4);border-radius:var(--r-md);background:var(--info-tint);color:var(--info-ink);font-weight:600;line-height:1.45}
.signin__notice .signin__textbtn{min-height:0;color:inherit}
.signin__slow{margin:0;color:var(--ink-2);font-size:var(--t-small);line-height:1.5;font-weight:600}
.signin__inapp{display:grid;gap:var(--s-3);padding:var(--s-4);border-radius:var(--r-md);background:var(--sun-tint);color:var(--sun-ink);line-height:1.45}
.signin__inapp p{margin:0}
.signin__inapp-actions{display:flex;flex-wrap:wrap;gap:var(--s-2)}
.signin__inapp-actions .btn{min-height:44px;flex:1 1 auto}
.signin__code{margin:0;padding:0;border:0;min-width:0}
.signin__code legend{margin-bottom:var(--s-2);padding:0;font:600 var(--t-small)/1.4 var(--font-body)}
.signin__digits{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:var(--s-2)}
.signin__digits input{width:100%;min-width:0;height:56px;padding:0;border:0;border-radius:var(--r-md);background:var(--surface);color:var(--ink);text-align:center;font:900 var(--t-h2)/1 var(--font-display);font-variant-numeric:tabular-nums;caret-color:var(--forest);box-shadow:inset 0 0 0 1.5px var(--line-strong)}
.signin__digits input:focus{box-shadow:inset 0 0 0 2px var(--forest)}
.signin__digits input:disabled{background:var(--sunken);color:var(--ink-disabled)}

/* Side panel: a forest-deep field with Bloom's marks, the language's character on a disc and its greeting (S-04). */
.signin__panel{grid-area:panel;position:relative;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:var(--s-6);padding:var(--s-7) clamp(24px,4vw,56px);margin:var(--s-4) var(--s-4) var(--s-4) 0;border-radius:var(--r-xl);overflow:hidden;color:var(--on-deep);background-color:var(--forest-deep);
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='40'%3E%3Cg fill='none' stroke='%23C4ED89' stroke-width='2.2' stroke-linecap='round' opacity='.1'%3E%3Cpath d='M26 14l8-8M26 26l8 8M45 10h10M45 30h10M66 15V9a4 4 0 0 1 8 0M64 31q3-5 6 0t6 0'/%3E%3C/g%3E%3Cg fill='%23C4ED89' opacity='.1'%3E%3Ccircle cx='10' cy='10' r='2.4'/%3E%3Ccircle cx='10' cy='30' r='2.4'/%3E%3C/g%3E%3C/svg%3E");background-size:80px 40px}
.signin__scene{display:flex;flex-direction:column;align-items:center;gap:var(--s-5);width:100%;max-width:380px}
.signin__disc{box-shadow:inset 0 0 0 4px var(--lang-glow,var(--leaf))!important}
.signin__bubble{position:relative;width:100%;padding:var(--s-4) var(--s-5);border-radius:6px var(--r-lg) var(--r-lg) var(--r-lg);background:var(--surface);color:var(--ink)}
.signin__speaker{margin:0 0 var(--s-1);font:600 var(--t-label)/1.4 var(--font-body);color:var(--ink-3)}
.signin__phrase{margin:0;font:900 var(--t-word)/1.25 var(--font-display);letter-spacing:-.02em;color:var(--lang,var(--forest))}
.signin__gloss{margin:var(--s-1) 0 0;color:var(--ink-2);font-size:var(--t-small);line-height:1.45}
.signin__panelnote{margin:0;font:600 var(--t-small)/1.4 var(--font-body);color:var(--on-deep-2);text-align:center}

@media (hover:hover) and (pointer:fine){.signin__google:hover:not(:disabled){background:var(--sunken)}}
@media (max-width:900px){
  .signin{grid-template-columns:1fr;grid-template-rows:auto auto 1fr;grid-template-areas:'top' 'panel' 'main'}
  .signin__top{padding:var(--s-3) var(--edge-x) 0}
  .signin__main{padding:0 var(--edge-x) var(--s-6)}
  .signin__body{margin:0;padding-top:var(--s-5)}
  .signin__title{font-size:1.875rem}
  .signin__panel{flex-direction:row;justify-content:flex-start;gap:var(--s-4);margin:var(--s-2) var(--edge-x) 0;padding:var(--s-4);border-radius:var(--r-lg)}
  .signin__scene{flex-direction:row;align-items:center;gap:var(--s-4);max-width:none}
  .signin__disc{box-shadow:inset 0 0 0 3px var(--lang-glow,var(--leaf))!important}
  .signin__bubble{padding:var(--s-3) var(--s-4)}
  .signin__phrase{font-size:var(--t-h3)}
  .signin__panelnote{display:none}
}
@media (prefers-reduced-motion:reduce){.signin__google{transition:none}}
</style>
