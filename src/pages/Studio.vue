<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import MarketplaceRebind from '../components/MarketplaceRebind.vue'
import MarketplaceStudioBookings from '../components/MarketplaceStudioBookings.vue'
import MarketplaceStudioEarnings from '../components/MarketplaceStudioEarnings.vue'
import MarketplaceStudioOffers from '../components/MarketplaceStudioOffers.vue'
import MarketplaceStudioProfile from '../components/MarketplaceStudioProfile.vue'
import MarketplaceStudioReview from '../components/MarketplaceStudioReview.vue'
import MarketplaceStudioSlots from '../components/MarketplaceStudioSlots.vue'
import { SETUP_COPY, currentScope, isIgnorable, loadSeller, loadStatus, marketplaceAvailable, sellerGate, stateNotice, useMarketplaceLife, type MarketplaceStatus, type Seller } from '../marketplace.js'
import { readableError } from '../runtime.js'

const route = useRoute()
const available = marketplaceAvailable()
type Phase = 'loading' | 'example' | 'error' | 'ready'
type StudioTab = [key: string, label: string]
const phase = ref<Phase>('loading'); const error = ref(''); const status = ref<MarketplaceStatus | null>(null); const seller = ref<Seller | null>(null); const panelKey = ref(0); const stale = ref(false)
const life = useMarketplaceLife(() => { phase.value = 'error'; error.value = 'Your workspace changed. Reopen Teach & earn.' })
// Review appears only when the server says this account is an operator; everyone else never sees it.
const tabs = computed(() => {
  const own: StudioTab[] = seller.value ? [['offers', 'Offers'], ['profile', 'Creator profile'], ['availability', 'Availability'], ['bookings', 'Bookings'], ['earnings', 'Earnings']] : [['profile', 'Creator profile']]
  return status.value?.role?.operator === true ? [...own, ['review', 'Review']] : own
})
const tab = computed(() => {
  const keys = tabs.value.map(([key]) => key)
  const requested = typeof route.query.tab === 'string' ? route.query.tab : ''
  if (keys.includes(requested)) return requested
  return seller.value ? 'offers' : (keys.includes('review') ? 'review' : 'profile')
})
const gate = computed(() => sellerGate(status.value, seller.value))
const notice = computed(() => stateNotice(status.value?.state))

async function load() {
  if (!available) { phase.value = 'example'; return }
  phase.value = 'loading'; error.value = ''; stale.value = false
  try {
    const scope = currentScope(); const signal = life.renew()
    status.value = await loadStatus({ scope, signal, force: true })
    seller.value = status.value.state === 'ready' ? (await loadSeller({ scope, signal })).seller : null
    phase.value = 'ready'
  } catch (cause) { if (!isIgnorable(cause)) { phase.value = 'error'; error.value = readableError(cause) } }
}
const onSaved = (value: Seller) => { seller.value = value; stale.value = false; panelKey.value++ }
onMounted(load)
</script>

<template>
  <section class="mk-stack">
    <header class="page-head"><div><p class="eyebrow">Teach &amp; earn</p><h1>Share what you know.</h1><p>Offer a course or a mentoring session. Bloom collects payment, records your share, and shows exactly what has been recorded.</p></div><RouterLink class="btn secondary small" to="/purchases">My purchases</RouterLink></header>

    <template v-if="!available"><div class="mk-empty"><h2>Teach &amp; earn needs your live workspace.</h2><p>Example mode never creates listings or profiles that look real. You can still draft a profile or a course listing to see how it reads.</p><div class="mk-actions" style="justify-content:center"><RouterLink class="btn secondary" to="/studio/offers/new">Review a listing draft</RouterLink></div></div><MarketplaceStudioProfile :seller="null" example /></template>
    <p v-else-if="phase === 'loading'" class="mk-box" role="status">Opening your studio…</p>
    <div v-else-if="phase === 'error'" class="mk-box bad" role="alert"><strong>Could not open the studio.</strong>{{ error }} <button class="text-button" type="button" @click="load">Retry</button></div>

    <template v-else-if="phase === 'ready' && status">
      <div v-if="notice || status.setup.length" class="mk-box" role="status"><strong>{{ notice || 'Setup status' }}</strong>
        <ul v-if="status.setup.length"><li v-for="item in status.setup" :key="item">{{ SETUP_COPY[item] || 'Marketplace setup is still in progress.' }}</li></ul>
        <span class="mk-note">Only the app’s publisher can change this. It is shown here so you know what to expect.</span></div>

      <template v-if="status.state === 'ready'">
        <p v-if="seller?.status === 'pending'" class="mk-box wait" role="status"><strong>Your profile is waiting for review.</strong>You can draft offers now. Submitting them, adding times, and going live wait for approval.</p>
        <p v-else-if="seller?.status === 'restricted'" class="mk-box bad" role="status"><strong>Your profile is restricted.</strong>{{ seller.restrictionReason || 'Contact the publisher for details.' }}</p>
        <p v-else-if="seller && seller.settlement.state !== 'bound'" class="mk-box" role="status"><strong>Paid offers are off for you.</strong>The publisher still needs to link your settlement account. Bloom never asks for bank details. Free offers and sessions are unaffected.</p>
        <MarketplaceRebind v-if="stale && seller" :seller="seller" @done="onSaved" />

        <nav v-if="tabs.length > 1" aria-label="Studio sections"><ul class="mk-tabs"><li v-for="[key, label] in tabs" :key="key"><RouterLink :to="{ path: '/studio', query: { tab: key } }" :aria-current="tab === key ? 'page' : undefined" replace>{{ label }}</RouterLink></li></ul></nav>
        <MarketplaceStudioProfile v-if="tab === 'profile'" :key="`p${panelKey}`" :seller="seller" :enabled="status.state === 'ready'" @saved="onSaved" />
        <MarketplaceStudioOffers v-else-if="tab === 'offers'" :key="`o${panelKey}`" :gate="gate" @binding-stale="stale = true" />
        <MarketplaceStudioSlots v-else-if="tab === 'availability'" :key="`s${panelKey}`" :gate="gate" @binding-stale="stale = true" />
        <MarketplaceStudioBookings v-else-if="tab === 'bookings'" :key="`b${panelKey}`" :gate="gate" @binding-stale="stale = true" />
        <MarketplaceStudioReview v-else-if="tab === 'review'" :key="`r${panelKey}`" />
        <MarketplaceStudioEarnings v-else :key="`e${panelKey}`" @binding-stale="stale = true" />
      </template>
    </template>
  </section>
</template>
