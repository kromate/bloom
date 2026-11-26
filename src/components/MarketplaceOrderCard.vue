<script setup lang="ts">
import { computed, ref } from 'vue'
import { bloom } from '../store.js'
import { SHARING_NOTICE, cancelBooking, currentScope, formatMoney, formatSlot, importPurchasedCourse, importedCourseId, isIgnorable, isUnlocked, kindLabel, loadBookingDetails, orderSummary, providerName, reconcileOrder, safeCheckoutUrl, useMarketplaceLife, type MarketplaceOrder } from '../marketplace.js'
import { readableError } from '../runtime.js'

const props = defineProps<{ order: MarketplaceOrder }>()
const emit = defineEmits<{ update: [order: MarketplaceOrder] }>()
const life = useMarketplaceLife(() => { busy.value = ''; confirming.value = false })
const busy = ref(''); const error = ref(''); const note = ref(''); const confirming = ref(false); const reason = ref(''); const disclosures = ref<{ rights: string; ai: string } | null>(null)

const summary = computed(() => orderSummary(props.order))
const unlocked = computed(() => isUnlocked(props.order) && props.order.refund.state !== 'full')
const courseId = computed(() => importedCourseId(props.order.entitlementId))
const owned = computed(() => Boolean(courseId.value) && Boolean(bloom.getCourse(courseId.value)))
const payUrl = computed(() => props.order.status === 'awaiting_payment' && props.order.payment.state === 'checkout_ready' && !props.order.slot?.holdExpired ? safeCheckoutUrl(props.order.payment.checkoutUrl, props.order.payment.provider) : '')
const provider = computed(() => providerName(props.order.payment.provider))
const canCancel = computed(() => props.order.kind === 'appointment' && props.order.status === 'confirmed' && Boolean(props.order.slot?.startsAt) && Date.parse(props.order.slot?.startsAt ?? '') > Date.now())
const orderPrice = (order: MarketplaceOrder): string => order.currency ? formatMoney(order.grossMinor, order.currency) : String(order.grossMinor)
const pending = computed(() => ['awaiting_payment', 'provider_pending', 'payment_failed', 'expired'].includes(props.order.status) || (props.order.status === 'needs_attention' && !props.order.attention?.refundRequired) || (props.order.status === 'confirmed' && props.order.kind === 'digital-content' && !props.order.entitlementId))

async function run(name: string, work: () => Promise<void>): Promise<void> {
  if (busy.value) return
  busy.value = name; error.value = ''; note.value = ''
  try { await work() } catch (cause) { if (!isIgnorable(cause)) error.value = readableError(cause) } finally { busy.value = '' }
}
const check = () => run('check', async () => {
  const { order, providerLookup } = await reconcileOrder(props.order.orderId, 'manual', { scope: currentScope(), signal: life.signal() })
  emit('update', order)
  if (providerLookup === 'unavailable') note.value = 'Bloom could not reach the payment provider. Try again in a moment.'
  else if (providerLookup === 'not_found') note.value = 'The payment provider has no record of a payment yet.'
})
const addToLibrary = () => run('import', async () => {
  const result = await importPurchasedCourse(props.order.orderId, { scope: currentScope(), signal: life.signal() })
  disclosures.value = result.disclosures
  note.value = result.existing ? 'This course was already in your library.' : 'Added to your library.'
})
const details = ref<{ agenda: string; joining: string } | null>(null)
const showDetails = () => run('details', async () => { details.value = await loadBookingDetails(props.order.orderId, { scope: currentScope(), signal: life.signal() }) })
const cancel = () => run('cancel', async () => {
  const order = await cancelBooking(props.order.orderId, reason.value.trim().slice(0, 300), { scope: currentScope(), signal: life.signal() })
  confirming.value = false; reason.value = ''; emit('update', order)
})
</script>

<template>
  <article class="mk-card" :aria-labelledby="`order-${order.orderId}`">
    <div class="mk-meta"><span class="mk-chip" :class="summary.tone">{{ summary.title }}</span><span>{{ kindLabel(order.kind) }}</span></div>
    <h3 :id="`order-${order.orderId}`">{{ order.offer.title || 'Untitled offer' }}</h3>
    <p v-if="order.seller.displayName">By {{ order.seller.displayName }} · {{ order.offer.pricing === 'free' ? 'Free' : orderPrice(order) }}</p>
    <p v-if="order.offer.pricing === 'paid' && order.payment.provider">Paid in {{ order.currency }} · payment through {{ provider }}</p>
    <p v-if="order.slot">{{ formatSlot(order.slot) }}<template v-if="order.slot.timezone"> · creator’s timezone {{ order.slot.timezone }}</template></p>
    <p>{{ summary.detail }}</p>
    <p v-if="summary.refund">{{ summary.refund }}</p>
    <p v-if="note" class="mk-box good" role="status">{{ note }}</p>
    <div v-if="disclosures" class="mk-box"><strong>Creator disclosures</strong>Rights: {{ disclosures.rights }}<br>AI assistance: {{ disclosures.ai }}</div>
    <div v-if="details" class="mk-box"><strong>From the mentor</strong><template v-if="details.agenda">What we’ll cover: {{ details.agenda }}<br></template><template v-if="details.joining">How to join: {{ details.joining }}</template><template v-if="!details.agenda && !details.joining">The mentor has not added any notes.</template></div>
    <p v-if="error" class="mk-box bad" role="alert">{{ error }}</p>

    <p v-if="payUrl" :id="`share-${order.orderId}`" class="mk-note">{{ SHARING_NOTICE }}</p>
    <div class="mk-actions">
      <button v-if="order.kind === 'appointment' && unlocked && !details" class="btn secondary" type="button" :disabled="Boolean(busy)" @click="showDetails">{{ busy === 'details' ? 'Loading…' : 'Show session details' }}</button>
      <template v-if="order.kind === 'digital-content' && unlocked">
        <RouterLink v-if="owned" class="btn" :to="`/courses/${encodeURIComponent(courseId)}`">Start learning</RouterLink>
        <button v-else class="btn" type="button" :disabled="Boolean(busy)" @click="addToLibrary">{{ busy === 'import' ? 'Adding…' : 'Add to my library' }}</button>
      </template>
      <a v-if="payUrl" class="btn" :href="payUrl" rel="noopener" :aria-describedby="`share-${order.orderId}`">Continue to {{ provider }} checkout</a>
      <button v-if="pending" class="btn secondary" type="button" :disabled="Boolean(busy)" @click="check">{{ busy === 'check' ? 'Checking…' : 'Check payment status' }}</button>
      <button v-if="canCancel && !confirming" class="btn secondary" type="button" @click="confirming = true">Cancel booking</button>
    </div>

    <form v-if="confirming" class="mk-stack tight" @submit.prevent="cancel">
      <div class="field"><label :for="`why-${order.orderId}`">Reason (optional)</label><textarea :id="`why-${order.orderId}`" v-model="reason" maxlength="300" rows="2" /></div>
      <p class="mk-note">Cancelling releases the time and ends your booking. Any refund follows the policy saved with this order and is issued by the publisher; Bloom will show what is due, not what has been paid.</p>
      <div class="mk-actions"><button class="btn" type="submit" :disabled="Boolean(busy)">{{ busy === 'cancel' ? 'Cancelling…' : 'Confirm cancellation' }}</button><button class="btn ghost" type="button" :disabled="Boolean(busy)" @click="confirming = false">Keep booking</button></div>
    </form>
  </article>
</template>
