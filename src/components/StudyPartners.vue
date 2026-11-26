<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { buildCheckin, buildConversation, CHECKIN_LIMIT, createPartnersController, isConversationFields, PAIR_NAME_LIMIT, type CheckinErrors, type CheckinFields, type ConversationInput, type PairFormErrors, type PartnerMember, type PartnerPost, type PartnerSpace } from '../retention.js'
import { isRecord, type Course } from '../domain.js'
import CourseConversation from './CourseConversation.vue'
const props = withDefaults(defineProps<{ course?: Course | null }>(), { course: null })

const partners = createPartnersController()
const s = partners.state
const me = computed(() => partners.identity.userId)
const root = ref<HTMLElement | null>(null), noticeEl = ref<HTMLElement | null>(null), pairNameEl = ref<HTMLInputElement | null>(null), pairEmailEl = ref<HTMLInputElement | null>(null)
const form = reactive<{ name: string; email: string; errors: PairFormErrors }>({ name: '', email: '', errors: {} })
const submitted = ref(false)
// The empty "Start a pair" form stays folded away until asked for. Incoming invitations and existing pairs are always shown.
const starting = ref(false)
interface CheckinDraft { open: boolean; practised: string; nextStep: string; helpWanted: string; errors: CheckinErrors; reviewing: boolean; pendingKey: string }
interface DisplaySpace extends PartnerSpace { sample: boolean }
const drafts = reactive<Record<string, CheckinDraft>>({})
const inviteEmails = reactive<Record<string, string>>({})
const setupEmail = ref('')
const confirming = ref('')

const SAMPLE: DisplaySpace = { id: '__sample__', sample: true, revision: 0, capacity: 2, name: 'Example pair', ownerName: 'You', ownerSubjectId: '', membership: 'accepted', status: 'active', muted: false, members: [], posts: [], usage: { posts: 0, members: 2 }, limits: { posts: 100, members: 2 } }

// Moving focus after the element it was on disappears (a confirmation opening, a form closing) keeps keyboard users in place.
const domKey = (value: string): string => Array.from(value, character => character.codePointAt(0)?.toString(16) ?? '0').join('-')
const triggerId = (key: string): string => `partners-trigger-${domKey(key)}`
const confirmId = (key: string): string => `partners-confirm-${domKey(key)}`
const focusId = (id: string): Promise<void> => nextTick(() => { document.getElementById(id)?.focus() })
const focusIn = (selector: string): Promise<void> => nextTick(() => { root.value?.querySelector<HTMLElement>(selector)?.focus() })
const blankDraft = (): CheckinDraft => ({ open: false, practised: '', nextStep: '', helpWanted: '', errors: {}, reviewing: false, pendingKey: '' })
const draftFor = (space: DisplaySpace): CheckinDraft => drafts[space.id] ?? (drafts[space.id] = blankDraft())

onMounted(() => { drafts[SAMPLE.id] = blankDraft(); partners.start() })
onBeforeUnmount(() => partners.dispose())

const liveSpaces = computed<DisplaySpace[]>(() => s.spaces.map(space => ({ ...space, sample: false })))
const incoming = computed(() => liveSpaces.value.filter(space => space.membership === 'pending' && space.status === 'active'))
const pairs = computed<DisplaySpace[]>(() => s.phase === 'preview' ? [SAMPLE] : liveSpaces.value.filter(space => !(space.membership === 'pending' && space.status === 'active')))
const idle = computed(() => s.phase === 'ready' && !s.busy && !s.pin && !s.refreshing)
const canCreate = computed(() => idle.value && !s.setup)
const failedPin = computed(() => s.pin && s.pin.status === 'failed')
const unconfirmed = computed(() => s.pin && s.pin.status === 'unknown')

