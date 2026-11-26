<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BloomMark from '../components/BloomMark.vue'
import CharacterDisc from '../components/CharacterDisc.vue'
import CelebrationBurst from '../components/CelebrationBurst.vue'
import LessonText from '../components/LessonText.vue'
import LessonMedia from '../components/LessonMedia.vue'
import LessonPractice from '../components/LessonPractice.vue'
import { bloom } from '../store.js'
import { KIND_LABELS, lessonContext } from '../learning.js'
import { readableError } from '../runtime.js'
const route = useRoute(); const router = useRouter()
const routeParam=(value:string|string[]|undefined):string=>Array.isArray(value)?value[0]||'':value||''
const course = computed(() => bloom.getCourse(routeParam(route.params.id))); const lesson = computed(() => course.value?.lessons.find(item => item.id === routeParam(route.params.lessonId)))
const safeSourceUrl = (value: unknown): string => { try { const url = new URL(String(value || '')); return ['http:', 'https:'].includes(url.protocol) && !url.username && !url.password && url.href.length <= 2048 ? url.href : '' } catch { return '' } }
const hasLessonSourceRefs = computed(() => Array.isArray(lesson.value?.sourceRefs) && lesson.value.sourceRefs.length > 0)
const lessonSources = computed(() => {
  const refs = new Set(lesson.value?.sourceRefs || [])
  return (course.value?.sources || []).flatMap(source => {
    const included = hasLessonSourceRefs.value ? refs.has(source.id) : true
    const url = included ? safeSourceUrl(source.finalUrl || source.url) : ''
    return url ? [{ id: source.id, title: source.title, owner: source.owner, url }] : []
  })
})
const resourceHeading = computed(() => hasLessonSourceRefs.value ? 'Lesson resources' : 'Course resources')
// Module, kind and practice labels exist only on courses that carry them; a flat course shows nothing extra.
const context = computed(() => course.value && lesson.value && (course.value.modules?.length || lesson.value.kind) ? lessonContext(course.value, lesson.value) : null)
const contextLine = computed(() => context.value ? [context.value.module ? `Module ${context.value.moduleNumber} · ${context.value.module.title}` : '', context.value.kind !== 'lesson' || context.value.module ? KIND_LABELS[context.value.kind] : '', context.value.practice ? context.value.practice.replace(/-/g, ' ') : ''].filter(Boolean).join(' · ') : '')
const nextLabel = computed(() => {
  const currentCourse=course.value, currentLesson=lesson.value
  if(!currentCourse||!currentLesson)return 'Back to course'
  const list = currentCourse.lessons; const next = list[list.findIndex(item => item.id === currentLesson.id) + 1]
  if (!next) return 'Back to course'
  const module = currentCourse.modules?.length && next.moduleId !== currentLesson.moduleId ? currentCourse.modules.find(item => item.id === next.moduleId) : null
  return module ? `Next module: ${module.title}` : 'Next lesson'
})
const isReview = ref(route.query.review === '1' || Boolean(course.value?.attempts.some(item => item.lessonId === lesson.value?.id && item.lessonVersion === lesson.value?.version)))
const hasPractice = computed(() => Boolean(lesson.value?.experience?.activities?.length))
const activities = computed(() => lesson.value?.experience?.activities || [])
const quizStep = computed(() => hasPractice.value ? 3 : 2)
const reflectStep = computed(() => quizStep.value + 1)
interface FirstAttempt { answer:number; hintUsed:boolean; requestId:string }
const step = ref(isReview.value ? quizStep.value : 0); const selected = ref<number|null>(null); const answered = ref(false); const firstCorrect = ref(false); const currentCorrect = ref(false); const attemptSaved = ref(false); const hintUsed = ref(false); const saving = ref(false); const error = ref('')
const steps = computed(() => hasPractice.value ? ['Learn', 'Example', 'Practice', 'Check', 'Reflect'] : ['Learn', 'Example', 'Check', 'Reflect'])
const firstAttempt = ref<FirstAttempt|null>(null)
const stepHeading = ref<HTMLElement|null>(null)
const feedbackBox = ref<HTMLElement|null>(null)
const answerGroup = ref<HTMLElement|null>(null)
const hintBox = ref<HTMLElement|null>(null)
const practiceRetry = ref(false)
const displayOptions = ref((lesson.value?.options || []).map((text, index) => ({ text, index })))
for (let index = displayOptions.value.length - 1; index > 0; index -= 1) {
  const random = new Uint32Array(1); crypto.getRandomValues(random)
  const nextIndex = (random[0] || 0) % (index + 1)
  const current=displayOptions.value[index], replacement=displayOptions.value[nextIndex]
  if(current&&replacement){displayOptions.value[index]=replacement;displayOptions.value[nextIndex]=current}
}
function focusHeading() { stepHeading.value?.focus() }
async function setStep(next:number) { step.value = next; await nextTick() }
async function showHint() { if (practiceRetry.value) return; hintUsed.value = true; await nextTick(); hintBox.value?.focus() }
async function saveFirstAnswer() {
  const currentCourse=course.value,currentLesson=lesson.value,attempt=firstAttempt.value
  if (!attempt || !currentCourse || !currentLesson || saving.value || attemptSaved.value) return
  saving.value = true; error.value = ''
  try {
    await bloom.addAttempt(currentCourse.id, currentLesson, attempt.answer, attempt.hintUsed, attempt.requestId)
    attemptSaved.value = true
  } catch (cause) { error.value = readableError(cause) || 'Your first answer could not be saved. Retry saving before finishing.' }
  finally { saving.value = false }
}
async function checkAnswer() {
  if (selected.value === null || answered.value || !lesson.value) return
  answered.value = true; currentCorrect.value = selected.value === lesson.value.correctAnswer
  if (!firstAttempt.value) {
    firstAttempt.value = { answer: selected.value, hintUsed: hintUsed.value, requestId: crypto.randomUUID() }
    firstCorrect.value = currentCorrect.value
  }
  const save = saveFirstAnswer()
  await nextTick(); feedbackBox.value?.focus()
  await save
}
async function retry() { selected.value = null; answered.value = false; practiceRetry.value = true; await nextTick(); answerGroup.value?.querySelector('button')?.focus() }
function nextLesson() { const currentCourse=course.value,currentLesson=lesson.value;if(!currentCourse||!currentLesson)return;const index = currentCourse.lessons.findIndex(item => item.id === currentLesson.id); const next = currentCourse.lessons[index + 1]; next ? router.push(`/courses/${encodeURIComponent(currentCourse.id)}/lessons/${encodeURIComponent(next.id)}`) : router.push(`/courses/${encodeURIComponent(currentCourse.id)}`) }
</script>
<template>
  <main class="lesson-shell" v-if="course && lesson">
    <header><RouterLink :to="`/courses/${encodeURIComponent(course.id)}`" class="exit" aria-label="Exit lesson"><span aria-hidden="true">×</span><span>Exit lesson</span></RouterLink><div class="step-track" role="progressbar" aria-label="Lesson progress" aria-valuemin="1" :aria-valuemax="steps.length" :aria-valuenow="step + 1" :aria-valuetext="`${steps[step]}, step ${step + 1} of ${steps.length}`"><span v-for="(_,index) in steps" :key="index" :class="{active:index<=step}"></span></div><BloomMark/></header>
    <article class="lesson-stage">
      <div class="step-label">{{ steps[step] }} · {{ step + 1 }} of {{ steps.length }}</div>
      <p v-if="contextLine" class="lesson-context">{{ contextLine }}</p>
      <Transition name="lesson-shift" mode="out-in" @after-enter="focusHeading">
        <section :key="step" class="lesson-pane" :class="{'practice-pane':hasPractice && step===2}">
          <template v-if="step===0"><div class="lesson-intro"><div><h1 ref="stepHeading" tabindex="-1">{{ lesson.title }}</h1><LessonMedia v-if="lesson.experience?.media?.length" :media="lesson.experience.media"/><LessonText class="lesson-copy" :text="lesson.explanation"/></div></div><div class="concept-mark"><span aria-hidden="true">✦</span><p>Read once for the shape of the idea. The attempt comes before feedback.</p></div><aside v-if="lessonSources.length" class="lesson-resources" :aria-label="resourceHeading"><strong>{{ resourceHeading }}</strong><a v-for="source in lessonSources" :key="source.id" :href="source.url" target="_blank" rel="noopener noreferrer"><span>{{ source.title }}</span><small>{{ source.owner || 'Open source' }} <span aria-hidden="true">↗</span></small></a></aside><p v-if="lesson.kind==='project'" class="project-note">This step is about your own project. Work in your own space and save your practice or results in <RouterLink :to="`/courses/${encodeURIComponent(course.id)}/notes`">this course’s notes</RouterLink>. Bloom does not grade work outside the app; the question below checks your reading of the step.</p><p v-else-if="lesson.kind==='checkpoint'" class="project-note">A checkpoint asks you to pull together ideas from earlier lessons.</p><button class="btn lesson-action" @click="setStep(1)">Show me an example</button></template>
          <template v-else-if="step===1"><span class="pill">Worked example</span><h1 ref="stepHeading" tabindex="-1">See the idea in motion.</h1><div class="example-box"><LessonText :text="lesson.example"/></div><aside v-if="lessonSources.length" class="lesson-resources" :aria-label="resourceHeading"><strong>{{ resourceHeading }}</strong><a v-for="source in lessonSources" :key="source.id" :href="source.url" target="_blank" rel="noopener noreferrer"><span>{{ source.title }}</span><small>{{ source.owner || 'Open source' }} <span aria-hidden="true">↗</span></small></a></aside><div class="lesson-nav-actions"><button class="btn secondary" type="button" @click="setStep(0)">Back to lesson</button><button class="btn" type="button" @click="setStep(2)">Try it myself</button></div></template>
          <template v-else-if="hasPractice && step===2"><span class="pill">Your practice space</span><h1 ref="stepHeading" tabindex="-1">Put it into practice.</h1><p>Try the activities, then check your understanding. You can save writing and reflections to your private course notes.</p></template>
          <template v-else-if="step===quizStep"><div class="question-heading"><div><span class="pill">{{ isReview ? 'Review before rereading' : 'Answer before feedback' }}</span><h1 ref="stepHeading" tabindex="-1" class="question"><LessonText :text="lesson.question" inline/></h1><div class="review-links" aria-label="Review lesson material"><button type="button" @click="setStep(0)">Review lesson</button><button type="button" @click="setStep(1)">View example</button></div></div></div><div ref="answerGroup" class="answers" role="group" :aria-label="lesson.question"><button v-for="(option,displayIndex) in displayOptions" :key="option.index" :class="{selected:selected===option.index,correct:answered&&option.index===lesson.correctAnswer,wrong:answered&&selected===option.index&&option.index!==lesson.correctAnswer}" :aria-pressed="selected===option.index" :disabled="answered" @click="selected=option.index"><span>{{ String.fromCharCode(65+displayIndex) }}</span><LessonText :text="option.text" inline/></button></div><button v-if="!answered&&!hintUsed&&!practiceRetry" class="hint" @click="showHint">Give me a hint</button><p v-if="hintUsed&&!answered&&!practiceRetry" ref="hintBox" class="hint-box" tabindex="-1">{{ lesson.hint }}</p><button v-if="!answered" class="btn lesson-action" :disabled="selected===null" @click="checkAnswer">Check my answer</button><div v-else ref="feedbackBox" class="feedback" :class="practiceRetry?'practice':currentCorrect?'good':'needs-work'" tabindex="-1"><div class="feedback-head"><div><div class="feedback-status" role="status" aria-live="polite"><strong>{{ practiceRetry ? (currentCorrect ? 'Matches the answer shown above.' : 'Keep comparing the choices.') : currentCorrect ? 'That reasoning holds.' : 'There’s a useful gap here.' }}</strong><p><strong>Correct answer:</strong> <LessonText :text="lesson.options[lesson.correctAnswer]" inline/></p></div><p>{{ practiceRetry ? 'This is extra practice. Your saved first answer does not change.' : currentCorrect ? 'Nice work. Save the idea, then pause or keep going.' : 'Mistakes show us exactly what to revisit. Have another look when you are ready.' }}</p></div></div><p><LessonText :text="lesson.answerExplanation" inline/></p><p v-if="attemptSaved&&!currentCorrect" class="muted">Your original answer stays saved; another choice here is practice, not rewritten evidence.</p><span v-if="saving">Saving first-answer evidence…</span><span v-else-if="error" class="error" role="alert">{{ error }}</span><button v-if="error&&!attemptSaved" class="btn secondary" :disabled="saving" @click="saveFirstAnswer">Retry saving first answer</button><button class="btn" :disabled="saving||!attemptSaved" @click="setStep(reflectStep)">Reflect and finish</button><button v-if="!currentCorrect" class="btn ghost" :disabled="saving||!attemptSaved" @click="retry">Practise again</button></div></template>
          <template v-else><div class="finish"><div class="finish-character"><CelebrationBurst :active="attemptSaved&&firstCorrect"/><CharacterDisc id="pip" :size="96" :mood="firstCorrect ? 'happy' : 'thinking'"/></div><h1 ref="stepHeading" tabindex="-1">A little more learned.<br>A good time to pause.</h1><p>Your first answer{{ firstAttempt?.hintUsed ? ' and hint use are' : ' is' }} recorded. Bloom’s starter review schedule will suggest another attempt {{ firstCorrect ? 'in about three days' : 'tomorrow' }}. It is a timing guide, not a mastery score.</p><button class="btn lesson-action" @click="nextLesson">{{ nextLabel }}</button></div></template>
        </section>
      </Transition>
      <div v-if="hasPractice" v-show="step===2" class="practice-stage">
        <details class="practice-reference"><summary>Lesson and worked example</summary><LessonText :text="lesson.explanation"/><h2>Worked example</h2><LessonText :text="lesson.example"/></details>
        <LessonPractice :course="course" :lesson="lesson" :activities="activities" :active="step===2" />
        <div class="lesson-nav-actions"><button class="btn secondary" type="button" @click="setStep(1)">Back to example</button><button class="btn" type="button" @click="setStep(quizStep)">Check my understanding →</button></div>
      </div>
    </article>
  </main>
  <main v-else class="lesson-shell"><section class="lesson-stage"><h1>Lesson not found.</h1><RouterLink v-if="course" class="btn" :to="`/courses/${encodeURIComponent(course.id)}`">Back to the course</RouterLink><RouterLink v-else class="btn" to="/learning">Back to my learning</RouterLink></section></main>
