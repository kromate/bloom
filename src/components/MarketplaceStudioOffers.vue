<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { bloom } from '../store.js'
import { createPager, kindLabel, priceLabel, statusWords, validateOfferSummary, type OfferSummary } from '../marketplace.js'

const props = defineProps<{ gate: { canSave: boolean; free: boolean; paid: boolean; appointment: boolean } }>()
const emit = defineEmits(['binding-stale'])
const router = useRouter()
const filter = ref(''); const applied = ref('')
const courseId = ref('')
const pager = createPager({ name: 'offer-manage-list', buildInput: p => ({ audience: 'seller', ...(p.status ? { status: p.status } : {}) }), normalize: validateOfferSummary, key: offer => offer.offerId })
const s = pager.state
const courses = computed(() => bloom.courses.value)
function load() { applied.value = filter.value; pager.start({ status: filter.value }).then(() => { if (s.bindingStale) emit('binding-stale') }) }
onMounted(load)
const tone = (status: OfferSummary['latestStatus']): string => status === 'published' ? 'good' : status === 'submitted' ? 'wait' : status === 'rejected' ? 'bad' : ''
function teach() { router.push({ path: '/studio/offers/new', query: { course: courseId.value } }) }
</script>

<template>
  <div class="mk-stack">
    <div class="mk-panel mk-stack tight">
      <h2>Start a new offer</h2>
      <div class="mk-filters" style="grid-template-columns:minmax(0,1fr) auto">
        <div class="field"><label for="mk-course">Turn a saved course into an offer</label><select id="mk-course" v-model="courseId" :disabled="!courses.length"><option value="" disabled>{{ courses.length ? 'Choose a course' : 'You have no saved courses yet' }}</option><option v-for="course in courses" :key="course.id" :value="course.id">{{ course.title }}</option></select></div>
        <button class="btn" type="button" :disabled="!courseId || !gate.canSave || !gate.free && !gate.paid" @click="teach">Continue</button>
      </div>
      <div class="mk-actions"><RouterLink v-if="gate.canSave && gate.appointment" class="btn secondary" :to="{ path: '/studio/offers/new', query: { kind: 'appointment' } }">New mentoring session</RouterLink></div>
      <p v-if="!gate.canSave" class="mk-note">Offers open once your creator profile exists and is not restricted.</p>
      <p v-else-if="!gate.free && !gate.paid && !gate.appointment" class="mk-note">The publisher has not enabled any offer type yet.</p>
    </div>

    <div class="mk-panel mk-stack tight">
      <div class="mk-filters" style="grid-template-columns:minmax(0,1fr) auto">
        <div class="field"><label for="mk-status">Your offers</label><select id="mk-status" v-model="filter" @change="load"><option value="">All</option><option v-for="(word, key) in statusWords" :key="key" :value="key">{{ word }}</option></select></div>
      </div>
      <p v-if="s.status === 'loading'" class="mk-box" role="status">Loading your offers…</p>
      <p v-else-if="s.status === 'error'" class="mk-box bad" role="alert">{{ s.error }} <button class="text-button" type="button" @click="load">Retry</button></p>
      <template v-else-if="s.status === 'ready'">
        <div v-if="!s.items.length && !s.nextCursor" class="mk-empty"><h2>{{ applied ? 'No offers with that status.' : 'No offers yet.' }}</h2><p>Draft one above. It goes live only after the publisher approves it.</p></div>
        <ul v-if="s.items.length" class="mk-list"><li v-for="offer in s.items" :key="offer.offerId" class="mk-slot"><div><strong>{{ offer.title }}</strong><div class="mk-meta"><span class="mk-chip" :class="tone(offer.latestStatus)">{{ statusWords[offer.latestStatus] }}</span><span>{{ kindLabel(offer.kind) }}</span><span>{{ priceLabel(offer) }}</span><span>Version {{ offer.latestRevision }}</span></div></div><RouterLink class="btn secondary small" :to="`/studio/offers/${encodeURIComponent(offer.offerId)}`">Open<span class="sr-only"> {{ offer.title }}</span></RouterLink></li></ul>
        <p v-if="s.skipped" class="mk-note">{{ s.skipped }} offer{{ s.skipped === 1 ? '' : 's' }} could not be shown.</p>
        <p v-if="s.scanLimited && s.nextCursor" class="mk-note" role="status">Bloom stopped checking early. Load more to keep looking.</p>
        <p v-if="s.moreError" class="error" role="alert">{{ s.moreError }}</p>
        <div v-if="s.nextCursor" class="mk-actions"><button class="btn secondary" type="button" :disabled="s.loadingMore" @click="pager.more()">{{ s.loadingMore ? 'Loading…' : (s.stalled || !s.items.length ? 'Keep looking' : 'Load more') }}</button></div>
      </template>
    </div>
  </div>
</template>