const isOwner = (space: DisplaySpace): boolean => !!me.value && space.ownerSubjectId === me.value
const others = (space: DisplaySpace): PartnerMember[] => space.members.filter(member => member.subjectId !== me.value && ['accepted', 'pending'].includes(member.status))
const partnerOf = (space: DisplaySpace): Pick<PartnerMember, 'name' | 'status'> | undefined => space.sample ? { name: 'Example partner', status: 'accepted' } : others(space).find(member => member.status === 'accepted')
const waitingOn = (space: DisplaySpace): PartnerMember | undefined => others(space).find(member => member.status === 'pending')
const otherName = (space: DisplaySpace): string => isOwner(space) ? partnerOf(space)?.name || waitingOn(space)?.name || 'your partner' : space.ownerName
const isMine = (post: PartnerPost): boolean => !!me.value && post.subjectId === me.value
const visiblePosts = (space: DisplaySpace): PartnerPost[] => space.posts.filter(post => {
  const course = props.course
  return !course || !isConversationFields(post.fields) || (course.catalog ? post.fields.catalogId === course.catalog.catalogId : !post.fields.catalogId && post.fields.courseTitle === course.title)
})
const stamp = (post: PartnerPost): string => { const time = Date.parse(post.createdAt); return Number.isFinite(time) ? new Date(time).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '' }
// Core keeps everyone who ever joined a pair counted against its member limit, but shows only accepted and pending people.
// An owner who sees nobody else while the count is full therefore had a partner who declined or left: no name or reason is shown, and none is invented.
const historyFull = (space: DisplaySpace): boolean => !space.sample && isOwner(space) && space.status === 'active' && !partnerOf(space) && !waitingOn(space) && space.limits.members > 0 && space.usage.members >= space.limits.members
function stateOf(space: DisplaySpace): string {
  if (space.sample) return 'Example only'
  if (space.status === 'closed') return 'Closed'
  const partner = partnerOf(space); const waiting = waitingOn(space)
  if (partner) return `With ${partner.name}`
  if (waiting) return `Waiting for ${waiting.name}`
  if (historyFull(space)) return 'Partner declined or left'
  return isOwner(space) ? 'No partner yet' : 'Active'
}
const waitingName = (space: DisplaySpace): string => waitingOn(space)?.name || ''
const canShare = (space: DisplaySpace): boolean => space.sample || (space.status === 'active' && space.membership === 'accepted' && !!partnerOf(space))
const remaining = (value: string): number => CHECKIN_LIMIT - value.length
const projection = (space: DisplaySpace): CheckinFields => { const result = buildCheckin(draftFor(space)); return result.ok ? result.fields : { practised: '', nextStep: '' } }
type ConfirmAction = 'leave' | 'block' | 'close' | 'decline' | 'withdraw'
const confirmKey = (space: DisplaySpace, action: ConfirmAction, extra = ''): string => `${space.id}:${action}:${extra}`
const confirmActions: ConfirmAction[] = ['close', 'leave', 'block']

watch(() => s.epoch, () => {
  for (const key of Object.keys(drafts)) delete drafts[key]
  for (const key of Object.keys(inviteEmails)) delete inviteEmails[key]
  drafts[SAMPLE.id] = blankDraft()
  Object.assign(form, { name: '', email: '', errors: {} })
  submitted.value = false; confirming.value = ''; setupEmail.value = ''; starting.value = false
})
watch(() => s.spaces.map(space => space.id), ids => { for (const id of ids) if (!drafts[id]) drafts[id] = blankDraft() }, { immediate: true })
watch(() => s.setup?.spaceId, () => { setupEmail.value = s.setup?.email || ''; if (s.setup) starting.value = false }, { immediate: true })
watch(() => s.done, done => {
  if (!done) return
  confirming.value = ''
  if (done.action === 'publish' && done.publishType === 'checkin' && drafts[done.spaceId]?.pendingKey === done.key) { drafts[done.spaceId] = blankDraft(); focusId(`pair-${done.spaceId}`) }
  if (done.action === 'invite') { delete inviteEmails[done.spaceId]; starting.value = false; if (submitted.value) { Object.assign(form, { name: '', email: '', errors: {} }); submitted.value = false } }
  if (done.action !== 'publish') focusIn('#partners-title')
})
// A timed-out or otherwise ambiguous command replaces the focused submit control with recovery actions.
watch(unconfirmed, async visible => {
  if (!visible) return
  await nextTick()
  root.value?.querySelector<HTMLElement>('#partners-pin-title')?.focus()
})
// Discarding an unconfirmed request asks first: focus moves into the question, and back to its button if the learner keeps the request.
watch(() => s.discarding, async open => {
  await nextTick()
  if (open) document.querySelector<HTMLButtonElement>(`#${confirmId('discard')} button`)?.focus()
  else document.getElementById(triggerId('discard'))?.focus()
})
watch(() => [s.busy, s.pin, s.setup, s.noticeKind], () => {
  if (submitted.value && !s.busy && !s.pin && !s.setup && s.noticeKind === 'error') submitted.value = false
})
watch(() => s.notice, async value => {
  if (!value || s.noticeKind !== 'error') return
  await nextTick()
  noticeEl.value?.focus()
})

function openStart() { starting.value = true; if (props.course && !form.name) form.name = `${props.course.title.slice(0, 42)} practice`; nextTick(() => pairNameEl.value?.focus()) }
function cancelStart() {
  Object.assign(form, { name: '', email: '', errors: {} })
  starting.value = false
  focusId(triggerId('start'))
}
function createPair() {
  const result = partners.createPair({ name: form.name, email: form.email })
  form.errors = result.errors || {}
  if (result.ok) { submitted.value = true; return }
  nextTick(() => (form.errors.name ? pairNameEl.value : pairEmailEl.value)?.focus())
}

