<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import CharacterDisc from '../components/CharacterDisc.vue'
import SubjectToken from '../components/SubjectToken.vue'
import LessonPath from '../components/LessonPath.vue'
import CourseCard from '../components/CourseCard.vue'
import BloomIcon from '../components/home/BloomIcon.vue'
import { curatedSources } from '../data/demo.js'
import { bloom } from '../store.js'
import CatalogFollowUp from '../components/CatalogFollowUp.vue'
import { courseActivity, courseReviews, lessonContext, lessonProgress, nextAcrossCourses, reviewLabel } from '../learning.js'
const router = useRouter()
const goal = ref('')
// Explore shows courses beyond the language tracks; languages live on /learn.
const courses = computed(() => bloom.courses.value.filter(course => !course.track))
const hasCourses = computed(() => courses.value.length > 0)
const reviews = computed(() => courses.value.flatMap(courseReviews).sort((a,b) => Date.parse(a.dueAt) - Date.parse(b.dueAt)))
// A due review always comes first; otherwise the most recently active course with something left to try.
const recommendation = computed(() => nextAcrossCourses(courses.value))
const moduleLine = computed(() => { const item = recommendation.value; const context = item && item.course.modules?.length ? lessonContext(item.course, item.lesson) : null; return context?.module ? `Module ${context.moduleNumber} of ${context.moduleCount} · ${context.module.title}` : '' })
const latestLibraryCourse = computed(() => { const latest = [...courses.value].sort((a, b) => courseActivity(b) - courseActivity(a))[0]; return latest?.catalog ? latest : null })
const latestCatalogId = computed(() => latestLibraryCourse.value?.catalog?.catalogId || '')
const activeCourse = computed(() => recommendation.value?.course || courses.value[0])
const progress = computed(() => activeCourse.value ? lessonProgress(activeCourse.value) : { tried: 0, total: 0, percent: 0 })
const latestNote = computed(() => courses.value.flatMap(course => course.notes.map(note => ({ ...note, course }))).sort((a,b) => b.createdAt.localeCompare(a.createdAt))[0])
const dueCount = computed(() => reviews.value.filter(item => Date.parse(item.dueAt) <= Date.now()).length)
function start() { router.push({ path: '/ask', query: goal.value.trim() ? { q: goal.value.trim() } : {} }) }
</script>

