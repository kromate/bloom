<script setup lang="ts">
import { computed, ref } from 'vue'
import { SHARING_NOTICE, MarketplaceError, currentScope, findPrice, formatMoney, isIgnorable, priceFit, providerName, startCheckout, safeCheckoutUrl, useMarketplaceLife, type MarketplaceOrder, type MarketplaceSlot, type MarketplaceStatus, type Price, type PublicOffer } from '../marketplace.js'
import { readableError } from '../runtime.js'

const props = defineProps<{ offer: PublicOffer; status: MarketplaceStatus; chosenSlot?: MarketplaceSlot | null }>()
const emit = defineEmits<{ order: [order: MarketplaceOrder, switched: Price | null]; stale: [] }>()
const busy = ref(false); const error = ref(''); const redirecting = ref(false); const existingOrder = ref<MarketplaceOrder | null>(null); const picked = ref('')
const life = useMarketplaceLife(() => { busy.value = false; redirecting.value = false; existingOrder.value = null })

const paid = computed(() => props.offer.pricing === 'paid')
// One published price is selected for the learner; two need an explicit choice so nobody pays in a currency they did not pick.
const currency = computed(() => paid.value ? (props.offer.prices.length === 1 ? props.offer.prices[0]?.currency || '' : picked.value) : '')
const selected = computed(() => paid.value ? findPrice(props.offer, currency.value) : null)
const money = computed(() => props.status.config?.money || null)
// A published price must still sit inside the marketplace's returned limits. The offer stays visible; only checkout is blocked.
const fitNote = (price: Price, fit: ReturnType<typeof priceFit> | undefined): string => {
  if (fit === 'below') return `The ${price.currency} price is below the marketplace minimum of ${formatMoney(money.value?.minimumMinor[price.currency] ?? 1, price.currency)}, so checkout is unavailable for it.`
  if (fit === 'above') return `The ${price.currency} price is above the marketplace maximum of ${formatMoney(money.value?.priceMinorMax ?? 0, price.currency)}, so checkout is unavailable for it.`
  return `The ${price.currency} price on this offer is not valid, so checkout is unavailable for it.`
}
const fits = computed<Partial<Record<Price['currency'], ReturnType<typeof priceFit>>>>(() => Object.fromEntries(props.offer.prices.map(price => [price.currency, money.value ? priceFit(money.value, price.currency, price.priceMinor) : 'currency'])))
const blocker = computed(() => {
  const { capabilities, config, state } = props.status
  if (state !== 'ready') return 'Checkout is not open yet.'
  if (props.offer.kind === 'appointment' && !capabilities.appointments) return 'Booking sessions is not available yet.'
  if (props.offer.kind === 'appointment' && !props.chosenSlot) return 'Choose a time to continue.'
  if (paid.value && !(capabilities.paidOffers && config?.paymentsEnabled)) return 'Paid checkout is not available yet.'
  if (paid.value && !money.value) return 'Paid checkout is unavailable because Bloom could not verify the marketplace’s payment settings.'
  if (paid.value && !selected.value) return 'Choose a price to continue.'
  const pickedPrice = selected.value
  if (!paid.value) return capabilities.freeOffers ? '' : 'Free offers are not available yet.'
  if (!pickedPrice) return 'Choose a price to continue.'
  const fit = fits.value[pickedPrice.currency] ?? 'currency'
  if (fit === 'currency') return `Checkout in ${pickedPrice.currency} is not available right now. Choose another price if one is listed.`
  if (fit !== 'ok') return fitNote(pickedPrice, fit)
  return ''
})
const action = computed(() => {
  const price = selected.value ? formatMoney(selected.value.priceMinor, selected.value.currency) : ''
  if (props.offer.kind === 'appointment') return paid.value ? (price ? `Book and pay ${price}` : 'Book and pay') : 'Confirm free booking'
  return paid.value ? (price ? `Pay ${price}` : 'Pay') : 'Get this course free'
})

