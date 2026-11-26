<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import MarketplaceFeed from '../components/MarketplaceFeed.vue'
import SubjectToken from '../components/SubjectToken.vue'
import { curatedSources } from '../data/demo.js'
import { bloom } from '../store.js'
import { readableError } from '../runtime.js'

const router=useRouter();const route=useRoute()
// Resources stays the default. Courses and Mentors mount (and call the marketplace) only once chosen.
const BROWSE=[['resources','Resources'],['courses','Courses'],['mentors','Mentors']] as const
type BrowseKey = typeof BROWSE[number][0]
type CuratedSource = typeof curatedSources[number]
const isBrowseKey=(value:unknown):value is BrowseKey=>typeof value==='string'&&BROWSE.some(([key])=>key===value)
const browse=computed<BrowseKey>(()=>isBrowseKey(route.query.browse)?route.query.browse:'resources')
const visited=ref<Set<BrowseKey>>(new Set([browse.value]))
watch(browse,(key: BrowseKey)=>{visited.value=new Set([...visited.value,key])})
function choose(key: BrowseKey){visited.value=new Set([...visited.value,key]);router.replace({path:'/discover',query:key==='resources'?{}:{browse:key}})}
const query=ref('');const subject=ref('All');const dialog=ref<HTMLDialogElement|null>(null);const selectedSource=ref<CuratedSource|null>(null);const selectedCourseId=ref('');const busy=ref(false);const message=ref('');const pickerError=ref('')
const subjects=['All',...new Set(curatedSources.map(item=>item.subject))]
const results=computed(()=>curatedSources.filter(item=>(subject.value==='All'||item.subject===subject.value)&&`${item.title} ${item.owner} ${item.summary}`.toLowerCase().includes(query.value.trim().toLowerCase())))
function resetFilters(){query.value='';subject.value='All'}
async function openCoursePicker(source: CuratedSource){selectedSource.value=source;selectedCourseId.value=bloom.courses.value[0]?.id||'';message.value='';pickerError.value='';await nextTick();dialog.value?.showModal()}
function goCreate(){dialog.value?.close();router.push({path:'/create',query:{mode:'ai'}})}
async function addToCourse(){const course=bloom.getCourse(selectedCourseId.value);const source=selectedSource.value;if(!course||!source)return;if(course.sources.some(item=>item.id===source.id||item.url===source.url)){message.value='That source is already in this course.';dialog.value?.close();return}busy.value=true;pickerError.value='';try{await bloom.saveCourse({...course,sources:[...course.sources,{id:source.id,title:source.title,owner:source.owner,url:source.url,summary:source.summary}]});message.value=`Added “${source.title}” to ${course.title}.`;dialog.value?.close()}catch(cause){pickerError.value=readableError(cause)||'Bloom could not add this source.'}finally{busy.value=false}}
</script>

<template>
  <section>
    <header class="page-head"><div><p class="eyebrow">Discover</p><h1>Good places to begin.</h1><p>Search a small catalog of useful links, then keep the ones you want with a course.</p></div></header>
    <div class="browse-bar"><div class="mk-tabs" role="group" aria-label="What to browse"><button v-for="[key,label] in BROWSE" :key="key" type="button" :aria-pressed="browse===key" @click="choose(key)">{{ label }}</button></div><RouterLink class="mk-link" to="/studio">Teach &amp; earn →</RouterLink></div>
    <div v-if="visited.has('courses')" v-show="browse==='courses'"><h2 class="sr-only">Community courses</h2><MarketplaceFeed kind="digital-content"/></div>
    <div v-if="visited.has('mentors')" v-show="browse==='mentors'"><h2 class="sr-only">Mentors</h2><MarketplaceFeed kind="appointment"/></div>
    <div v-show="browse==='resources'">
    <div class="discover-tools"><label><span class="sr-only">Search sources</span><input v-model="query" class="search-input" placeholder="Search the starter library"></label><div class="filters" aria-label="Filter by subject"><button v-for="item in subjects" :key="item" :class="{active:subject===item}" :aria-pressed="subject===item" @click="subject=item">{{ item }}</button></div></div>
    <RouterLink class="ask-entry" :to="{path:'/ask',query:{intent:'search'}}">Want something specific? Ask Bloom to search the web <span aria-hidden="true">→</span></RouterLink>
    <p v-if="message" class="success" role="status">{{ message }}</p>
    <div v-if="results.length" class="source-list"><article v-for="source in results" :key="source.id" class="source-card"><div class="source-heading"><SubjectToken :subject="source.subject" :tone="source.color" size="sm"/><div><span class="pill">{{ source.subject }}</span><h2>{{ source.title }}</h2></div></div><p>{{ source.summary }}</p><span class="source-owner">{{ source.owner }} · {{ source.level }}</span><div class="source-actions"><button class="btn small" type="button" @click="openCoursePicker(source)">Add to course</button><a class="btn ghost small" :href="source.url" target="_blank" rel="noopener noreferrer">Open link <span aria-hidden="true">↗</span></a></div></article></div>
    <div v-else class="no-results"><h2>No starter link matches.</h2><p>Clear the search, or draft a course around the subject you have in mind.</p><button class="btn secondary" @click="resetFilters">Clear search and filters</button></div>
    <div class="discover-next"><div><h2>Bring another curiosity.</h2><p>Describe a goal for your tutor, or attach a link you already trust from any course page.</p></div><div class="actions"><RouterLink class="btn" :to="{path:'/create',query:{mode:'ai'}}">Draft a course with AI</RouterLink><RouterLink class="btn secondary" to="/learning">Open my courses</RouterLink></div></div>
    </div>
    <dialog ref="dialog" class="course-picker" @close="pickerError=''" @cancel="pickerError=''"><form method="dialog"><button class="dialog-close" aria-label="Close course picker">×</button></form><span class="pill">Add link</span><h2>{{ selectedSource?.title }}</h2><template v-if="bloom.courses.value.length"><label for="course-choice">Choose a course</label><select id="course-choice" v-model="selectedCourseId"><option v-for="course in bloom.courses.value" :key="course.id" :value="course.id">{{ course.title }}</option></select><p>Bloom keeps the link and its label with your course. It does not copy the page.</p><p v-if="pickerError" class="error" role="alert">{{ pickerError }}</p><button class="btn" type="button" :disabled="busy" @click="addToCourse">{{ busy?'Adding…':'Add source' }}</button></template><template v-else><p>Create a course first, then come back to add this link.</p><button class="btn" type="button" @click="goCreate">Create a course</button></template></dialog>
  </section>
