<script setup lang="ts">
import { computed } from 'vue'
import { expectationsFor } from '../lessonExperience.js'
import type { CatalogCourse, CatalogEntry, Course } from '../domain.js'
// Read-only "before you start" summary. It has no actions and stores nothing; it only presents what the course declares.
const props = withDefaults(defineProps<{ course?: Course | CatalogCourse | null; entry?: CatalogEntry | null }>(), { course: null, entry: null })
const uid = `ce-${Math.random().toString(36).slice(2, 8)}`
const list = (value: unknown): string[] => (Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string' && Boolean(item.trim())) : [])
const expectations = computed(() => {
  if (!props.course) return null
  try { return expectationsFor(props.course, props.entry || undefined) } catch { return null }
})
const view = computed(() => {
  const value = expectations.value
  if (!value) return null
  const minutes = Number(value.minutes) || 0; const lessons = Number(value.lessons) || 0
  return {
    level: typeof value.level === 'string' && value.level.trim() ? value.level : 'Set your own pace',
    time: minutes ? (minutes >= 60 ? `About ${Math.floor(minutes / 60)} h${minutes % 60 ? ` ${minutes % 60} min` : ''}` : `About ${minutes} min`) : 'Time varies',
    lessons: lessons ? `${lessons} ${lessons === 1 ? 'lesson' : 'lessons'}` : 'Lesson count to be confirmed',
    formats: list(value.formats),
    prerequisites: list(value.prerequisites),
    outcomes: list(value.outcomes),
    assessment: typeof value.assessment === 'string' ? value.assessment : '',
  }
})
</script>

<template>
  <section v-if="view" class="expectations" :aria-labelledby="`${uid}-title`">
    <header>
      <span class="pill">Before you start</span>
      <h2 :id="`${uid}-title`">What to expect</h2>
    </header>
    <dl class="facts">
      <div><dt>Level</dt><dd>{{ view.level }}</dd></div>
      <div><dt>Time</dt><dd>{{ view.time }}</dd></div>
      <div><dt>Lessons</dt><dd>{{ view.lessons }}</dd></div>
      <div v-if="view.formats.length" class="wide"><dt>Formats</dt><dd><ul class="formats"><li v-for="format in view.formats" :key="format">{{ format }}</li></ul></dd></div>
    </dl>
    <div class="columns">
      <div v-if="view.prerequisites.length">
        <h3>Helpful to know first</h3>
        <ul><li v-for="(item, index) in view.prerequisites" :key="index">{{ item }}</li></ul>
      </div>
      <div v-if="view.outcomes.length">
        <h3>What you will practise</h3>
        <ul><li v-for="(item, index) in view.outcomes" :key="index">{{ item }}</li></ul>
      </div>
    </div>
    <div v-if="view.assessment" class="assessment">
      <h3>How practice is checked</h3>
      <p>{{ view.assessment }}</p>
    </div>
  </section>
</template>

<style scoped>
.expectations{display:grid;gap:16px;min-width:0;padding:18px;border:1px solid var(--border);border-radius:20px;background:linear-gradient(180deg,#f4fbe8,#fff 55%)}
header{display:grid;gap:6px;min-width:0}
.pill{justify-self:start;padding:3px 10px;border-radius:999px;background:var(--leaf);color:var(--ink);font-size:.76rem;font-weight:800}
h2{margin:0;font-size:1.2rem}
h3{margin:0 0 6px;font-size:.95rem}
.facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:0;min-width:0}
.facts>div{min-width:0;padding:10px 12px;border-radius:14px;background:#fff;border:1px solid var(--border)}
.facts .wide{grid-column:1 / -1}
dt{color:var(--muted);font-size:.76rem;font-weight:800;text-transform:uppercase;letter-spacing:.04em}
dd{margin:2px 0 0;font-weight:800;overflow-wrap:anywhere}
.formats{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 0;padding:0;list-style:none}
.formats li{padding:4px 10px;border-radius:999px;background:var(--sky);font-size:.82rem;font-weight:700;overflow-wrap:anywhere}
.columns{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:16px;min-width:0}
.columns>div{min-width:0}
ul{margin:0;padding-left:20px;line-height:1.55}
li{overflow-wrap:anywhere}
.assessment{min-width:0;padding:12px 14px;border-radius:14px;background:#fff3cf}
.assessment p{margin:0;line-height:1.55;overflow-wrap:anywhere}
@media(max-width:600px){.facts{grid-template-columns:repeat(2,minmax(0,1fr))}.facts>div:first-child{grid-column:1/-1}}
</style>
