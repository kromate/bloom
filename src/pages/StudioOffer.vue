<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import MarketplaceRebind from '../components/MarketplaceRebind.vue'
import { bloom } from '../store.js'
import { AI_OPTIONS, EXAMPLE_MONEY, PAYLOAD_LIMIT, RIGHTS_OPTIONS, SUPPORTED_CURRENCIES, bpsLabel, buildCoursePayload, byteLength, currencyExponent, currentScope, findPrice, formatMoney, isCatalogDerivedPayload, isIgnorable, kindLabel, loadSeller, loadStatus, marketplaceAvailable, mcall, minorToInput, parseMinor, priceFit, priceLabel, providerName, sellerGate, sortPrices, statusWords, useMarketplaceLife, validateOfferSummary, validateRevision, writeCall, type Currency, type MarketplaceStatus, type OfferKind, type OfferPricing, type OfferRevision, type OfferSummary, type Price, type Seller } from '../marketplace.js'
import { isRecord, type UnknownRecord } from '../domain.js'
import { readableError } from '../runtime.js'

const route = useRoute(); const router = useRouter()
const offerId = computed(() => typeof route.params.offerId === 'string' ? route.params.offerId : '')
const available = marketplaceAvailable()
type Phase = 'loading' | 'error' | 'ready'
type RightsChoice = keyof typeof RIGHTS_OPTIONS
type AiChoice = keyof typeof AI_OPTIONS
interface PriceInput { on: boolean; text: string }
interface OfferForm { kind: OfferKind; title: string; summary: string; pricing: OfferPricing; priced: Record<Currency, PriceInput>; duration: string; courseId: string; rights: RightsChoice | ''; ai: AiChoice | ''; linkIds: string[]; agenda: string; joining: string }
const phase = ref<Phase>('loading'); const loadError = ref(''); const status = ref<MarketplaceStatus | null>(null); const seller = ref<Seller | null>(null); const offer = ref<OfferSummary | null>(null); const revision = ref<OfferRevision | null>(null)
const busy = ref(''); const error = ref(''); const note = ref(route.query.saved ? 'Draft saved.' : ''); const stale = ref(false); const ack = ref(false)
const life = useMarketplaceLife(() => { busy.value = ''; phase.value = 'error'; loadError.value = 'Your workspace changed. Reopen Teach & earn.' })

