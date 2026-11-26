<script setup lang="ts">
// Small line icons for Bloom's chrome (stroke uses currentColor). Decorative: always aria-hidden.
defineProps<{ name: 'learn' | 'friends' | 'explore' | 'profile' | 'streak' | 'xp' | 'check' | 'lock' | 'play' | 'share' | 'copy' | 'plus' | 'arrow' | 'back' | 'chat' | 'spark' | 'book' | 'volume' | 'mic' | 'close' | 'pause' | 'info' | 'clock' }>()
</script>
<template>
  <svg class="bloom-icon" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    <template v-if="name === 'learn'"><path d="M12 21v-8"/><path d="M12 13c0-4.5 3-7.5 8-7.5 0 4.6-3 7.5-8 7.5z"/><path d="M12 15.5C12 12 9.6 9.5 5 9.5c0 3.6 2.6 6 7 6z"/></template>
    <template v-else-if="name === 'friends'"><circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"/><circle cx="17" cy="9.5" r="2.4"/><path d="M15.8 14.2c2.4-.3 4.2 1.2 4.7 4"/></template>
    <template v-else-if="name === 'explore'"><circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2 5-5 2 2-5z"/></template>
    <template v-else-if="name === 'profile'"><circle cx="12" cy="8.5" r="3.6"/><path d="M5 20c.8-3.8 3.6-6 7-6s6.2 2.2 7 6"/></template>
    <template v-else-if="name === 'streak'"><path d="M12 3c.8 3.6 5.5 5.6 5.5 10.8a5.5 5.5 0 0 1-11 0c0-2.6 1.4-4.4 2.6-5.4.1 1.9 1 3 2.2 3.2-.3-3.4-.6-5.8.7-8.6z" fill="currentColor" stroke="none"/></template>
    <template v-else-if="name === 'xp'"><path d="M12 3.5 14 10l6.5 2-6.5 2-2 6.5-2-6.5-6.5-2L10 10z" fill="currentColor" stroke="none"/></template>
    <template v-else-if="name === 'check'"><path d="m5 12.5 4.5 4.5L19 7.5"/></template>
    <template v-else-if="name === 'lock'"><rect x="5.5" y="10.5" width="13" height="9.5" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></template>
    <template v-else-if="name === 'play'"><path d="M8 5.5v13l10-6.5z" fill="currentColor"/></template>
    <template v-else-if="name === 'share'"><path d="M12 15V4"/><path d="m7.5 8.5 4.5-4.5 4.5 4.5"/><path d="M5 13v5.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V13"/></template>
    <template v-else-if="name === 'copy'"><rect x="8.5" y="8.5" width="11" height="11" rx="2.5"/><path d="M15.5 8.5V6A1.5 1.5 0 0 0 14 4.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5"/></template>
    <template v-else-if="name === 'plus'"><path d="M12 5v14M5 12h14"/></template>
    <template v-else-if="name === 'arrow'"><path d="M5 12h14M13 6l6 6-6 6"/></template>
    <template v-else-if="name === 'back'"><path d="M19 12H5M11 6l-6 6 6 6"/></template>
    <template v-else-if="name === 'chat'"><path d="M5 17.5V7a2.5 2.5 0 0 1 2.5-2.5h9A2.5 2.5 0 0 1 19 7v6a2.5 2.5 0 0 1-2.5 2.5H9z"/></template>
    <template v-else-if="name === 'spark'"><path d="M12 4v4M12 16v4M4 12h4M16 12h4M6.5 6.5l2.5 2.5M15 15l2.5 2.5M6.5 17.5 9 15M15 9l2.5-2.5"/></template>
    <template v-else-if="name === 'volume'"><path d="M4.5 9.5h3l4.5-4v13l-4.5-4h-3z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.6 7.6 0 0 1 0 11"/></template>
    <template v-else-if="name === 'mic'"><rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v2.5"/></template>
    <template v-else-if="name === 'close'"><path d="M6 6l12 12M18 6 6 18"/></template>
    <template v-else-if="name === 'pause'"><path d="M8.5 5.5v13M15.5 5.5v13"/></template>
    <template v-else-if="name === 'info'"><circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.8v.2"/></template>
    <template v-else-if="name === 'clock'"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></template>
    <template v-else-if="name === 'book'"><path d="M5 5.5A1.5 1.5 0 0 1 6.5 4H18v14H6.5A1.5 1.5 0 0 0 5 19.5z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H18v-3"/></template>
  </svg>
</template>
<style scoped>.bloom-icon{display:block;flex:none}</style>