<template>
  <section class="today">
    <header class="page-head"><div><h1>{{ hasCourses ? 'Your other courses' : 'Learn something else' }}</h1><p>{{ hasCourses ? 'Courses you made or picked from the library. Pick up where you left off.' : 'Beyond languages: turn a topic or your own notes into a course, ask Bloom, or browse the library.' }}</p></div></header>

    <section v-if="!hasCourses" class="first-course rise" aria-labelledby="first-course-title">
      <div class="fc-copy">
        <h2 id="first-course-title">What would you like to learn?</h2>
        <p>Name a topic and Bloom drafts a short learning path you can change.</p>
        <form @submit.prevent="start"><div class="field"><label for="first-goal">I want to learn…</label><input id="first-goal" v-model="goal" maxlength="240" placeholder="e.g. take better portraits with my phone"></div><button class="btn" type="submit">Make my learning path <BloomIcon name="arrow"/></button></form>
        <p class="fc-links"><RouterLink to="/library">Browse the library</RouterLink><RouterLink to="/create?mode=manual">Bring your own lessons</RouterLink></p>
      </div>
      <CharacterDisc class="fc-pip" id="pip" :size="132" mood="happy"/>
    </section>

    <div v-else class="dashboard-grid">
      <div class="daily-main">
        <section v-if="recommendation" class="next-card band on-dark rise" aria-labelledby="next-title">
          <p class="next-meta"><span class="pill">{{ recommendation.review ? 'Refresher' : 'Up next' }} · {{ recommendation.lesson.duration }} min</span><span>{{ recommendation.course.title }}<template v-if="moduleLine"> · {{ moduleLine }}</template></span></p>
          <h2 id="next-title">{{ recommendation.lesson.title }}</h2>
          <div class="session-progress"><span><i :style="{ transform: `scaleX(${progress.percent / 100})` }"></i></span><small>{{ progress.tried }} of {{ progress.total }} lessons practised</small></div>
          <RouterLink class="btn leaf" :to="{ path: `/courses/${encodeURIComponent(recommendation.course.id)}/lessons/${encodeURIComponent(recommendation.lesson.id)}`, query: recommendation.review ? { review: '1' } : undefined }">{{ recommendation.review ? 'Start my review' : 'Continue learning' }} <BloomIcon name="arrow"/></RouterLink>
        </section>
        <section v-else class="caught-up"><CharacterDisc id="pip" :size="64" mood="happy"/><div><h2>{{ latestLibraryCourse ? 'Practised for now.' : 'You’re all caught up.' }}</h2><p>Every lesson has had a turn. Your next review is {{ reviews[0] ? reviewLabel(reviews[0].dueAt).toLowerCase() : 'waiting for your next course' }}.</p><CatalogFollowUp v-if="latestCatalogId" :catalog-id="latestCatalogId"/><RouterLink v-else class="text-link" to="/library">Browse the library</RouterLink></div></section>
        <section v-if="activeCourse" class="path-panel"><div class="section-title"><h2>Your learning path</h2><RouterLink :to="`/courses/${encodeURIComponent(activeCourse.id)}`">View course <span aria-hidden="true">→</span></RouterLink></div><LessonPath :course="activeCourse" compact/></section>
      </div>
      <aside class="daily-aside">
        <section class="side-card"><h2 class="card-caption"><BloomIcon name="clock"/>{{ dueCount ? 'Time for a refresher' : 'Coming up' }}</h2><template v-if="reviews[0]"><p class="review-date">{{ reviewLabel(reviews[0].dueAt) }}</p><h3>{{ reviews[0].lesson.title }}</h3><p>A short revisit helps it stick.</p><RouterLink v-if="dueCount" class="text-link" :to="{path:`/courses/${encodeURIComponent(reviews[0].course.id)}/lessons/${encodeURIComponent(reviews[0].lesson.id)}`,query:{review:'1'}}">Review now</RouterLink><RouterLink v-else class="text-link" :to="`/courses/${encodeURIComponent(reviews[0].course.id)}`">See your review plan</RouterLink></template><template v-else><h3>Your first review starts with a lesson.</h3><p>Give a lesson a try. We’ll plan a useful moment to return.</p></template></section>
        <section class="side-card"><h2 class="card-caption"><BloomIcon name="book"/>{{ latestNote ? 'From your notebook' : 'Your notebook' }}</h2><template v-if="latestNote"><h3>{{ latestNote.title }}</h3><p class="note-preview">{{ latestNote.text }}</p><RouterLink class="text-link" :to="`/courses/${encodeURIComponent(latestNote.course.id)}/notes`">Open note and ask the tutor</RouterLink></template><template v-else><p>Bring a lecture note, a question, or an idea you want to understand.</p><RouterLink v-if="activeCourse" class="text-link" :to="`/courses/${encodeURIComponent(activeCourse.id)}/notes`">Add your first note</RouterLink></template></section>
        <form class="side-card learn-prompt" @submit.prevent="start"><h2 class="card-caption"><BloomIcon name="spark"/>Something new?</h2><div class="field"><label class="sr-only" for="learning-goal">What do you want to learn?</label><input id="learning-goal" v-model="goal" maxlength="240" placeholder="I want to learn…"></div><button class="btn small" type="submit">Ask Bloom <BloomIcon name="arrow"/></button><p class="fc-links"><RouterLink to="/create?mode=manual">Write it yourself</RouterLink><RouterLink to="/library">Browse the library</RouterLink></p></form>
      </aside>
    </div>

    <section v-if="courses.length > 1" class="more-courses"><div class="section-title"><h2>More of your courses</h2><RouterLink to="/learning">All my courses <span aria-hidden="true">→</span></RouterLink></div><div class="course-grid"><CourseCard v-for="course in courses.filter(item => item.id !== activeCourse?.id).slice(0,3)" :key="course.id" :course="course"/></div></section>
    <section class="starter-section"><div class="section-title"><h2>Useful resources</h2><RouterLink to="/discover">Discover resources <span aria-hidden="true">→</span></RouterLink></div><div class="starter-grid"><a v-for="source in curatedSources.slice(0,3)" :key="source.id" :href="source.url" target="_blank" rel="noopener noreferrer" class="starter-card"><SubjectToken :subject="source.subject" :tone="source.color" size="sm"/><div><span>{{ source.owner }}</span><h3>{{ source.title }}</h3><small>{{ source.level }} · Opens in a new tab</small></div></a></div></section>
  </section>
</template>

