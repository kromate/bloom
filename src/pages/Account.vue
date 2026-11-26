<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import InterestsPanel from '../components/InterestsPanel.vue'
import StudyRoutine from '../components/StudyRoutine.vue'
import { learnerName } from '../components/home/learner.js'
import { MARKETPLACE_ENABLED } from '../marketplaceRelease.js'
import { bloom } from '../store.js'
import { readableError } from '../runtime.js'
import { motion, toggleMotion } from '../motion.js'
import { buzz, hapticsSupported, setSoundEffects, soundPrefs, toggleHaptics } from '../sound/prefs.js'
import { playSfx } from '../sound/sfx.js'
import { lessonProgress } from '../learning.js'
import { STUDY_REMINDERS_AVAILABLE } from '../studyRemindersRelease.js'
import { signOut } from '../authGate.js'
import { version as appVersion } from '../../package.json'
import BloomIcon from '../components/home/BloomIcon.vue'
const error=ref(''),message=ref(''),signingOut=ref(false)
// Turning a switch on gives a taste of it: the right-answer sound, or one short buzz.
function toggleSound(): void { setSoundEffects(!soundPrefs.effects); if (soundPrefs.effects) playSfx('correct') }
function toggleVibration(): void { toggleHaptics(); if (soundPrefs.haptics) buzz(12) }
async function leave(): Promise<void> { signingOut.value = true; await signOut() }
// The router scrolls to the top after every navigation, so open #study-routine once that has happened.
const route = useRoute()
let revealTimer: ReturnType<typeof setTimeout> | undefined
function revealRoutine() {
  if (revealTimer !== undefined) clearTimeout(revealTimer)
  if (route.hash !== '#study-routine') return
  revealTimer = setTimeout(() => nextTick(() => document.getElementById('study-routine')?.scrollIntoView({ block: 'start' })), 120)
}
onMounted(revealRoutine)
watch(() => route.hash, revealRoutine)
onBeforeUnmount(() => { if (revealTimer !== undefined) clearTimeout(revealTimer) })
const displayName = computed(() => learnerName())
const stats = computed(() => [
  { label: 'Courses', value: bloom.courses.value.length },
  { label: 'Lessons practised', value: bloom.courses.value.reduce((n,c) => n + lessonProgress(c).tried,0) },
  { label: 'Study notes', value: bloom.courses.value.reduce((n,c) => n + c.notes.length,0) },
  { label: 'Saved attempts', value: bloom.courses.value.reduce((n,c) => n + c.attempts.length,0) },
])
function download(){const blob=new Blob([bloom.exportJson()],{type:'application/json'});const url=URL.createObjectURL(blob);const anchor=document.createElement('a');anchor.href=url;anchor.download=`bloom-courses-${new Date().toISOString().slice(0,10)}.json`;anchor.click();URL.revokeObjectURL(url);message.value=bloom.state.mode==='live'?'Your export is ready. It contains the languages, courses, notes and practice history saved to your Bloom account.':'Your export is ready. Keep it to restore your example courses after a reload.'}
async function importFile(event: Event){
  error.value=''; message.value=''
  const input = event.currentTarget
  if (!(input instanceof HTMLInputElement)) return
  const file=input.files?.[0]
  if(!file)return
  try{if(file.size>1500000)throw new Error('Choose a Bloom JSON file smaller than 1.5 MB.');const result=bloom.importCourses(await file.text());message.value=`Added ${result.added} courses to this Example session. ${result.copied} matching courses were imported as separate copies.`}catch(cause){error.value=readableError(cause)}finally{input.value=''}
}
</script>
<template>
  <section class="account-page">
    <header class="page-head"><div><h1>Profile</h1><p>Your learning, your preferences, and a copy of your work to keep.</p></div><span v-if="bloom.state.mode !== 'live'" class="example-chip">Example data</span></header>
    <div v-if="error" class="error" role="alert">{{ error }}</div><div v-if="message" class="success" role="status">{{ message }}</div>
    <section class="profile-card band on-dark rise" aria-labelledby="profile-name">
      <div class="profile-copy"><h2 id="profile-name">{{ bloom.state.mode === 'live' ? (displayName || 'Your Bloom account') : 'Example learner' }}</h2><p>{{ bloom.state.mode === 'live' ? 'Your languages, courses and notes are saved to your Bloom account.' : 'Nothing here is saved after a reload. Export anything you want to keep.' }}</p></div>
      <button v-if="bloom.state.mode === 'live'" type="button" class="btn on-dark small signout" :disabled="signingOut" @click="leave">{{ signingOut ? 'Signing out…' : 'Sign out' }}</button>
      <dl class="learning-stats"><div v-for="stat in stats" :key="stat.label"><dt>{{ stat.label }}</dt><dd>{{ stat.value }}</dd></div></dl>
    </section>
    <div class="account-grid">
      <section class="setting-card" aria-labelledby="data-title"><h2 id="data-title" class="setting-title"><BloomIcon name="copy"/>Your data</h2><p>Download your languages, courses, notes and practice history as a Bloom JSON file.</p><div class="actions"><button type="button" class="btn secondary small" @click="download">Export my learning</button><template v-if="bloom.state.mode !== 'live'"><label for="course-import" class="btn ghost small">Import JSON</label><input id="course-import" class="sr-only" type="file" accept="application/json,.json" @change="importFile"></template></div><small v-if="bloom.state.mode !== 'live'">Import adds separate copies and keeps your existing work.</small></section>
      <section class="setting-card" aria-labelledby="comfort-title">
        <h2 id="comfort-title" class="setting-title"><BloomIcon name="volume"/>Sound and feel</h2>
        <div class="switch-list">
          <div class="motion-setting"><div><h3 id="sound-label">Sound effects</h3><p id="sound-description">Small sounds for right answers and finished lessons. The language audio is separate.</p></div><button type="button" class="motion-switch" role="switch" :aria-checked="soundPrefs.effects" aria-labelledby="sound-label" aria-describedby="sound-description" @click="toggleSound"><span aria-hidden="true"></span></button></div>
          <div v-if="hapticsSupported" class="motion-setting"><div><h3 id="vibration-label">Vibration</h3><p id="vibration-description">A short buzz on phones that support it.</p></div><button type="button" class="motion-switch" role="switch" :aria-checked="soundPrefs.haptics" aria-labelledby="vibration-label" aria-describedby="vibration-description" @click="toggleVibration"><span aria-hidden="true"></span></button></div>
          <div class="motion-setting"><div><h3 id="animations-label">Playful animations</h3><p id="animations-description">Small celebrations when you finish a lesson.</p></div><button type="button" class="motion-switch" role="switch" :aria-checked="!motion.reduced" aria-labelledby="animations-label" aria-describedby="animations-description" :disabled="motion.systemReduced" @click="toggleMotion"><span aria-hidden="true"></span></button></div>
        </div>
        <small v-if="motion.systemReduced">Your device’s reduced-motion setting keeps animations off.</small><small v-else>{{ motion.reduced ? 'Animations are off.' : 'Animations are on.' }} Saved on this device.</small>
      </section>
    </div>
    <section v-if="MARKETPLACE_ENABLED" class="setting-card" aria-labelledby="teach-title"><h2 id="teach-title" class="setting-title"><BloomIcon name="book"/>Teach and earn</h2><p>Apply as a creator, manage your offers and availability, and see what has been recorded for you. See what you have taken from other creators under Purchases.</p><div class="actions"><RouterLink class="btn secondary small" to="/studio">Teach and earn</RouterLink><RouterLink class="btn ghost small" to="/purchases">Purchases</RouterLink></div></section>
    <StudyRoutine v-if="STUDY_REMINDERS_AVAILABLE || bloom.state.mode !== 'live'"/>
    <section v-else id="study-routine" class="setting-card" aria-labelledby="study-routine-title"><h2 id="study-routine-title" class="setting-title"><BloomIcon name="clock"/>Study routine</h2><p>Email reminders aren’t available yet. Your progress and your friends still work.</p></section>
    <section class="setting-card" aria-labelledby="friends-link-title"><h2 id="friends-link-title" class="setting-title"><BloomIcon name="friends"/>Friends</h2><p>Invite a friend, accept invitations and see your pairs on the Friends page.</p><div class="actions"><RouterLink class="btn secondary small" to="/friends">Open Friends</RouterLink></div></section>
    <InterestsPanel/>
    <details class="about-progress"><summary>How practice and reviews work</summary><p>Your first answer and any hint use are kept in your practice history. A correct answer schedules another visit; it doesn’t claim permanent mastery. Practice retries never overwrite the original answer.</p></details>
    <footer class="account-footer"><span>Bloom {{ appVersion }}</span><span><RouterLink to="/privacy">Privacy</RouterLink> · <RouterLink to="/terms">Terms</RouterLink></span></footer>
  </section>
