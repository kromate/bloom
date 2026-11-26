<script setup lang="ts">
// /friends: invite a friend to Bloom, then pair up with them (study pairs) and share check-ins after lessons.
import CharacterDisc from '../components/CharacterDisc.vue'
import { onBeforeUnmount, ref } from 'vue'
import BloomIcon from '../components/home/BloomIcon.vue'
import StudyPartners from '../components/StudyPartners.vue'
import { bloom } from '../store.js'
// Pairing needs platform operations that are not live yet; the example mode keeps showing it.
const PAIRS_RELEASED = false
const pairsLive = PAIRS_RELEASED || bloom.state.mode === 'demo'

const INVITE_URL = 'https://bloom.goalmatic.io/signin?mode=signup&from=friend'
const INVITE_TEXT = 'Learn a language with me on Bloom. Short daily lessons in Yorùbá, Igbo, Hausa, Kiswahili, Ibibio and English.'
const canShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function'
const status = ref('')
let timer: ReturnType<typeof setTimeout> | undefined
function say(message: string): void { status.value = message; if (timer !== undefined) clearTimeout(timer); timer = setTimeout(() => { status.value = '' }, 4000) }
onBeforeUnmount(() => { if (timer !== undefined) clearTimeout(timer) })

async function copyLink(): Promise<void> {
  try {
    await navigator.clipboard.writeText(INVITE_URL)
    say('Invite link copied. Send it to a friend.')
  } catch {
    say(`Copy this link: ${INVITE_URL}`)
  }
}
async function share(): Promise<void> {
  if (!canShare) return copyLink()
  try { await navigator.share({ title: 'Join me on Bloom', text: INVITE_TEXT, url: INVITE_URL }) } catch (cause) {
    if (cause instanceof DOMException && cause.name === 'AbortError') return
    await copyLink()
  }
}
</script>

<template>
  <section class="friends-page">
    <header class="page-head"><div><h1>Learn with a friend</h1><p>Languages stick when you use them with someone. Pair up, then share a short check-in after your lessons.</p></div></header>

    <section class="invite-card band on-dark rise" aria-labelledby="invite-title">
      <span class="ic-faces pop" style="--i:1" aria-hidden="true"><CharacterDisc id="tunde" :size="96" lang="yoruba"/><CharacterDisc id="ada" :size="96" lang="igbo"/></span>
      <div class="ic-copy"><h2 id="invite-title">Invite a friend</h2><p>Your friend joins Bloom, then you can pair up and share check-ins after lessons.</p></div>
      <div class="ic-actions">
        <button v-if="canShare" type="button" class="btn leaf" @click="share"><BloomIcon name="share"/> Share invite</button>
        <button type="button" class="btn" :class="canShare ? 'on-dark' : 'leaf'" @click="copyLink"><BloomIcon name="copy"/> Copy invite link</button>
      </div>
      <p class="ic-status" role="status" aria-live="polite">{{ status }}</p>
      <ol class="how-it-works" aria-label="How it works">
        <li><span aria-hidden="true">1</span><p><strong>Send the link.</strong> Your friend makes a Bloom account.</p></li>
        <li><span aria-hidden="true">2</span><p><strong>Learn side by side.</strong> Pick the same language and keep each other going.</p></li>
        <li v-if="pairsLive"><span aria-hidden="true">3</span><p><strong>Check in.</strong> After a lesson, share what you practised. You always see the exact text first.</p></li>
      </ol>
    </section>

    <StudyPartners v-if="pairsLive"/>
    <p v-else class="pairs-soon"><strong>Study pairs are coming next.</strong> Soon you'll pair with a friend and share check-ins after lessons. For now, send the link and learn together.</p>
  </section>
</template>

<style scoped>
.friends-page{display:grid;gap:var(--s-5)}
.friends-page>*{min-width:0}
.friends-page>.page-head{margin-bottom:var(--s-2)}
/* The page's one feature panel, on soft green */
.invite-card{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:var(--s-5) var(--s-6);padding:clamp(24px,4vw,48px)}
.ic-faces{display:flex}.ic-faces>*{background:var(--lang-glow);box-shadow:0 0 0 4px var(--forest-deep)}.ic-faces>*+*{margin-left:-20px}
.ic-copy h2{margin:0 0 var(--s-2);font-size:var(--t-hero);line-height:1.05;font-weight:900;letter-spacing:-.025em}.ic-copy p{max-width:36rem;margin:0;color:var(--on-deep-2);font-size:var(--t-body-lg)}
.ic-actions{display:flex;flex-wrap:wrap;gap:var(--s-3)}
.ic-status{grid-column:1/-1;margin:0;color:var(--leaf);font-size:var(--t-small);font-weight:600;overflow-wrap:anywhere}.ic-status:empty{display:none}
.how-it-works{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--s-5);margin:var(--s-2) 0 0;padding:var(--s-5) 0 0;border-top:1px solid rgb(201 219 196 / .2);list-style:none}
.how-it-works li{display:flex;align-items:flex-start;gap:var(--s-3);min-width:0}
.how-it-works span{display:grid;place-items:center;flex:none;width:32px;height:32px;border-radius:50%;background:var(--leaf);color:var(--forest-deep);font:800 .9375rem/1 var(--font-display)}
.how-it-works p{margin:0;color:var(--on-deep-2);font-size:.9375rem}.how-it-works strong{color:var(--on-deep)}
@media (max-width:900px){.how-it-works{grid-template-columns:1fr;gap:var(--s-4)}}
@media (max-width:1500px){.invite-card{grid-template-columns:auto minmax(0,1fr)}.ic-actions{grid-column:1/-1}}
@media (max-width:700px){.invite-card{grid-template-columns:1fr}.ic-faces>*{--disc:64px!important}.ic-actions .btn{flex:1 1 180px}}
.pairs-soon{margin:var(--s-5,24px) 0 0;padding:var(--s-4,16px) var(--s-5,24px);border:1px solid var(--line);border-radius:var(--r-md,16px);background:var(--surface);color:var(--ink-2);line-height:1.55}.pairs-soon strong{color:var(--ink)}
</style>
