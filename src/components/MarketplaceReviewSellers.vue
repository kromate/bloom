<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { MarketplaceError, createPager, currentScope, isIgnorable, reviewSeller, useMarketplaceLife, validateReviewSeller, type Seller } from '../marketplace.js'
import { readableError } from '../runtime.js'

const pager = createPager({ name: 'seller-list', buildInput: () => ({ status: 'pending' }), normalize: validateReviewSeller, key: seller => seller.sellerId })
const s = pager.state
const reasons = reactive<Record<string, string>>({}); const busy = ref(''); const outcome = ref<{ tone: 'good' | 'bad'; text: string } | null>(null)
const life = useMarketplaceLife(() => { busy.value = '' })
const refresh = () => pager.start({})
onMounted(refresh)

// One profile at a time, always against the profile version that was shown. A newer edit makes the server refuse it.
async function decide(seller: Seller, action: 'approve' | 'restrict'): Promise<void> {
  if (busy.value) return
  busy.value = seller.sellerId; outcome.value = null
  try {
    const next = await reviewSeller(seller, action, reasons[seller.sellerId], { scope: currentScope(), signal: life.signal() })
    outcome.value = { tone: 'good', text: `${next.displayName} was ${action === 'approve' ? 'approved' : 'restricted'}.` }
    delete reasons[seller.sellerId]; refresh()
  } catch (cause) {
    if (isIgnorable(cause)) return
    outcome.value = { tone: 'bad', text: cause instanceof MarketplaceError && cause.ambiguous ? `${cause.message} If you try again, Bloom repeats the same request.` : readableError(cause) }
    if (!(cause instanceof MarketplaceError && cause.ambiguous) && (!(cause instanceof MarketplaceError) || cause.code !== 'INPUT_INVALID')) refresh()
  } finally { busy.value = '' }
}
</script>

<template>
  <section class="mk-panel mk-stack tight" aria-labelledby="mk-rs-title">
    <h2 id="mk-rs-title">Creator profiles waiting</h2>
    <p v-if="outcome" class="mk-box" :class="outcome.tone" :role="outcome.tone === 'bad' ? 'alert' : 'status'">{{ outcome.text }}</p>
    <p v-if="s.status === 'loading'" class="mk-box" role="status">Loading profiles…</p>
    <p v-else-if="s.status === 'error'" class="mk-box bad" role="alert">{{ s.error }} <button class="text-button" type="button" @click="refresh">Retry</button></p>
    <template v-else-if="s.status === 'ready'">
      <p v-if="s.serverState !== 'ready'" class="mk-box" role="status">Review is not available until the marketplace is open.</p>
      <p v-else-if="!s.items.length && !s.nextCursor" class="mk-empty">No profiles are waiting.</p>
      <ul v-if="s.items.length" class="mk-list">
        <li v-for="seller in s.items" :key="seller.sellerId" class="mk-card">
          <h3>{{ seller.displayName }}</h3>
          <p v-if="seller.bio" style="white-space:pre-wrap">{{ seller.bio }}</p><p v-else>No bio.</p>
          <div v-if="seller.subjects.length" class="mk-meta"><span v-for="item in seller.subjects" :key="item" class="mk-chip">{{ item }}</span></div>
          <p class="mk-note">Profile version {{ seller.profileRevision }}</p>
          <div class="field"><label :for="`rs-${seller.sellerId}`">Reason (required to restrict, up to 300 characters)</label><textarea :id="`rs-${seller.sellerId}`" v-model="reasons[seller.sellerId]" maxlength="300" rows="2" :disabled="Boolean(busy)" /></div>
          <div class="mk-actions">
            <button class="btn" type="button" :disabled="Boolean(busy)" @click="decide(seller, 'approve')">{{ busy === seller.sellerId ? 'Working…' : 'Approve' }}<span class="sr-only"> {{ seller.displayName }}</span></button>
            <button class="btn secondary" type="button" :disabled="Boolean(busy) || !(reasons[seller.sellerId] || '').trim()" @click="decide(seller, 'restrict')">Restrict<span class="sr-only"> {{ seller.displayName }}</span></button>
          </div>
        </li>
      </ul>
      <p v-if="s.skipped" class="mk-note">{{ s.skipped }} profile{{ s.skipped === 1 ? '' : 's' }} could not be shown because the details were incomplete.</p>
      <p v-if="s.scanLimited && s.nextCursor" class="mk-note" role="status">Bloom stopped checking early. Load more to keep looking.</p>
      <p v-if="s.moreError" class="error" role="alert">{{ s.moreError }}</p>
      <div v-if="s.nextCursor" class="mk-actions"><button class="btn secondary" type="button" :disabled="s.loadingMore || Boolean(busy)" @click="pager.more()">{{ s.loadingMore ? 'Loading…' : (s.stalled || !s.items.length ? 'Keep looking' : 'Load more') }}</button></div>
    </template>
  </section>
</template>
