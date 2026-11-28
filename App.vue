<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppShell from './src/components/AppShell.vue'
import MarketplaceSetup from './src/components/MarketplaceSetup.vue'
import UpdateNotice from './src/components/UpdateNotice.vue'
import { MARKETPLACE_ENABLED } from './src/marketplaceRelease.js'
import { bloom, clearSnapshot, hasSnapshot } from './src/store.js'
import { motion } from './src/motion.js'
import { NEEDS_APPROVAL_EVENT, NEEDS_APPROVAL_MESSAGE } from './src/runtime.js'
import { type GateState, brandedHost, readSignedInHint, resolveGate, setSignedInHint, showLanding } from './src/authGate.js'
const route = useRoute()
const router = useRouter()
const gate = ref<GateState | 'checking'>('checking')
const isPublic = computed(() => route.meta.public === true)
const bare = computed(() => route.meta.bare === true)
const focused = computed(() => route.meta.focused === true || /^\/courses\/[^/]+\/lessons\/[^/]+$/.test(route.path))
const marketplacePending = computed(() => bloom.state.mode === 'live' && !MARKETPLACE_ENABLED && route.matched.some(record => record.meta.marketplace === true))
const motionAttributes = computed<Record<string, string>>(() => ({ 'data-motion': motion.reduced ? 'reduced' : 'full' }))
const signedIn = computed(() => gate.value === 'signed-in' || gate.value === 'demo')
const needsData = computed(() => signedIn.value && !(route.meta.public === true))
// Bloom was updated with permissions this install hasn't approved (a request was refused for that reason). Every
// signed-in screen then offers "Sign in again", which approves the update on the same install.
const approvalSeen = ref(false)
const onNeedsApproval = (): void => { approvalSeen.value = true }
const approvalPage = computed(() => approvalSeen.value || bloom.state.error === NEEDS_APPROVAL_MESSAGE)

function applyRoute(): void {
  // The static landing is only for visitors who are not signed in (and for the local example at `/`).
  const landing = route.meta.landing === true && (gate.value === 'signed-out' || gate.value === 'demo' || gate.value === 'checking')
  showLanding(landing)
  if (gate.value === 'signed-in' && (route.meta.landing === true || route.path === '/signin')) { void router.replace('/learn'); return }
  if (gate.value === 'signed-out' && !isPublic.value) {
    const next = route.fullPath
    const back = next && next !== '/learn' ? { next } : {}
    void router.replace({ path: '/signin', query: approvalSeen.value ? { mode: 'signin', updated: '1', ...back } : back })
  }
}

onMounted(async () => {
  window.addEventListener(NEEDS_APPROVAL_EVENT, onNeedsApproval)
  // A returning learner on this browser sees their last-known learning at once; the session check runs alongside.
  const optimistic = brandedHost() && readSignedInHint() && hasSnapshot()
  const gateCheck = resolveGate(optimistic)
  await router.isReady()
  if (optimistic) { gate.value = 'signed-in'; applyRoute(); void bloom.init() }
  const resolved = await gateCheck
  if (resolved === 'signed-out') { setSignedInHint(false); clearSnapshot() }
  if (resolved === 'signed-in') setSignedInHint(true)
  if (optimistic && resolved !== 'signed-out') return
  gate.value = resolved
  applyRoute()
  if (signedIn.value) void bloom.init()
})
onBeforeUnmount(() => { window.removeEventListener(NEEDS_APPROVAL_EVENT, onNeedsApproval) })
watch(() => route.fullPath, () => { if (gate.value !== 'checking') applyRoute() })
// Language courses open in the language screens, not the generic course pages.
watch([() => route.path, () => bloom.state.status], () => {
  if (bloom.state.status !== 'ready') return
  const match = /^\/courses\/([^/]+)(?:\/lessons\/([^/]+))?/.exec(route.path)
  const course = match?.[1] ? bloom.getCourse(decodeURIComponent(match[1])) : undefined
  if (!course?.track) return
  const lessonId = match?.[2] ? decodeURIComponent(match[2]) : ''
  void router.replace(lessonId ? `/learn/${course.track.trackId}/${lessonId}` : `/learn/${course.track.trackId}`)
}, { immediate: true })
</script>
<template>
  <div class="bloom-app" v-bind="motionAttributes">
    <template v-if="isPublic && !(route.meta.landing === true && (gate === 'checking' || gate === 'signed-in'))">
      <RouterView v-slot="{ Component }"><component :is="Component" :key="route.path" /></RouterView>
    </template>
    <div v-else-if="gate === 'checking' || gate === 'signed-out' || (needsData && bloom.state.status === 'loading')" class="boot-screen" role="status"><span class="boot-dot" aria-hidden="true"></span>{{ gate === 'checking' || gate === 'signed-out' ? 'Opening Bloom…' : bloom.state.openingMessage }}</div>
    <div v-else-if="bloom.state.status === 'error'" class="boot-screen"><UpdateNotice v-if="approvalPage" page/><div v-else class="error" role="alert"><strong>Bloom couldn't load your learning.</strong><br>{{ bloom.state.error }} <button class="text-button" @click="bloom.init">Retry</button></div></div>
    <template v-else-if="focused || bare">
      <div v-if="approvalSeen" class="update-bar"><UpdateNotice/></div>
      <RouterView v-slot="{ Component }"><component :is="Component" :key="route.fullPath" /></RouterView>
    </template>
    <AppShell v-else>
      <UpdateNotice v-if="approvalSeen"/>
      <div v-if="bloom.state.warning" class="notice" role="status">{{ bloom.state.warning }}</div>
      <MarketplaceSetup v-if="marketplacePending"/>
      <RouterView v-else v-slot="{ Component }"><component :is="Component" :key="route.path" /></RouterView>
    </AppShell>
  </div>
</template>
<style>.boot-screen{min-height:100vh;display:grid;place-items:center;align-content:center;gap:var(--s-3);padding:var(--s-5);background:var(--paper);color:var(--ink-2);font:600 var(--t-small)/1.45 var(--font-body)}.update-bar{max-width:calc(var(--page) + 2 * var(--gutter));margin:0 auto;padding:var(--s-3) var(--gutter) 0}.boot-dot{width:16px;height:16px;border-radius:50%;background:var(--forest);animation:bootPulse 1.1s var(--ease-in-out) infinite}@keyframes bootPulse{0%,100%{transform:scale(.7);opacity:.5}50%{transform:scale(1);opacity:1}}.text-button{min-height:44px;border:0;background:transparent;color:var(--forest);font-weight:600;text-decoration:underline;text-underline-offset:4px}@media (prefers-reduced-motion:reduce){.boot-dot{animation:none}}</style>