function openDraft(space: DisplaySpace): void { draftFor(space).open = true; focusIn(`#ci-p-${space.id}`) }
function cancelDraft(space: DisplaySpace): void { drafts[space.id] = blankDraft(); focusId(triggerId(`write:${space.id}`)) }
function editDraft(space: DisplaySpace): void { draftFor(space).reviewing = false; focusIn(`#ci-p-${space.id}`) }
function review(space: DisplaySpace): void {
  const draft = draftFor(space)
  const result = buildCheckin(draft)
  draft.errors = result.errors
  draft.reviewing = result.ok
  if (result.ok) focusIn(`#review-${space.id}`)
  else focusIn(result.errors.practised ? `#ci-p-${space.id}` : result.errors.nextStep ? `#ci-n-${space.id}` : `#ci-h-${space.id}`)
}
function share(space: DisplaySpace) {
  const draft = draftFor(space)
  const result = buildCheckin(draft)
  if (!result.ok) { draft.errors = result.errors; draft.reviewing = false; return }
  const run = partners.publish(space, result.fields)
  if (run?.requestKey) draft.pendingKey = run.requestKey
  return run
}
function sendInvite(space: DisplaySpace): boolean { return partners.inviteInto(space, inviteEmails[space.id]) }
function retrySetup(): boolean {
  const setup = s.setup
  if (!setup?.spaceId || typeof setup.revision !== 'number' || !setup.name) return false
  return partners.inviteInto({ id: setup.spaceId, revision: setup.revision, name: setup.name }, setupEmail.value)
}

const consequences: Record<ConfirmAction, (space: DisplaySpace) => string> = {
  leave: space => `You will leave “${space.name}”. Your check-ins there are withdrawn and you lose access. ${space.ownerName} keeps the pair.`,
  block: space => `You will leave “${space.name}”, your check-ins there are withdrawn, and ${space.ownerName} will not be able to invite you again.`,
  close: space => `Closing “${space.name}” ends it for everyone and removes every shared check-in. This cannot be undone.`,
  decline: space => `Declining removes this invitation. ${space.ownerName} will not be able to invite you to this pair again.`,
  withdraw: () => 'Withdrawing removes the words of this check-in for everyone in the pair.',
}
function cancelConfirm(space: DisplaySpace, action: ConfirmAction, extra = ''): void {
  const key = confirmKey(space, action, extra)
  confirming.value = ''
  focusId(triggerId(key))
}
function proceed(space: DisplaySpace, action: ConfirmAction, extra = '') {
  const key = confirmKey(space, action, extra)
  if (confirming.value !== key) { confirming.value = key; nextTick(() => { document.querySelector<HTMLButtonElement>(`#${confirmId(key)} button`)?.focus() }); return }
  confirming.value = ''
  if (action === 'leave') return partners.leave(space, false)
  if (action === 'block') return partners.leave(space, true)
  if (action === 'close') return partners.close(space)
  if (action === 'decline') return partners.respond(space, false)
  if (action === 'withdraw') return partners.withdraw(space, extra)
}
const conversationController = {
  state: s,
  converse(space: { id: string; sample: boolean }, fields: unknown) {
    if (space.sample) return
    const target = s.spaces.find(item => item.id === space.id)
    const record = isRecord(fields) ? fields : {}
    const input: ConversationInput = { courseTitle: record.courseTitle, catalogId: record.catalogId, catalogRevision: record.catalogRevision, message: record.message, type: record.type }
    const built = buildConversation(input)
    if (!target || !built.ok) return
    return partners.converse(target, built.fields)
  },
}
</script>

