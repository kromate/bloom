import { bloom } from '../../store.js'

/** The learner's display name. Platform account names that read like a workspace are never shown. */
export function learnerName(): string {
  // The signed-in person first (their own name or display name), then the account label as a fallback.
  const user = bloom.state.user
  // A name the platform derived from the email address (its part before @) is not a real name; don't greet with it.
  const emailLocal = typeof user?.email === 'string' ? user.email.split('@')[0]?.toLowerCase() || '' : ''
  for (const name of [user?.name, user?.displayName, bloom.state.account?.name]) {
    if (typeof name !== 'string') continue
    const trimmed = name.trim()
    if (trimmed && !/workspace|goalmatic|personal/i.test(trimmed) && !trimmed.includes('@') && trimmed.toLowerCase() !== emailLocal) return trimmed.slice(0, 60)
  }
  return ''
}
export function firstName(): string { return learnerName().split(/\s+/)[0] || '' }
export function greeting(now = new Date()): string {
  const hour = now.getHours()
  return hour < 5 ? 'Up late' : hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
}
