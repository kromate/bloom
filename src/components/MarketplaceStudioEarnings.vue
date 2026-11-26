<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { SUPPORTED_CURRENCIES, createPager, formatInstant, formatMoney, validateEarningsSummaries, type Currency, type EarningsSummary } from '../marketplace.js'
import { isRecord } from '../domain.js'

const emit = defineEmits(['binding-stale'])
type EntryKind = 'seller_allocated' | 'seller_allocation_reversed'
interface EarningEntry { entryId: string; kind: EntryKind; amountMinor: number; currency: Currency; eventAt: string }
const LABELS: Record<EntryKind, string> = { seller_allocated: 'Allocated to you', seller_allocation_reversed: 'Allocation reversed' }
const OBSERVATION = {
  not_observed: 'No transfer to your provider balance has been confirmed yet.',
  partial: 'Part of this allocation has reached your provider balance.',
  observed: 'This allocation has reached your provider balance.',
  attention: 'This transfer needs review because it does not match the allocation. Contact the publisher for help.',
}
const entry = (raw: unknown): EarningEntry | null => {
  if (!isRecord(raw) || typeof raw.entryId !== 'string' || (raw.kind !== 'seller_allocated' && raw.kind !== 'seller_allocation_reversed') || typeof raw.amountMinor !== 'number' || !Number.isSafeInteger(raw.amountMinor) || raw.amountMinor < 0 || (raw.currency !== 'NGN' && raw.currency !== 'USD') || typeof raw.eventAt !== 'string' || !Number.isFinite(Date.parse(raw.eventAt))) return null
  return { entryId: raw.entryId, kind: raw.kind, amountMinor: raw.amountMinor, currency: raw.currency, eventAt: raw.eventAt }
}
// Summaries are a projection of the whole ledger, one per currency, and come back with every page; keep the latest valid set.
// A malformed set throws inside the pager, so it shows as an error and nothing partial is rendered.
const summaries = ref<EarningsSummary[] | null>(null)
const pager = createPager({ name: 'earnings-list', buildInput: () => ({}), normalize: entry, key: item => item.entryId, onPage: result => { summaries.value = validateEarningsSummaries(result) } })
const s = pager.state
const restart = () => { summaries.value = null; return pager.start({}) }
watch(() => s.bindingStale, stale => { if (stale) emit('binding-stale') })
onMounted(restart)
const rows = computed(() => [...s.items].sort((a, b) => b.eventAt.localeCompare(a.eventAt)))
</script>

<template>
  <div class="mk-stack">
    <section class="mk-panel mk-stack tight" aria-labelledby="mk-earn-title">
      <h2 id="mk-earn-title">Earnings</h2>
      <p class="mk-note">Your share of verified sales, shown separately in each currency. A transfer shown here means money moved to your payment-provider balance. It does not confirm a bank payout.</p>
      <p v-if="s.status === 'loading'" class="mk-box" role="status">Loading earnings…</p>
      <p v-else-if="s.status === 'error'" class="mk-box bad" role="alert">{{ s.error }} <button class="text-button" type="button" @click="restart">Retry</button></p>
      <p v-else-if="s.serverState !== 'ready'" class="mk-empty" role="status">Earnings are not available until the marketplace is open.</p>
      <p v-else-if="!summaries || !summaries.length" class="mk-empty" role="status">No sales have been recorded for your profile yet.</p>
      <template v-else>
        <section v-for="summary in summaries" :key="summary.currency" class="mk-earn" :aria-labelledby="`mk-earn-${summary.currency}`">
          <h3 :id="`mk-earn-${summary.currency}`">{{ summary.currency }} earnings</h3>
          <dl class="mk-dl mk-money">
            <dt>Allocated share</dt><dd><span class="mk-amount">{{ formatMoney(summary.allocatedMinor, summary.currency) }}</span></dd>
            <dt>Reversed</dt><dd><span class="mk-amount">{{ formatMoney(summary.reversedMinor, summary.currency) }}</span></dd>
            <dt>Net allocated</dt><dd><strong class="mk-amount">{{ formatMoney(summary.netAllocatedMinor, summary.currency) }}</strong></dd>
            <dt>Transferred to your provider balance</dt><dd><span class="mk-amount">{{ summary.settlementObserved.observedMinor === null ? 'None yet' : formatMoney(summary.settlementObserved.observedMinor, summary.currency) }}</span></dd>
            <dt>Awaiting provider transfer</dt><dd><span class="mk-amount">{{ formatMoney(summary.pendingSettlementObservationMinor, summary.currency) }}</span></dd>
            <dt>Buyer refunds</dt><dd><span class="mk-amount">{{ formatMoney(summary.refundedGrossMinor, summary.currency) }}</span></dd>
            <dt>Refund recovery due</dt><dd><span class="mk-amount">{{ formatMoney(summary.recoveryDueMinor, summary.currency) }}</span></dd>
          </dl>
          <p class="mk-note">{{ OBSERVATION[summary.settlementObserved.state] }}</p>
        </section>
        <p class="mk-note">Refund recovery due is the part of a buyer refund the marketplace may still need to recover from your share. It is not shown as already recovered. Currencies are never combined or converted.</p>
      </template>
    </section>
    <section v-if="s.status === 'ready' && s.serverState === 'ready'" class="mk-panel mk-stack tight" aria-labelledby="mk-entries-title">
      <h3 id="mk-entries-title">Entries</h3>
      <p v-if="!rows.length && !s.nextCursor" class="mk-note">No entries yet.</p>
      <ul v-if="rows.length" class="mk-list"><li v-for="row in rows" :key="row.entryId" class="mk-slot"><div><strong>{{ LABELS[row.kind] }}</strong><div class="mk-meta"><span>{{ formatInstant(row.eventAt) }}</span><span>Allocation record</span></div></div><strong>{{ row.kind === 'seller_allocation_reversed' ? '−' : '' }}{{ formatMoney(row.amountMinor, row.currency) }}</strong></li></ul>
      <p v-if="s.nextCursor" class="mk-note">Entries are sorted by date within what is loaded. Load more to see older ones.</p>
      <p v-if="s.skipped" class="mk-note">{{ s.skipped }} entr{{ s.skipped === 1 ? 'y' : 'ies' }} could not be shown.</p>
      <p v-if="s.moreError" class="error" role="alert">{{ s.moreError }}</p>
      <div v-if="s.nextCursor" class="mk-actions"><button class="btn secondary" type="button" :disabled="s.loadingMore" @click="pager.more()">{{ s.loadingMore ? 'Loading…' : 'Load more' }}</button></div>
    </section>
  </div>
</template>
