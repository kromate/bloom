<script setup lang="ts">
import { computed, nextTick, onUnmounted, ref, watch } from 'vue'
import { bloom } from '../store.js'
import { appChat, credits, parseAgentJson, readableError } from '../runtime.js'
import { CATEGORY_LABELS, PLACEHOLDER_NONCE, REVIEW_LIMITS, SEVERITY_LABELS, buildReviewRequest, clearPending, contentSnapshot, coverageText, pendingIdentity, selectLessonIndexes, validateReview } from '../courseReview.js'
import { isRecord } from '../domain.js'
import type { Course } from '../domain.js'

const props = withDefaults(defineProps<{ course: Course; draft?: boolean }>(), { draft: false })
const emit = defineEmits<{ edit: [payload: { lessonId: string | null }] }>()

type ReviewRequest = ReturnType<typeof buildReviewRequest>
type ReviewSeverity = keyof typeof SEVERITY_LABELS
type ReviewCategory = keyof typeof CATEGORY_LABELS
interface ReviewFinding { index: number; lessonId: string | null; severity: ReviewSeverity; category: ReviewCategory; reason: string; suggestion: string; sourceRefs: string[]; evidence: Array<{ sourceRef: string; quote: string }> }
interface ReviewResult { summary: string; findings: ReviewFinding[]; request: ReviewRequest; snapshot: string }
type CreditState = { remaining: number | null; canGenerate: boolean }
const severityOrder: ReviewSeverity[] = ['high', 'medium', 'low']

const uid = crypto.randomUUID().slice(0, 8)
const result = ref<ReviewResult | null>(null), error = ref(''), raw = ref(''), status = ref(''), busy = ref(false), creditState = ref<CreditState | null>(null), heading = ref<HTMLElement | null>(null)
let active: object | null = null, controller: AbortController | null = null

const live = computed(() => bloom.state.mode === 'live')
const currentSnapshot = computed(() => contentSnapshot(props.course))
const outdated = computed(() => result.value ? result.value.snapshot !== currentSnapshot.value : false)
const plannedCoverage = computed(() => {
  const total = props.course.lessons?.length || 0
  return total ? coverageText(selectLessonIndexes(total).map(index => index + 1), total) : 'Add a lesson to enable a review.'
})
const canRun = computed(() => live.value && !busy.value && Boolean(props.course.lessons?.length))
const balanceText = computed(() => { const credit = creditState.value; return credit && credit.remaining !== null && Number.isFinite(credit.remaining) ? `${credit.remaining} left in your AI allowance at last check` : '' })
const groups = computed(() => severityOrder.map(severity => ({ severity, items: (result.value?.findings || []).filter(finding => finding.severity === severity) })).filter(group => group.items.length))
const shortenedLines = computed(() => {
  const request = result.value?.request
  if (!request) return []
  const lines = []
  if (!request.lessonsShortened) lines.push('No lesson text was shortened.')
  else {
    lines.push('Some lesson text was shortened to fit the 12,000-character request:')
    request.courseCuts.forEach(field => lines.push(`Course ${field}`))
    request.lessonCuts.forEach(cut => lines.push(`Lesson ${cut.position}: ${cut.fields.join(', ')}`))
  }
  return lines
})

function whereLabel(finding: ReviewFinding): string {
  if (finding.lessonId === null) return 'Whole course'
  const lesson = result.value?.request.selected.find(item => item.id === finding.lessonId)
  return lesson ? `Lesson ${lesson.position}: ${lesson.title}` : 'Lesson'
}
function sourceTitle(sourceRef: string): string {
  return result.value?.request.excerpts.find(item => item.id === sourceRef)?.title || 'Supplied excerpt'
}
function edit(finding: ReviewFinding) {
  if (outdated.value) return
  emit('edit', { lessonId: finding.lessonId })
}

function stop() {
  controller?.abort()
  controller = null; active = null; busy.value = false
}

