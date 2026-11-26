<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import MarketplaceCheckout from '../components/MarketplaceCheckout.vue'
import MarketplaceOrderCard from '../components/MarketplaceOrderCard.vue'
import MarketplaceSlots from '../components/MarketplaceSlots.vue'
import { currentScope, formatMoney, isIgnorable, kindLabel, loadStatus, marketplaceAvailable, mcall, orderSummary, policyLines, priceLabel, resumeUrl, stateNotice, useMarketplaceLife, validatePublicOffer, type MarketplaceOrder, type MarketplaceSlot, type MarketplaceStatus, type Price, type PublicOffer } from '../marketplace.js'
import { isRecord } from '../domain.js'
import { readableError } from '../runtime.js'

const route = useRoute()
type Phase = 'loading' | 'example' | 'notice' | 'error' | 'ready'
const phase = ref<Phase>('loading'); const error = ref(''); const offer = ref<PublicOffer | null>(null); const status = ref<MarketplaceStatus | null>(null); const notice = ref(''); const changed = ref(false)
const slot = ref<MarketplaceSlot | null>(null); const order = ref<MarketplaceOrder | null>(null); const switched = ref<Price | null>(null)
const available = marketplaceAvailable()
const life = useMarketplaceLife(() => { offer.value = null; order.value = null; switched.value = null; slot.value = null; phase.value = 'error'; error.value = 'Your workspace changed. Reopen this offer from Discover.' })

async function load(reload = false) {
  if (!available) { phase.value = 'example'; return }
  phase.value = 'loading'; error.value = ''
  try {
    const scope = currentScope(); const signal = life.renew()
    const [info, result] = await Promise.all([loadStatus({ scope, signal, force: reload }), mcall('offer-get', { offerId: String(route.params.offerId) }, { scope, signal })])
    const record = isRecord(result) ? result : {}
    status.value = info
    notice.value = stateNotice(record.state || info.state)
    if (notice.value) { phase.value = 'notice'; return }
    const next = validatePublicOffer(record.offer)
    if (!next) throw new Error('This offer is no longer available.')
    if (slot.value && next.revision !== offer.value?.revision) slot.value = null
    offer.value = next; phase.value = 'ready'
  } catch (cause) { if (!isIgnorable(cause)) { phase.value = 'error'; error.value = readableError(cause) } }
}
// The existing order is described by its real state. "Continue" is only offered when a provider-bound secure payment page exists.
const existing = computed(() => {
  if (!order.value || !switched.value) return null
  const summary = orderSummary(order.value); const resumable = Boolean(resumeUrl(order.value))
  // An order still awaiting payment without a usable payment page must not say "finish paying"; point to its status instead.
  return { title: summary.title, detail: order.value.status === 'awaiting_payment' && !resumable ? 'Bloom has no secure payment page to open for it right now. Check its status below.' : summary.detail, resumable }
})
function onOrder(next: MarketplaceOrder, chosen: Price | null) { order.value = next; switched.value = chosen || null }
const orderPrice = (value: MarketplaceOrder): string => value.currency ? formatMoney(value.grossMinor, value.currency) : String(value.grossMinor)
function onStale() { changed.value = true; slot.value = null; load(true) }
onMounted(() => load())
</script>

