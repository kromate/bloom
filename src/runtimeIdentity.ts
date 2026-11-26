import { isRecord, type RuntimeIdentity, type RuntimePrincipal } from './domain.js'
import { requireSession } from './runtime.js'

const BLOCKED = new Set(['switching-workspace', 'signed-out', 'destroyed'])
function principal(value: unknown): RuntimePrincipal | null { return isRecord(value) && typeof value.id === 'string' && value.id ? value as RuntimePrincipal : null }
function identityOf(userValue: unknown, accountValue: unknown): RuntimeIdentity | null {
  const user = principal(userValue), account = principal(accountValue)
  if (!user || !account) return null
  return Object.freeze({ userId: user.id, accountId: account.id, key: `${account.id}:${user.id}` })
}

export interface IdentitySnapshot { blocked: boolean; identity: RuntimeIdentity | null }
export interface RuntimeIdentityState { status: string; context: { user: RuntimePrincipal; account: RuntimePrincipal } | null }
export function activeIdentitySnapshot(): IdentitySnapshot {
  const app = window.GoalmaticApp
  if (typeof app?.subscribe === 'function') {
    const blocked = BLOCKED.has(app.state?.status || '')
    return { blocked, identity: blocked ? null : identityOf(app.context?.user, app.context?.account) }
  }
  const auth = window.GoalmaticAuth
  return { blocked: false, identity: identityOf(auth?.user, auth?.account) }
}

export async function readActiveIdentity(): Promise<RuntimeIdentity> {
  const session = await requireSession(), opened = identityOf(session.user, session.account), current = activeIdentitySnapshot()
  if (current.blocked) throw new Error('Bloom is reloading your account. Wait a moment, then try again.')
  if (!current.identity) throw new Error('Bloom could not confirm your account. Reload the page, or sign in again.')
  if (opened?.key !== current.identity.key) throw new Error('Your account changed. Reload Bloom before continuing.')
  return current.identity
}

export function subscribeRuntimeIdentity(listener: (state: RuntimeIdentityState) => void): () => void {
  const app = window.GoalmaticApp
  if (typeof app?.subscribe === 'function') return app.subscribe(state => {
    const user = principal(state.context?.user), account = principal(state.context?.account)
    listener({ status: state.status || '', context: user && account ? { user, account } : null })
  }) || (() => {})
  const auth = window.GoalmaticAuth
  if (typeof auth?.onAuthChange !== 'function') return () => {}
  let replayed = false
  const emit = (initial: boolean) => {
    const user = principal(auth.user), account = principal(auth.account)
    listener(user && account ? { status: 'ready', context: { user, account } } : { status: initial ? 'bootstrapping' : 'signed-out', context: null })
  }
  const unsubscribe = auth.onAuthChange(() => { replayed = true; emit(false) })
  if (!replayed) emit(true)
  return typeof unsubscribe === 'function' ? unsubscribe : () => {}
}