<style scoped>
.today{display:grid;gap:var(--s-6)}
.today>*{min-width:0}
.today>.page-head{margin-bottom:0}
.dashboard-grid{display:grid;grid-template-columns:minmax(0,1.85fr) minmax(260px,1fr);gap:var(--s-5);align-items:start}
.daily-main,.daily-aside{display:grid;gap:var(--s-5);min-width:0}
/* Feature panel: flat soft green */
.first-course{padding:var(--s-6);border-radius:var(--r-xl);background:var(--forest-50);box-shadow:inset 0 0 0 1px var(--forest-100)}
.next-card{padding:clamp(24px,3.4vw,48px)}
.next-meta{display:flex;flex-wrap:wrap;align-items:center;gap:var(--s-2) var(--s-3);margin:0 0 var(--s-3);color:var(--on-deep-2);font-size:var(--t-small);font-weight:600}
.next-meta .pill{background:var(--leaf);color:var(--forest-deep)}
.next-card h2{margin:0 0 var(--s-4);font-size:var(--t-hero);line-height:1.05;font-weight:900;letter-spacing:-.025em;overflow-wrap:anywhere}
.next-card .btn{min-height:60px;padding-inline:var(--s-6);font-size:1.1875rem}
.session-progress{display:grid;gap:var(--s-2);margin-bottom:var(--s-5)}.session-progress>span{width:min(320px,100%);height:12px;overflow:hidden;border-radius:var(--r-pill);background:rgb(255 255 255 / .16)}.session-progress i{display:block;width:100%;height:100%;border-radius:inherit;background:var(--leaf);transform-origin:left}.session-progress small{color:var(--on-deep-2);font-size:var(--t-small)}
.first-course{display:grid;grid-template-columns:minmax(0,1fr) 132px;gap:var(--s-5);align-items:center}
.fc-copy h2{margin:0 0 var(--s-2)}.fc-copy>p{max-width:36rem;margin:0 0 var(--s-5);color:var(--ink-2)}
.first-course form{display:grid;justify-items:start;gap:var(--s-4);max-width:520px;margin-bottom:var(--s-4)}.first-course form .field{width:100%}
.fc-links{display:flex;flex-wrap:wrap;gap:var(--s-1) var(--s-5);margin:0}
.fc-links a,.text-link{display:inline-block;padding-block:var(--s-3);color:var(--forest);font-size:var(--t-small);font-weight:600;text-underline-offset:4px}
.caught-up{display:flex;align-items:center;gap:var(--s-5);padding:var(--s-5);border-radius:var(--r-lg);background:var(--surface);box-shadow:inset 0 0 0 1px var(--line)}.caught-up h2{margin:0 0 var(--s-2);font-size:var(--t-h3)}.caught-up p{margin:0;color:var(--ink-2);font-size:var(--t-small)}
.section-title{display:flex;justify-content:space-between;align-items:center;gap:var(--s-4);margin-bottom:var(--s-4)}.section-title h2{margin:0;font-size:var(--t-h3)}.section-title>a{display:inline-flex;align-items:center;min-height:44px;color:var(--forest);font-size:var(--t-small);font-weight:600;white-space:nowrap;text-underline-offset:4px}
/* Static side cards */
.side-card{display:grid;align-content:start;gap:var(--s-2);padding:var(--s-5);border-radius:var(--r-lg);background:var(--surface);box-shadow:inset 0 0 0 1px var(--line)}
.side-card>*{margin:0}
.card-caption{display:flex;align-items:center;gap:var(--s-2);margin-bottom:var(--s-2)!important;font:600 var(--t-small)/1.4 var(--font-body);color:var(--ink-2);letter-spacing:0}.card-caption svg{width:20px;height:20px;color:var(--forest)}
.review-date{font:800 1.5rem/1.2 var(--font-display)}
.side-card h3{font-size:1.0625rem}.side-card p{color:var(--ink-2);font-size:var(--t-small)}
.note-preview{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden}
.learn-prompt{justify-items:start}.learn-prompt .field{width:100%}
.starter-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--s-4)}
.starter-card{display:flex;align-items:flex-start;gap:var(--s-3);padding:var(--s-4);border-radius:var(--r-lg);background:var(--surface);color:var(--ink);text-decoration:none;box-shadow:inset 0 0 0 1px var(--line),var(--edge) var(--line);transition:transform var(--dur-press) var(--ease-out),box-shadow var(--dur-press) var(--ease-out)}
.starter-card:active{transform:translateY(3px);box-shadow:inset 0 0 0 1px var(--line),0 1px 0 var(--line)}
@media (hover:hover) and (pointer:fine){.starter-card:hover{background:var(--sunken)}}
.starter-card>div{min-width:0}.starter-card span:not(.subject-token){color:var(--ink-3);font-size:var(--t-label);font-weight:600}.starter-card h3{margin:var(--s-1) 0 var(--s-2);font-size:1.0625rem;line-height:1.3;overflow-wrap:anywhere}.starter-card small{color:var(--forest);font-size:var(--t-label);font-weight:600}
@media(max-width:1060px){.dashboard-grid{grid-template-columns:1fr}.starter-grid{grid-template-columns:1fr}}
@media(max-width:700px){.today{gap:var(--s-5)}.next-card,.first-course{padding:var(--s-5)}.next-card h2{font-size:1.5rem}.first-course{grid-template-columns:1fr}.fc-pip{display:none}.first-course .btn,.next-card .btn{width:100%}.side-card{padding:var(--s-4)}}
</style>