async function review() {
  if (busy.value || !live.value) return
  error.value = ''; raw.value = ''; status.value = ''
  const generation = bloom.state.generation, scopeKey = bloom.state.scopeKey
  const snapshot = contentSnapshot(props.course)
  let request: ReviewRequest
  let identity: ReturnType<typeof pendingIdentity>
  try {
    const probe = buildReviewRequest(props.course, PLACEHOLDER_NONCE)
    // Same exact prompt in the same workspace keeps its request identity; any change in content, scope or sample gets a new one.
    identity = pendingIdentity(`${generation}:${scopeKey}:${snapshot}:${probe.signature}`)
    request = buildReviewRequest(props.course, identity.nonce)
  } catch (cause) { error.value = readableError(cause); return }
  const token = {}
  active = token; controller = new AbortController(); busy.value = true
  const signal = controller.signal
  status.value = 'Checking your AI allowance…'
  const fence = () => {
    if (active !== token || signal.aborted || generation !== bloom.state.generation || scopeKey !== bloom.state.scopeKey) throw new Error('Your account changed, so Bloom stopped this review.')
    if (contentSnapshot(props.course) !== snapshot) throw new Error('The course changed, so Bloom stopped this review. Run it again for the current lessons.')
  }
  try {
    await bloom.confirmScope(generation, scopeKey, 'Your account changed. Reload Bloom before reviewing; nothing was sent.')
    fence()
    const balance = await credits()
    fence()
    if (!isRecord(balance)) throw new Error('Bloom could not check your AI allowance. Nothing was sent.')
    creditState.value = { remaining: typeof balance.remaining === 'number' ? balance.remaining : null, canGenerate: balance.canGenerate === true }
    if (balance.canGenerate !== true) throw new Error('Your Bloom AI allowance is used up for now. Nothing was sent, and your course is unchanged.')
    await bloom.confirmScope(generation, scopeKey, 'Your account changed. Reload Bloom before reviewing; nothing was sent.')
    fence()
    status.value = 'Reviewing the selected lessons…'
    const reply = await appChat(request.prompt, { clientRequestId: identity.clientRequestId, idempotencyKey: identity.idempotencyKey, signal })
    clearPending(identity)
    fence()
    const replyText = String(isRecord(reply) ? reply.response || '' : '')
    raw.value = replyText.slice(0, REVIEW_LIMITS.reply)
    if (replyText.length > REVIEW_LIMITS.reply) throw new Error('The AI review reply was longer than Bloom accepts, so it was not used.')
    let parsed
    try { parsed = parseAgentJson(reply) } catch { throw new Error('The AI review reply was not valid JSON, so it was not used.') }
    const checked = validateReview(parsed, request)
    result.value = { ...checked, request, snapshot }
    raw.value = ''
    status.value = checked.findings.length ? `Review ready with ${checked.findings.length} ${checked.findings.length === 1 ? 'finding' : 'findings'}.` : 'Review ready with no findings.'
    await nextTick()
    heading.value?.focus()
  } catch (cause) {
    if (active === token) { error.value = readableError(cause); status.value = '' }
  } finally {
    if (active === token) {
      try {
        const latest = await credits()
        if (active === token && isRecord(latest)) creditState.value = { remaining: typeof latest.remaining === 'number' ? latest.remaining : null, canGenerate: latest.canGenerate === true }
      } catch { /* balance refresh is best effort */ }
    }
    if (active === token) { active = null; controller = null; busy.value = false }
  }
}

// A different workspace invalidates any result, request and balance shown here.
watch(() => `${bloom.state.generation}:${bloom.state.scopeKey}`, () => {
  const wasBusy = busy.value
  stop()
  result.value = null; raw.value = ''; status.value = ''; creditState.value = null
  error.value = wasBusy ? 'Your account changed, so Bloom cancelled the review.' : ''
})
onUnmounted(stop)
</script>

