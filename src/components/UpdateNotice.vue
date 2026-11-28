<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { signOut } from '../authGate.js'
import BloomMark from './BloomMark.vue'

// Bloom was updated with permissions this learner's install hasn't approved yet. Signing in again approves them on the
// same install and comes back to this screen, so saved learning stays as it is.
withDefaults(defineProps<{ page?: boolean }>(), { page: false })
const route = useRoute()
const opening = ref(false)
async function signInAgain(): Promise<void> {
  if (opening.value) return
  opening.value = true
  try { await signOut({ next: route.fullPath }) } catch { opening.value = false }
}
</script>
<template>
  <section v-if="page" class="update-page" aria-labelledby="update-page-title">
    <span class="update-page__mark"><BloomMark/></span>
    <h1 id="update-page-title">Bloom was updated</h1>
    <p>Sign in again to switch on what’s new. Your saved progress stays as it is.</p>
    <button type="button" class="btn" :disabled="opening" @click="signInAgain">{{ opening ? 'Opening sign-in…' : 'Sign in again' }}</button>
  </section>
  <div v-else class="update-notice" role="status">
    <p><strong>Bloom was updated.</strong> Sign in again to switch on what’s new. Your saved progress stays as it is.</p>
    <button type="button" class="btn small" :disabled="opening" @click="signInAgain">{{ opening ? 'Opening…' : 'Sign in again' }}</button>
  </div>
</template>
<style scoped>
.update-notice{display:flex;flex-wrap:wrap;align-items:center;gap:var(--s-3) var(--s-4);margin:0 0 var(--s-4);padding:var(--s-3) var(--s-3) var(--s-3) var(--s-4);border-radius:var(--r-md);background:var(--sun-tint);box-shadow:inset 0 0 0 1px var(--sun-edge);color:var(--ink)}
.update-notice p{flex:1 1 240px;margin:0;font:500 var(--t-small)/1.5 var(--font-body)}
.update-notice strong{font-weight:800}
.update-notice .btn{flex:none}
.update-page{display:grid;justify-items:center;gap:var(--s-3);max-width:420px;text-align:center}
.update-page__mark{display:grid;place-items:center;width:56px;height:56px;border-radius:var(--r-md);background:var(--forest);color:var(--leaf)}
.update-page__mark :deep(svg){width:32px;height:32px;color:var(--leaf)}
.update-page h1{margin:var(--s-2) 0 0;color:var(--ink);font:800 1.5rem/1.2 var(--font-display)}
.update-page p{margin:0 0 var(--s-2);color:var(--ink-2);font:500 var(--t-body)/1.5 var(--font-body)}
</style>
