<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { createRoutineController, describeStatus, validateRoutine, WEEKDAYS, zoneChoices } from '../retention.js'

const routine = createRoutineController()
const s = routine.state
const zones = zoneChoices()
const root = ref<HTMLElement|null>(null), noticeEl = ref<HTMLElement|null>(null), daysEl = ref<HTMLFieldSetElement|null>(null), timeEl = ref<HTMLInputElement|null>(null), zoneEl = ref<HTMLInputElement|null>(null), summaryEl = ref<HTMLElement|null>(null)
const discardTrigger=ref<HTMLButtonElement|null>(null),discardConfirm=ref<HTMLElement|null>(null),configureTrigger=ref<HTMLButtonElement|null>(null)
// Whether the day/time/timezone form is open is purely a view choice. What is on or off always comes from Goalmatic.
const configuring = ref(false)

onMounted(() => routine.start())
onBeforeUnmount(() => routine.dispose())

const live = computed(() => s.phase !== 'preview')
const writable = computed(() => s.phase === 'ready' && !s.busy && !s.pin)
const unsupported = computed(() => s.server?.decoded.kind === 'unsupported')
const pinVisible = computed(() => !!s.pin && s.pin.status !== 'sending')
const hasErrors = computed(() => Object.keys(s.errors).length > 0)
// The choices appear only when the learner asks for them, or while a form that failed validation still needs correcting.
const showForm = computed(() => s.phase === 'preview' || (s.phase === 'ready' && !pinVisible.value && (configuring.value || hasErrors.value)))
const formLocked = computed(() => live.value && (!writable.value || (unsupported.value && !s.replacing)))
const proposed = computed(() => validateRoutine(s.form))
const proposedText = computed(() => proposed.value.ok ? proposed.value.plainText : '')
const serverText = computed(() => {
  const server = s.server
  if (!server) return ''
  if (server.decoded.kind === 'empty') return 'No schedule yet'
  return describeStatus(server)
})
const checkedAt = computed(() => s.server ? new Date(s.server.checkedAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : '')
const pinText = computed(() => {
  const pin = s.pin
  if (!pin) return ''
  return pin.enabled ? `Turn on reminders: ${pin.plainText || pin.cron}` : `Pause reminders, keeping the schedule Bloom last saved (${pin.plainText || pin.cron})`
})
const pinMessage=computed(()=>s.pin?.message||'')
const primaryLabel = computed(() => s.busy === 'saving' ? 'Saving…' : s.server?.enabled ? 'Save changes' : 'Turn on reminders')

const focusIn = (selector:string) => nextTick(() => root.value?.querySelector<HTMLElement>(selector)?.focus())

watch(() => s.notice, async value => {
  if (!value || s.noticeKind !== 'error') return
  await nextTick()
  noticeEl.value?.focus()
})
// A request can become unconfirmed after its submit control disappears. Move focus to the recovery panel itself.
watch(pinVisible, async visible => {
  if (!visible) return
  await nextTick()
  root.value?.querySelector<HTMLElement>('#routine-pin-title')?.focus()
})
watch(() => s.errors, async errors => {
  if (!Object.keys(errors).length) return
  await nextTick()
  const target = errors.days ? daysEl.value?.querySelector('input') : errors.time ? timeEl.value : zoneEl.value
  target?.focus()
}, { deep: true })
// A workspace change drops the view choice along with the data.
watch(() => s.epoch, () => { configuring.value = false })
// The button that opened the form disappears once a request is confirmed; keep keyboard focus on the new summary.
watch(() => s.confirmed, async () => { configuring.value = false; await nextTick(); summaryEl.value?.focus() })
// Discarding asks first: focus moves into the question, and back to its button if the learner keeps the request.
watch(() => s.discarding, async open => {
  await nextTick()
  if (open) discardConfirm.value?.querySelector<HTMLButtonElement>('button')?.focus()
  else (discardTrigger.value || summaryEl.value)?.focus()
})

function toggleDay(day:number) {
  const days = s.form.days.includes(day) ? s.form.days.filter(item => item !== day) : [...s.form.days, day]
  s.form.days = days
  routine.touch()
}
function openConfigure() { configuring.value = true; nextTick(() => daysEl.value?.querySelector<HTMLInputElement>('input')?.focus()) }
function replaceSchedule() { routine.startReplace(); openConfigure() }
function cancelConfigure() {
  routine.cancelEdit()
  configuring.value = false
  nextTick(()=>configureTrigger.value?.focus())
}
</script>

<template>
  <section id="study-routine" ref="root" class="routine" aria-labelledby="routine-title">
    <div class="heading"><div class="heading__title"><h2 id="routine-title">Study routine</h2></div><p>A gentle email nudge to come back, on days you choose.</p></div>

    <p v-if="s.phase === 'loading'" role="status" class="note">Checking your reminder settings…</p>
    <div v-if="s.phase === 'error'" class="alert" role="alert"><p>{{ s.error }}</p><button type="button" class="btn secondary small" @click="routine.reload()">Try again</button></div>

    <div v-if="s.phase === 'preview'" class="status example">
      <p class="state"><span class="dot off" aria-hidden="true"></span><strong>Reminders need a signed-in account</strong></p>
      <p class="detail">A schedule would read like this: <span>{{ proposedText || 'Choose at least one day' }}</span>.</p>
      <p class="detail small">Nothing is saved or sent here. Sign in to set up real reminders.</p>
    </div>

    <div v-if="s.phase === 'ready' && s.server" ref="summaryEl" tabindex="-1" class="status">
      <p class="state"><span :class="['dot', s.server.enabled ? 'on' : 'off']" aria-hidden="true"></span><strong>{{ s.server.enabled ? 'Reminders are on' : 'Reminders are off' }}</strong></p>
      <p v-if="s.server.enabled" class="detail">{{ serverText }}</p>
      <p v-else-if="s.server.untouched" class="detail">Nothing is scheduled. Choose the days and time you would like a nudge, and Bloom will email you then.</p>
      <p v-else class="detail">Bloom has this schedule saved: <span>{{ serverText }}</span></p>
      <p class="detail small">Checked at {{ checkedAt }}.</p>

      <div v-if="unsupported" class="info">
        <p><strong>This schedule can’t be edited here.</strong> It uses a pattern Bloom doesn’t recognise: <code>{{ s.server.cron }}</code>. Bloom has not changed it.</p>
        <button v-if="!s.replacing" type="button" class="btn secondary small" :disabled="!writable" @click="replaceSchedule()">Replace this schedule</button>
        <p v-else class="detail small">Choose a weekly schedule below to replace it.</p>
      </div>

      <div v-if="!pinVisible" class="actions">
        <button v-if="!showForm && !unsupported" ref="configureTrigger" type="button" :class="['btn', s.server.enabled ? 'secondary' : '']" :disabled="!writable" @click="openConfigure()">{{ s.server.enabled ? 'Change schedule' : s.server.untouched ? 'Set up reminders' : 'Review and turn on' }}</button>
        <button v-if="s.server.enabled" type="button" class="btn secondary" :disabled="!writable" @click="routine.pause()">{{ s.busy === 'pausing' ? 'Pausing…' : 'Pause reminders' }}</button>
        <button type="button" class="btn ghost" :disabled="!!s.busy || !!s.pin" @click="routine.refresh()">{{ s.busy === 'checking' ? 'Checking…' : 'Check status' }}</button>
      </div>
    </div>

    <div v-if="pinVisible" class="pin" role="group" aria-labelledby="routine-pin-title">
      <h3 id="routine-pin-title" tabindex="-1">Not confirmed yet</h3>
      <p>Your request: {{ pinText }}</p>
      <p>{{ pinMessage }}</p>
      <p class="detail small">Bloom keeps this exact request. Retrying sends the same request again, which is applied only once.</p>
      <div class="actions">
        <button type="button" class="btn secondary" :disabled="!!s.busy" @click="routine.check()">{{ s.busy === 'checking' ? 'Checking…' : 'Check status' }}</button>
        <button type="button" class="btn" :disabled="!!s.busy" @click="routine.retry()">Retry the same request</button>
        <button v-if="!s.discarding" ref="discardTrigger" type="button" class="btn ghost" :disabled="!!s.busy" @click="routine.discard()">Discard request</button>
      </div>
      <div v-if="s.discarding" ref="discardConfirm" class="confirm" role="group" aria-label="Confirm discarding the request">
        <p>This request may already have been applied. Check the status first if you are unsure. Discard it anyway?</p>
        <div class="actions"><button type="button" class="btn secondary" @click="routine.discard()">Yes, discard</button><button type="button" class="btn ghost" @click="routine.cancelDiscard()">Keep it</button></div>
      </div>
    </div>

    <component :is="s.phase === 'preview' ? 'details' : 'div'" v-if="showForm" class="choices">
      <summary v-if="s.phase === 'preview'">See an example of the choices</summary>
      <form class="form" novalidate @submit.prevent="s.phase === 'ready' && routine.save()">
        <p v-if="s.proposal && s.phase === 'ready' && !unsupported" class="detail small">Suggested to start: Monday, Wednesday and Friday at 19:00 in your timezone. Nothing is saved until you turn reminders on.</p>
        <fieldset ref="daysEl" :disabled="formLocked" :aria-describedby="s.errors.days ? 'routine-days-error' : undefined">
          <legend>Days</legend>
          <div class="days">
            <label v-for="day in WEEKDAYS" :key="day.value" class="day"><input type="checkbox" class="sr-only" :checked="s.form.days.includes(day.value)" :aria-invalid="!!s.errors.days" @change="toggleDay(day.value)"><span :title="day.long"><span class="sr-only">{{ day.long }}</span><span aria-hidden="true">{{ day.short }}</span></span></label>
          </div>
          <p v-if="s.errors.days" id="routine-days-error" class="field-error">{{ s.errors.days }}</p>
        </fieldset>
        <div class="row">
          <div class="field"><label for="routine-time">Time</label><input id="routine-time" ref="timeEl" v-model="s.form.time" type="time" required :disabled="formLocked" :aria-invalid="!!s.errors.time" :aria-describedby="s.errors.time ? 'routine-time-error' : undefined" @input="routine.touch()"><p v-if="s.errors.time" id="routine-time-error" class="field-error">{{ s.errors.time }}</p></div>
          <div class="field"><label for="routine-zone">Timezone</label><input id="routine-zone" ref="zoneEl" v-model="s.form.timezone" list="routine-zones" autocomplete="off" autocapitalize="off" spellcheck="false" :disabled="formLocked" :aria-invalid="!!s.errors.timezone" aria-describedby="routine-zone-help routine-zone-error" @input="routine.touch()"><datalist id="routine-zones"><option v-for="zone in zones" :key="zone" :value="zone"></option></datalist>
            <p id="routine-zone-help" class="detail small">{{ s.zoneFallback ? 'Your browser did not report a timezone, so UTC is suggested. Change it if you know yours.' : 'Suggested from your browser. Use a name such as Africa/Lagos.' }}</p><p v-if="s.errors.timezone" id="routine-zone-error" class="field-error">{{ s.errors.timezone }}</p></div>
        </div>
        <p class="proposal"><span class="label">{{ s.phase === 'preview' ? 'Example' : 'Proposed schedule' }}</span> {{ proposedText || 'Complete the details above to see your schedule.' }}</p>

        <div class="actions">
          <template v-if="s.phase === 'ready'">
            <button type="submit" class="btn" :disabled="!writable || (unsupported && !s.replacing)">{{ primaryLabel }}</button>
            <button type="button" class="btn ghost" :disabled="!!s.busy" @click="cancelConfigure()">Cancel</button>
          </template>
          <button v-else type="button" class="btn" disabled>Sign in to Bloom to use reminders</button>
        </div>
      </form>
    </component>

    <div role="status" class="live"><p v-if="s.notice && s.noticeKind !== 'error'" :class="['notice', s.noticeKind]">{{ s.notice }}</p></div>
    <div v-if="s.notice && s.noticeKind === 'error'" ref="noticeEl" tabindex="-1" role="alert" class="notice error">{{ s.notice }}</div>

    <p class="fine">Reminders go only to the email address on your Bloom account. Missing a day costs nothing: one rest day a week keeps your streak safe.</p>
    <details class="about">
      <summary>About these emails</summary>
      <ul class="facts">
        <li>Bloom can’t send to anyone else, and it can’t see your account’s limits or confirm that an email arrived.</li>
        <li>Each one invites you to pick up where you left off, recall your last lesson before rereading, and choose one small next step. You can pause reminders here at any time.</li>
      </ul>
    </details>
  </section>
</template>

<style scoped>
.routine{min-width:0;padding:var(--s-5);border-radius:var(--r-lg);background:var(--surface);box-shadow:inset 0 0 0 1px var(--line);scroll-margin-top:var(--s-4)}
.heading{margin-bottom:var(--s-4)}.heading__title{display:flex;flex-wrap:wrap;align-items:center;gap:var(--s-2) var(--s-3);margin-bottom:var(--s-1)}.heading h2{margin:0;font-size:var(--t-h3)}.heading p{margin:0;color:var(--ink-2);font-size:var(--t-small)}
.example-chip{display:inline-flex;align-items:center;gap:6px;min-height:24px;padding:2px 10px;border-radius:var(--r-pill);background:var(--sunken);color:var(--ink-2);font-size:var(--t-label);font-weight:600}.example-chip::before{content:"";width:8px;height:8px;border-radius:50%;background:currentColor}
.note{margin:0 0 var(--s-4);color:var(--ink-2);font-size:var(--t-small);line-height:1.55}
.routine .btn{min-height:44px}
.status{margin:0 0 var(--s-4);padding:var(--s-3) var(--s-4);border-radius:var(--r-md);background:var(--sunken)}.status:focus{outline:3px solid var(--focus)}.state{display:flex;align-items:center;gap:var(--s-2);margin:0 0 var(--s-1)}.dot{width:12px;height:12px;border-radius:50%;flex:none}.dot.on{background:var(--forest)}.dot.off{background:transparent;box-shadow:inset 0 0 0 2px var(--line-strong)}.detail{margin:var(--s-1) 0 0;font-size:var(--t-small);line-height:1.5;overflow-wrap:anywhere}.detail.small,.small{color:var(--ink-2);font-size:var(--t-label)}.status .actions{margin-top:var(--s-3)}
.info,.pin,.alert{margin:var(--s-3) 0 var(--s-4);padding:var(--s-3) var(--s-4);border-radius:var(--r-md);overflow-wrap:anywhere}.info{background:var(--info-tint);color:var(--info-ink)}.info p,.pin p,.alert p{margin:0 0 var(--s-3);font-size:var(--t-small);line-height:1.5}.info code{padding:1px 6px;border-radius:var(--r-xs);background:var(--surface);font-size:var(--t-label)}.pin{margin-top:0;background:var(--sun-tint);box-shadow:inset 0 0 0 1px var(--sun-edge)}.pin h3{margin:0 0 var(--s-2);font-size:1rem}.pin h3:focus{outline:3px solid var(--focus)}.alert{background:var(--danger-tint);color:var(--danger-ink)}.confirm{margin-top:var(--s-3);padding-top:var(--s-3);border-top:1px solid var(--sun-edge)}
.choices{margin:0 0 var(--s-4)}details.choices{padding:var(--s-1) var(--s-4) var(--s-3);border-radius:var(--r-md);box-shadow:inset 0 0 0 1px var(--line)}details.choices>summary{display:flex;align-items:center;min-height:44px;font-size:var(--t-small);font-weight:600;cursor:pointer}details.choices[open]>summary{margin-bottom:var(--s-2)}
.form{display:grid;gap:var(--s-4);min-width:0}fieldset{min-width:0;margin:0;padding:0;border:0}legend{margin-bottom:var(--s-2);padding:0;font-size:var(--t-small);font-weight:600}.days{display:flex;flex-wrap:wrap;gap:var(--s-2)}.day{cursor:pointer}.day>span:first-of-type{display:grid;place-items:center;min-width:48px;min-height:44px;padding:0 var(--s-3);border-radius:var(--r-sm);background:var(--surface);font-size:var(--t-small);font-weight:600;box-shadow:inset 0 0 0 1.5px var(--line-strong)}.day input:checked+span{background:var(--forest);color:white;box-shadow:none}.day input:focus-visible+span{outline:3px solid var(--focus);outline-offset:2px}fieldset:disabled .day{cursor:default;opacity:.6}
.row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:var(--s-4)}.field{min-width:0}.field label{display:block;margin-bottom:var(--s-2);font-size:var(--t-small);font-weight:600;cursor:default}.field input{min-height:52px}.field-error{margin:var(--s-2) 0 0;color:var(--danger-ink);font-size:var(--t-label);font-weight:600}
.proposal{margin:0;padding:var(--s-3) var(--s-4);border-radius:var(--r-md);background:var(--sunken);font-size:var(--t-small);overflow-wrap:anywhere}.label{display:block;color:var(--ink-3);font-size:var(--t-label);font-weight:600}
.actions{display:flex;flex-wrap:wrap;gap:var(--s-3)}.notice{margin:var(--s-4) 0 0;padding:var(--s-3) var(--s-4);border-radius:var(--r-md);font-size:var(--t-small);line-height:1.5;overflow-wrap:anywhere}.notice.status{background:var(--sunken)}.notice.success{background:var(--success-tint);color:var(--success-ink)}.notice.warning{background:var(--sun-tint);color:var(--sun-ink)}.notice.error{background:var(--danger-tint);color:var(--danger-ink)}.notice:focus{outline:3px solid var(--focus)}
.fine{margin:var(--s-4) 0 0;color:var(--ink-2);font-size:var(--t-label);line-height:1.55}.about{margin-top:var(--s-2)}.about>summary{display:flex;align-items:center;min-height:44px;font-size:var(--t-small);font-weight:600;cursor:pointer}.facts{display:grid;gap:var(--s-2);margin:0;padding:0 0 0 18px;color:var(--ink-2);font-size:var(--t-label);line-height:1.55}
@media(max-width:700px){.routine{padding:var(--s-4)}.row{grid-template-columns:minmax(0,1fr)}.actions .btn{flex:1 1 100%}}
</style>
