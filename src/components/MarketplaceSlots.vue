<script setup lang="ts">
import { onMounted } from 'vue'
import { createPager, deviceZone, formatSlot, stateNotice, type MarketplaceSlot, type PublicOffer } from '../marketplace.js'
import { isRecord } from '../domain.js'

const props = defineProps<{ offer: PublicOffer; modelValue?: MarketplaceSlot | null }>()
const emit = defineEmits<{ 'update:modelValue': [slot: MarketplaceSlot] }>()
const zone = deviceZone()
const validSlot = (raw: unknown): MarketplaceSlot | null => {
  if (!isRecord(raw) || typeof raw.startsAt !== 'string' || typeof raw.endsAt !== 'string') return null
  const start = Date.parse(raw.startsAt); const end = Date.parse(raw.endsAt)
  if (typeof raw.slotId !== 'string' || !raw.slotId || !Number.isFinite(start) || !Number.isFinite(end) || end <= start || start < Date.now() - 60000) return null
  return { slotId: raw.slotId, startsAt: raw.startsAt, endsAt: raw.endsAt, timezone: typeof raw.timezone === 'string' ? raw.timezone : '' }
}
const pager = createPager({ name: 'slot-list', buildInput: () => ({ offerId: props.offer.offerId, view: 'available' }), normalize: validSlot, key: slot => slot.slotId, limit: 20 })
const s = pager.state
onMounted(() => pager.start({}))
function pick(slot: MarketplaceSlot): void { emit('update:modelValue', slot) }
</script>

<template>
  <fieldset class="mk-fieldset">
    <legend>Choose a time</legend>
    <p class="mk-note">Times are shown in your timezone ({{ zone }}). Only times the server reports as open appear.</p>
    <p v-if="s.status === 'loading'" class="mk-box" role="status">Loading available times…</p>
    <div v-else-if="s.status === 'error'" class="mk-box bad" role="alert">{{ s.error }} <button class="text-button" type="button" @click="pager.start({})">Retry</button></div>
    <p v-else-if="s.serverState && s.serverState !== 'ready'" class="mk-box" role="status">{{ stateNotice(s.serverState) }}</p>
    <template v-else>
      <p v-if="!s.items.length && !s.nextCursor" class="mk-box" role="status">No times are open right now. Check back later.</p>
      <ul class="mk-list"><li v-for="slot in s.items" :key="slot.slotId" class="mk-slot" :class="{ picked: modelValue?.slotId === slot.slotId }">
        <label class="mk-choice"><input type="radio" name="mk-slot" :value="slot.slotId" :checked="modelValue?.slotId === slot.slotId" @change="pick(slot)"><span>{{ formatSlot(slot) }}<small v-if="slot.timezone && slot.timezone !== zone">Creator’s timezone: {{ slot.timezone }}</small></span></label>
      </li></ul>
      <p v-if="s.skipped" class="mk-note">{{ s.skipped }} time{{ s.skipped === 1 ? '' : 's' }} could not be shown.</p>
      <p v-if="s.scanLimited && s.nextCursor" class="mk-note" role="status">Bloom stopped checking early. Load more to keep looking.</p>
      <p v-if="s.moreError" class="error" role="alert">{{ s.moreError }}</p>
      <div v-if="s.nextCursor" class="mk-actions"><button class="btn secondary small" type="button" :disabled="s.loadingMore" @click="pager.more()">{{ s.loadingMore ? 'Loading…' : 'Load more times' }}</button></div>
    </template>
  </fieldset>
</template>
