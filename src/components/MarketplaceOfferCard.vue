<script setup lang="ts">
import { kindLabel, priceLabel, type PublicOffer } from '../marketplace.js'
defineProps<{ offer: PublicOffer }>()
</script>

<template>
  <article class="mk-card">
    <div class="mk-meta"><span class="mk-chip">{{ kindLabel(offer.kind) }}</span><span v-if="offer.durationMinutes">{{ offer.durationMinutes }} min</span></div>
    <h3>{{ offer.title }}</h3>
    <p class="summary">{{ offer.summary }}</p>
    <p class="by">By {{ offer.seller.displayName }}<template v-if="offer.seller.subjects.length"> · {{ offer.seller.subjects.slice(0, 3).join(', ') }}</template></p>
    <div class="mk-actions"><span class="mk-price">{{ priceLabel(offer) }}</span><RouterLink class="btn small" :to="`/offers/${encodeURIComponent(offer.offerId)}`">View details<span class="sr-only"> for {{ offer.title }}</span></RouterLink></div>
  </article>
</template>

<style scoped>
.summary{display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}.by{font-size:.85rem}.mk-actions{justify-content:space-between}
</style>