const form = reactive<OfferForm>({ kind: route.query.kind === 'appointment' ? 'appointment' : 'digital-content', title: '', summary: '', pricing: 'free', priced: { NGN: { on: false, text: '' }, USD: { on: false, text: '' } }, duration: '', courseId: bloom.getCourse(String(route.query.course || ''))?.id || '', rights: '', ai: '', linkIds: [], agenda: '', joining: '' })
// A new offer from a saved course starts from its title and goal; both stay editable and nothing else is copied into the listing.
const starter = bloom.getCourse(String(route.query.course || ''))
if (starter && !offerId.value) { form.title = starter.title.slice(0, 120); form.summary = (starter.goal || '').slice(0, 500) }
const gate = computed(() => available ? sellerGate(status.value, seller.value) : { canSave: false, canSubmit: false, free: true, appointment: true, paid: true })
// Currencies, fee and price limits (returned max and per-currency minimum) come only from verified live config (null = unverified,
// so paid editing fails closed). Example mode uses clearly labelled fictional values instead and never looks like live config.
const money = computed(() => available ? status.value?.config?.money || null : EXAMPLE_MONEY)
const moneyCurrencies = computed(() => money.value?.currencies || [])
const appointment = computed(() => form.kind === 'appointment')
const course = computed(() => form.courseId ? bloom.getCourse(form.courseId) : null)
const courses = computed(() => bloom.courses.value)
// A copy of a built-in Library course cannot be sold until a rights decision is made. Free listing is unaffected.
// The hold follows the content: a selected local course's `catalog` details, or the Library marker inside the saved protected payload
// (so it survives a redirect, reload and "Keep the content saved in this offer"). `catalogOrigin` is declared below, beside `payload`.
const CATALOG_PAID_NOTE = 'This course is a copy of a Bloom Library course. Selling it is on hold while its rights are decided, so it can only be listed for free for now.'
const links = computed(() => (course.value?.sources || []).filter(source => source.kind === 'reference-link' && !source.excerpt && /^https:\/\//i.test(source.url)))
const locked = computed(() => available && (revision.value?.status === 'submitted' || !gate.value.canSave))

const canon = (value: unknown): unknown => Array.isArray(value) ? value.map(canon) : isRecord(value) ? Object.fromEntries(Object.keys(value).sort().map(key => [key, canon(value[key])])) : value
const built = computed(() => !appointment.value && course.value ? buildCoursePayload(course.value, { ...(form.rights ? { rights: form.rights } : {}), ...(form.ai ? { ai: form.ai } : {}), linkIds: form.linkIds }) : null)
const keptPayload = computed(() => !appointment.value && !course.value && revision.value ? revision.value.protectedPayload : null)
const payload = computed(() => appointment.value ? { version: 1, data: { format: 'bloom-mentoring', schemaVersion: 1, agenda: form.agenda.trim(), joining: form.joining.trim() } } : (built.value?.payload || keptPayload.value))
const catalogOrigin = computed(() => !appointment.value && (Boolean(course.value?.catalog) || isCatalogDerivedPayload(payload.value)))
// Each currency is entered, validated and sent independently with its own exponent, its own returned minimum and the returned max.
const rowError = (code: Currency, row: PriceInput, minor: number | null): string => {
  if (!row.on) return ''
  if (!row.text.trim()) return 'Enter a price.'
  if (minor === null) return `Use an amount with at most ${currencyExponent(code)} decimal places, up to ${formatMoney(money.value?.priceMinorMax ?? 0, code)}.`
  const fit = priceFit(money.value, code, minor)
  if (fit === 'malformed') return 'Enter a price greater than zero.'
  if (fit === 'below') return `The minimum price in ${code} is ${formatMoney(money.value?.minimumMinor[code] ?? 1, code)}.`
  return fit === 'ok' ? '' : `Use an amount up to ${formatMoney(money.value?.priceMinorMax ?? 0, code)}.`
}
const priceRows = computed(() => moneyCurrencies.value.map(code => {
  const row = form.priced[code]; const minor = row.on ? parseMinor(row.text, code, money.value?.priceMinorMax ?? 0) : null; const error = rowError(code, row, minor)
  return { code, on: row.on, minor, error, shown: row.text.trim() ? error : '' }
}))
// A saved price in a currency the marketplace no longer accepts. It is shown ticked so it can be removed; it is never sent,
// previewed or saved, and saving waits until it is unticked. Other prices are kept.
const hiddenPrices = computed(() => SUPPORTED_CURRENCIES.filter(code => form.priced[code].on && !moneyCurrencies.value.includes(code)))
const enabledPrices = computed<Price[]>(() => sortPrices(priceRows.value.flatMap(row => row.on && !row.error && row.minor !== null ? [{ currency: row.code, priceMinor: row.minor }] : [])))
const pricesValid = computed(() => form.pricing === 'free' || (Boolean(money.value) && priceRows.value.some(row => row.on) && priceRows.value.every(row => !row.error) && !hiddenPrices.value.length))
const body = computed(() => payload.value && pricesValid.value ? { title: form.title.trim(), summary: form.summary.trim(), pricing: form.pricing, prices: form.pricing === 'free' ? [] : enabledPrices.value, protectedPayload: payload.value } : null)
// Nominal marketplace allocation per priced currency from the returned fee. A preview only: settlement differences can still arise later.
const split = computed(() => {
  const config = money.value
  return form.pricing === 'paid' && config ? enabledPrices.value.map(price => { const share = Math.floor(price.priceMinor * config.platformFeeBps / 10000); return { currency: price.currency, price: price.priceMinor, share, creator: price.priceMinor - share } }) : []
})
const input = computed(() => {
  if (!body.value) return null
  if (!offerId.value) return { kind: form.kind, ...(appointment.value ? { durationMinutes: Number(form.duration) } : {}), ...body.value }
  return offer.value ? { offerId: offerId.value, expectedRevision: offer.value.latestRevision, ...body.value } : null
})
const savedKey = computed(() => revision.value ? JSON.stringify(canon({ title: revision.value.title, summary: revision.value.summary, pricing: revision.value.pricing, prices: revision.value.prices, protectedPayload: revision.value.protectedPayload })) : '')
const dirty = computed(() => !revision.value || !body.value || JSON.stringify(canon(body.value)) !== savedKey.value)

const problems = computed(() => {
  const list: string[] = []
  if (available && status.value?.state !== 'ready') list.push('The marketplace is not open yet.')
  else if (available && !gate.value.canSave) list.push('Your creator profile must exist and not be restricted.')
  if (!form.title.trim()) list.push('Add a title.')
  if (!form.summary.trim()) list.push('Add a short summary.')
  if (appointment.value) { const minutes = Number(form.duration); if (!offerId.value && !(Number.isInteger(minutes) && minutes >= 5 && minutes <= 480)) list.push('Session length must be 5–480 minutes.'); if (!gate.value.appointment) list.push('Mentoring sessions are not enabled yet.') }
  else { if (!payload.value) list.push('Choose the course to teach.'); list.push(...(built.value?.problems || [])); if (form.pricing === 'free' && !gate.value.free) list.push('Free courses are not enabled yet.') }
  if (form.pricing === 'paid') {
    if (!appointment.value && catalogOrigin.value) list.push(CATALOG_PAID_NOTE)
    if (available && !gate.value.paid) list.push('Paid offers are not enabled for you yet.')
    if (!money.value) list.push('Paid pricing is unavailable because Bloom could not verify the marketplace’s currencies, fee and price limits.')
    else {
      if (!priceRows.value.some(row => row.on)) list.push('Choose at least one currency to sell in.')
      for (const row of priceRows.value) if (row.error) list.push(`${row.code}: ${row.error}`)
      if (hiddenPrices.value.length) list.push(`The marketplace no longer accepts ${hiddenPrices.value.join(' and ')} prices. Untick ${hiddenPrices.value.length > 1 ? 'them' : 'it'} to remove ${hiddenPrices.value.length > 1 ? 'them' : 'it'}; your other prices are kept.`)
    }
  }
  return list
})
const canSave = computed(() => available && !busy.value && !locked.value && !problems.value.length && Boolean(input.value) && dirty.value)
const canSubmit = computed(() => available && !busy.value && revision.value?.status === 'draft' && !dirty.value && gate.value.canSubmit && !problems.value.length && (appointment.value || ack.value))
const liveRevision = computed(() => offer.value?.latestStatus === 'submitted' ? offer.value.latestRevision : offer.value?.publishedRevision)

const rightsChoice = (value: unknown): RightsChoice | '' => value === 'original' || value === 'licensed' ? value : ''
const aiChoice = (value: unknown): AiChoice | '' => value === 'none' || value === 'assisted' || value === 'generated' ? value : ''
function hydrate(rev: OfferRevision): void {
  const data = isRecord(rev.protectedPayload.data) ? rev.protectedPayload.data : {}
  const disclosure = isRecord(data.disclosures) ? data.disclosures : {}
  const priced: Record<Currency, PriceInput> = { NGN: { on: false, text: '' }, USD: { on: false, text: '' } }
  for (const code of SUPPORTED_CURRENCIES) { const hit = findPrice(rev, code); priced[code] = { on: Boolean(hit), text: hit ? minorToInput(hit.priceMinor, code) : '' } }
  Object.assign(form, { kind: rev.kind, title: rev.title, summary: rev.summary, pricing: rev.pricing, priced, duration: rev.durationMinutes ? String(rev.durationMinutes) : '', rights: rightsChoice(disclosure.rights), ai: aiChoice(disclosure.aiAssistance), agenda: typeof data.agenda === 'string' ? data.agenda : '', joining: typeof data.joining === 'string' ? data.joining : '' })
}
function apply(result: unknown): OfferSummary {
  const record = isRecord(result) ? result : {}
  const nextOffer = validateOfferSummary(record.offer); const nextRevision = nextOffer && validateRevision(record.revision, nextOffer.offerId)
  if (!nextOffer || !nextRevision) throw new Error('Bloom could not read the saved offer. Reload to check it.')
  offer.value = nextOffer; revision.value = nextRevision; ack.value = false
  return nextOffer
}
async function load() {
  if (!available) { phase.value = 'ready'; return }
  phase.value = 'loading'; loadError.value = ''
  try {
    const scope = currentScope(); const signal = life.renew()
    status.value = await loadStatus({ scope, signal, force: true })
    if (status.value.state === 'ready') seller.value = (await loadSeller({ scope, signal })).seller
    if (offerId.value && status.value.state === 'ready') {
      const result = await mcall('offer-preview', { offerId: offerId.value }, { scope, signal })
      apply(result)
      if (revision.value) hydrate(revision.value)
      form.linkIds = []
    }
    phase.value = 'ready'
  } catch (cause) { if (!isIgnorable(cause)) { phase.value = 'error'; loadError.value = readableError(cause); if (isRecord(cause) && cause.code === 'SELLER_BINDING_STALE') stale.value = true } }
}
async function act(name: string, work: () => Promise<void>): Promise<void> {
  if (busy.value) return
  busy.value = name; error.value = ''; note.value = ''
  try { await work() } catch (cause) { if (!isIgnorable(cause)) { error.value = readableError(cause); if (isRecord(cause) && cause.code === 'SELLER_BINDING_STALE') stale.value = true } } finally { busy.value = '' }
}
const save = () => act('save', async () => {
  const request = input.value
  if (!request) return
  const result = await writeCall('offer-save', request, { scope: currentScope(), slot: `offer-save:${offerId.value || 'new'}`, signal: life.signal(), timeoutMs: 20000 })
  const wasNew = !offerId.value; const saved = apply(result)
  if (wasNew) router.replace({ path: `/studio/offers/${encodeURIComponent(saved.offerId)}`, query: { saved: '1' } })
  else note.value = revision.value?.status === 'draft' ? 'Draft saved.' : 'Saved.'
})
const submit = () => act('submit', async () => {
  const current = revision.value
  if (!current) return
  apply(await writeCall('offer-submit', { offerId: offerId.value, revision: current.revision }, { scope: currentScope(), slot: `offer-submit:${offerId.value}:${current.revision}`, signal: life.signal() }))
  note.value = 'Submitted for review. It cannot be edited until it is reviewed or withdrawn.'
})
const withdraw = () => act('withdraw', async () => {
  const target = liveRevision.value
  if (!target) return
  apply(await writeCall('offer-withdraw', { offerId: offerId.value, revision: target }, { scope: currentScope(), slot: `offer-withdraw:${offerId.value}:${target}`, signal: life.signal() }))
  note.value = 'Withdrawn. It is no longer listed; anyone who already bought it keeps access.'
})
const onRebound = (value: Seller) => { seller.value = value; stale.value = false; load() }
const publicPrice = computed(() => form.pricing === 'free' ? 'Free' : (pricesValid.value ? priceLabel({ pricing: 'paid', prices: enabledPrices.value }) : '—'))
const prettyPayload = computed(() => payload.value ? JSON.stringify(payload.value, null, 2) : '')
const payloadCounts = computed(() => {
  const data = isRecord(payload.value) && isRecord(payload.value.data) ? payload.value.data : {}
  const sharedCourse = isRecord(data.course) ? data.course : {}
  return { lessons: Array.isArray(sharedCourse.lessons) ? sharedCourse.lessons.length : 0, links: Array.isArray(data.links) ? data.links.length : 0 }
})
const disclosures = computed(() => {
  const data = isRecord(payload.value) && isRecord(payload.value.data) ? payload.value.data : null
  const disclosure = data && isRecord(data.disclosures) ? data.disclosures : null
  const rights = rightsChoice(disclosure?.rights); const ai = aiChoice(disclosure?.aiAssistance)
  return rights && ai ? { rights: RIGHTS_OPTIONS[rights], ai: AI_OPTIONS[ai] } : null
})
onMounted(load)
</script>

<template>
  <section class="mk-stack">
    <RouterLink class="mk-link" to="/studio?tab=offers">← Teach &amp; earn</RouterLink>
    <header><p class="eyebrow">{{ offerId ? 'Your offer' : 'New offer' }}</p><h1>{{ offerId ? (revision?.title || 'Offer') : (appointment ? 'A mentoring session' : 'Teach a course') }}</h1>
      <p v-if="offer && revision" class="mk-meta"><span class="mk-chip" :class="{ good: revision.status === 'published', wait: revision.status === 'submitted', bad: revision.status === 'rejected' }">{{ statusWords[revision.status] }} · version {{ revision.revision }}</span><span>{{ kindLabel(offer.kind) }}</span></p></header>

    <p v-if="!available" class="mk-box wait" role="status"><strong>Example draft review. This is not marketplace data.</strong>You can shape a listing and see its preview here. Nothing is saved, submitted or shown to anyone.</p>
    <p v-if="phase === 'loading'" class="mk-box" role="status">Opening your offer…</p>
    <div v-else-if="phase === 'error'" class="mk-box bad" role="alert"><strong>Could not open this offer.</strong>{{ loadError }} <button class="text-button" type="button" @click="load">Retry</button></div>
    <MarketplaceRebind v-if="stale && seller" :seller="seller" @done="onRebound" />

    <div v-if="phase === 'ready'" class="mk-split">
      <form class="mk-stack" @submit.prevent="save">
        <p v-if="revision?.status === 'rejected' && revision.rejectionReason" class="mk-box bad" role="status"><strong>Not approved</strong>{{ revision.rejectionReason }}</p>
        <p v-if="revision?.status === 'submitted'" class="mk-box wait" role="status"><strong>In review.</strong>Withdraw it to make changes.</p>
        <p v-else-if="revision && revision.status !== 'draft'" class="mk-note">Saving changes creates a new draft version. The current one stays as it is until you submit the new one.</p>

        <fieldset class="mk-fieldset mk-stack" :disabled="locked || Boolean(busy)">
          <legend>Listing</legend>
          <div v-if="!offerId" class="field"><label for="mk-kind">Type</label><select id="mk-kind" v-model="form.kind"><option value="digital-content">Course</option><option value="appointment">Mentoring session</option></select></div>
          <div class="field"><label for="mk-title">Title</label><input id="mk-title" v-model="form.title" maxlength="120" required></div>
          <div class="field"><label for="mk-summary">Summary</label><textarea id="mk-summary" v-model="form.summary" maxlength="500" rows="4" required aria-describedby="mk-summary-help" /><small id="mk-summary-help">Public. Say what learners will be able to do. {{ form.summary.length }}/500</small></div>
          <div v-if="appointment" class="field"><label for="mk-duration">Session length (minutes)</label><input id="mk-duration" v-model="form.duration" type="number" inputmode="numeric" min="5" max="480" step="1" required :disabled="Boolean(offerId)"><small v-if="offerId">Fixed once the session is created.</small></div>
        </fieldset>

        <fieldset class="mk-fieldset" :disabled="locked || Boolean(busy)">
          <legend>Price</legend>
          <p v-if="!appointment && catalogOrigin" class="mk-box wait" role="status"><strong>Free listing only.</strong>{{ CATALOG_PAID_NOTE }}</p>
          <label class="mk-choice"><input v-model="form.pricing" type="radio" value="free"><span>Free</span></label>
          <label class="mk-choice"><input v-model="form.pricing" type="radio" value="paid" :disabled="(available && !gate.paid && form.pricing !== 'paid') || (!appointment && catalogOrigin && form.pricing !== 'paid')"><span>Paid<small v-if="available && !gate.paid">Not enabled for you yet. It needs live payments and a linked settlement account.</small></span></label>
          <div v-if="form.pricing === 'paid'" class="mk-stack tight">
            <p v-if="!money" class="mk-box bad" role="alert"><strong>Paid pricing is unavailable.</strong>Bloom could not verify the marketplace’s currencies, fee and price limits, so prices cannot be edited or saved.</p>
            <template v-else>
              <p id="mk-price-help" class="mk-note">Enter an exact price for each currency you want to sell in. Bloom does not convert between currencies; learners pick one currency when they buy.</p>
              <div v-for="row in priceRows" :key="row.code" class="mk-price-row">
                <label class="mk-choice"><input v-model="form.priced[row.code].on" type="checkbox"><span>Sell in {{ row.code }}</span></label>
                <div class="field"><label :for="`mk-price-${row.code}`">Price in {{ row.code }}</label><input :id="`mk-price-${row.code}`" v-model="form.priced[row.code].text" inputmode="decimal" placeholder="0.00" :disabled="!row.on" :required="row.on" :aria-invalid="row.shown ? 'true' : undefined" :aria-describedby="`${row.shown ? `mk-price-err-${row.code}` : 'mk-price-help'} mk-price-limit-${row.code}`"><small :id="`mk-price-limit-${row.code}`">Minimum {{ formatMoney(money.minimumMinor[row.code] ?? 1, row.code) }} · maximum {{ formatMoney(money.priceMinorMax, row.code) }}</small><small v-if="row.shown" :id="`mk-price-err-${row.code}`" class="error">{{ row.shown }}</small></div>
              </div>
              <div v-for="code in hiddenPrices" :key="`gone-${code}`" class="mk-price-row">
                <label class="mk-choice"><input v-model="form.priced[code].on" type="checkbox" :aria-describedby="`mk-price-gone-${code}`"><span>Sell in {{ code }}<small>Saved price: {{ form.priced[code].text }} {{ code }}</small></span></label>
                <small :id="`mk-price-gone-${code}`" class="error">No longer accepted — untick to remove.</small>
              </div>
            </template>
          </div>
        </fieldset>

        <template v-if="!appointment">
          <fieldset class="mk-fieldset" :disabled="locked || Boolean(busy)">
            <legend>Course content</legend>
            <div class="field"><label for="mk-course">Course to teach</label><select id="mk-course" v-model="form.courseId" @change="form.linkIds = []"><option value="">{{ revision ? 'Keep the content saved in this offer' : 'Choose a course' }}</option><option v-for="item in courses" :key="item.id" :value="item.id">{{ item.title }}</option></select><small>Only teaching fields are copied. Your own course is not changed.</small></div>
            <fieldset v-if="links.length" class="mk-fieldset"><legend>Reference links to include (optional)</legend><label v-for="link in links" :key="link.id" class="mk-choice"><input v-model="form.linkIds" type="checkbox" :value="link.id"><span>{{ link.title }}<small>{{ link.url }}</small></span></label></fieldset>
          </fieldset>
          <fieldset class="mk-fieldset" :disabled="locked || Boolean(busy)" aria-describedby="mk-rights-help">
            <legend>Rights</legend><p id="mk-rights-help" class="mk-note">Required. Buyers see this after they get access.</p>
            <label v-for="(text, key) in RIGHTS_OPTIONS" :key="key" class="mk-choice"><input v-model="form.rights" type="radio" name="rights" :value="key"><span>{{ text }}</span></label>
          </fieldset>
          <fieldset class="mk-fieldset" :disabled="locked || Boolean(busy)">
            <legend>AI assistance</legend>
            <label v-for="(text, key) in AI_OPTIONS" :key="key" class="mk-choice"><input v-model="form.ai" type="radio" name="ai" :value="key"><span>{{ text }}</span></label>
          </fieldset>
        </template>
        <fieldset v-else class="mk-fieldset mk-stack" :disabled="locked || Boolean(busy)">
          <legend>After booking</legend>
          <div class="field"><label for="mk-agenda">What you’ll cover (optional)</label><textarea id="mk-agenda" v-model="form.agenda" maxlength="2000" rows="3" /></div>
          <div class="field"><label for="mk-joining">How to join (optional)</label><textarea id="mk-joining" v-model="form.joining" maxlength="1000" rows="3" aria-describedby="mk-join-help" /><small id="mk-join-help">Only people who book see this. Do not include passwords or personal details.</small></div>
        </fieldset>

        <ul v-if="problems.length && (dirty || !revision)" class="mk-note" aria-label="To fix before saving"><li v-for="item in problems" :key="item">{{ item }}</li></ul>
        <p v-if="error" class="mk-box bad" role="alert">{{ error }}</p>
        <p v-if="note" class="mk-box good" role="status">{{ note }}</p>
        <p v-if="!available" class="mk-note">Saving needs your live workspace.</p>
        <div class="mk-actions mk-section-actions">
          <button class="btn" type="submit" :disabled="!canSave">{{ busy === 'save' ? 'Saving…' : 'Save draft' }}</button>
          <button v-if="offerId && liveRevision && revision && offer" class="btn ghost" type="button" :disabled="Boolean(busy)" @click="withdraw">{{ busy === 'withdraw' ? 'Withdrawing…' : (offer.latestStatus === 'submitted' ? 'Withdraw from review' : 'Withdraw live version') }}</button>
        </div>
      </form>

      <aside class="mk-stack" aria-label="Preview">
        <section class="mk-panel mk-stack tight" aria-labelledby="mk-pub"><h2 id="mk-pub">What the public sees</h2>
          <p class="mk-meta"><span class="mk-chip">{{ appointment ? 'Mentoring session' : 'Course' }}</span><span v-if="appointment && form.duration">{{ form.duration }} min</span></p>
          <p><strong>{{ form.title || 'Your title' }}</strong></p><p>{{ form.summary || 'Your summary' }}</p><p class="mk-price">{{ publicPrice }}</p>
          <p class="mk-note">By {{ seller?.displayName || 'your public name' }}<template v-if="seller?.subjects?.length"> · {{ seller.subjects.join(', ') }}</template>. Your current profile text is shown, and the listing hides while your profile is not approved. Rights and AI statements are not part of the public listing.</p>
        </section>
        <section v-if="form.pricing === 'paid'" class="mk-panel mk-stack tight" aria-labelledby="mk-split-title"><h2 id="mk-split-title">Price breakdown</h2>
          <p v-if="!available && money" class="mk-box wait"><strong>Fictional example.</strong>The NGN and USD amounts, the {{ bpsLabel(money.platformFeeBps) }} share and the minimum and maximum prices shown are sample values. They are not live marketplace settings or real earnings.</p>
          <p v-if="!money" class="mk-box bad" role="alert">The marketplace fee could not be verified, so no breakdown is shown.</p>
          <template v-else>
            <p v-if="!split.length" class="mk-note">Enter a valid price to see the breakdown.</p>
            <section v-for="row in split" :key="row.currency" class="mk-earn" :aria-labelledby="`mk-split-${row.currency}`">
              <h3 :id="`mk-split-${row.currency}`">{{ row.currency }}</h3>
              <dl class="mk-dl mk-money"><dt>Learner pays</dt><dd><span class="mk-amount">{{ formatMoney(row.price, row.currency) }}</span></dd><dt>Bloom share ({{ bpsLabel(money.platformFeeBps) }})</dt><dd><span class="mk-amount">{{ formatMoney(row.share, row.currency) }}</span></dd><dt>Your share before unresolved settlement adjustments</dt><dd><strong class="mk-amount">{{ formatMoney(row.creator, row.currency) }}</strong></dd></dl>
            </section>
            <p class="mk-note">This is your contractual allocation of each sale, not cash you have received. Processing or settlement differences at {{ providerName(money.provider) }} can lead to a settlement attention state, so it is not a guaranteed payout. Amounts may differ slightly by rounding.</p>
          </template>
        </section>
        <section class="mk-panel mk-stack tight" aria-labelledby="mk-prot"><h2 id="mk-prot">What buyers get after access</h2>
          <template v-if="!appointment">
            <p v-if="!payload" class="mk-note">Choose a course to see exactly what is shared.</p>
            <template v-else>
              <dl class="mk-dl"><dt>Rights</dt><dd>{{ disclosures?.rights || 'Not chosen yet' }}</dd><dt>AI assistance</dt><dd>{{ disclosures?.ai || 'Not chosen yet' }}</dd><dt>Lessons</dt><dd>{{ payloadCounts.lessons }}</dd><dt>Reference links</dt><dd>{{ payloadCounts.links }}</dd><dt>Size</dt><dd :class="{ error: byteLength(payload) > PAYLOAD_LIMIT }">{{ byteLength(payload).toLocaleString() }} of {{ PAYLOAD_LIMIT.toLocaleString() }} bytes</dd></dl>
              <div v-if="built?.omissions.length"><strong>Left out</strong><ul class="mk-note"><li v-for="item in built.omissions" :key="item.label">{{ item.label }}: {{ item.count }}</li></ul></div>
              <p class="mk-note">Never included: account or workspace identifiers, practice history, private notes or captured-page excerpts.</p>
              <details><summary class="mk-link">Show the exact data</summary><pre class="mk-pre">{{ prettyPayload }}</pre></details>
            </template>
          </template>
          <p v-else class="mk-note">Only the agenda and joining notes above, shown to people who book.</p>
        </section>
        <section v-if="offerId && revision" class="mk-panel mk-stack tight" aria-labelledby="mk-sub"><h2 id="mk-sub">Submit for review</h2>
          <p v-if="revision.status !== 'draft'" class="mk-note">{{ revision.status === 'submitted' ? 'Waiting for the publisher.' : revision.status === 'published' ? 'This version is live. Edit to start a new draft.' : 'Edit this version to submit it again.' }}</p>
          <template v-else>
            <p class="mk-note">The publisher reviews it before it appears. Once submitted it cannot be edited unless you withdraw it.</p>
            <p v-if="dirty" class="mk-note" role="status">Save your changes first so the preview above is exactly what is submitted.</p>
            <label v-if="!appointment" class="mk-choice"><input v-model="ack" type="checkbox" :disabled="dirty"><span>I checked the preview. The rights and AI statements are true.</span></label>
            <p v-if="!gate.canSubmit" class="mk-note">Submitting opens once the publisher approves your profile.</p>
            <div class="mk-actions mk-section-actions"><button class="btn" type="button" :disabled="!canSubmit" @click="submit">{{ busy === 'submit' ? 'Submitting…' : 'Submit for review' }}</button></div>
          </template>
        </section>
      </aside>
    </div>
  </section>
</template>