<template>
  <section class="course-review" :aria-labelledby="`cr-title-${uid}`">
    <header class="cr-head">
      <span class="cr-badge">AI quality review</span>
      <h3 :id="`cr-title-${uid}`">Get an AI review of {{ draft ? 'this draft' : 'this course' }}</h3>
      <p class="cr-qualify">AI feedback, not a fact-check.</p>
      <p>An AI reads some of the lessons and says where they may be unclear, skip foundations, drift from your goal, or ask weak questions. Bloom never changes your course for you.</p>
    </header>
    <p class="cr-coverage">{{ plannedCoverage }}</p>
    <p v-if="!live" class="cr-connect">AI review needs you to be signed in. Example mode shows no review.</p>
    <p class="cr-credits">Review uses 1 of your AI allowance. Bloom checks what’s left first.</p>
    <div class="cr-actions">
      <button type="button" class="btn" :disabled="!canRun" @click="review">{{ busy ? 'Reviewing…' : 'Review this course' }}</button>
      <small v-if="balanceText" class="cr-balance">{{ balanceText }}</small>
    </div>
    <p class="cr-memory">Results stay on this screen only and are not saved. Run the review again after you change the course.</p>
    <p class="cr-status" :class="{ quiet: !status }" role="status" aria-live="polite">{{ status }}</p>
    <p class="cr-error" :class="{ quiet: !error }" role="alert">{{ error }}</p>
    <details v-if="raw" class="cr-tech"><summary>AI reply Bloom could not use</summary><pre>{{ raw }}</pre></details>

    <div v-if="result" class="cr-result" :class="{ outdated }">
      <h4 ref="heading" tabindex="-1">{{ outdated ? 'Earlier AI review (out of date)' : 'AI review result' }}</h4>
      <p v-if="outdated" class="cr-outdated">The course changed after this review, so it may not describe the course any more. Bloom has switched off its Edit details buttons. Run the review again for current notes.</p>
      <p class="cr-scope">{{ result.request.coverage }}<template v-if="result.request.partial"> This is not a review of the whole course.</template></p>
      <p class="cr-summary">{{ result.summary }}</p>
      <p v-if="!result.findings.length" class="cr-none">The AI listed no issues for the lessons it saw. That is not an approval, and it says nothing about lessons it did not see.</p>
      <details v-else class="cr-findings" :open="!outdated">
        <summary>{{ outdated ? `Earlier findings (${result.findings.length}) · out of date` : `Findings (${result.findings.length})` }}</summary>
        <section v-for="group in groups" :key="group.severity" class="cr-group" :class="`sev-${group.severity}`">
          <h5>{{ SEVERITY_LABELS[group.severity] }} · {{ group.items.length }}</h5>
          <ul>
            <li v-for="finding in group.items" :key="finding.index" class="cr-finding">
              <div class="cr-meta"><span class="cr-chip sev">{{ SEVERITY_LABELS[finding.severity] }}</span><span class="cr-chip">{{ CATEGORY_LABELS[finding.category] }}</span><span class="cr-where">{{ whereLabel(finding) }}</span></div>
              <p v-if="finding.category === 'source-consistency'" class="cr-note">The AI compared this lesson with the supplied excerpt. The quote match is under Source evidence.</p>
              <p><strong>Why:</strong> {{ finding.reason }}</p>
              <p><strong>Suggestion:</strong> {{ finding.suggestion }}</p>
              <details v-if="finding.sourceRefs.length" class="cr-evidence">
                <summary>Source evidence</summary>
                <ul v-if="finding.evidence.length"><li v-for="(item, evidenceIndex) in finding.evidence" :key="evidenceIndex"><q>{{ item.quote }}</q><small>Quote text found in “{{ sourceTitle(item.sourceRef) }}” as sent to the AI.</small></li></ul>
                <p v-else>Compared with: {{ finding.sourceRefs.map(sourceTitle).join(', ') }}. No quote given.</p>
              </details>
              <button type="button" class="cr-edit" :disabled="outdated" :aria-label="`Edit details: ${whereLabel(finding)}`" @click="edit(finding)">Edit details</button>
            </li>
          </ul>
        </section>
      </details>
      <details class="cr-tech">
        <summary>What Bloom reviewed</summary>
        <p>{{ result.request.coverage }}</p>
        <ul class="cr-lessons"><li v-for="item in result.request.selected" :key="item.id">Lesson {{ item.position }} of {{ result.request.total }} · {{ item.title }}</li></ul>
        <ul class="cr-lessons"><li v-for="(line, lineIndex) in shortenedLines" :key="lineIndex">{{ line }}</li></ul>
        <p v-if="result.request.unsuppliedCitations">{{ result.request.unsuppliedCitations }} {{ result.request.unsuppliedCitations === 1 ? 'citation points' : 'citations point' }} to reference links or material without an excerpt sent. Those cannot support a source finding.</p>
        <p v-if="!result.request.excerpts.length">No note or captured-page excerpt was sent, so the AI could not compare lessons with a source. Reference links are labels only; Bloom did not read them.</p>
        <div v-for="item in result.request.excerpts" :key="item.id" class="cr-excerpt">
          <strong>{{ item.title }}</strong>
          <small>{{ item.kind === 'captured-page' ? 'Captured page' : 'Your note' }} · {{ item.truncated ? `first ${item.text.length.toLocaleString()} of ${item.totalLength.toLocaleString()} characters sent` : `all ${item.totalLength.toLocaleString()} characters sent` }}</small>
          <pre>{{ item.text }}</pre>
        </div>
        <p v-if="result.request.excerpts.length">Quote match: Bloom checks mechanically that each quoted text appears in the excerpt it sent, after normalizing spacing and quote marks.</p>
        <p>Request size: {{ result.request.promptLength.toLocaleString() }} of {{ REVIEW_LIMITS.prompt.toLocaleString() }} characters.</p>
      </details>
    </div>
  </section>
</template>

