<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { createPager, currentScope, deviceZone, formatSlot, isIgnorable, toUtcIso, useMarketplaceLife, validateOfferSummary, writeCall, type MarketplaceSlot, type OfferSummary } from '../marketplace.js'
import { isRecord } from '../domain.js'
import { readableError } from '../runtime.js'

defineProps<{ gate: { canSubmit: boolean } }>()
const emit = defineEmits<{ 'binding-stale': [] }>()
const zone = deviceZone()
const offerId = ref('')
const offers = createPager({ name: 'offer-manage-list', buildInput: () => ({ audience: 'seller' }), normalize: validateOfferSummary, key: offer => offer.offerId, maxItems: 200 })
interface StudioSlot extends MarketplaceSlot { status: 'open' | 'closed'; reservation: 'none' | 'held' | 'booked' }
interface DraftSlot { startsAt: string; endsAt: string; timezone: string }
const normalizeSlot = (raw: unknown): StudioSlot | null => {
  if (!isRecord(raw) || typeof raw.slotId !== 'string' || typeof raw.startsAt !== 'string' || typeof raw.endsAt !== 'string') return null
  if (!Number.isFinite(Date.parse(raw.startsAt)) || !Number.isFinite(Date.parse(raw.endsAt)) || (raw.status !== 'open' && raw.status !== 'closed')) return null
  const reservation = raw.reservation === 'held' || raw.reservation === 'booked' ? raw.reservation : 'none'
  return { slotId: raw.slotId, startsAt: raw.startsAt, endsAt: raw.endsAt, timezone: typeof raw.timezone === 'string' ? raw.timezone : '', status: raw.status, reservation }
}
const slotPager = createPager({
  name: 'slot-list', buildInput: () => ({ offerId: offerId.value, view: 'seller' }), key: slot => slot.slotId,
  normalize: normalizeSlot,
})
const mentoring = computed(() => offers.state.items.filter(offer => offer.kind === 'appointment'))
const offer = computed(() => mentoring.value.find(item => item.offerId === offerId.value) || null)
const form = reactive({ date: '', time: '' })
const drafts = ref<DraftSlot[]>([]); const busy = ref(''); const error = ref(''); const note = ref('')
const life = useMarketplaceLife(() => { busy.value = '' })

onMounted(() => offers.start({}))
watch(() => offers.state.bindingStale, stale => { if (stale) emit('binding-stale') })
watch(() => slotPager.state.bindingStale, stale => { if (stale) emit('binding-stale') })
watch(offerId, () => { drafts.value = []; error.value = ''; note.value = ''; if (offerId.value) slotPager.start({}) })

const overlaps = (a: DraftSlot, b: DraftSlot): boolean => Date.parse(a.startsAt) < Date.parse(b.endsAt) && Date.parse(b.startsAt) < Date.parse(a.endsAt)
function addDraft() {
  error.value = ''; note.value = ''
  const startsAt = toUtcIso(form.date, form.time)
  if (!startsAt) { error.value = 'Choose a date and a time.'; return }
  const start = Date.parse(startsAt)
  if (start < Date.now() + 6 * 60000) { error.value = 'Start at least a few minutes from now.'; return }
  if (start > Date.now() + 366 * 86400000) { error.value = 'Slots can be up to 366 days ahead.'; return }
  const durationMinutes = offer.value?.durationMinutes
  if (typeof durationMinutes !== 'number') { error.value = 'This session does not have a valid duration.'; return }
  const slot: DraftSlot = { startsAt, endsAt: new Date(start + durationMinutes * 60000).toISOString().replace(/\.\d{3}Z$/, 'Z'), timezone: zone }
  if (drafts.value.length >= 20) { error.value = 'Save these 20 first, then add more.'; return }
  if (drafts.value.some(item => overlaps(item, slot))) { error.value = 'That overlaps a time you already added.'; return }
  drafts.value = [...drafts.value, slot].sort((a, b) => a.startsAt.localeCompare(b.startsAt))
}
async function saveDrafts() {
  if (busy.value || !drafts.value.length) return
  busy.value = 'save'; error.value = ''; note.value = ''
  try {
    const input = { offerId: offerId.value, action: 'create', slots: drafts.value.map(({ startsAt, endsAt, timezone }) => ({ startsAt, endsAt, timezone })) }
    const result = await writeCall('slot-save', input, { scope: currentScope(), slot: `slots:${offerId.value}`, signal: life.signal() })
    const created = isRecord(result) && Number.isInteger(result.created) ? result.created : drafts.value.length
    note.value = `${created} time${drafts.value.length === 1 ? '' : 's'} saved. Learners see them only while the offer is live.`
    drafts.value = []; slotPager.start({})
  } catch (cause) { if (!isIgnorable(cause)) { error.value = readableError(cause); if (isRecord(cause) && cause.code === 'SELLER_BINDING_STALE') emit('binding-stale') } } finally { busy.value = '' }
}
async function closeSlot(slot: StudioSlot) {
  if (busy.value) return
  busy.value = slot.slotId; error.value = ''; note.value = ''
  try {
    await writeCall('slot-save', { offerId: offerId.value, action: 'close', slotId: slot.slotId }, { scope: currentScope(), slot: `slot-close:${slot.slotId}`, signal: life.signal() })
    const index = slotPager.state.items.findIndex(item => item.slotId === slot.slotId)
    const existing = slotPager.state.items[index]
    if (existing) slotPager.state.items[index] = { ...existing, status: 'closed' }
    note.value = 'Time closed.'
  } catch (cause) { if (!isIgnorable(cause)) error.value = readableError(cause) } finally { busy.value = '' }
}
const word = (slot: StudioSlot): string => slot.status === 'closed' ? 'Closed' : slot.reservation === 'held' ? 'Held by a buyer' : slot.reservation === 'booked' ? 'Booked' : 'Open'
</script>