<template>
  <section id="learn-together" ref="root" class="partners" aria-labelledby="partners-title">
    <div class="heading"><div class="heading__title"><h2 id="partners-title" tabindex="-1">{{ course ? 'Practice partners' : 'Study pairs' }}</h2><span v-if="s.phase === 'preview'" class="example-chip">Example data</span></div><p>{{ course ? 'Invite a classmate, take turns and learn from each other.' : 'Pair up with one friend, exchange course conversations and share check-ins.' }}</p></div>
    <p class="lede">A pair is private to two people. You choose the check-ins and messages you share. Course conversations include their course title and, when available, library reference. Bloom never shares your private notes, answers, course history, recordings or interests.</p>
    <button v-if="s.phase === 'ready'" type="button" class="btn ghost small" :disabled="!!s.busy || s.refreshing" @click="partners.reload()">{{ s.refreshing ? 'Refreshing…' : 'Refresh conversations' }}</button>

    <template v-if="s.phase === 'preview'">
      <p class="note">Nobody is invited and nothing is shared here. The sample pair shows how reviewing a check-in works.</p>
    </template>
    <p v-if="s.phase === 'loading'" role="status" class="note">Loading your pairs…</p>
    <div v-if="s.phase === 'error'" class="alert" role="alert"><p>{{ s.error }}</p><button type="button" class="btn secondary small" @click="partners.reload()">Try again</button></div>

    <template v-if="s.phase === 'ready' || s.phase === 'preview' || !!s.pin">
      <div v-if="s.refreshError" class="alert" role="alert"><p>{{ s.refreshError }}</p><button type="button" class="btn secondary small" :disabled="s.refreshing || !!s.busy" @click="partners.reload()">{{ s.refreshing ? 'Refreshing…' : 'Refresh' }}</button></div>
      <p v-if="s.phase === 'ready' && !s.complete" class="warn" role="status">Bloom could only load part of your pairs list, so some pairs may be missing. Refresh before relying on it.</p>

      <div v-if="unconfirmed" class="pin" role="group" aria-labelledby="partners-pin-title">
        <h3 id="partners-pin-title" tabindex="-1">Not confirmed yet</h3>
        <p>Your request: {{ s.pin?.label }}</p>
        <p>{{ s.pin?.message }}</p>
        <p class="small">Bloom keeps this exact request. Retrying sends it again unchanged, and it is applied only once. Nothing is shown as shared, invited or changed until Bloom confirms it.</p>
        <div class="actions">
          <button type="button" class="btn secondary" :disabled="!!s.busy || s.refreshing" @click="partners.check()">{{ s.refreshing ? 'Checking…' : 'Check what Bloom has saved' }}</button>
          <button type="button" class="btn" :disabled="!!s.busy" @click="partners.retry()">{{ s.busy ? 'Retrying…' : 'Retry the same request' }}</button>
          <button v-if="!s.discarding" :id="triggerId('discard')" type="button" class="btn ghost" :disabled="!!s.busy" @click="partners.discard()">Discard request</button>
        </div>
        <div v-if="s.discarding" :id="confirmId('discard')" class="confirm" role="group" aria-label="Confirm discarding the request">
          <p>This request may already have been applied. Check what Bloom has saved first if you are unsure. Discard it anyway?</p>
          <div class="actions"><button type="button" class="btn secondary" @click="partners.discard()">Yes, discard</button><button type="button" class="btn ghost" @click="partners.cancelDiscard()">Keep it</button></div>
        </div>
      </div>

      <div v-if="s.setup" class="pin" role="group" aria-labelledby="partners-setup-title">
        <h3 id="partners-setup-title">“{{ s.setup.name }}” exists, and its invitation is not finished</h3>
        <p v-if="s.busy === 'command'" role="status">Sending the invitation…</p>
        <template v-else-if="failedPin">
          <p>{{ s.pin?.message }}</p>
          <p class="small">Trying again invites into this same pair. Nothing new is created.</p>
          <div class="field"><label for="setup-email">The email your friend uses for Bloom</label><input id="setup-email" v-model="setupEmail" type="email" autocomplete="off" inputmode="email"></div>
          <div class="actions"><button type="button" class="btn" :disabled="!idle && !failedPin" @click="retrySetup()">Try the invitation again</button><button type="button" class="btn ghost" @click="partners.dismissSetup()">Not now</button></div>
        </template>
        <template v-else-if="!unconfirmed">
          <p>Check the pair below, then invite your partner from its card.</p>
          <div class="actions"><button type="button" class="btn secondary" @click="partners.dismissSetup()">Got it</button></div>
        </template>
      </div>

      <p v-if="s.busy === 'command' && s.pin" class="note" role="status">Working on it: {{ s.pin?.label }}…</p>
      <div role="status" class="live"><p v-if="s.notice && s.noticeKind !== 'error'" :class="['notice', s.noticeKind]">{{ s.notice }}</p></div>
      <div v-if="s.notice && s.noticeKind === 'error'" ref="noticeEl" tabindex="-1" role="alert" class="notice error">{{ s.notice }}</div>

      <section v-if="incoming.length" class="block" aria-labelledby="partners-invites-title">
        <h3 id="partners-invites-title">Invitations for you</h3>
        <article v-for="space in incoming" :key="space.id" class="pair invite">
          <h4>{{ space.ownerName }} invited you to study together</h4>
          <p class="small">Pair: “{{ space.name }}”. Nothing is shared with you until you accept. If you accept, you and {{ space.ownerName }} will see each other’s check-ins in this pair.</p>
          <div class="actions">
            <button type="button" class="btn" :disabled="!idle" :aria-label="`Accept the invitation from ${space.ownerName}`" @click="partners.respond(space, true)">Accept</button>
            <button v-if="confirming !== confirmKey(space, 'decline', '')" :id="triggerId(confirmKey(space, 'decline', ''))" type="button" class="btn secondary" :disabled="!idle" :aria-label="`Decline the invitation from ${space.ownerName}`" @click="proceed(space, 'decline', '')">Decline</button>
          </div>
          <div v-if="confirming === confirmKey(space, 'decline', '')" :id="confirmId(confirmKey(space, 'decline', ''))" class="confirm" role="group" :aria-label="`Confirm declining ${space.ownerName}’s invitation`">
            <p>{{ consequences.decline(space) }}</p>
            <div class="actions"><button type="button" class="btn secondary" :disabled="!idle" @click="proceed(space, 'decline', '')">Yes, decline</button><button type="button" class="btn ghost" @click="cancelConfirm(space, 'decline')">Keep the invitation</button></div>
          </div>
        </article>
      </section>

      <section v-if="s.phase === 'ready'" class="block start" aria-label="Start a pair">
        <div v-if="!starting" class="start-row">
          <p class="small">Invite one partner to share short check-ins. A pair holds two people.</p>
          <button :id="triggerId('start')" type="button" class="btn secondary" aria-controls="pair-form" aria-expanded="false" :disabled="!canCreate" @click="openStart()">Start a pair</button>
        </div>
        <template v-else>
          <h3 id="partners-new-title">Start a pair</h3>
          <p class="small">Your friend needs a Bloom account. They see the invitation on their Friends page next time they open Bloom. Bloom does not send an email.</p>
          <form id="pair-form" class="new" novalidate aria-labelledby="partners-new-title" @submit.prevent="createPair()">
            <div class="field"><label for="pair-name">Pair name</label><input id="pair-name" ref="pairNameEl" v-model="form.name" :maxlength="PAIR_NAME_LIMIT" placeholder="e.g. Tuesday study buddies" autocomplete="off" :disabled="!canCreate" :aria-invalid="!!form.errors.name" :aria-describedby="form.errors.name ? 'pair-name-error' : undefined"><p v-if="form.errors.name" id="pair-name-error" class="field-error">{{ form.errors.name }}</p></div>
            <div class="field"><label for="pair-email">The email your friend uses for Bloom</label><input id="pair-email" ref="pairEmailEl" v-model="form.email" type="email" autocomplete="off" inputmode="email" :disabled="!canCreate" :aria-invalid="!!form.errors.email" :aria-describedby="form.errors.email ? 'pair-email-error' : undefined"><p v-if="form.errors.email" id="pair-email-error" class="field-error">{{ form.errors.email }}</p></div>
            <div class="actions"><button type="submit" class="btn" :disabled="!canCreate">{{ s.busy === 'command' && s.pin?.action === 'create' ? 'Creating…' : 'Create pair and invite' }}</button><button type="button" class="btn ghost" :disabled="!!s.busy" @click="cancelStart()">Cancel</button></div>
          </form>
        </template>
      </section>

      <section v-if="pairs.length" class="block" aria-labelledby="partners-pairs-title">
        <h3 id="partners-pairs-title">Your pairs</h3>
        <article v-for="space in pairs" :key="space.id" class="pair" :aria-labelledby="`pair-${space.id}`">
          <header><h4 :id="`pair-${space.id}`" tabindex="-1">{{ space.name }}</h4><span class="pill">{{ stateOf(space) }}</span></header>

          <p v-if="space.status === 'closed'" class="small">This pair is closed. Its check-ins were removed and nothing more can be shared.</p>

          <template v-else>
            <p v-if="waitingName(space) && !space.sample" class="small">{{ waitingName(space) }} has not accepted yet. You can share check-ins once they accept, so nothing is revealed to them early.</p>
            <div v-else-if="historyFull(space)" class="ended" role="group" :aria-label="`${space.name} cannot take a new partner`">
              <p><strong>Your partner declined or left this pair.</strong> A pair keeps a record of everyone who joined, so it can’t invite someone else, and nothing is removed from it. Close this pair, then start a new one.</p>
              <button v-if="confirming !== confirmKey(space, 'close', '')" :id="triggerId(confirmKey(space, 'close', ''))" type="button" class="btn secondary" :disabled="!idle" :aria-label="`Close ${space.name}`" @click="proceed(space, 'close', '')">Close pair</button>
            </div>
            <form v-else-if="isOwner(space) && !partnerOf(space)" class="inline" novalidate @submit.prevent="sendInvite(space)">
              <div class="field"><label :for="`invite-${space.id}`">Invite a friend by the email they use for Bloom</label><input :id="`invite-${space.id}`" v-model="inviteEmails[space.id]" type="email" autocomplete="off" inputmode="email" :disabled="!idle"></div>
              <button type="submit" class="btn secondary" :disabled="!idle">Send invitation</button>
            </form>

            <p v-if="space.sample" class="small">Check-ins you and your partner share appear here.</p>
            <div v-else-if="partnerOf(space)">
              <p v-if="space.muted" class="small">The feed is hidden for you. Show it to read check-ins or withdraw your own.</p>
              <ul v-else-if="visiblePosts(space).length" class="feed">
                <li v-for="post in visiblePosts(space)" :key="post.id">
                  <p class="who"><strong>{{ isMine(post) ? 'You' : post.authorName }}</strong> <span class="small">{{ stamp(post) }}</span></p>
                  <div v-if="isConversationFields(post.fields)" class="course-turn"><strong>{{ post.fields.courseTitle }}</strong><p>{{ post.fields.message }}</p><RouterLink v-if="post.fields.catalogId" :to="`/library/${post.fields.catalogId}`">Open course · revision {{ post.fields.catalogRevision }}</RouterLink><small v-if="course?.catalog?.catalogId === post.fields.catalogId && course?.catalog?.catalogRevision !== post.fields.catalogRevision">This message refers to a different revision from your saved course.</small></div>
                  <dl v-else><dt>Practised</dt><dd>{{ post.fields.practised }}</dd><dt>Next step</dt><dd>{{ post.fields.nextStep }}</dd><template v-if="post.fields.helpWanted"><dt>Help wanted</dt><dd>{{ post.fields.helpWanted }}</dd></template></dl>
                  <template v-if="isMine(post)">
                    <button v-if="confirming !== confirmKey(space, 'withdraw', post.id)" :id="triggerId(confirmKey(space, 'withdraw', post.id))" type="button" class="btn ghost small" :disabled="!idle" :aria-label="`Withdraw your check-in from ${stamp(post) || 'this pair'}`" @click="proceed(space, 'withdraw', post.id)">Withdraw</button>
                    <div v-else :id="confirmId(confirmKey(space, 'withdraw', post.id))" class="confirm" role="group" aria-label="Confirm withdrawing this check-in"><p>{{ consequences.withdraw(space) }}</p><div class="actions"><button type="button" class="btn secondary" :disabled="!idle" @click="proceed(space, 'withdraw', post.id)">Yes, withdraw</button><button type="button" class="btn ghost" @click="cancelConfirm(space, 'withdraw', post.id)">Keep it</button></div></div>
                  </template>
                </li>
              </ul>
              <p v-else class="small">No shared messages yet.</p>
              <p v-if="space.usage.posts >= space.limits.posts - 10 && !space.sample" class="small">{{ space.usage.posts }} of {{ space.limits.posts }} messages used. When the pair is full nothing is removed; start a new pair to keep sharing.</p>
            </div>

            <CourseConversation v-if="course && canShare(space)" :course="course" :space="space" :controller="conversationController" :idle="idle" />
            <div v-if="canShare(space)" class="share">
              <button v-if="!draftFor(space).open" :id="triggerId(`write:${space.id}`)" type="button" class="btn secondary" :disabled="!space.sample && !idle" :aria-label="`Write a check-in for ${space.name}`" @click="openDraft(space)">Write a check-in</button>
              <form v-else class="checkin" novalidate @submit.prevent="review(space)">
                <h5>What would you like {{ otherName(space) }} to see?</h5>
                <fieldset :disabled="draftFor(space).reviewing || (!space.sample && !idle)">
                  <div class="field"><label :for="`ci-p-${space.id}`">What I practised</label><textarea :id="`ci-p-${space.id}`" v-model="draftFor(space).practised" rows="2" :maxlength="CHECKIN_LIMIT" :aria-invalid="!!draftFor(space).errors.practised" :aria-describedby="`ci-p-count-${space.id}`"></textarea><p :id="`ci-p-count-${space.id}`" class="small">{{ remaining(draftFor(space).practised) }} characters left<span v-if="draftFor(space).errors.practised" class="field-error"> · {{ draftFor(space).errors.practised }}</span></p></div>
                  <div class="field"><label :for="`ci-n-${space.id}`">My next step</label><textarea :id="`ci-n-${space.id}`" v-model="draftFor(space).nextStep" rows="2" :maxlength="CHECKIN_LIMIT" :aria-invalid="!!draftFor(space).errors.nextStep" :aria-describedby="`ci-n-count-${space.id}`"></textarea><p :id="`ci-n-count-${space.id}`" class="small">{{ remaining(draftFor(space).nextStep) }} characters left<span v-if="draftFor(space).errors.nextStep" class="field-error"> · {{ draftFor(space).errors.nextStep }}</span></p></div>
                  <div class="field"><label :for="`ci-h-${space.id}`">Help I would like (optional)</label><textarea :id="`ci-h-${space.id}`" v-model="draftFor(space).helpWanted" rows="2" :maxlength="CHECKIN_LIMIT" :aria-describedby="`ci-h-count-${space.id}`"></textarea><p :id="`ci-h-count-${space.id}`" class="small">{{ remaining(draftFor(space).helpWanted) }} characters left<span v-if="draftFor(space).errors.helpWanted" class="field-error"> · {{ draftFor(space).errors.helpWanted }}</span></p></div>
                </fieldset>
                <div v-if="draftFor(space).reviewing" class="review" role="group" :aria-labelledby="`review-${space.id}`">
                  <h6 :id="`review-${space.id}`" tabindex="-1">This is exactly what {{ otherName(space) }} will see</h6>
                  <dl><template v-for="(value, key) in projection(space)" :key="key"><dt>{{ key === 'practised' ? 'Practised' : key === 'nextStep' ? 'Next step' : 'Help wanted' }}</dt><dd>{{ value }}</dd></template></dl>
                  <p class="small">Nothing else is attached: no notes, answers, course history or interests. You can withdraw it later.</p>
                  <p v-if="space.sample" class="small">This is example data, so nothing is shared and there is no Share button.</p>
                </div>
                <div class="actions">
                  <button v-if="!draftFor(space).reviewing" type="submit" class="btn" :disabled="!space.sample && !idle">Review before sharing</button>
                  <template v-else>
                    <button v-if="!space.sample" type="button" class="btn" :disabled="!idle" @click="share(space)">{{ s.busy === 'command' ? 'Sharing…' : `Share with ${otherName(space)}` }}</button>
                    <button type="button" class="btn secondary" :disabled="!space.sample && !idle" @click="editDraft(space)">Edit</button>
                  </template>
                  <button type="button" class="btn ghost" :disabled="!space.sample && !idle" @click="cancelDraft(space)">Cancel</button>
                </div>
              </form>
            </div>

            <div v-if="!space.sample" class="controls">
              <button v-if="partnerOf(space)" type="button" class="btn ghost" :disabled="!idle" :aria-label="`${space.muted ? 'Show' : 'Hide'} the feed for ${space.name}`" @click="partners.setMuted(space, !space.muted)">{{ space.muted ? 'Show feed' : 'Hide feed' }}</button>
              <template v-if="isOwner(space)">
              <button v-if="confirming !== confirmKey(space, 'close', '') && !historyFull(space)" :id="triggerId(confirmKey(space, 'close', ''))" type="button" class="btn ghost" :disabled="!idle" :aria-label="`Close ${space.name}`" @click="proceed(space, 'close', '')">Close pair</button>
              </template>
              <template v-else>
                <button v-if="confirming !== confirmKey(space, 'leave', '')" :id="triggerId(confirmKey(space, 'leave', ''))" type="button" class="btn ghost" :disabled="!idle" :aria-label="`Leave ${space.name}`" @click="proceed(space, 'leave', '')">Leave</button>
                <button v-if="confirming !== confirmKey(space, 'block', '')" :id="triggerId(confirmKey(space, 'block', ''))" type="button" class="btn ghost" :disabled="!idle" :aria-label="`Leave ${space.name} and block ${space.ownerName}`" @click="proceed(space, 'block', '')">Leave and block</button>
              </template>
            </div>
            <p v-if="!space.sample && partnerOf(space)" class="small">Hiding the feed affects only you; your partner is not told. {{ isOwner(space) ? 'As the owner you close the pair rather than leave it.' : '' }}</p>
            <template v-for="action in confirmActions" :key="action">
              <div v-if="confirming === confirmKey(space, action, '')" :id="confirmId(confirmKey(space, action, ''))" class="confirm" role="group" :aria-label="`Confirm: ${action}`">
                <p>{{ consequences[action](space) }}</p>
                <div class="actions"><button type="button" class="btn secondary" :disabled="!idle" @click="proceed(space, action, '')">{{ action === 'close' ? 'Yes, close it' : action === 'block' ? 'Yes, leave and block' : 'Yes, leave' }}</button><button type="button" class="btn ghost" @click="cancelConfirm(space, action)">Cancel</button></div>
              </div>
            </template>
          </template>
        </article>
      </section>
      <p v-else-if="s.phase === 'ready' && !incoming.length && s.complete" class="note">You are not in any pairs yet. Start one with the button above, or wait for an invitation.</p>
    </template>
  </section>
