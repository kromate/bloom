<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { createPager, deviceZone, formatInstant, formatSlot, validateSellerOrder } from '../marketplace.js'

const props = defineProps<{ gate: { canSubmit: boolean } }>()
const emit = defineEmits(['binding-stale'])
const zone = deviceZone()
const filter = ref(''); const applied = ref('')
// Seller fulfilment list: appointment bookings only. Digital fulfilment is not shown here, and this view makes no claim about it.
const pager = createPager({ name: 'order-list', buildInput: p => ({ audience: 'seller', ...(p.status ? { status: p.status } : {}) }), normalize: validateSellerOrder, key: order => order.orderId })
const s = pager.state
watch(() => s.bindingStale, stale => { if (stale) emit('binding-stale') })
function load() { applied.value = filter.value; pager.start({ status: filter.value }) }
onMounted(() => { if (props.gate.canSubmit) load() })
const rows = computed(() => [...s.items].sort((a, b) => b.slot.startsAt.localeCompare(a.slot.startsAt)))
const who = (by: 'operator' | 'buyer'): string => by === 'operator' ? 'the publisher' : 'the learner'
</script>

<template>
  <section class="mk-panel mk-stack tight" aria-labelledby="mk-book-title">
    <h2 id="mk-book-title">Bookings</h2>
    <p class="mk-note">Confirmed and cancelled mentoring sessions. Learners appear by the display name on their Goalmatic profile. Bloom has not sent calendar invitations or email for these sessions.</p>
    <p v-if="!gate.canSubmit" class="mk-box" role="status">Bookings appear once the publisher approves your profile.</p>
    <template v-else>
      <div class="mk-filters" style="grid-template-columns:minmax(0,1fr) auto">
        <div class="field"><label for="mk-book-status">Show</label><select id="mk-book-status" v-model="filter" @change="load"><option value="">All</option><option value="confirmed">Confirmed</option><option value="cancelled">Cancelled</option></select></div>
      </div>
      <p v-if="s.status === 'loading'" class="mk-box" role="status">Loading bookings…</p>
      <p v-else-if="s.status === 'error'" class="mk-box bad" role="alert">{{ s.error }} <button class="text-button" type="button" @click="load">Retry</button></p>
      <template v-else-if="s.status === 'ready'">
        <p v-if="s.serverState !== 'ready'" class="mk-box" role="status">Bookings are not available until the marketplace is open.</p>
        <template v-else>
          <p v-if="!rows.length && !s.nextCursor" class="mk-empty">{{ applied ? `No ${applied} bookings.` : 'No bookings yet.' }}</p>
          <ul v-if="rows.length" class="mk-list" aria-label="Bookings">
            <li v-for="row in rows" :key="row.orderId" class="mk-slot">
              <div class="mk-stack tight" style="min-width:0">
                <div class="mk-meta"><span class="mk-chip" :class="row.status === 'confirmed' ? 'good' : 'bad'">{{ row.status === 'confirmed' ? 'Confirmed' : 'Cancelled' }}</span><strong>{{ row.learner.displayName }}</strong></div>
                <p style="margin:0;overflow-wrap:anywhere">{{ row.offer.title }}</p>
                <p style="margin:0">{{ formatSlot(row.slot) }}<template v-if="row.slot.timezone !== zone"> · originally set in {{ row.slot.timezone }}</template></p>
                <p class="mk-note" style="margin:0">Confirmed {{ formatInstant(row.confirmedAt) }}</p>
                <p v-if="row.cancellation" class="mk-note" style="margin:0">Cancelled by {{ who(row.cancellation.by) }} on {{ formatInstant(row.cancellation.at) }}<template v-if="row.cancellation.beforeCutoff !== null"> · {{ row.cancellation.beforeCutoff ? 'before' : 'after' }} the free-cancellation cutoff</template>.<template v-if="row.cancellation.reason"> Reason: “{{ row.cancellation.reason }}”</template></p>
              </div>
            </li>
          </ul>
          <p v-if="s.nextCursor" class="mk-note">Sorted by session time within what is loaded. Load more to see others.</p>
          <p v-if="s.skipped" class="mk-note">{{ s.skipped }} booking{{ s.skipped === 1 ? '' : 's' }} could not be shown because the details were incomplete.</p>
          <p v-if="s.scanLimited && s.nextCursor" class="mk-note" role="status">Bloom stopped checking early. Load more to keep looking.</p>
          <p v-if="s.stalled" class="mk-note" role="status">Nothing in this stretch to show. There may be more further on.</p>
          <p v-if="s.moreError" class="error" role="alert">{{ s.moreError }}</p>
          <div v-if="s.nextCursor" class="mk-actions"><button class="btn secondary" type="button" :disabled="s.loadingMore" @click="pager.more()">{{ s.loadingMore ? 'Loading…' : (s.stalled || !s.items.length ? 'Keep looking' : 'Load more') }}</button></div>
        </template>
      </template>
    </template>
  </section>
</template>
