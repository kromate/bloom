<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import SubjectToken from '../components/SubjectToken.vue'
import CatalogFollowUp from '../components/CatalogFollowUp.vue'
import CourseRating from '../components/CourseRating.vue'
import CourseExpectations from '../components/CourseExpectations.vue'
import { KIND_LABELS, lessonProgress, nextCourseStep, resumeRoute } from '../learning.js'
import { enrollCatalogCourse, findEnrolled } from '../catalog/enroll.js'
import { hasContent, loadCatalogCourse } from '../catalog/loaders.js'
import { getCatalogEntry, isAvailable, pathways } from '../catalog/manifest.js'
import { readableError } from '../runtime.js'
import type { CatalogCourse, CourseModule } from '../domain.js'
const route = useRoute(); const router = useRouter()
const routeParam=(value:string|string[]|undefined):string=>Array.isArray(value)?value[0]||'':value||''
const entry = computed(() => getCatalogEntry(routeParam(route.params.catalogId)))
const pathway = computed(() => pathways.find(item => item.id === entry.value?.pathwayId))
const enrolled = computed(() => entry.value ? findEnrolled(entry.value.catalogId) : null)
const preview = ref<CatalogCourse|null>(null); const previewState = ref<'idle'|'loading'|'ready'|'error'>('idle'); const previewError = ref('')
const busy = ref(false); const error = ref('')
const progress = computed(() => enrolled.value ? lessonProgress(enrolled.value) : null)
const step = computed(() => enrolled.value ? nextCourseStep(enrolled.value) : null)
const isLanguageCourse = computed(() => / language$/i.test(entry.value?.subject || ''))
const resumeLabel = computed(() => step.value?.review ? 'Review a lesson' : progress.value?.tried ? 'Continue learning' : 'Start the first lesson')
const lessonsOf = (module:CourseModule) => (preview.value?.lessons || []).filter(lesson => lesson.moduleId === module.id)
const totalMinutes = computed(() => preview.value ? preview.value.lessons.reduce((sum, lesson) => sum + lesson.duration, 0) : entry.value?.minutes || 0)
async function loadPreview() {
  if (!isAvailable(entry.value) || !hasContent(entry.value.catalogId) || previewState.value === 'loading') return
  previewState.value = 'loading'; previewError.value = ''
  try { preview.value = await loadCatalogCourse(entry.value.catalogId); previewState.value = 'ready' }
  catch (cause) { previewState.value = 'error'; previewError.value = readableError(cause) || 'This course could not be opened right now.' }
}
async function enroll() {
  if (busy.value || !entry.value) return
  busy.value = true; error.value = ''
  try { const { course } = await enrollCatalogCourse(entry.value.catalogId); router.push(resumeRoute(course)) }
  catch (cause) { error.value = readableError(cause) || 'Bloom could not save your copy. Try again; nothing is duplicated.' }
  finally { busy.value = false }
}
onMounted(loadPreview)
</script>

