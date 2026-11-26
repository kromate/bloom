<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import MarketplaceOfferCard from './MarketplaceOfferCard.vue'
import MarketplaceSetup from './MarketplaceSetup.vue'
import { MARKETPLACE_ENABLED } from '../marketplaceRelease.js'
import { createPager, marketplaceAvailable, stateNotice, validatePublicOffer } from '../marketplace.js'

const props = defineProps({ kind: { type: String, required: true } })
const label = computed(() => props.kind === 'appointment' ? 'mentoring sessions' : 'courses')
const form = reactive({ search: '', pricing: '' })
const filterError = ref('')
const pager = createPager({ name: 'offer-list', buildInput: p => ({ kind: p.kind, ...(p.pricing ? { pricing: p.pricing } : {}), ...(p.search ? { search: p.search } : {}) }), normalize: validatePublicOffer, key: offer => offer.offerId })
const s = pager.state
const available = marketplaceAvailable()
// The snapshot is what the cursors belong to; editing the form does nothing until the learner submits it.
const applied = ref({ search: '', pricing: '' })

function submit() {
  const search = form.search.trim().replace(/\s+/g, ' ')
  if (search.length > 60 || search.split(' ').filter(Boolean).length > 5) { filterError.value = 'Search up to 5 words and 60 characters.'; return }
  filterError.value = ''
  applied.value = { search, pricing: form.pricing }
  pager.start({ kind: props.kind, ...applied.value })
}
function clear() { form.search = ''; form.pricing = ''; submit() }
onMounted(() => { if (available && MARKETPLACE_ENABLED) submit() })
const filtered = computed(() => Boolean(applied.value.search || applied.value.pricing))
const notice = computed(() => stateNotice(s.serverState))
</script>

<template>
  <div class="mk-stack">
    <div v-if="!available" class="mk-empty"><h2>Community {{ label }} need your live workspace.</h2><p>Example mode never shows marketplace listings. Open Bloom from Goalmatic to browse.</p></div>
    <MarketplaceSetup v-else-if="!MARKETPLACE_ENABLED" compact/>
    <template v-else>
      <form class="mk-filters" role="search" :aria-label="`Search ${label}`" @submit.prevent="submit">
        <div class="field"><label :for="`mk-search-${kind}`">Search {{ label }}</label><input :id="`mk-search-${kind}`" v-model="form.search" type="search" maxlength="60" placeholder="Topic, title or creator"></div>
        <div class="field"><label :for="`mk-price-${kind}`">Price</label><select :id="`mk-price-${kind}`" v-model="form.pricing"><option value="">Any</option><option value="free">Free</option><option value="paid">Paid</option></select></div>
        <button class="btn" type="submit" :disabled="s.status === 'loading'">Search</button>
      </form>
      <p v-if="filterError" class="error" role="alert">{{ filterError }}</p>

      <p v-if="s.status === 'loading'" class="mk-box" role="status">Looking for {{ label }}…</p>
      <div v-else-if="s.status === 'error'" class="mk-box bad" role="alert"><strong>Could not load {{ label }}.</strong>{{ s.error }} <button class="text-button" type="button" @click="submit">Retry</button></div>
      <div v-else-if="notice" class="mk-empty" role="status"><h2>{{ notice }}</h2><p>Nothing is listed yet. Bloom shows only offers that creators have submitted and the publisher has approved.</p></div>

      <template v-else-if="s.status === 'ready'">
        <ul v-if="s.items.length" class="mk-grid mk-list" :aria-label="`Community ${label}`"><li v-for="offer in s.items" :key="offer.offerId" style="display:contents"><MarketplaceOfferCard :offer="offer" /></li></ul>
        <div v-else-if="!s.nextCursor" class="mk-empty"><h2>{{ filtered ? `No ${label} match.` : `No ${label} are listed yet.` }}</h2><p v-if="filtered">Try different words, or clear the filters.</p><p v-else>Approved creators’ offers will appear here. Bloom never invents listings.</p><button v-if="filtered" class="btn secondary" type="button" @click="clear">Clear search and filters</button></div>

        <p v-if="s.skipped" class="mk-note" role="status">{{ s.skipped }} listing{{ s.skipped === 1 ? '' : 's' }} could not be shown because the details were incomplete.</p>
        <p v-if="s.searchBounded" class="mk-note" role="status">Search looks through a limited set of recent listings, so older matches may not appear. It is not a full-text search.</p>
        <p v-if="s.scanLimited && s.nextCursor" class="mk-note" role="status">Bloom checked part of the list and stopped early. Keep looking to see more.</p>
        <p v-if="s.stalled" class="mk-note" role="status">Nothing in this stretch matched. There may be more further on.</p>
        <p v-if="s.moreError" class="error" role="alert">{{ s.moreError }}</p>
        <div v-if="s.nextCursor" class="mk-actions"><button class="btn secondary" type="button" :disabled="s.loadingMore" @click="pager.more()">{{ s.loadingMore ? 'Loading…' : (s.stalled || !s.items.length ? 'Keep looking' : 'Load more') }}</button></div>
      </template>
    </template>
  </div>
</template>
