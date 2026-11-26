import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import './src/tokens.css'
import App from './App.vue'
import './src/styles.css'

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior: (to, _from, saved) => saved || (to.hash ? { el: to.hash } : { top: 0 }),
  routes: [
    { path: '/', component: () => import('./src/pages/Landing.vue'), meta: { public: true, landing: true } },
    { path: '/signin', component: () => import('./src/pages/SignIn.vue'), meta: { public: true, bare: true } },
    { path: '/privacy', component: () => import('./src/pages/Legal.vue'), meta: { public: true, bare: true } },
    { path: '/terms', component: () => import('./src/pages/Legal.vue'), meta: { public: true, bare: true } },
    { path: '/start', component: () => import('./src/pages/Onboarding.vue'), meta: { bare: true } },
    { path: '/learn', component: () => import('./src/pages/Home.vue') },
    { path: '/learn/:trackId', component: () => import('./src/pages/TrackCourse.vue') },
    { path: '/learn/:trackId/:dayId', component: () => import('./src/pages/TrackLesson.vue'), meta: { focused: true } },
    { path: '/friends', component: () => import('./src/pages/Friends.vue') },
    { path: '/explore', component: () => import('./src/pages/Today.vue') },
    { path: '/learning', component: () => import('./src/pages/Learning.vue') },
    { path: '/discover', component: () => import('./src/pages/Discover.vue') },
    { path: '/library', component: () => import('./src/pages/Library.vue') },
    { path: '/library/:catalogId', component: () => import('./src/pages/LibraryCourse.vue') },
    { path: '/courses/:id', component: () => import('./src/pages/CourseDetail.vue') },
    { path: '/courses/:id/lessons/:lessonId', component: () => import('./src/pages/LessonPlayer.vue'), meta: { focused: true } },
    { path: '/courses/:id/notes', component: () => import('./src/pages/Notes.vue') },
    { path: '/ask', component: () => import('./src/pages/Ask.vue') },
    { path: '/create', component: () => import('./src/pages/CreateCourse.vue') },
    { path: '/courses/:id/edit', component: () => import('./src/pages/CreateCourse.vue') },
    { path: '/account', component: () => import('./src/pages/Account.vue') },
    { path: '/offers/:offerId', component: () => import('./src/pages/MarketplaceOffer.vue'), meta: { marketplace: true } },
    { path: '/studio', component: () => import('./src/pages/Studio.vue'), meta: { marketplace: true } },
    { path: '/studio/offers/new', component: () => import('./src/pages/StudioOffer.vue'), meta: { marketplace: true } },
    { path: '/studio/offers/:offerId', component: () => import('./src/pages/StudioOffer.vue'), meta: { marketplace: true } },
    { path: '/purchases', component: () => import('./src/pages/Purchases.vue'), meta: { marketplace: true } },
    { path: '/today', redirect: '/learn' },
    { path: '/:pathMatch(.*)*', redirect: '/learn' },
  ],
})

// On a weak connection (or right after a release replaces the files) a screen's code can fail to download.
// Reload once to the page the learner was going to, instead of leaving them on a screen that never changes.
const CHUNK_RELOAD_KEY = 'bloom:chunk-reload'
router.onError((error, to) => {
  const message = error instanceof Error ? error.message : String(error)
  if (!/dynamically imported module|Importing a module script failed|error loading dynamically imported|Failed to fetch/i.test(message)) return
  let last = 0
  try { last = Number(sessionStorage.getItem(CHUNK_RELOAD_KEY) || 0) } catch { /* unavailable */ }
  if (Date.now() - last < 30_000) return
  try { sessionStorage.setItem(CHUNK_RELOAD_KEY, String(Date.now())) } catch { /* unavailable */ }
  window.location.assign(to.fullPath)
})

createApp(App).use(router).mount('#app')

// A returning learner's main screens load in idle time after the first paint, so moving around is instant.
function warmScreens(): void {
  let signedIn = false
  try { signedIn = localStorage.getItem('bloom:signed-in') === '1' } catch { /* unavailable */ }
  if (!signedIn) return
  const screens = [() => import('./src/pages/Home.vue'), () => import('./src/pages/TrackCourse.vue'), () => import('./src/pages/TrackLesson.vue'), () => import('./src/pages/Friends.vue'), () => import('./src/pages/Today.vue'), () => import('./src/pages/Account.vue')]
  const idle = (window as Window & { requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number }).requestIdleCallback
  const next = (): void => { const load = screens.shift(); if (!load) return; void load().catch(() => undefined).then(() => schedule()) }
  const schedule = (): void => { if (idle) idle(next, { timeout: 4000 }); else window.setTimeout(next, 300) }
  window.setTimeout(schedule, 1500)
}
warmScreens()