<template>
  <section v-if="entry" class="library-course">
    <RouterLink class="back" to="/library">← Library</RouterLink>
    <header class="course-hero" :class="`tone-${entry.color}`">
      <div>
        <span class="pill">{{ pathway?.title }}<template v-if="pathway?.kind !== 'choice'"> · Course {{ entry.order }}</template> · {{ entry.level }}</span>
        <h1>{{ entry.title }}</h1><p>{{ entry.summary }}</p>
        <p class="facts"><strong>{{ entry.lessonCount }}</strong> lessons · <strong>{{ entry.moduleCount }}</strong> modules · about <strong>{{ totalMinutes }}</strong> minutes of lessons, plus your own time for the project</p>
        <div class="actions">
          <template v-if="enrolled">
            <RouterLink v-if="step" class="btn" :to="resumeRoute(enrolled)">{{ resumeLabel }} <span aria-hidden="true">→</span></RouterLink>
            <RouterLink v-else class="btn" :to="`/courses/${encodeURIComponent(enrolled.id)}`">Open my copy</RouterLink>
            <RouterLink class="btn secondary" :to="`/courses/${encodeURIComponent(enrolled.id)}`">View in My learning</RouterLink>
          </template>
          <button v-else-if="isAvailable(entry)" class="btn" type="button" :disabled="busy || previewState === 'loading' || previewState === 'error'" @click="enroll">{{ busy ? 'Saving your copy…' : error ? 'Try again' : 'Enrol and start' }}</button>
          <span v-else class="soon" role="status"><strong>Coming soon.</strong> This course cannot be started yet. You can read the outline below.</span>
        </div>
        <p v-if="error" class="error" role="alert">{{ error }}</p>
        <p v-else-if="previewState === 'error' && !enrolled" class="error" role="alert">{{ previewError }} <button class="text-button" type="button" @click="loadPreview">Retry</button></p>
        <p v-if="enrolled && progress" class="enrolled-note" role="status">This course is in My learning · {{ progress.tried }} of {{ progress.total }} lessons practised.</p>
        <CatalogFollowUp v-if="enrolled && !step" :catalog-id="entry.catalogId"/>
      </div>
      <div class="course-token"><SubjectToken :subject="entry.subject" :tone="entry.color" size="lg"/></div>
    </header>

    <CourseExpectations class="course-expectations" :course="preview" :entry="entry" />
    <div class="course-body">
      <div class="stack">
        <section aria-labelledby="modules"><h2 id="modules">Modules</h2>
          <p v-if="previewState === 'loading'" class="muted" role="status">Opening the lesson list…</p>
          <details v-for="(module, index) in entry.modules" :key="module.id" class="module"><summary><span class="num" aria-hidden="true">{{ index + 1 }}</span><span><strong>{{ module.title }}</strong><small>{{ module.summary }}</small></span></summary>
            <ol v-if="preview" class="lesson-titles"><li v-for="lesson in lessonsOf(module)" :key="lesson.id">{{ lesson.title }} <small>{{ KIND_LABELS[lesson.kind] }} · {{ lesson.duration }} min</small></li></ol>
          </details>
        </section>
        <section aria-labelledby="project"><h2 id="project">Final project</h2><h3>{{ entry.project.title }}</h3><p>{{ entry.project.summary }}</p></section>
        <CourseRating v-if="isAvailable(entry)" :key="entry.catalogId" :entry="entry"/>
      </div>
      <aside>
        <div class="aside-card"><h2>About this course</h2><p>Original Bloom lessons · reference links for further study<span v-if="entry.project"> · self-reviewed project</span>.</p><p v-if="entry.sourceNote">{{ entry.sourceNote }}</p>
          <p v-if="isLanguageCourse">The listed sources show this course’s language basis. Bloom has not independently reviewed pronunciation or regional usage.</p>
          <template v-if="preview"><a v-for="source in preview.sources" :key="source.id" :href="source.url" target="_blank" rel="noopener noreferrer"><strong>{{ source.title }}</strong><span>{{ source.owner }} ↗</span></a></template></div>
      </aside>
    </div>
  </section>
  <section v-else class="empty"><h1>Course not found.</h1><p>That course is not in the Library.</p><RouterLink class="btn" to="/library">Back to the Library</RouterLink></section>
</template>

<style scoped>
.course-expectations{margin-top:28px}

.back{display:inline-block;margin-bottom:22px;color:var(--muted);font-weight:700;text-decoration:none}.course-hero{display:flex;align-items:center;justify-content:space-between;gap:30px;padding:clamp(26px,5vw,48px);border-radius:28px;box-shadow:inset 0 3px 0 rgba(255,255,255,.5),0 6px 0 rgba(32,51,43,.13)}.course-hero>div:first-child{max-width:680px;min-width:0}.course-hero h1{margin:20px 0 12px;overflow-wrap:anywhere}.course-hero p{overflow-wrap:anywhere}.facts{font-size:.9rem}.course-token{flex:none}.soon{padding:10px 13px;border-radius:12px;background:rgba(255,255,255,.7)}.enrolled-note{font-size:.88rem;margin:12px 0 4px}.course-body{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:32px;margin-top:36px}.stack{display:grid;gap:30px;min-width:0}.tick-list,.plain{padding:0;margin:0;list-style:none;display:grid;gap:9px}.tick-list li{position:relative;padding-left:28px}.tick-list li:before{content:'✓';position:absolute;left:0;color:var(--primary);font-weight:900}.plain li{color:var(--muted);font-size:.9rem}.module{margin-bottom:10px;border:1px solid var(--border);border-radius:16px;background:#fff}.module>summary{display:flex;align-items:flex-start;gap:12px;min-height:44px;padding:13px 15px;cursor:pointer}.module>summary small{display:block;margin-top:3px;color:var(--muted);font-size:.8rem}.module>summary:focus-visible{outline:3px solid var(--primary);outline-offset:2px;border-radius:14px}.num{display:grid;place-items:center;width:30px;height:30px;flex:none;border-radius:10px;background:var(--leaf);font-weight:850}.lesson-titles{margin:0;padding:0 18px 14px 58px;color:var(--muted);font-size:.88rem}.lesson-titles li{padding:4px 0}.lesson-titles small{margin-left:6px}.course-body aside{display:grid;align-content:start;gap:15px;min-width:0}.aside-card{padding:20px;border:1px solid var(--border);border-radius:18px;background:#fff;min-width:0}.aside-card h2{font-size:1.1rem}.aside-card p{font-size:.86rem;color:var(--muted)}.aside-card>a{display:grid;gap:2px;padding:10px 0;border-top:1px solid var(--border);text-decoration:none}.aside-card>a span{font-size:.8rem;color:var(--muted)}@media(max-width:1000px){.course-body{grid-template-columns:1fr}}@media(max-width:800px){.course-token{display:none}}
</style>