</template>

<style scoped>
/* One static card; rows inside are divided by lines, never nested boxes. */
.partners{min-width:0;padding:var(--s-5);border-radius:var(--r-lg);background:var(--surface);box-shadow:inset 0 0 0 1px var(--line);scroll-margin-top:var(--s-4)}
.heading{margin-bottom:var(--s-4)}.heading__title{display:flex;flex-wrap:wrap;align-items:center;gap:var(--s-2) var(--s-3);margin-bottom:var(--s-1)}.heading h2{margin:0;font-size:var(--t-h3)}.heading p{margin:0;color:var(--ink-2);font-size:var(--t-small)}
.example-chip{display:inline-flex;align-items:center;gap:6px;min-height:24px;padding:2px 10px;border-radius:var(--r-pill);background:var(--sunken);color:var(--ink-2);font-size:var(--t-label);font-weight:600}.example-chip::before{content:"";width:8px;height:8px;border-radius:50%;background:currentColor}
.lede,.note{max-width:40rem;margin:0 0 var(--s-4);color:var(--ink-2);font-size:var(--t-small);line-height:1.55}.small{color:var(--ink-2);font-size:var(--t-small);line-height:1.5}
.alert,.pin,.warn{margin:0 0 var(--s-4);padding:var(--s-3) var(--s-4);border-radius:var(--r-md);overflow-wrap:anywhere}.alert{background:var(--danger-tint);color:var(--danger-ink)}.pin{background:var(--sun-tint);box-shadow:inset 0 0 0 1px var(--sun-edge)}.warn{background:var(--sun-tint);color:var(--sun-ink);font-size:var(--t-small)}.alert p,.pin p{margin:0 0 var(--s-3);font-size:var(--t-small);line-height:1.5}.pin h3{margin:0 0 var(--s-2);font-size:1rem}.pin h3:focus,.pair h4:focus{outline:3px solid var(--focus)}.confirm{margin-top:var(--s-3);padding:var(--s-3) var(--s-4);border-radius:var(--r-md);background:var(--sun-tint);box-shadow:inset 0 0 0 1px var(--sun-edge)}.confirm p{margin:0 0 var(--s-3);font-size:var(--t-small);line-height:1.5}
.notice{margin:0 0 var(--s-4);padding:var(--s-3) var(--s-4);border-radius:var(--r-md);font-size:var(--t-small);line-height:1.5;overflow-wrap:anywhere}.notice.status{background:var(--sunken);color:var(--ink-2)}.notice.success{background:var(--success-tint);color:var(--success-ink)}.notice.warning{background:var(--sun-tint);color:var(--sun-ink)}.notice.error{background:var(--danger-tint);color:var(--danger-ink)}.notice:focus{outline:3px solid var(--focus)}
.block{margin-top:var(--s-5);padding-top:var(--s-5);border-top:1px solid var(--line)}.block>h3{margin:0 0 var(--s-2);font-size:1.0625rem}.pair{min-width:0;padding:var(--s-4) 0;overflow-wrap:anywhere}.pair+.pair{border-top:1px solid var(--line)}.pair header{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:var(--s-2);margin-bottom:var(--s-2)}.pair h4{margin:0;font:800 1.0625rem/1.3 var(--font-display)}.pair p{margin:0 0 var(--s-3)}
.field{min-width:0;margin-bottom:var(--s-3)}.field label{display:block;margin-bottom:var(--s-2);font-size:var(--t-small);font-weight:600;cursor:default}.field input,.field textarea{width:100%;min-height:52px}.field textarea{padding:var(--s-3) var(--s-4);border:0;border-radius:var(--r-md);background:var(--surface);box-shadow:inset 0 0 0 1.5px var(--line-strong);resize:vertical;font:inherit}.field textarea:focus{box-shadow:inset 0 0 0 2px var(--forest)}.field-error{color:var(--danger-ink);font-weight:600}p.field-error{margin:var(--s-2) 0 0;font-size:var(--t-label)}
.start-row{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:var(--s-3)}.start-row p{margin:0;flex:1 1 220px}.ended{margin:0 0 var(--s-3);padding:var(--s-3) var(--s-4);border-radius:var(--r-md);background:var(--info-tint);color:var(--info-ink)}.ended p{margin:0 0 var(--s-3);font-size:var(--t-small);line-height:1.5}.live{min-width:0}
.new,.inline{display:grid;gap:var(--s-1);max-width:520px}.inline{align-items:end}.actions,.controls{display:flex;flex-wrap:wrap;gap:var(--s-3);margin-top:var(--s-2)}.controls{margin-top:var(--s-4)}.actions .btn,.controls .btn,.inline .btn{min-height:44px}.btn.small{min-height:44px}
.feed{display:grid;margin:0 0 var(--s-3);padding:0;list-style:none}.feed li{padding:var(--s-3) 0;border-top:1px solid var(--line)}.who{margin:0 0 var(--s-2)}dl{display:grid;gap:2px;margin:0 0 var(--s-2)}dt{color:var(--ink-3);font-size:var(--t-label);font-weight:600}dd{margin:0 0 var(--s-2);font-size:var(--t-small);line-height:1.5}
.share{margin-top:var(--s-3)}.checkin{padding:var(--s-4) 0 0;border-top:1px solid var(--line)}.checkin h5{margin:0 0 var(--s-3);font:800 1rem/1.3 var(--font-display)}fieldset{min-width:0;margin:0;padding:0;border:0}.review{margin:0 0 var(--s-3);padding:var(--s-3) var(--s-4);border-radius:var(--r-md);background:var(--sunken)}.review h6{margin:0 0 var(--s-2);font-size:var(--t-small)}
@media(max-width:700px){.partners{padding:var(--s-4)}.actions .btn,.controls .btn,.inline .btn{flex:1 1 100%}}
</style>
