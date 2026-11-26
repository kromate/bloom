<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { PAYLOAD_LIMIT, MarketplaceError, byteLength, createPager, currentScope, isIgnorable, kindLabel, loadReviewPreview, priceLabel, reviewOffer, useMarketplaceLife, validateOfferSummary, type OfferRevision, type OfferSummary } from '../marketplace.js'
import { isRecord, type UnknownRecord } from '../domain.js'
import { readableError } from '../runtime.js'

// Operator review queue: submitted offers only, opened one at a time at the exact revision the server returns.
const queueItem = (offer: OfferSummary): OfferSummary | null => offer.latestStatus === 'submitted' ? offer : null
const pager = createPager({ name: 'offer-manage-list', buildInput: () => ({ audience: 'operator', status: 'submitted' }), normalize: offer => { const item = validateOfferSummary(offer); return item && queueItem(item) }, key: offer => offer.offerId })
const s = pager.state
const open = ref<{ offer: OfferSummary; revision: OfferRevision } | null>(null); const opening = ref(''); const busy = ref(''); const reason = ref(''); const outcome = ref<{ tone: 'good' | 'bad'; text: string } | null>(null)
const life = useMarketplaceLife(() => { busy.value = ''; opening.value = ''; open.value = null })
const refresh = () => pager.start({})
onMounted(refresh)

const price = computed(() => open.value ? priceLabel(open.value.revision) : '')
const disclosures = computed<UnknownRecord | null>(() => { const d = isRecord(open.value?.revision.protectedPayload.data) ? open.value?.revision.protectedPayload.data.disclosures : undefined; return isRecord(d) ? d : null })
const payloadText = computed(() => open.value ? JSON.stringify(open.value.revision.protectedPayload, null, 2) : '')

async function openItem(item: OfferSummary): Promise<void> {
  if (opening.value || busy.value) return
  opening.value = item.offerId; outcome.value = null; reason.value = ''; open.value = null
  try { open.value = await loadReviewPreview(item, { scope: currentScope(), signal: life.renew() }) }
  catch (cause) { if (!isIgnorable(cause)) { outcome.value = { tone: 'bad', text: readableError(cause) }; if (cause instanceof MarketplaceError && cause.code === 'PREVIEW_STALE') refresh() } }
  finally { opening.value = '' }
}
// Definitive answers (done or refused) close the panel and refresh the queue; an unclear one keeps it open and retries with the same request.
async function decide(action: 'publish' | 'reject'): Promise<void> {
  if (busy.value || !open.value) return
  const target = open.value.revision
  busy.value = action; outcome.value = null
  try {
    const done = await reviewOffer(target, action, reason.value, { scope: currentScope(), signal: life.signal() })
    outcome.value = { tone: 'good', text: `“${done.title}” was ${action === 'publish' ? 'published' : 'sent back with your reason'}.` }
    open.value = null; reason.value = ''; refresh()
  } catch (cause) {
    if (isIgnorable(cause)) return
    if (cause instanceof MarketplaceError && cause.ambiguous) outcome.value = { tone: 'bad', text: `${cause.message} If you try again, Bloom repeats the same request.` }
    else { outcome.value = { tone: 'bad', text: readableError(cause) }; if (!(cause instanceof MarketplaceError) || cause.code !== 'INPUT_INVALID') { open.value = null; refresh() } }
  } finally { busy.value = '' }
}
</script>

