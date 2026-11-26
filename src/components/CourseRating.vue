<script setup lang="ts">
import { computed, getCurrentInstance, inject, nextTick, onBeforeUnmount, ref, shallowRef, watch } from 'vue'
import { RATINGS_BLOCKED_MESSAGE, RATINGS_SERVICE_KEY, TEXT_LIMIT, describeAggregateScope, normalizePlainText, ratings as defaultRatings, resolveRatingTarget, targetKey } from '../ratings.js'
import type { CatalogEntry, Course } from '../domain.js'
import type { PublicReview, RatingTarget, RatingView } from '../ratings.js'
import '../ratings.css'
// Full ratings surface: aggregate, the learner's own rating, anonymous reviews and reporting.
// Pass exactly one of: target (canonical), entry (Library catalog entry) or course (saved course).
const props = withDefaults(defineProps<{ target?: RatingTarget; entry?: CatalogEntry; course?: Course; title?: string }>(), { title: 'Ratings and reviews' })
const service = inject(RATINGS_SERVICE_KEY, defaultRatings)
const uid = `rt${getCurrentInstance()?.uid ?? 0}`
const resolved = computed(() => resolveRatingTarget({ target: props.target, entry: props.entry, course: props.course }))
const scope = computed(() => describeAggregateScope(resolved.value.target))
type RatingController = ReturnType<typeof defaultRatings.openRating>
const controller = shallowRef<RatingController | null>(null)
const view = shallowRef<Readonly<RatingView> | null>(null)
const unavailable = ref(false)
const root = ref<HTMLElement | null>(null); const ownHeading = ref<HTMLElement | null>(null); const reviewsHeading = ref<HTMLElement | null>(null); const writeBox = ref<HTMLElement | null>(null)
const removeButton = ref<HTMLButtonElement | null>(null); const confirmRemoveButton = ref<HTMLButtonElement | null>(null); const reportSent = ref<HTMLElement | null>(null)
const confirmingRemove = ref(false)
const reportButtons = new Map<string, HTMLButtonElement>()
let stop: (() => void) | null = null

function close() {
  if (stop) stop(); stop = null
  controller.value?.dispose(); controller.value = null
}
watch(() => (resolved.value.target ? targetKey(resolved.value.target) : ''), () => {
  close(); view.value = null; unavailable.value = false; confirmingRemove.value = false
  // While the feature gate is closed the panel is one truthful card: no controller, no request, no form.
  if (!service.isAvailable()) { unavailable.value = true; return }
  const target = resolved.value.target
  if (!target) return
  const next = service.openRating(target)
  controller.value = next
  stop = next.subscribe(snapshot => { view.value = snapshot })
}, { immediate: true })
onBeforeUnmount(close)

const c = (): RatingController => { if (!controller.value) throw new Error('The rating panel is not ready.'); return controller.value }
const stars = (score: number): string => '★'.repeat(score) + '☆'.repeat(5 - score)
const when = (value: string): string => { const date = new Date(value); return Number.isFinite(date.getTime()) ? date.toLocaleDateString() : '' }
const total = computed(() => view.value?.summary?.count || 0)
const percent = (count: number): number => (total.value ? Math.round((count / total.value) * 100) : 0)
const scoreOptions = [5, 4, 3, 2, 1] as const
const average = (value: number | null): string => value === null ? '—' : value.toFixed(1)
const report = computed(() => view.value?.report || null)
const reasonCheck = computed(() => normalizePlainText(view.value?.report?.reason, { max: TEXT_LIMIT, required: true, label: 'The reason' }))
const reportLocked = computed(() => ['sending', 'ambiguous'].includes(view.value?.report?.status || ''))
const isReporting = (review: PublicReview): boolean => view.value?.report?.reviewId === review.reviewId
const retryAfterConflict = computed(() => Boolean(view.value?.mine.fresh) && (view.value?.write?.kind === 'remove' ? view.value.canRemove : view.value?.canSave))
const setReportButton = (id: string, el: unknown): void => { if (el instanceof HTMLButtonElement) reportButtons.set(id, el); else reportButtons.delete(id) }