<style scoped>
.course-review{min-width:0;margin-top:18px;padding:clamp(14px,3vw,20px);border:2px solid #b7a6ea;border-radius:18px;background:linear-gradient(180deg,#f4efff,#fff 180px);overflow-wrap:anywhere}
.cr-head h3{margin:8px 0 4px;font-size:1.1rem}.cr-head p{margin:0;color:var(--muted);font-size:.88rem}.cr-head .cr-qualify{margin-bottom:6px;color:#3b2a78;font-weight:800}
.cr-badge{display:inline-block;padding:4px 10px;border-radius:999px;background:var(--lilac);color:#3b2a78;font-size:.74rem;font-weight:850}
.cr-coverage{margin:12px 0 0;font-size:.85rem;font-weight:700}
.cr-connect{margin:10px 0 0;padding:9px 11px;border-radius:11px;background:var(--sky);font-size:.85rem}
.cr-credits{margin:14px 0 8px;font-size:.85rem;color:#3b2a78;font-weight:700}
.cr-actions{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px}.cr-actions .btn{min-height:44px;max-width:100%}.cr-balance{color:var(--muted)}
.cr-memory{margin:10px 0 0;color:var(--muted);font-size:.8rem}
.cr-status,.cr-error{margin:8px 0 0;font-size:.85rem}.cr-status{color:#275d3e;font-weight:700}.cr-error{padding:9px 11px;border-radius:11px;background:#ffe9e2;color:#842e2a}.cr-status.quiet,.cr-error.quiet{margin:0;padding:0;background:none}
.cr-result{margin-top:16px;padding-top:14px;border-top:1px solid #d6caf3}.cr-result.outdated{opacity:.92}
.cr-result h4{margin:0 0 8px;font-size:1.02rem}.cr-result h4:focus{outline:3px solid #7d68c6;outline-offset:3px;border-radius:6px}
.cr-outdated{margin:0 0 10px;padding:9px 11px;border-left:4px solid #d7a63b;border-radius:8px;background:#fff6dd;font-size:.85rem}
.cr-scope{margin:0 0 8px;font-weight:700;font-size:.88rem}.cr-summary{margin:0 0 10px}.cr-none{margin:0 0 10px;color:var(--muted);font-size:.82rem}
.cr-findings,.cr-tech{margin-top:12px}.cr-findings>summary,.cr-tech>summary,.cr-evidence>summary{min-height:44px;cursor:pointer;font-weight:800}
.cr-group{margin-top:8px}.cr-group h5{margin:0 0 6px;font-size:.9rem}.cr-group ul{display:grid;gap:10px;margin:0;padding:0;list-style:none}
.cr-finding{display:grid;gap:6px;min-width:0;padding:12px;border-left:5px solid #7aa6d6;border-radius:12px;background:#fff}.sev-high .cr-finding{border-left-color:#d4684d}.sev-medium .cr-finding{border-left-color:#d7a63b}.sev-low .cr-finding{border-left-color:#74a568}
.cr-finding p{margin:0;font-size:.88rem}.cr-meta{display:flex;flex-wrap:wrap;align-items:center;gap:6px}.cr-chip{padding:3px 8px;border-radius:999px;background:#ece6fa;color:#3b2a78;font-size:.72rem;font-weight:800}.cr-chip.sev{background:#20332b;color:#fff}.cr-where{min-width:0;color:var(--muted);font-size:.8rem;font-weight:700}
.cr-note{padding:7px 9px;border-radius:9px;background:#eef4fb;color:#2b4a63}
.cr-evidence ul{display:grid;gap:6px;margin:0;padding:0;list-style:none}.cr-evidence li{padding:8px 10px;border-left:4px solid #7aa6d6;border-radius:8px;background:#f4f8fc}.cr-evidence q{display:block;font-size:.86rem}.cr-evidence small{color:var(--muted)}
.cr-edit{justify-self:start;min-height:44px;min-width:44px;max-width:100%;padding:8px 16px;border:1px solid #8b78cc;border-radius:12px;background:#fff;color:#3b2a78;font-weight:800;cursor:pointer}.cr-edit:hover:not(:disabled){background:#f4efff}.cr-edit:focus-visible,.course-review summary:focus-visible{outline:3px solid #7d68c6;outline-offset:2px}.cr-edit:disabled{border-color:#d1dbc9;background:#eef1ea;color:#64715f;cursor:not-allowed}
.cr-tech{padding:0 12px 10px;border:1px solid #d6caf3;border-radius:12px;background:#fff}.cr-tech p,.cr-tech li{font-size:.84rem}.cr-lessons{margin:6px 0;padding-left:18px}
.cr-excerpt{display:grid;gap:4px;margin:10px 0}.cr-excerpt small{color:var(--muted)}.cr-tech pre{max-height:220px;margin:0;overflow:auto;white-space:pre-wrap;overflow-wrap:anywhere;background:#1f2d27;color:#fff;padding:12px;border-radius:10px;font-size:.78rem}
@media(max-width:400px){.course-review{padding:12px 10px;border-radius:14px}.cr-actions .btn{width:100%}}
</style>