<template>
  <section class="mk-panel mk-stack tight" aria-labelledby="mk-ro-title">
    <h2 id="mk-ro-title">Offers waiting</h2>
    <p v-if="outcome" class="mk-box" :class="outcome.tone" :role="outcome.tone === 'bad' ? 'alert' : 'status'">{{ outcome.text }}</p>
    <p v-if="s.status === 'loading'" class="mk-box" role="status">Loading offers…</p>
    <p v-else-if="s.status === 'error'" class="mk-box bad" role="alert">{{ s.error }} <button class="text-button" type="button" @click="refresh">Retry</button></p>
    <template v-else-if="s.status === 'ready'">
      <p v-if="s.serverState !== 'ready'" class="mk-box" role="status">Review is not available until the marketplace is open.</p>
      <p v-else-if="!s.items.length && !s.nextCursor" class="mk-empty">No offers are waiting.</p>
      <ul v-if="s.items.length" class="mk-list">
        <li v-for="offer in s.items" :key="offer.offerId" class="mk-slot" :class="{ picked: open?.offer.offerId === offer.offerId }">
          <div style="min-width:0"><strong style="overflow-wrap:anywhere">{{ offer.title }}</strong><div class="mk-meta"><span class="mk-chip">{{ kindLabel(offer.kind) }}</span><span v-if="offer.sellerName">{{ offer.sellerName }}</span><span>{{ priceLabel(offer) }}</span><span>Version {{ offer.latestRevision }}</span></div></div>
          <button class="btn secondary small" type="button" :disabled="Boolean(opening) || Boolean(busy)" :aria-expanded="open?.offer.offerId === offer.offerId" @click="openItem(offer)">{{ opening === offer.offerId ? 'Opening…' : 'Review' }}<span class="sr-only"> {{ offer.title }}</span></button>
        </li>
      </ul>
      <p v-if="s.skipped" class="mk-note">{{ s.skipped }} offer{{ s.skipped === 1 ? '' : 's' }} could not be shown because the details were incomplete.</p>
      <p v-if="s.scanLimited && s.nextCursor" class="mk-note" role="status">Bloom stopped checking early. Load more to keep looking.</p>
      <p v-if="s.moreError" class="error" role="alert">{{ s.moreError }}</p>
      <div v-if="s.nextCursor" class="mk-actions"><button class="btn secondary" type="button" :disabled="s.loadingMore || Boolean(busy)" @click="pager.more()">{{ s.loadingMore ? 'Loading…' : (s.stalled || !s.items.length ? 'Keep looking' : 'Load more') }}</button></div>
    </template>

    <article v-if="open" class="mk-card" aria-labelledby="mk-ro-open">
      <div class="mk-meta"><span class="mk-chip">{{ kindLabel(open.revision.kind) }}</span><span v-if="open.revision.durationMinutes">{{ open.revision.durationMinutes }} min</span><span>Version {{ open.revision.revision }}</span></div>
      <p class="mk-price">{{ price }}</p>
      <h3 id="mk-ro-open">{{ open.revision.title }}</h3>
      <p v-if="open.revision.sellerName">By {{ open.revision.sellerName }}</p>
      <p style="white-space:pre-wrap">{{ open.revision.summary }}</p>
      <details>
        <summary class="mk-link">Technical details: protected content and disclosures</summary>
        <dl v-if="disclosures" class="mk-dl"><template v-for="(value, key) in disclosures" :key="key"><dt>{{ key }}</dt><dd>{{ typeof value === 'string' ? value : JSON.stringify(value) }}</dd></template></dl>
        <p class="mk-note">{{ byteLength(open.revision.protectedPayload).toLocaleString() }} of {{ PAYLOAD_LIMIT.toLocaleString() }} bytes. Shown as plain text exactly as submitted.</p>
        <pre class="mk-pre">{{ payloadText }}</pre>
      </details>
      <div class="field"><label for="mk-ro-reason">Reason (required to send back, up to 300 characters)</label><textarea id="mk-ro-reason" v-model="reason" maxlength="300" rows="3" :disabled="Boolean(busy)" /></div>
      <div class="mk-actions mk-section-actions">
        <button class="btn" type="button" :disabled="Boolean(busy)" @click="decide('publish')">{{ busy === 'publish' ? 'Publishing…' : 'Publish' }}</button>
        <button class="btn secondary" type="button" :disabled="Boolean(busy) || !reason.trim()" @click="decide('reject')">{{ busy === 'reject' ? 'Sending back…' : 'Send back' }}</button>
        <button class="btn ghost" type="button" :disabled="Boolean(busy)" @click="open = null">Close</button>
      </div>
    </article>
  </section>
</template>