// Focus management: keyboard and screen-reader users never lose their place when a control is replaced.
const focusSoon = (find: () => HTMLElement | null | undefined): Promise<void> => nextTick(() => { const el = find(); if (el && root.value?.contains(el)) el.focus() })
function focusChoice() { void focusSoon(() => root.value?.querySelector<HTMLInputElement>('.rt-choice input:checked') || root.value?.querySelector<HTMLInputElement>('.rt-choice input')) }
function editOwn() { c().startEdit(); focusChoice() }
function cancelOwn() { c().cancelEdit(); void focusSoon(() => ownHeading.value) }
function askRemove() { confirmingRemove.value = true; void focusSoon(() => confirmRemoveButton.value) }
function keepRating() { confirmingRemove.value = false; void focusSoon(() => removeButton.value) }
function removeOwn() { confirmingRemove.value = false; c().remove() }
function reviewInput(event: Event) { if (event.currentTarget instanceof HTMLTextAreaElement) c().setReview(event.currentTarget.value) }
function reportInput(event: Event) { if (event.currentTarget instanceof HTMLTextAreaElement) c().setReportReason(event.currentTarget.value) }

watch(() => view.value?.write?.status, status => {
  if (status === 'saved') void focusSoon(() => ownHeading.value)
  else if (status && status !== 'saving') nextTick(() => { if (!root.value?.contains(document.activeElement) || document.activeElement === document.body) writeBox.value?.focus() })
})
watch(() => [view.value?.report?.reviewId || '', view.value?.report?.status || ''], ([id, status], [previous]) => {
  if (id && id !== previous) void focusSoon(() => root.value?.querySelector<HTMLTextAreaElement>('.rt-report textarea'))
  else if (!id && previous) void focusSoon(() => reportButtons.get(previous) || reviewsHeading.value)
  else if (status === 'sent') void focusSoon(() => reportSent.value)
})
</script>

