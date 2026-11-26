import { reactive } from 'vue'

const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
// The learner's own choice is saved on this device (bloom.motion = 'reduced'); the system setting always wins.
const KEY = 'bloom.motion'
function savedReduced(): boolean { try { return localStorage.getItem(KEY) === 'reduced' } catch { return false } }
const choice = reactive({ systemReduced: preference.matches, userReduced: savedReduced() })
export const motion = reactive({
  get reduced() { return choice.systemReduced || choice.userReduced },
  get systemReduced() { return choice.systemReduced },
})
preference.addEventListener('change', event => { choice.systemReduced = event.matches })
export function toggleMotion() {
  if (choice.systemReduced) return
  choice.userReduced = !choice.userReduced
  try { if (choice.userReduced) localStorage.setItem(KEY, 'reduced'); else localStorage.removeItem(KEY) } catch { /* this visit only */ }
}