<template>
  <section class="offer-page mk-stack">
    <RouterLink class="mk-link" to="/discover?browse=courses">← Discover</RouterLink>
    <p v-if="phase === 'loading'" class="mk-box" role="status">Opening this offer…</p>
    <div v-else-if="phase === 'example'" class="mk-empty"><h1>Community offers need your live workspace.</h1><p>Example mode never shows marketplace data. Open Bloom from Goalmatic to see real offers.</p></div>
    <div v-else-if="phase === 'notice'" class="mk-empty" role="status"><h1>{{ notice }}</h1><p>This offer will be here when community offers open.</p></div>
    <div v-else-if="phase === 'error'" class="mk-box bad" role="alert"><strong>This offer could not be opened.</strong>{{ error }} <button class="text-button" type="button" @click="load(true)">Retry</button></div>

    <template v-else-if="offer">
      <p v-if="changed" class="mk-box wait" role="status"><strong>This offer was updated.</strong>The details below are the latest. Review the price and description before continuing.</p>
      <div class="mk-split">
        <div class="mk-stack">
          <header>
            <div class="mk-meta"><span class="mk-chip">{{ kindLabel(offer.kind) }}</span><span v-if="offer.durationMinutes">{{ offer.durationMinutes }} minutes</span></div>
            <h1>{{ offer.title }}</h1>
            <p class="lead">{{ offer.summary }}</p>
            <p class="mk-price">{{ priceLabel(offer) }}</p>
          </header>
          <section class="mk-panel" aria-labelledby="mk-about"><h2 id="mk-about">About the creator</h2><p><strong>{{ offer.seller.displayName }}</strong></p><p v-if="offer.seller.bio">{{ offer.seller.bio }}</p><p v-else class="mk-note">This creator has not added a bio.</p><div v-if="offer.seller.subjects.length" class="mk-meta"><span v-for="item in offer.seller.subjects" :key="item" class="mk-chip">{{ item }}</span></div><p class="mk-note">Written by the creator and reviewed before listing. Bloom does not verify credentials or experience.</p></section>
          <section class="mk-panel" aria-labelledby="mk-terms"><h2 id="mk-terms">Before you decide</h2>
            <template v-if="offer.kind === 'digital-content'"><p>The creator’s statements about rights and AI assistance are not part of the public listing. You see them after you get access.</p></template>
            <template v-else><p>You choose a time, then confirm {{ offer.pricing === 'free' ? 'the free booking' : 'and pay' }}. Bloom shows the time in your timezone and does not send calendar invitations or email.</p></template>
            <ul v-if="status?.config" class="mk-note"><li v-for="line in policyLines(status.config, offer.kind)" :key="line">{{ line }}</li></ul>
            <p v-else class="mk-note">The refund policy is not available right now.</p>
          </section>
        </div>
        <div class="mk-stack">
          <MarketplaceSlots v-if="offer.kind === 'appointment' && !order" :key="offer.revision" v-model="slot" :offer="offer" />
          <section v-if="order && switched && existing" class="mk-box wait mk-started" role="status" aria-labelledby="mk-started-title">
            <strong id="mk-started-title">You already have an order in {{ order.currency }}.</strong>
            <p class="mk-started-money">{{ orderPrice(order) }}</p>
            <p>Current state: <strong class="mk-inline">{{ existing.title }}</strong>. {{ existing.detail }}</p>
            <p v-if="existing.resumable">You chose {{ formatMoney(switched.priceMinor, switched.currency) }}, but this offer already has an unfinished order at the amount above. Bloom kept that order, did not start another, and did not send you to payment. Continue it below, or open Purchases.</p>
            <p v-else>You chose {{ formatMoney(switched.priceMinor, switched.currency) }}, but this offer already has an order at the amount above. Bloom kept that order, did not start another, and did not send you to payment. Its current status is shown below and in Purchases.</p>
            <RouterLink class="mk-link" :to="{ path: '/purchases', query: { marketplace_order: order.orderId } }">Open in Purchases</RouterLink>
          </section>
          <MarketplaceOrderCard v-if="order" :order="order" @update="order = $event" />
          <MarketplaceCheckout v-else-if="status" :offer="offer" :status="status" :chosen-slot="slot" @order="onOrder" @stale="onStale" />
          <RouterLink v-if="order" class="mk-link" to="/purchases">See all purchases</RouterLink>
        </div>
      </div>
    </template>
  </section>
</template>

<style scoped>
.lead{max-width:62ch;font-size:1.05rem;color:var(--muted);overflow-wrap:anywhere}.offer-page h1{overflow-wrap:anywhere}.mk-started p{margin:6px 0 0}.mk-started .mk-inline{display:inline}.mk-started .mk-started-money{font:850 1.35rem var(--font-display);color:var(--ink)}
</style>
