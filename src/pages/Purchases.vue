<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import MarketplaceOrderCard from '../components/MarketplaceOrderCard.vue'
import { createPager, currentScope, isIgnorable, marketplaceAvailable, parseOrderId, reconcileOrder, stateNotice, useMarketplaceLife, validateOrder, type MarketplaceOrder } from '../marketplace.js'
import { readableError } from '../runtime.js'

const route = useRoute()
const available = marketplaceAvailable()
const returned = ref<MarketplaceOrder | null>(null); const returnError = ref(''); const returnNote = ref(''); const returning = ref(false)
const incoming = computed(() => typeof route.query.marketplace_order === 'string' ? route.query.marketplace_order : '')
const pager = createPager({ name: 'order-list', buildInput: () => ({ audience: 'buyer' }), normalize: validateOrder, key: order => order.orderId })
const s = pager.state
const life = useMarketplaceLife(() => { returning.value = false })
const items = computed(() => s.items.filter(order => order.orderId !== returned.value?.orderId).map(order => order))

// The only thing read from the URL is an order id. Whether it was paid is decided by the server on this read and one refresh.
async function reconcile() {
  const orderId = parseOrderId(incoming.value)
  if (!incoming.value) return
  if (!orderId) { returnError.value = 'That payment link did not contain a valid order reference.'; return }
  returning.value = true; returnError.value = ''; returnNote.value = ''
  try {
    const { order, providerLookup } = await reconcileOrder(orderId, 'return', { scope: currentScope(), signal: life.signal() })
    returned.value = order
    if (providerLookup === 'unavailable') returnNote.value = 'Bloom could not reach the payment provider just now. Use “Check payment status” in a moment.'
    else if (providerLookup === 'not_found') returnNote.value = 'The payment provider has no record of a payment for this order yet.'
  } catch (cause) { if (!isIgnorable(cause)) returnError.value = readableError(cause) } finally { returning.value = false }
}
function replaceInList(order: MarketplaceOrder) { const index = s.items.findIndex(item => item.orderId === order.orderId); if (index >= 0) s.items[index] = order; if (returned.value?.orderId === order.orderId) returned.value = order }
onMounted(() => { if (available) { reconcile(); pager.start({}) } })
</script>

<template>
  <section class="mk-stack">
    <header class="page-head"><div><p class="eyebrow">Purchases</p><h1>What you’ve got from creators.</h1><p>Courses and mentoring sessions you’ve taken from community offers.</p></div><RouterLink class="btn secondary small" to="/discover?browse=courses">Browse offers</RouterLink></header>
    <div v-if="!available" class="mk-empty"><h2>Purchases need your live workspace.</h2><p>Example mode has no marketplace orders.</p></div>
    <template v-else>
      <div v-if="incoming" class="mk-stack tight" aria-live="polite">
        <h2>Your payment</h2>
        <p v-if="returning" class="mk-box wait" role="status">Asking the server what happened to this payment…</p>
        <p v-if="returnError" class="mk-box bad" role="alert">{{ returnError }} <button v-if="parseOrderId(incoming)" class="text-button" type="button" @click="reconcile">Try again</button></p>
        <p v-if="returnNote" class="mk-box wait" role="status">{{ returnNote }}</p>
        <MarketplaceOrderCard v-if="returned" :order="returned" @update="replaceInList" />
        <p class="mk-note">Returning from the payment page is not proof of payment. Access starts only when Bloom’s server confirms it.</p>
      </div>

      <h2 v-if="incoming">All purchases</h2>
      <p v-if="s.status === 'loading'" class="mk-box" role="status">Loading your purchases…</p>
      <div v-else-if="s.status === 'error'" class="mk-box bad" role="alert"><strong>Could not load purchases.</strong>{{ s.error }} <button class="text-button" type="button" @click="pager.start({})">Retry</button></div>
      <div v-else-if="s.serverState && s.serverState !== 'ready'" class="mk-empty" role="status"><h2>{{ stateNotice(s.serverState) }}</h2></div>
      <template v-else-if="s.status === 'ready'">
        <div v-if="!items.length && !s.nextCursor && !returned" class="mk-empty"><h2>No purchases yet.</h2><p>Free and paid courses and sessions you take will appear here.</p><RouterLink class="btn" to="/discover?browse=courses">Find a course</RouterLink></div>
        <div v-if="items.length" class="mk-grid"><MarketplaceOrderCard v-for="order in items" :key="order.orderId" :order="order" @update="replaceInList" /></div>
        <p v-if="s.skipped" class="mk-note">{{ s.skipped }} order{{ s.skipped === 1 ? '' : 's' }} could not be shown because the details were incomplete.</p>
        <p v-if="s.scanLimited && s.nextCursor" class="mk-note" role="status">Bloom stopped checking early. Load more to keep looking.</p>
        <p v-if="s.moreError" class="error" role="alert">{{ s.moreError }}</p>
        <div v-if="s.nextCursor" class="mk-actions"><button class="btn secondary" type="button" :disabled="s.loadingMore" @click="pager.more()">{{ s.loadingMore ? 'Loading…' : 'Load more' }}</button></div>
      </template>
      <p class="mk-note">If you reload this page while a payment is being confirmed, Bloom recovers it from the order reference in the address. Without that reference, find the order in the list above and use “Check payment status”.</p>
    </template>
  </section>
</template>