</template>
<style scoped>
.account-page{display:grid;gap:var(--s-5)}
.account-page>*{min-width:0}
.account-page>.page-head{margin-bottom:var(--s-2)}
.account-page>.error,.account-page>.success{margin:0}
.example-chip{display:inline-flex;align-items:center;gap:6px;min-height:24px;padding:2px 10px;border-radius:var(--r-pill);background:var(--sunken);color:var(--ink-2);font-size:var(--t-label);font-weight:600}.example-chip::before{content:"";width:8px;height:8px;border-radius:50%;background:currentColor}
/* One static card: who you are, then the numbers in one row */
.profile-card{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:start;gap:var(--s-5) var(--s-5);padding:clamp(24px,3.4vw,48px)}
.profile-copy h2{margin:0 0 var(--s-2);font-size:var(--t-hero);line-height:1.05;font-weight:900;letter-spacing:-.025em;overflow-wrap:anywhere}.profile-copy p{max-width:36rem;margin:0;color:var(--on-deep-2)}
.learning-stats{grid-column:1/-1;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin:0;padding-top:var(--s-5);border-top:1px solid rgb(201 219 196 / .2)}
.learning-stats>div{display:flex;flex-direction:column-reverse;gap:2px;min-width:0;padding:0 var(--s-4)}
.learning-stats>div:first-child{padding-left:0}
.learning-stats>div+div{box-shadow:inset 1px 0 0 rgb(201 219 196 / .2)}
.learning-stats dd{margin:0;color:var(--on-deep);font:900 2.5rem/1.05 var(--font-display);letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.learning-stats dt{color:var(--on-deep-2);font-size:var(--t-label);font-weight:600}
.account-grid{display:grid;grid-template-columns:1fr 1fr;gap:var(--s-5)}
.setting-card{padding:var(--s-5);border-radius:var(--r-lg);background:var(--surface);box-shadow:inset 0 0 0 1px var(--line)}
.setting-title{display:flex;align-items:center;gap:var(--s-2);margin:0 0 var(--s-3);font-size:var(--t-h3)}.setting-title svg{width:24px;height:24px;flex:none;color:var(--forest)}
.setting-card>p{max-width:40rem;color:var(--ink-2);font-size:var(--t-small)}
.setting-card small{display:block;margin-top:var(--s-4);color:var(--ink-2);font-size:var(--t-label);line-height:1.5}
.setting-card label{cursor:pointer}
.switch-list{display:grid}
.switch-list>.motion-setting+.motion-setting{margin-top:var(--s-4);padding-top:var(--s-4);border-top:1px solid var(--line)}
.motion-setting{display:flex;align-items:center;justify-content:space-between;gap:var(--s-5)}
.motion-setting h3{margin-bottom:var(--s-1);font-size:1rem}.motion-setting p{margin:0;color:var(--ink-2);font-size:var(--t-small)}
.motion-switch{position:relative;flex:none;width:56px;height:44px;padding:0;border:0;background:transparent}
.motion-switch::before{content:"";position:absolute;inset:6px 0;border-radius:var(--r-pill);background:var(--fill-disabled);box-shadow:inset 0 0 0 1.5px var(--line-strong);transition:background-color var(--dur-ui) ease}
.motion-switch span{position:absolute;top:10px;left:4px;width:24px;height:24px;border-radius:50%;background:var(--surface);box-shadow:inset 0 0 0 1.5px var(--line-strong);transition:transform var(--dur-ui) var(--ease-out)}
.motion-switch[aria-checked=true]::before{background:var(--forest);box-shadow:none}
.motion-switch[aria-checked=true] span{transform:translateX(24px);box-shadow:none}
.about-progress{padding:var(--s-4) 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.about-progress summary{display:flex;align-items:center;min-height:44px;font-weight:600;cursor:pointer}
.about-progress p{max-width:40rem;margin:var(--s-3) 0 0;color:var(--ink-2);font-size:var(--t-small);line-height:1.6}
.account-footer{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:var(--s-4);color:var(--ink-3);font-size:var(--t-label)}
.account-footer a{display:inline-flex;align-items:center;min-height:44px;min-width:44px;justify-content:center;color:var(--ink-2)}
@media(max-width:900px){.learning-stats{grid-template-columns:repeat(2,minmax(0,1fr));row-gap:var(--s-4)}.learning-stats>div:nth-child(3){padding-left:0;box-shadow:none}}
@media(max-width:700px){.profile-card{grid-template-columns:1fr;padding:var(--s-4)}.account-grid{grid-template-columns:1fr}.setting-card{padding:var(--s-4)}.learning-stats dd{font-size:1.5rem}}
</style>