<template>
  <div class="mk-stack">
    <section class="mk-panel mk-stack tight" aria-labelledby="mk-avail-title">
      <h2 id="mk-avail-title">Availability</h2>
      <p v-if="!gate.canSubmit" class="mk-box" role="status">Times can be added once the publisher approves your profile.</p>
      <p v-if="offers.state.status === 'loading'" class="mk-box" role="status">Loading your sessions…</p>
      <p v-else-if="offers.state.status === 'error'" class="mk-box bad" role="alert">{{ offers.state.error }}</p>
      <template v-else-if="offers.state.status === 'ready'">
        <p v-if="!mentoring.length" class="mk-empty">{{ offers.state.nextCursor ? 'No mentoring sessions in what is loaded yet.' : 'Create a mentoring session first, then add times.' }}</p>
        <div v-else class="field"><label for="mk-slot-offer">Mentoring session</label><select id="mk-slot-offer" v-model="offerId"><option value="" disabled>Choose a session</option><option v-for="item in mentoring" :key="item.offerId" :value="item.offerId">{{ item.title }} · {{ item.durationMinutes }} min</option></select></div>
        <div v-if="offers.state.nextCursor" class="mk-actions"><button class="btn ghost small" type="button" :disabled="offers.state.loadingMore" @click="offers.more()">Load more sessions</button></div>
      </template>
    </section>

    <template v-if="offer">
      <form class="mk-panel mk-stack tight" aria-labelledby="mk-add-title" @submit.prevent="addDraft">
        <h3 id="mk-add-title">Add times</h3>
        <p class="mk-note">Times use your device timezone ({{ zone }}) and are saved as exact moments. Each lasts {{ offer.durationMinutes }} minutes. Times cannot overlap other open times of yours, across all your sessions.</p>
        <div class="form-grid">
          <div class="field"><label for="mk-date">Date</label><input id="mk-date" v-model="form.date" type="date" required :disabled="!gate.canSubmit"></div>
          <div class="field"><label for="mk-time">Start time</label><input id="mk-time" v-model="form.time" type="time" required :disabled="!gate.canSubmit"></div>
        </div>
        <div class="mk-actions"><button class="btn secondary" type="submit" :disabled="!gate.canSubmit || Boolean(busy)">Add to list</button></div>
        <ul v-if="drafts.length" class="mk-list" aria-label="Times to save"><li v-for="slot in drafts" :key="slot.startsAt" class="mk-slot"><span>{{ formatSlot(slot) }}</span><button class="btn ghost small" type="button" @click="drafts = drafts.filter(item => item !== slot)">Remove<span class="sr-only"> {{ formatSlot(slot) }}</span></button></li></ul>
        <p v-if="error" class="mk-box bad" role="alert">{{ error }}</p>
        <p v-if="note" class="mk-box good" role="status">{{ note }}</p>
        <div v-if="drafts.length" class="mk-actions"><button class="btn" type="button" :disabled="Boolean(busy)" @click="saveDrafts">{{ busy === 'save' ? 'Saving…' : `Save ${drafts.length} time${drafts.length === 1 ? '' : 's'}` }}</button></div>
      </form>

      <section class="mk-panel mk-stack tight" aria-labelledby="mk-times-title">
        <h3 id="mk-times-title">Your times</h3>
        <p v-if="slotPager.state.status === 'loading'" class="mk-box" role="status">Loading times…</p>
        <p v-else-if="slotPager.state.status === 'error'" class="mk-box bad" role="alert">{{ slotPager.state.error }}</p>
        <template v-else-if="slotPager.state.status === 'ready'">
          <p v-if="!slotPager.state.items.length && !slotPager.state.nextCursor" class="mk-note">No times yet.</p>
          <ul v-if="slotPager.state.items.length" class="mk-list"><li v-for="slot in slotPager.state.items" :key="slot.slotId" class="mk-slot"><div><strong>{{ formatSlot(slot) }}</strong><div class="mk-meta"><span class="mk-chip" :class="{ good: slot.reservation === 'booked', wait: slot.reservation === 'held' }">{{ word(slot) }}</span><span v-if="slot.timezone && slot.timezone !== zone">Saved in {{ slot.timezone }}</span></div></div><button v-if="slot.status === 'open'" class="btn secondary small" type="button" :disabled="slot.reservation !== 'none' || Boolean(busy)" @click="closeSlot(slot)">{{ busy === slot.slotId ? 'Closing…' : 'Close' }}<span class="sr-only"> {{ formatSlot(slot) }}</span></button></li></ul>
          <p v-if="slotPager.state.scanLimited && slotPager.state.nextCursor" class="mk-note" role="status">Bloom stopped checking early. Load more to keep looking.</p>
          <p v-if="slotPager.state.moreError" class="error" role="alert">{{ slotPager.state.moreError }}</p>
          <div v-if="slotPager.state.nextCursor" class="mk-actions"><button class="btn secondary" type="button" :disabled="slotPager.state.loadingMore" @click="slotPager.more()">{{ slotPager.state.loadingMore ? 'Loading…' : 'Load more' }}</button></div>
        </template>
      </section>
    </template>
  </div>
</template>
