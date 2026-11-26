<script setup lang="ts">
import { computed } from 'vue'
import SubjectToken from '../components/SubjectToken.vue'
import CourseRatingSummary from '../components/CourseRatingSummary.vue'
import { lessonProgress } from '../learning.js'
import { findEnrolled } from '../catalog/enroll.js'
import { isAvailable, pathwayCourses, pathways } from '../catalog/manifest.js'
const groups = computed(() => pathways.map(pathway => ({ ...pathway, items: pathwayCourses(pathway).map(entry => {
  const course = findEnrolled(entry.catalogId)
  return { entry, course, progress: course ? lessonProgress(course) : null }
}) })))
const hours = (minutes: number): string => minutes >= 90 ? `about ${Math.round(minutes / 60)} hours` : `about ${minutes} min`
const focusPathway = (id: string): ReturnType<typeof setTimeout> => setTimeout(() => document.getElementById(`pathway-${id}`)?.focus({ preventScroll: true }), 0)
const numbered = (pathway: { kind?: string }): boolean => pathway.kind !== 'choice'
</script>

<template>
  <section class="library-page">
    <header class="page-head"><div><h1>Ready-made courses</h1><p>Each course is written for Bloom. When you enrol you get your own copy in My learning, with its own practice history. Later changes to the library never alter your copy.</p></div><RouterLink class="btn secondary small" to="/create?mode=ai">Create your own course</RouterLink></header>
    <nav class="pathway-jumps" aria-label="Jump to a subject"><span class="pj-label">Jump to</span><a v-for="pathway in groups" :key="pathway.id" :href="`#pathway-${pathway.id}`" @click="focusPathway(pathway.id)">{{ pathway.title }}</a></nav>

    <section v-for="pathway in groups" :key="pathway.id" class="pathway" :aria-labelledby="`pathway-${pathway.id}`">
      <div class="pathway-head"><h2 :id="`pathway-${pathway.id}`" tabindex="-1">{{ pathway.title }}</h2><p>{{ pathway.summary }}</p></div>
      <div class="catalog-grid">
        <article v-for="{ entry, course, progress } in pathway.items" :key="entry.catalogId" class="catalog-card" :class="[`tone-${entry.color}`, { soon: !isAvailable(entry) }]">
          <div class="card-top"><SubjectToken :subject="entry.subject" :tone="entry.color" size="sm"/><span v-if="course" class="status status--ready">In My learning</span><span v-else-if="!isAvailable(entry)" class="status">Being written</span></div>
          <p class="level"><template v-if="numbered(pathway)">Course {{ entry.order }} · </template>{{ entry.level }}</p>
          <h3><RouterLink class="catalog-link" :to="`/library/${entry.catalogId}`">{{ entry.title }}<span class="sr-only">{{ isAvailable(entry) ? '' : ' (being written)' }}</span></RouterLink></h3>
          <p>{{ entry.summary }}</p>
          <p class="facts">{{ entry.lessonCount }} lessons · {{ entry.moduleCount }} modules · {{ hours(entry.minutes) }}</p>
          <p v-if="progress" class="facts facts--progress">{{ progress.tried }} of {{ progress.total }} lessons practised</p>
          <p v-else-if="!isAvailable(entry)" class="facts facts--progress">Not open yet. You can read the outline.</p>
          <CourseRatingSummary v-if="isAvailable(entry)" class="catalog-rating" :entry="entry" :label="entry.title"/>
        </article>
      </div>
    </section>

  </section>
</template>

<style scoped>
.library-page{display:grid;gap:var(--s-7)}
.library-page>*{min-width:0}
.library-page>.page-head{margin-bottom:0}
.pathway-jumps{display:flex;align-items:center;flex-wrap:wrap;gap:var(--s-2);margin-top:calc(-1 * var(--s-5))}
.pj-label{margin-right:var(--s-1);color:var(--ink-3);font-size:var(--t-label);font-weight:600}
.pathway-jumps a{display:inline-flex;align-items:center;min-height:44px;padding:var(--s-2) var(--s-4);border-radius:var(--r-pill);background:var(--surface);color:var(--ink);font-size:var(--t-small);font-weight:600;text-decoration:none;box-shadow:inset 0 0 0 1.5px var(--line),var(--edge-sm) var(--line);transition:background-color var(--dur-ui) ease}
.pathway-jumps a:active{transform:translateY(2px);box-shadow:inset 0 0 0 1.5px var(--line),0 1px 0 var(--line)}
@media (hover:hover) and (pointer:fine){.pathway-jumps a:hover{background:var(--sunken)}}
.pathway-head h2{margin-bottom:var(--s-1);scroll-margin-top:var(--s-5)}.pathway-head h2:focus{outline:none}.pathway-head h2:focus-visible{outline:3px solid var(--focus);outline-offset:5px;border-radius:var(--r-xs)}
.pathway-head p{max-width:40rem;margin:0 0 var(--s-4);color:var(--ink-2)}
.catalog-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:var(--s-4)}
/* White link cards with the subject's colour band; the title link covers the card */
.catalog-card{position:relative;display:flex;flex-direction:column;gap:var(--s-2);min-width:0;padding:calc(16px + var(--s-5)) var(--s-5) var(--s-5);border-radius:var(--r-lg);background:var(--surface);overflow:hidden;box-shadow:inset 0 0 0 1px var(--line),var(--edge) var(--line);transition:transform var(--dur-press) var(--ease-out),box-shadow var(--dur-press) var(--ease-out)}
.catalog-card::before{content:"";position:absolute;inset:0 0 auto 0;height:16px;background:var(--tone,var(--forest))}
.catalog-card.soon{box-shadow:inset 0 0 0 1px var(--line)}.catalog-card.soon::before{background:var(--line)}
.catalog-card:not(.soon):active{transform:translateY(3px);box-shadow:inset 0 0 0 1px var(--line),0 1px 0 var(--line)}
@media (hover:hover) and (pointer:fine){.catalog-card:not(.soon):hover{background:var(--sunken)}}
.catalog-card:has(.catalog-link:focus-visible){outline:3px solid var(--focus);outline-offset:3px}
.card-top{display:flex;align-items:center;justify-content:space-between;gap:var(--s-3)}
.status{display:inline-flex;align-items:center;gap:6px;min-height:24px;padding:2px 10px;border-radius:var(--r-pill);background:var(--sunken);color:var(--ink-2);font-size:var(--t-label);font-weight:600}
.status::before{content:"";width:8px;height:8px;border-radius:50%;background:currentColor}
.status--ready{background:var(--success-tint);color:var(--success-ink)}
.level{margin:var(--s-2) 0 0;color:var(--ink-3);font-size:var(--t-label);font-weight:600}
.catalog-card h3{margin:0;overflow-wrap:anywhere}
.catalog-link{color:var(--ink);text-decoration:none}.catalog-link::after{content:"";position:absolute;inset:0;z-index:1}.catalog-link:focus-visible{outline:none}
.catalog-link:hover{text-decoration:underline}
.catalog-card p{margin:0;color:var(--ink-2);font-size:var(--t-small)}
.facts{margin-top:auto!important;padding-top:var(--s-2);font-size:var(--t-label)!important;font-weight:600}
.facts--progress{margin-top:0!important;padding-top:0}
.catalog-rating{position:relative;z-index:2;padding-top:var(--s-1)}
@media(max-width:700px){.catalog-card{padding:calc(16px + var(--s-4)) var(--s-4) var(--s-4)}.pathway-jumps{margin-top:calc(-1 * var(--s-4))}.pj-label{flex-basis:100%}}
</style>