</template>
<style scoped>.lesson-shell{min-height:100vh;background:#fff}.lesson-shell>header{height:82px;display:grid;grid-template-columns:140px 1fr 42px;align-items:center;gap:24px;padding:0 30px;border-bottom:1px solid var(--border)}.exit{display:flex;align-items:center;gap:8px;color:var(--muted);font-weight:800;text-decoration:none}.exit span:first-child{font-size:1.7rem}.step-track{display:flex;gap:7px;justify-self:center;width:min(100%,440px)}.step-track span{height:8px;flex:1;border-radius:999px;background:#e7ece3}.step-track span.active{background:var(--primary)}.lesson-stage{width:min(100% - 36px,760px);margin:0 auto;padding:clamp(42px,8vw,85px) 0}.lesson-pane{min-height:450px}.lesson-pane.practice-pane{min-height:0}.practice-stage{margin-top:24px}.practice-reference{margin-bottom:20px;padding:16px;border:1px solid var(--border);border-radius:16px;background:var(--sky)}.practice-reference summary{min-height:28px;cursor:pointer;font-weight:800}.practice-reference h2{font-size:1.15rem;margin-top:20px}.step-label{margin-bottom:22px;color:var(--muted);font-weight:800}.lesson-stage h1{font-size:clamp(2.25rem,6vw,3.5rem);max-width:700px}.lesson-stage h1:focus{outline:none}.lesson-stage h1:focus-visible{outline:3px solid var(--primary);outline-offset:6px;border-radius:5px}.lesson-copy{font-size:1.25rem;line-height:1.7;max-width:680px}.lesson-intro,.question-heading{display:block}.lesson-intro>div,.question-heading>div{min-width:0}.concept-mark{display:flex;align-items:center;gap:14px;margin:35px 0;padding:19px;border-radius:17px;background:var(--sky)}.concept-mark span{font-size:2rem}.concept-mark p{margin:0}.lesson-resources{display:grid;gap:8px;margin:20px 0;padding:16px;border:1px solid var(--border);border-radius:15px;background:#f7faf5}.lesson-resources>strong{font-size:.82rem;color:var(--muted);text-transform:uppercase;letter-spacing:.04em}.lesson-resources a{display:flex;align-items:baseline;justify-content:space-between;gap:14px;min-height:44px;padding:8px 10px;border-radius:10px;background:#fff;color:var(--ink);font-weight:800;text-decoration:none;overflow-wrap:anywhere}.lesson-resources a:hover,.lesson-resources a:focus-visible{outline:2px solid var(--primary);outline-offset:2px}.lesson-resources small{flex:none;color:var(--muted);font-weight:700}.lesson-action{margin-top:26px;min-width:220px}.lesson-nav-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:26px}.lesson-nav-actions .btn{min-width:160px}.review-links{display:flex;flex-wrap:wrap;gap:8px 18px;margin-top:12px}.review-links button{min-height:44px;padding:0;border:0;background:transparent;color:var(--primary);font-weight:800;text-decoration:underline}.example-box{padding:28px;border:2px solid var(--ink);border-radius:20px;background:var(--sun);box-shadow:0 5px 0 var(--ink);font-size:1.2rem;line-height:1.65}.lesson-stage .question{margin-top:18px;font-size:clamp(1.85rem,4.5vw,2.8rem);line-height:1.08}.answers{display:grid;gap:11px;margin:26px 0 18px}.answers button{min-height:62px;display:flex;align-items:center;gap:13px;padding:11px 16px;border:2px solid var(--border);border-radius:16px;background:#fff;color:var(--ink);font-weight:700;text-align:left}.lesson-context{margin:-10px 0 18px;color:var(--primary);font-size:.85rem;font-weight:800;text-transform:capitalize}.project-note{margin:0 0 6px;padding:13px 16px;border-radius:13px;background:var(--lilac);font-size:.95rem}.project-note a{color:var(--primary);font-weight:800}.answers button:disabled{opacity:1;cursor:default}.answers button>span:first-child{display:grid;place-items:center;width:34px;height:34px;flex:none;border-radius:10px;background:#eff3ec}.answers button.selected{border-color:var(--primary);background:#eef8e4}.answers button.correct{border-color:#338053;background:#e5f6d3}.answers button.wrong{border-color:#bd5c49;background:#ffebe5}.hint{margin-right:12px;min-height:44px;border:0;background:transparent;color:var(--primary);font-weight:800;text-decoration:underline}.hint-box{padding:13px 16px;border-radius:13px;background:var(--lilac)}.hint-box:focus{outline:3px solid var(--primary);outline-offset:3px}.feedback{margin-top:24px;padding:22px;border-radius:18px}.feedback:focus{outline:3px solid var(--primary);outline-offset:4px}.feedback.good{background:#e5f6d3}.feedback.needs-work{background:#ffebe5}.feedback.practice{background:var(--sky)}.feedback-head{display:block}.feedback-status strong{font:800 1.3rem ui-rounded,system-ui,sans-serif}.feedback-status p{margin:5px 0 0}.feedback-head>div>p{margin-bottom:0}.feedback>p{margin:7px 0 15px}.feedback .btn{margin-right:8px}.finish{text-align:center}.finish h1{margin-inline:auto}.finish p{max-width:560px;margin:0 auto;color:var(--muted);font-size:1.1rem}.finish-character{position:relative;display:grid;place-items:center;width:190px;margin:0 auto 22px}.lesson-shift-enter-active,.lesson-shift-leave-active{transition:opacity .28s ease,transform .28s cubic-bezier(.2,.8,.2,1)}.lesson-shift-enter-from{opacity:0;transform:translateX(14px)}.lesson-shift-leave-to{opacity:0;transform:translateX(-10px)}:global([data-motion='reduced'] .lesson-shift-enter-active),:global([data-motion='reduced'] .lesson-shift-leave-active){transition:none}:global([data-motion='reduced'] .lesson-shift-enter-from),:global([data-motion='reduced'] .lesson-shift-leave-to){transform:none}@media(prefers-reduced-motion:reduce){.lesson-shift-enter-active,.lesson-shift-leave-active{transition:none}.lesson-shift-enter-from,.lesson-shift-leave-to{transform:none}}@media(max-width:600px){.lesson-shell>header{grid-template-columns:42px 1fr 34px;padding:0 15px;gap:13px}.exit span:last-child{display:none}.lesson-stage{padding-top:40px}.feedback .btn{width:100%;margin:5px 0}.lesson-nav-actions{display:grid}.lesson-nav-actions .btn{width:100%}.lesson-resources a{display:grid}.lesson-resources small{flex:auto}}</style>