<template>
  <section ref="root" class="rt-panel" :aria-labelledby="`${uid}-title`">
    <h2 :id="`${uid}-title`">{{ title }}</h2>

    <p v-if="unavailable" class="rt-note" role="status">Ratings and reviews are not available yet. Bloom has not sent or collected any rating.</p>
    <p v-else-if="!resolved.target" class="rt-note" role="status">{{ resolved.error }}</p>
    <div v-else-if="view?.status === 'blocked'" class="rt-message">
      <p class="notice" role="status">{{ view.error || RATINGS_BLOCKED_MESSAGE }}</p>
      <div class="rt-actions"><button class="btn secondary small" type="button" @click="c().reload()">Try again</button></div>
    </div>
    <div v-else-if="view?.status === 'error'" class="rt-message">
      <p class="error" role="alert">{{ view.error }}</p>
      <div class="rt-actions"><button class="btn secondary small" type="button" @click="c().reload()">Try again</button></div>
    </div>
    <p v-else-if="!view || view.status !== 'ready'" class="rt-note" role="status" aria-busy="true">Loading ratings…</p>

    <template v-else>
      <div class="rt-aggregate">
        <template v-if="view.summary">
          <p v-if="view.summary.count === 0" class="rt-headline"><strong>No ratings yet</strong><span v-if="scope.label" class="rt-note">{{ scope.label }}</span></p>
          <p v-else class="rt-headline">
            <span class="rt-average">{{ average(view.summary.average) }}</span><span class="sr-only"> out of 5 stars,</span>
            <span><span class="rt-stars" aria-hidden="true">★</span> {{ view.summary.count.toLocaleString() }} {{ view.summary.count === 1 ? 'rating' : 'ratings' }}<template v-if="scope.label"> {{ scope.label }}</template>
              · {{ view.summary.reviewCount.toLocaleString() }} written {{ view.summary.reviewCount === 1 ? 'review' : 'reviews' }}</span>
          </p>
          <ul v-if="view.summary.count > 0" class="rt-dist" aria-label="Ratings by score">
            <li v-for="n in scoreOptions" :key="n"><span>{{ n }} {{ n === 1 ? 'star' : 'stars' }}</span><span class="rt-bar" aria-hidden="true"><i :style="{ width: `${percent(view.summary.distribution[n])}%` }"></i></span><span>{{ view.summary.distribution[n] }}</span></li>
          </ul>
        </template>
        <p v-else class="rt-note" role="status">The summary could not load. <button class="rt-link" type="button" @click="c().refresh()">Try again</button></p>
        <p class="rt-note">{{ scope.note }}</p>
      </div>

      <section class="rt-block" :aria-labelledby="`${uid}-own`">
        <h3 :id="`${uid}-own`" ref="ownHeading" tabindex="-1">Your rating</h3>

        <div v-if="view.saved && view.mode === 'view'" class="rt-own">
          <p><span class="rt-stars" aria-hidden="true">{{ stars(view.saved.score) }}</span> <strong>{{ view.saved.score }} of 5 stars</strong> · saved {{ when(view.saved.updatedAt) }}</p>
          <p v-if="view.saved.review" class="rt-text">{{ view.saved.review }}</p>
          <p v-if="!view.saved.reviewVisible" class="rt-note">A moderator has hidden your review text. Editing your rating does not restore it.</p>
          <p v-if="!view.saved.ratingIncluded" class="rt-note">A moderator has excluded your score from the average.</p>
          <div v-if="!confirmingRemove" class="rt-actions">
            <button class="btn secondary small" type="button" :disabled="view.locked || view.waiting" @click="editOwn">Edit</button>
            <button ref="removeButton" class="btn ghost small" type="button" :disabled="!view.canRemove" @click="askRemove">Remove</button>
          </div>
          <div v-else class="rt-message" role="group" aria-label="Confirm removal">
            <p>Remove your rating{{ view.saved.review ? ' and review' : '' }}? You can rate this course again afterwards.</p>
            <div class="rt-actions">
              <button ref="confirmRemoveButton" class="btn small" type="button" @click="removeOwn">Yes, remove it</button>
              <button class="btn secondary small" type="button" @click="keepRating">Keep it</button>
            </div>
          </div>
        </div>

        <form v-else class="rt-form" novalidate @submit.prevent="c().save()">
          <fieldset class="rt-choices" :disabled="view.locked">
            <legend>{{ view.saved ? 'Change your rating' : 'Rate this course' }} from 1 to 5 stars</legend>
            <div class="rt-choice-row">
              <label v-for="n in 5" :key="n" class="rt-choice">
                <input type="radio" :name="`${uid}-score`" :value="n" :checked="view.draft.score === n" @change="c().setScore(n)">
                <span class="rt-face"><b>{{ n }}<span class="rt-check" aria-hidden="true"> ✓</span></b><small>{{ n === 1 ? 'star' : 'stars' }}</small></span>
              </label>
            </div>
          </fieldset>
          <div class="field">
            <label :for="`${uid}-review`">Written review (optional)</label>
            <textarea :id="`${uid}-review`" rows="4" autocomplete="off" :value="view.draft.review" :disabled="view.locked" :aria-invalid="Boolean(view.reviewCheck.error)" :aria-describedby="`${uid}-review-help ${uid}-review-count`" @input="reviewInput"></textarea>
            <small :id="`${uid}-review-help`">Plain text. Reviews are shown without your name.</small>
            <small :id="`${uid}-review-count`" class="rt-count" :class="{ over: Boolean(view.reviewCheck.error) }">{{ view.reviewCheck.length }} of {{ TEXT_LIMIT }} characters<template v-if="view.reviewCheck.error"> · {{ view.reviewCheck.error }}</template></small>
          </div>
          <p class="rt-note" :id="`${uid}-audience`">{{ scope.visibility }} {{ scope.note }}</p>
          <p v-if="!view.scoreOk" class="rt-note">Choose a score to save.</p>
          <div class="rt-actions">
            <button class="btn" type="submit" :aria-describedby="`${uid}-audience`" :disabled="!view.canSave">{{ view.write?.status === 'saving' ? 'Saving…' : view.saved ? 'Save changes' : 'Save rating' }}</button>
            <button v-if="view.saved" class="btn secondary" type="button" :disabled="view.locked" @click="cancelOwn">Cancel</button>
          </div>
        </form>

        <div v-if="view.write" ref="writeBox" class="rt-message" tabindex="-1">
          <p v-if="view.write.status === 'saving'" class="notice" role="status">{{ view.write.kind === 'remove' ? 'Removing your rating…' : 'Saving your rating…' }}</p>
          <p v-else-if="view.write.status === 'saved'" class="success" role="status">{{ view.write.message }}</p>
          <template v-else-if="view.write.status === 'ambiguous'">
            <p class="notice" role="alert">{{ view.write.message }}</p>
            <div class="rt-actions"><button class="btn small" type="button" @click="c().retry()">{{ view.write.kind === 'remove' ? 'Retry the same removal' : 'Retry the same save' }}</button></div>
          </template>
          <template v-else-if="view.write.status === 'conflict'">
            <p class="error" role="alert">{{ view.write.message }}</p>
            <div v-if="view.mine.fresh" class="rt-saved-now">
              <p v-if="view.saved"><strong>Latest saved rating:</strong> {{ view.saved.score }} of 5 stars<template v-if="view.saved.review"> · “{{ view.saved.review }}”</template></p>
              <p v-else><strong>Latest saved rating:</strong> none. It was removed somewhere else.</p>
            </div>
            <p v-else class="rt-note" role="status">Checking the latest saved rating…</p>
            <div class="rt-actions">
              <button v-if="!view.mine.fresh" class="btn secondary small" type="button" @click="c().refresh()">Check again</button>
              <button class="btn small" type="button" :disabled="!retryAfterConflict" @click="c().retry()">{{ view.write.kind === 'remove' ? 'Remove it again' : 'Retry my draft on the latest version' }}</button>
            </div>
          </template>
          <p v-else class="error" role="alert">{{ view.write.message }}</p>
        </div>
        <p v-if="view.refreshError" class="error" role="alert">Bloom could not refresh the saved rating: {{ view.refreshError }} <button class="rt-link" type="button" @click="c().refresh()">Try again</button></p>
      </section>

      <section class="rt-block" :aria-labelledby="`${uid}-reviews`">
        <h3 :id="`${uid}-reviews`" ref="reviewsHeading" tabindex="-1">Reviews</h3>
        <p v-if="view.reviews.error" class="error" role="alert">{{ view.reviews.error }} <button class="rt-link" type="button" @click="c().reloadReviews()">Try again</button></p>
        <p v-else-if="view.reviews.loaded && !view.reviews.items.length" class="rt-note">No written reviews to show yet. Reviews are anonymous.</p>
        <ul v-if="view.reviews.items.length" class="rt-reviews">
          <li v-for="review in view.reviews.items" :key="review.reviewId" class="rt-review">
            <div class="rt-review-head">
              <strong><span class="rt-stars" aria-hidden="true">{{ stars(review.score) }}</span><span class="sr-only">{{ review.score }} out of 5 stars</span></strong>
              <span v-if="review.own" class="rt-tag">Your review</span>
              <time :datetime="review.updatedAt">{{ when(review.updatedAt) }}</time>
            </div>
            <p v-if="review.review" class="rt-text">{{ review.review }}</p>

            <template v-if="!review.own">
              <form v-if="isReporting(review) && report && report.status !== 'sent'" class="rt-report" novalidate @submit.prevent="c().submitReport()">
                <h4 tabindex="-1">Report this review</h4>
                <p class="rt-note">Your reason is stored for authorized moderation. Reporting does not hide the review or change the rating.</p>
                <div class="field">
                  <label :for="`${uid}-reason`">Reason for your report (required)</label>
                  <textarea :id="`${uid}-reason`" rows="3" autocomplete="off" aria-required="true" :value="report.reason" :disabled="reportLocked" :aria-describedby="`${uid}-reason-count`" @input="reportInput"></textarea>
                  <small :id="`${uid}-reason-count`" class="rt-count" :class="{ over: reasonCheck.length > TEXT_LIMIT }">{{ reasonCheck.length }} of {{ TEXT_LIMIT }} characters</small>
                </div>
                <p v-if="report.message" :class="report.status === 'ambiguous' ? 'notice' : 'error'" role="alert">{{ report.message }}</p>
                <div class="rt-actions">
                  <button class="btn small" type="submit" :disabled="report.status === 'sending' || (report.status !== 'ambiguous' && Boolean(reasonCheck.error))">{{ report.status === 'sending' ? 'Submitting…' : report.status === 'ambiguous' ? 'Retry the same report' : 'Submit report' }}</button>
                  <button class="btn secondary small" type="button" :disabled="report.status === 'sending'" @click="c().cancelReport()">Cancel</button>
                </div>
              </form>
              <div v-else-if="isReporting(review)" class="rt-report">
                <p ref="reportSent" class="success" role="status" tabindex="-1">Report recorded for moderation.</p>
                <div class="rt-actions"><button class="btn secondary small" type="button" @click="c().cancelReport()">Close</button></div>
              </div>
              <p v-else-if="review.reported" class="rt-note">You reported this review. Reporting does not hide it.</p>
              <div v-else><button :ref="el => setReportButton(review.reviewId, el)" class="rt-link" type="button" :disabled="Boolean(report)" :aria-label="`Report the ${review.score}-star review from ${when(review.updatedAt)}`" @click="c().startReport(review.reviewId)">Report this review</button></div>
            </template>
          </li>
        </ul>
        <div v-if="view.reviews.nextCursor" class="rt-actions"><button class="btn secondary small" type="button" :disabled="view.reviews.loading" @click="c().loadMore()">{{ view.reviews.loading ? 'Loading…' : 'Show more reviews' }}</button></div>
        <p class="sr-only" role="status">{{ view.reviews.loading ? 'Loading reviews' : '' }}</p>
      </section>
    </template>
  </section>
</template>