async function go() {
  if (busy.value || blocker.value) return
  busy.value = true; error.value = ''; existingOrder.value = null
  try {
    const { order, switched } = await startCheckout(props.offer, props.chosenSlot ?? null, currency.value, { scope: currentScope(), signal: life.signal() })
    emit('order', order, switched)
    // An already-started purchase in another currency is shown, never opened automatically.
    if (!switched && order.status === 'awaiting_payment' && order.payment.state === 'checkout_ready') {
      const url = safeCheckoutUrl(order.payment.checkoutUrl, order.payment.provider)
      if (!url) { error.value = `Bloom did not open the payment page because its address was not the expected secure ${providerName(order.payment.provider)} address. Your order was saved; check it under Purchases.`; return }
      redirecting.value = true
      window.location.assign(url)
    }
  } catch (cause) {
    if (isIgnorable(cause)) return
    if (cause instanceof MarketplaceError && cause.code === 'EXISTING_PURCHASE_REVISION' && cause.existingOrder) existingOrder.value = cause.existingOrder
    else error.value = readableError(cause)
    if (cause instanceof MarketplaceError && (cause.code === 'OFFER_CHANGED' || cause.code === 'OFFER_NOT_FOUND' || cause.code === 'OFFER_UNAVAILABLE')) emit('stale')
  } finally { busy.value = false }
}
const orderPrice = (order: MarketplaceOrder): string => order.currency ? formatMoney(order.grossMinor, order.currency) : String(order.grossMinor)
</script>

<template>
  <section class="mk-panel mk-stack tight mk-section-actions" aria-labelledby="mk-checkout-title">
    <h2 id="mk-checkout-title">{{ offer.kind === 'appointment' ? 'Book this session' : 'Get this course' }}</h2>
    <fieldset v-if="paid && offer.prices.length > 1" class="mk-fieldset mk-prices" :disabled="busy || redirecting" aria-describedby="mk-currency-help">
      <legend>Choose a price</legend>
      <label v-for="price in offer.prices" :key="price.currency" class="mk-choice"><input v-model="picked" type="radio" name="mk-currency" :value="price.currency" :disabled="Boolean(money) && fits[price.currency] !== 'ok'"><span>{{ formatMoney(price.priceMinor, price.currency) }}<small>Pay in {{ price.currency }}</small><small v-if="money && fits[price.currency] === 'currency'">Not accepted right now.</small><small v-else-if="money && fits[price.currency] !== 'ok'">{{ fitNote(price, fits[price.currency]) }}</small></span></label>
      <p id="mk-currency-help" class="mk-note">The seller set each price separately. Bloom does not convert between currencies.</p>
    </fieldset>
    <p v-if="blocker" class="mk-note">{{ blocker }}</p>
    <p v-if="redirecting" class="mk-box wait" role="status">Taking you to the secure payment page to finish paying…</p>
    <p v-if="error" class="mk-box bad" role="alert">{{ error }}</p>
    <div v-if="existingOrder" class="mk-box wait" role="status">
      <strong>You already have an order for an earlier version.</strong>
      <p>{{ existingOrder.offer.title || 'Untitled offer' }} · Version {{ existingOrder.offer.revision }} · {{ existingOrder.offer.pricing === 'free' ? 'Free' : orderPrice(existingOrder) }}</p>
      <p>Bloom kept that purchase and did not open or charge for version {{ offer.revision }}. Open Purchases to confirm its current server status.</p>
      <RouterLink class="mk-link" :to="{ path: '/purchases', query: { marketplace_order: existingOrder.orderId } }">View existing purchase</RouterLink>
    </div>
    <p id="mk-share" class="mk-note">{{ SHARING_NOTICE }}</p>
    <div v-if="!existingOrder" class="mk-actions"><button class="btn" type="button" aria-describedby="mk-share" :disabled="busy || redirecting || Boolean(blocker)" @click="go">{{ busy ? 'Working…' : action }}</button></div>
    <p v-if="paid" class="mk-note">Pay securely{{ money ? ` with ${providerName(money.provider)}` : '' }}. Bloom confirms your payment before giving you access. If confirmation is interrupted, check your existing purchase before starting again.</p>
    <p v-else class="mk-note">No payment is needed. {{ offer.kind === 'appointment' ? 'The time is reserved for you as soon as it is confirmed.' : 'You can add it to your library right after.' }}</p>
  </section>
</template>
