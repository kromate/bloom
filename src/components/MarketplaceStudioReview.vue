<script setup lang="ts">
import MarketplaceReviewOffers from './MarketplaceReviewOffers.vue'
import MarketplaceReviewSellers from './MarketplaceReviewSellers.vue'
</script>

<template>
  <div class="mk-stack">
    <p class="mk-note">You see Review because you are an operator for this marketplace. Profiles and offers are decided one at a time. Setup, payments, payouts and refunds are not handled in Bloom.</p>
    <MarketplaceReviewSellers />
    <MarketplaceReviewOffers />
  </div>
</template>