</template>

<style scoped>
.discover-tools{display:grid;gap:15px;margin-bottom:28px}.discover-tools label{max-width:530px}.filters{display:flex;gap:8px;flex-wrap:wrap}.filters button{min-height:38px;padding:7px 12px;border:1px solid var(--border);border-radius:999px;background:#fff;color:var(--muted);font-weight:700}.filters button.active{background:var(--ink);color:#fff;border-color:var(--ink)}.source-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px}.source-card{display:flex;min-width:0;min-height:285px;flex-direction:column;padding:20px;border:1px solid var(--border);border-radius:20px;background:#fff;box-shadow:0 3px 0 #e1e8dd}.source-heading{display:flex;align-items:flex-start;gap:13px}.source-heading>div{min-width:0}.source-heading h2{margin:8px 0 0;font-size:1.25rem;overflow-wrap:anywhere}.source-card>p{margin:16px 0 8px;color:var(--muted);font-size:.9rem;overflow-wrap:anywhere}.source-owner{display:block;color:var(--muted);font-size:.8rem;overflow-wrap:anywhere}.source-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:auto;padding-top:18px}.no-results{padding:34px;border:1px dashed var(--border);border-radius:20px;text-align:center;background:#fff}.no-results p{color:var(--muted)}.discover-next{display:flex;justify-content:space-between;align-items:center;gap:22px;margin-top:28px;padding:24px 26px;border-radius:20px;background:var(--lilac)}.discover-next h2{margin-bottom:5px}.discover-next p{margin:0;color:var(--muted)}.course-picker{width:min(92vw,500px);max-height:calc(100dvh - 32px);overflow:auto;padding:28px;border:1px solid var(--border);border-radius:20px;color:var(--ink);background:var(--paper);box-shadow:0 20px 70px rgba(32,51,43,.25)}.course-picker::backdrop{background:rgba(32,51,43,.38)}.course-picker h2{margin:15px 0;padding-right:44px;overflow-wrap:anywhere}.course-picker label{display:block;margin-bottom:7px;font-weight:800}.course-picker select{width:100%;min-height:48px;margin-bottom:10px;padding:10px;border:1px solid var(--border);border-radius:12px;background:#fff}.course-picker p{color:var(--muted)}.course-picker p.error{color:#842e2a}.dialog-close{position:absolute;right:8px;top:8px;display:grid;place-items:center;min-width:44px;height:44px;padding:0;border:0;background:transparent;color:var(--muted);font-size:1.7rem}.course-picker>.btn{width:100%}@media(max-width:1100px){.source-list{grid-template-columns:1fr}.discover-next{align-items:flex-start;flex-direction:column}}@media(max-width:500px){.source-actions .btn{flex:1}.discover-next{padding:20px}}
@media(min-width:1600px){.source-list{grid-template-columns:repeat(3,minmax(0,1fr))}}
.browse-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 18px;margin-bottom:18px}.browse-bar .mk-tabs{margin:0}
.ask-entry{display:inline-flex;align-items:center;min-height:44px;margin:-10px 0 14px;color:var(--primary);font-weight:800;text-underline-offset:4px;overflow-wrap:anywhere}
</style>
