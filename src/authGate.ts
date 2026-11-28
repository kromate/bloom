import { announceNeedsApproval, isLive, needsApproval, withTimeout } from './runtime.js'
import { isRecord } from './domain.js'
import { clearSnapshot } from './store.js'

export const SIGNED_IN_HINT = 'bloom:signed-in'

/** bloom.goalmatic.io (and any host where the platform turns on Bloom's own sign-in). */
export function brandedHost(): boolean {
  const config: unknown = window.GoalmaticAuth?.config
  return isRecord(config) && isRecord(config.brandedAuth) && config.brandedAuth.enabled === true
}

export function setSignedInHint(signedIn: boolean): void {
  try { if (signedIn) localStorage.setItem(SIGNED_IN_HINT, '1'); else localStorage.removeItem(SIGNED_IN_HINT) } catch { /* storage unavailable */ }
}

export function readSignedInHint(): boolean {
  try { return localStorage.getItem(SIGNED_IN_HINT) === '1' } catch { return false }
}

export function showLanding(show: boolean): void {
  document.documentElement.classList.toggle('bloom-app-route', !show)
}

export type GateState = 'demo' | 'signed-in' | 'signed-out'

/**
 * Decide who is here before anything private loads.
 * - Local example mode: always 'demo'.
 * - Branded host: ask the runtime for the user; no user means signed out (public pages only).
 * - Classic Goalmatic App host: the platform signs people in before the App loads, so treat as signed in.
 */
export async function resolveGate(keepOnNetworkError = false): Promise<GateState> {
  if (!isLive) return 'demo'
  if (!brandedHost()) return 'signed-in'
  const auth = window.GoalmaticAuth
  if (!auth?.getUser) return 'signed-out'
  try {
    const user = await withTimeout(auth.getUser(), 12000, 'Bloom took too long to answer. Retry when your connection is stable.')
    return user ? 'signed-in' : 'signed-out'
  } catch (error) {
    // The install hasn't approved this release yet: signing in again approves it, so send the learner there.
    if (needsApproval(error)) { announceNeedsApproval(); return 'signed-out' }
    // A slow or failed network is not a sign-out: a returning learner keeps their cached screen.
    const status = isRecord(error) ? Number(error.status) : 0
    return keepOnNetworkError && status !== 401 && status !== 403 ? 'signed-in' : 'signed-out'
  }
}

/** Sign out and return to the landing, or (with `next`, a path in Bloom) to sign-in after an update and then back there. */
export async function signOut({ next = '' }: { next?: string } = {}): Promise<void> {
  setSignedInHint(false)
  clearSnapshot()
  const auth: unknown = window.GoalmaticAuth
  const logout = isRecord(auth) && typeof auth.logout === 'function' ? auth.logout as () => unknown : null
  try { if (logout) await logout() } catch { /* fall through to a clean reload */ }
  // `next`: sign straight back in and return there (used when Bloom needs the learner to approve an update).
  const back = next.startsWith('/') && !next.startsWith('//') && !next.startsWith('/\\') ? next : ''
  window.location.assign(back ? `/signin?mode=signin&updated=1&next=${encodeURIComponent(back)}` : '/')
}
