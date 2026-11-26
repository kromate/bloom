<script setup lang="ts">
import { computed, nextTick, reactive, ref, toRaw, watch } from 'vue'
import { validateExperience } from '../lessonExperience.js'
import { isRecord, type Lesson, type LessonActivity, type LessonMedia } from '../domain.js'
// Authoring controls for lesson.experience ({ version: 1, media, activities }). It edits the reactive lesson in place and makes no
// store, network or upload calls; the containing form decides whether to save. Fields mirror validateExperience exactly. List-style
// fields (pairs, items, rubric) are newline textareas: the raw draft is always kept, and while a draft has a problem the stored array
// is emptied so the shared validator refuses to save it, rather than quietly saving a version that dropped the learner's lines.
const props = defineProps<{lesson:Lesson}>()
const uid = `mae-${Math.random().toString(36).slice(2, 8)}`
const MAX_ITEMS = 4

type ItemKind='image'|'audio'|'speech'|'match'|'order'|'write'|'speak'
type EditableItem=LessonMedia|LessonActivity
interface Field {name:string;label:string;control:string;max?:number;hint?:string;rows?:number;minItems?:number;maxItems?:number;distinct?:boolean}
interface Group {name:'media'|'activities';title:string;note:string;list:EditableItem[];entries:Array<{item:EditableItem;index:number}>;adds:ItemKind[]}
const KIND_LABELS:Record<ItemKind,string> = { image: 'Image', audio: 'Audio', speech: 'Device voice', match: 'Matching', order: 'Ordering', write: 'Writing', speak: 'Speaking' }
const ID_FIELD = { name: 'id', label: 'ID', control: 'text', max: 80, hint: 'Lowercase letters, numbers and hyphens. Must be unique in this lesson.' }
const CAPTION = { name: 'caption', label: 'Caption', control: 'text', max: 160 }
const ATTRIBUTION = { name: 'attribution', label: 'Credit and licence', control: 'text', max: 160, hint: 'Who made it and under what terms it may be used.' }
const SOURCE = { name: 'sourceUrl', label: 'Source link (optional)', control: 'optional', hint: 'A full https:// address. Bloom only links to it; nothing is fetched.' }
const SRC = { name: 'src', label: 'Address', control: 'text', hint: 'A full https:// address, or a bundled /learning/ file. Bloom does not fetch or upload it here.' }
const TRANSCRIPT = { name: 'transcript', label: 'Transcript', control: 'area', rows: 5, max: 3000, hint: 'Always shown to learners. For device voice this is also the text that is read aloud.' }
const LOCALE = { name: 'locale', label: 'Language code', control: 'text', hint: 'For example en-GB, ig, ibb, yo or ha.' }
const PROMPT = { name: 'prompt', label: 'Prompt', control: 'area', rows: 3, max: 1200 }
const EXPLANATION = { name: 'explanation', label: 'Explanation', control: 'area', rows: 3, max: 1200, hint: 'Shown after the learner checks or reviews their work.' }
const SAMPLE = { name: 'sample', label: 'Example response', control: 'area', rows: 5, max: 3000, hint: 'Hidden until the learner chooses to review.' }
const FIELDS:Record<ItemKind,Field[]> = {
  image: [SRC, { name: 'alt', label: 'Description for screen readers', control: 'area', rows: 3, max: 500, hint: 'Describe what the image shows and why it matters.' }, CAPTION, ATTRIBUTION, SOURCE],
  audio: [SRC, CAPTION, TRANSCRIPT, LOCALE, ATTRIBUTION, SOURCE],
  speech: [CAPTION, TRANSCRIPT, { ...LOCALE, hint: 'Must match the language of the transcript. Devices without a voice for it will show the transcript only.' }, ATTRIBUTION, SOURCE],
  match: [PROMPT, { name: 'pairs', label: 'Pairs', control: 'pairs', rows: 5, minItems: 2, maxItems: 6, max: 160, hint: 'One pair per line as: left = right. 2–6 pairs; each side must be different.' }, EXPLANATION],
  order: [PROMPT, { name: 'items', label: 'Items in the correct order', control: 'lines', rows: 5, minItems: 2, maxItems: 8, max: 180, distinct: true, hint: 'One item per line, first to last. 2–8 different items. Learners see them shuffled.' }, EXPLANATION],
  write: [PROMPT, SAMPLE, { name: 'rubric', label: 'Self-review checklist', control: 'lines', rows: 4, minItems: 1, maxItems: 6, max: 300, hint: 'One criterion per line; 1–6.' }, { name: 'minWords', label: 'Word target (optional)', control: 'int', hint: 'A whole number from 0 to 1,000.' }, { name: 'durationSeconds', label: 'Timed practice length in seconds (optional)', control: 'int', hint: 'Adds a start, pause and reset timer for learners, for example 2400 for a 40-minute exam task. A whole number from 10 to 3,600.' }, EXPLANATION],
  speak: [PROMPT, SAMPLE, { name: 'rubric', label: 'Self-review checklist', control: 'lines', rows: 4, minItems: 1, maxItems: 6, max: 300, hint: 'One criterion per line; 1–6.' }, { name: 'durationSeconds', label: 'Suggested length in seconds (optional)', control: 'int', hint: 'A whole number from 10 to 3,600.' }, { name: 'locale', label: 'Language code (optional)', control: 'optional', hint: 'Only if the speaking task is in a specific language.' }, EXPLANATION],
}
const fieldsFor = (group:Group, item:EditableItem):Field[] => [ID_FIELD, ...FIELDS[kindOf(group, item)]]
const kindOf = (group:Group, item:EditableItem):ItemKind => group.name === 'media' ? ('kind' in item?item.kind:'image') : ('type' in item?item.type:'write')

// New items start valid but obviously placeholder, so authors replace them deliberately; nothing is generated for them.
const DEFAULTS = {
  image: { kind: 'image', src: 'https://example.com/replace-this-image.webp', alt: 'Replace with a description of the image.', caption: 'Replace with a caption', attribution: 'Replace with the creator and licence' },
  audio: { kind: 'audio', src: 'https://example.com/replace-this-audio.mp3', caption: 'Replace with a caption', transcript: 'Replace with the full transcript.', locale: 'en-GB', attribution: 'Replace with the speaker and licence' },
  speech: { kind: 'speech', caption: 'Replace with a caption', transcript: 'Replace with the text the device should read.', locale: 'en-GB', attribution: 'Written by the course author' },
  match: { type: 'match', prompt: 'Match each item with its pair.', pairs: [{ left: 'Item one', right: 'Match one' }, { left: 'Item two', right: 'Match two' }], explanation: 'Replace with why these pairs belong together.' },
  order: { type: 'order', prompt: 'Put these in the correct order.', items: ['First', 'Second', 'Third'], explanation: 'Replace with why this order is correct.' },
  write: { type: 'write', prompt: 'Replace with a writing task.', sample: 'Replace with an example response.', rubric: ['Answers the prompt'], explanation: 'Replace with why the example works.' },
  speak: { type: 'speak', prompt: 'Replace with a speaking task.', sample: 'Replace with an example of what a good answer covers.', rubric: ['Answers the prompt'], explanation: 'Replace with why the example works.' },
}

const media = computed<LessonMedia[]>(() => props.lesson.experience?.media || [])
const activities = computed<LessonActivity[]>(() => props.lesson.experience?.activities || [])
const entriesOf = (list:EditableItem[]) => list.map((item, index) => ({ item, index }))
const groups = computed<Group[]>(() => [
  { name: 'media', title: 'Media', note: 'Up to four images, audio clips or device-voice items.', list: media.value, entries: entriesOf(media.value), adds: ['image', 'audio', 'speech'] },
  { name: 'activities', title: 'Practice activities', note: 'Up to four. Matching and ordering are practice only; writing and speaking use self-review.', list: activities.value, entries: entriesOf(activities.value), adds: ['match', 'order', 'write', 'speak'] },
])

// ---- Stable keys and draft text -----------------------------------------------------------------------------------
const keys = new WeakMap<object,string>(); let counter = 0
const keyOf = (item:EditableItem):string => { const raw = toRaw(item); let key=keys.get(raw);if(!key){key=`k${++counter}`;keys.set(raw,key)}return key }
const drafts = reactive<Record<string,{raw:string;error:string}>>({}) // `${itemKey}:${field}` -> { raw, error }
const fid = (item:EditableItem, name:string) => `${uid}-${keyOf(item)}-${name}`
const draftId = (item:EditableItem, field:Field) => `${keyOf(item)}:${field.name}`

// Exactly the keys validateExperience permits for each kind/type. Anything else is stale and removed, so switching or importing
// never leaves e.g. a src on speech or minWords on speak behind.
const ALLOWED:Record<ItemKind,string[]> = {
  image: ['id', 'kind', 'src', 'alt', 'caption', 'attribution', 'sourceUrl'],
  audio: ['id', 'kind', 'src', 'transcript', 'locale', 'caption', 'attribution', 'sourceUrl'],
  speech: ['id', 'kind', 'transcript', 'locale', 'caption', 'attribution', 'sourceUrl'],
  match: ['id', 'type', 'prompt', 'pairs', 'explanation'],
  order: ['id', 'type', 'prompt', 'items', 'explanation'],
  write: ['id', 'type', 'prompt', 'sample', 'rubric', 'minWords', 'durationSeconds', 'explanation'],
  speak: ['id', 'type', 'prompt', 'sample', 'rubric', 'durationSeconds', 'explanation', 'locale'],
}
const OPTIONAL:Partial<Record<ItemKind,string[]>> = { image: ['sourceUrl'], audio: ['sourceUrl'], speech: ['sourceUrl'], write: ['minWords', 'durationSeconds'], speak: ['durationSeconds', 'locale'] }
function prune(group:Group, item:EditableItem) {
  if (!isRecord(item)) return
  const kind = kindOf(group, item); const allowed = ALLOWED[kind]
  if (!allowed) return
  for (const key of Object.keys(item)) if (!allowed.includes(key)) delete item[key]
  for (const key of OPTIONAL[kind] || []) {
    const value = item[key]
    if (key in item && (value === undefined || value === null || value === '' || (typeof value === 'string' && !value.trim()) || (typeof value === 'number' && Number.isNaN(value)))) delete item[key]
  }
  if (kind === 'match' && Array.isArray(item.pairs)) {
    for (const pair of item.pairs) if (pair && typeof pair === 'object') for (const key of Object.keys(pair)) if (key !== 'left' && key !== 'right') delete pair[key]
  }
}
function pruneAll() {
  const experience = props.lesson?.experience
  if (!experience || typeof experience !== 'object' || Array.isArray(experience)) return
  if (experience.version !== 1) experience.version = 1
  if(isRecord(experience))for (const key of Object.keys(experience)) if (!['version', 'media', 'activities'].includes(key)) delete experience[key]
  for (const group of groups.value) for (const { item } of group.entries) prune(group, item)
}
watch(() => props.lesson?.experience, pruneAll, { immediate: true })
function ensure() {
  const current = props.lesson.experience
  if (current && typeof current === 'object') {
    if (!Array.isArray(current.media)) current.media = []
    if (!Array.isArray(current.activities)) current.activities = []
    pruneAll()
    return current
  }
  props.lesson.experience = { version: 1, media: [], activities: [] }
  return props.lesson.experience
}
function newId(prefix:string) {
  const used = new Set([...media.value, ...activities.value].map(item => item?.id))
  for (let n = 1; n < 100; n++) if (!used.has(`${prefix}-${n}`)) return `${prefix}-${n}`
  return `${prefix}-${Date.now().toString(36)}`
}

// ---- Field edits --------------------------------------------------------------------------------------------------
const setText = (item:EditableItem, name:string, value:string) => { if(isRecord(item))item[name] = value }
const setOptional = (item:EditableItem, name:string, value:string) => { if(!isRecord(item))return;if (value.trim()) item[name] = value; else delete item[name] }
const setInt = (item:EditableItem, name:string, value:string) => { if(!isRecord(item))return;if (value === '') delete item[name]; else item[name] = Number(value) }
const fieldValue=(item:EditableItem,name:string):unknown=>isRecord(item)?item[name]:''
const eventValue=(event:Event):string=>event.currentTarget instanceof HTMLInputElement||event.currentTarget instanceof HTMLTextAreaElement?event.currentTarget.value:''
const itemTitle=(item:EditableItem):string=>{for(const name of ['caption','prompt','id']){const value=fieldValue(item,name);if(typeof value==='string'&&value)return value}return'Untitled'}

function parseLines(raw:string, field:Field):{error:string}|{value:string[]|Array<{left:string;right:string}>} {
  const lines:Array<{text:string;line:number}> = []
  raw.split('\n').forEach((line, index) => { if (line.trim()) lines.push({ text: line.trim(), line: index + 1 }) })
  const count = lines.length
  if (!count) return { error: `Add at least ${field.minItems === 1 ? 'one line' : `${field.minItems} lines`}.` }
  const minItems=field.minItems||1,maxItems=field.maxItems||MAX_ITEMS,max=field.max||300
  if (count < minItems) return { error: `Add at least ${minItems} lines; you have ${count}.` }
  if (count > maxItems) return { error: `Use at most ${maxItems} lines; you have ${count}.` }
  if (field.control === 'pairs') {
    const pairs = []
    for (const { text, line } of lines) {
      const at = text.indexOf('=')
      if (at < 0) return { error: `Line ${line} needs “left = right”.` }
      const left = text.slice(0, at).trim(); const right = text.slice(at + 1).trim()
      if (!left || !right) return { error: `Line ${line} needs text on both sides of “=”.` }
      if (left.length > max || right.length > max) return { error: `Line ${line} is too long; each side can have ${max} characters.` }
      pairs.push({ left, right })
    }
    if (new Set(pairs.map(pair => pair.left)).size !== pairs.length || new Set(pairs.map(pair => pair.right)).size !== pairs.length) return { error: 'Each side of a matching game needs different items.' }
    return { value: pairs }
  }
  const long = lines.find(entry => entry.text.length > max)
  if (long) return { error: `Line ${long.line} has ${long.text.length} characters; the limit is ${max}.` }
  const values = lines.map(entry => entry.text)
  if (field.distinct && new Set(values).size !== values.length) return { error: 'Each line must be different.' }
  return { value: values }
}
function setLines(item:EditableItem, field:Field, raw:string) {
  const result = parseLines(raw, field)
  const error='error'in result?result.error:''
  drafts[draftId(item, field)] = { raw, error }
  if(isRecord(item))item[field.name] = error ? [] : 'value'in result?result.value:[]
}
function draftValue(item:EditableItem, field:Field):string {
  const draft = drafts[draftId(item, field)]
  if (draft) return draft.raw
  const value = fieldValue(item,field.name)
  if (!Array.isArray(value)) return ''
  return value.map(entry => (field.control === 'pairs' ? `${entry?.left ?? ''} = ${entry?.right ?? ''}` : String(entry))).join('\n')
}
const draftError = (item:EditableItem, field:Field) => drafts[draftId(item, field)]?.error || ''
const hasDraftError = (item:EditableItem) => Object.keys(drafts).some(key => key.startsWith(`${keyOf(item)}:`) && Boolean(drafts[key]?.error))
const lengthOf = (item:EditableItem, field:Field) => {const value=fieldValue(item,field.name);return typeof value==='string'?value.length:0}

// ---- Validation feedback (never blocks typing) --------------------------------------------------------------------
function problemOf(group:Group, item:EditableItem) {
  try { validateExperience({ version: 1, media: group.name === 'media' && 'kind'in item ? [item] : [], activities: group.name === 'activities' && 'type'in item ? [item] : [] }); return '' } catch (error) { return error instanceof Error?error.message:'This item is invalid.' }
}
const itemProblem = (group:Group, item:EditableItem) => (hasDraftError(item) ? '' : problemOf(group, item))
const needsAttention = (group:Group, item:EditableItem) => hasDraftError(item) || !!problemOf(group, item)
const overall = computed(() => {
  const experience = props.lesson?.experience
  if (!experience) return { attention: 0, message: '' }
  let attention = 0
  for (const group of groups.value) for (const { item } of group.entries) if (needsAttention(group, item)) attention++
  let message = ''
  try { validateExperience(experience) } catch (error) { message = error instanceof Error?error.message:'This experience is invalid.' }
  return { attention, message }
})

// ---- Add, move and remove -----------------------------------------------------------------------------------------
const announcement = ref('')
let tick = false
function announce(message:string) { tick = !tick; announcement.value = message + (tick ? '' : ' ') }
const headings:Partial<Record<Group['name'],HTMLElement>> = {}
const setHeading = (name:Group['name']) => (element:unknown) => { if (element instanceof HTMLElement) headings[name] = element }

async function add(group:Group, kind:ItemKind) {
  const experience = ensure()
  const list = group.name==='media'?experience.media:experience.activities
  if (list.length >= MAX_ITEMS) return
  const raw:unknown={version:1,media:group.name==='media'?[{id:newId(kind),...DEFAULTS[kind]}]:[],activities:group.name==='activities'?[{id:newId(kind),...DEFAULTS[kind]}]:[]}
  validateExperience(raw)
  if(!raw)return
  const added=group.name==='media'?raw.media[0]:raw.activities[0]
  if(!added)return
  if(group.name==='media'&&'kind'in added)experience.media.push(added)
  else if(group.name==='activities'&&'type'in added)experience.activities.push(added)
  announce(`${KIND_LABELS[kind]} added. ${list.length} of ${MAX_ITEMS} used.`)
  await nextTick()
  const details = document.getElementById(`${uid}-${keyOf(added)}`)
  if (details instanceof HTMLDetailsElement) { details.open = true; details.querySelector<HTMLElement>('summary')?.focus() }
}
async function shift(group:Group, index:number, direction:-1|1) {
  const experience=props.lesson.experience;if(!experience)return
  const list:EditableItem[]=group.name==='media'?experience.media:experience.activities; const target = index + direction
  if (!Array.isArray(list) || target < 0 || target >= list.length) return
  const item = list[index]; if(!item)return;list.splice(index, 1); list.splice(target, 0, item)
  announce(`${KIND_LABELS[kindOf(group, item)]} moved to position ${target + 1} of ${list.length}.`)
  await nextTick()
  const wanted = document.getElementById(`${uid}-${keyOf(item)}-${direction < 0 ? 'up' : 'down'}`)
  const other = document.getElementById(`${uid}-${keyOf(item)}-${direction < 0 ? 'down' : 'up'}`)
  const button=wanted instanceof HTMLButtonElement&&!wanted.disabled?wanted:other instanceof HTMLButtonElement?other:null;button?.focus()
}
async function remove(group:Group, index:number) {
  const experience=props.lesson.experience;if(!experience)return
  const list:EditableItem[]=group.name==='media'?experience.media:experience.activities
  if (!Array.isArray(list) || index >= list.length) return
  const [item] = list.splice(index, 1)
  if(!item)return
  for (const key of Object.keys(drafts)) if (key.startsWith(`${keyOf(item)}:`)) delete drafts[key]
  announce(`${KIND_LABELS[kindOf(group, item)]} removed. ${list.length} of ${MAX_ITEMS} used.`)
  await nextTick()
  headings[group.name]?.focus()
}
</script>

<template>
  <section class="editor" :aria-labelledby="`${uid}-title`">
    <p class="sr-only" role="status" aria-live="polite" aria-atomic="true">{{ announcement }}</p>
    <header>
      <h3 :id="`${uid}-title`">Media and practice <span class="optional">optional</span></h3>
      <p class="hint">Add images, captioned audio, device voice, and practice activities. Links are only stored; nothing is uploaded or fetched here. Replace every starter text before publishing.</p>
      <p class="overall" :class="{ bad: overall.attention || overall.message }" role="status">
        <template v-if="!lesson.experience || (!media.length && !activities.length)">No media or activities yet.</template>
        <template v-else-if="overall.attention">{{ overall.attention }} {{ overall.attention === 1 ? 'item needs' : 'items need' }} attention before this lesson can be saved.</template>
        <template v-else-if="overall.message">{{ overall.message }}</template>
        <template v-else>Everything here passes Bloom’s checks.</template>
      </p>
    </header>

    <section v-for="group in groups" :key="group.name" class="group" :aria-labelledby="`${uid}-${group.name}-h`">
      <h4 :id="`${uid}-${group.name}-h`" :ref="setHeading(group.name)" tabindex="-1">{{ group.title }} <span class="count">{{ group.list.length }} of {{ MAX_ITEMS }}</span></h4>
      <p class="hint">{{ group.note }}</p>

      <details v-for="({ item, index }, position) in group.entries" :id="`${uid}-${keyOf(item)}`" :key="keyOf(item)" class="item">
        <summary>
          <span class="badge">{{ KIND_LABELS[kindOf(group, item)] || 'Item' }}</span>
          <span class="title">{{ itemTitle(item) }}</span>
          <span v-if="needsAttention(group, item)" class="flag">Needs attention</span>
        </summary>
        <fieldset class="fields">
          <legend class="sr-only">{{ KIND_LABELS[kindOf(group, item)] }} {{ position + 1 }} details</legend>
          <p v-if="itemProblem(group, item)" class="problem">{{ itemProblem(group, item) }}</p>
          <p v-if="kindOf(group, item) === 'speech'" class="hint">Device voice is a listening aid read by the learner’s device. It is not a native recording and does not check pronunciation. Learners without a matching voice see the transcript only.</p>

          <div v-for="field in fieldsFor(group, item)" :key="field.name" class="field">
            <label :for="fid(item, field.name)">{{ field.label }}</label>
            <textarea v-if="field.control === 'area'" :id="fid(item, field.name)" :value="String(fieldValue(item,field.name) ?? '')" :rows="field.rows" :aria-describedby="`${fid(item, field.name)}-hint`" @input="setText(item, field.name, eventValue($event))"></textarea>
            <textarea v-else-if="field.control === 'lines' || field.control === 'pairs'" :id="fid(item, field.name)" :value="draftValue(item, field)" :rows="field.rows" spellcheck="false" :aria-invalid="!!draftError(item, field)" :aria-describedby="`${fid(item, field.name)}-hint${draftError(item, field) ? ` ${fid(item, field.name)}-error` : ''}`" @input="setLines(item, field, eventValue($event))"></textarea>
            <input v-else-if="field.control === 'int'" :id="fid(item, field.name)" type="number" step="1" inputmode="numeric" :value="String(fieldValue(item,field.name) ?? '')" :aria-describedby="`${fid(item, field.name)}-hint`" @input="setInt(item, field.name, eventValue($event))">
            <input v-else-if="field.control === 'optional'" :id="fid(item, field.name)" type="text" inputmode="url" autocomplete="off" spellcheck="false" :value="String(fieldValue(item,field.name) ?? '')" :aria-describedby="`${fid(item, field.name)}-hint`" @input="setOptional(item, field.name, eventValue($event))">
            <input v-else :id="fid(item, field.name)" type="text" autocomplete="off" :spellcheck="field.name === 'caption' || field.name === 'attribution'" :value="String(fieldValue(item,field.name) ?? '')" :aria-describedby="`${fid(item, field.name)}-hint`" @input="setText(item, field.name, eventValue($event))">
            <small :id="`${fid(item, field.name)}-hint`" class="hint">{{ field.hint }}<template v-if="field.max && field.control !== 'lines' && field.control !== 'pairs'"> <span :class="{ over: lengthOf(item, field) > (field.max || 0) }">{{ lengthOf(item, field) }} / {{ field.max }}</span></template></small>
            <p v-if="draftError(item, field)" :id="`${fid(item, field.name)}-error`" class="problem">{{ draftError(item, field) }} Your text is kept until you correct it, and this lesson cannot be saved until then.</p>
          </div>

          <div class="actions">
            <button :id="`${uid}-${keyOf(item)}-up`" class="btn" type="button" :disabled="index === 0" @click="shift(group, index, -1)">Move up<span class="sr-only"> {{ KIND_LABELS[kindOf(group, item)] }} {{ position + 1 }}</span></button>
            <button :id="`${uid}-${keyOf(item)}-down`" class="btn" type="button" :disabled="index >= group.list.length - 1" @click="shift(group, index, 1)">Move down<span class="sr-only"> {{ KIND_LABELS[kindOf(group, item)] }} {{ position + 1 }}</span></button>
            <button class="btn danger" type="button" @click="remove(group, index)">Remove<span class="sr-only"> {{ KIND_LABELS[kindOf(group, item)] }} {{ position + 1 }}</span></button>
          </div>
        </fieldset>
      </details>

      <div class="actions adds">
        <button v-for="kind in group.adds" :key="kind" class="btn primary" type="button" :disabled="group.list.length >= MAX_ITEMS" @click="add(group, kind)">Add {{ KIND_LABELS[kind].toLowerCase() }}</button>
      </div>
      <p v-if="group.list.length >= MAX_ITEMS" class="hint">This lesson has the maximum of {{ MAX_ITEMS }}. Remove one to add another.</p>
    </section>
  </section>
</template>

<style scoped>
.editor{display:grid;gap:18px;min-width:0;margin:20px 0;padding:16px 18px;border:1px solid var(--border);border-radius:16px;background:#f4f8ed}
header{display:grid;gap:6px;min-width:0}
h3{margin:0;font-size:1.05rem}
h4{margin:0;font-size:.95rem}
h4:focus-visible{outline:3px solid #83b9ee;outline-offset:2px}
.optional,.count{margin-left:6px;color:var(--muted);font-size:.78rem;font-weight:600}
.hint{margin:0;color:var(--muted);font-size:.82rem;line-height:1.5;overflow-wrap:anywhere}
.overall{margin:0;padding:8px 12px;border-radius:12px;background:#fff;font-size:.88rem;font-weight:700;overflow-wrap:anywhere}
.overall.bad{background:#fff3cf}
.group{display:grid;gap:10px;min-width:0}
.item{min-width:0;border:1px solid var(--border);border-radius:14px;background:#fff}
.item summary{display:flex;flex-wrap:wrap;align-items:center;gap:8px;min-height:44px;padding:8px 12px;cursor:pointer;font-weight:800}
.badge{padding:2px 10px;border-radius:999px;background:var(--sky);font-size:.76rem}
.title{min-width:0;flex:1 1 140px;overflow-wrap:anywhere}
.flag{padding:2px 10px;border-radius:999px;background:var(--sun);font-size:.76rem}
.fields{display:grid;gap:14px;min-width:0;margin:0;padding:4px 12px 14px;border:0}
.field{display:grid;gap:5px;min-width:0}
.field label{font-weight:800;font-size:.9rem}
input,textarea{width:100%;min-width:0;min-height:44px;padding:10px 12px;border:2px solid var(--border);border-radius:12px;background:#fff;color:var(--ink);font:inherit;overflow-wrap:anywhere}
textarea{resize:vertical;line-height:1.5}
input[aria-invalid='true'],textarea[aria-invalid='true']{border-color:#c4452f}
.over{color:#9a4638;font-weight:800}
.problem{margin:0;padding:8px 12px;border-radius:12px;background:#fde8e2;color:#7a2f22;font-size:.86rem;font-weight:700;line-height:1.5;overflow-wrap:anywhere}
.actions{display:flex;flex-wrap:wrap;gap:10px;min-width:0}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;min-width:44px;max-width:100%;padding:10px 16px;border:2px solid var(--border);border-radius:999px;background:#fff;color:var(--ink);font:inherit;font-weight:800;cursor:pointer;text-align:center;transition:background var(--dur-fast,140ms) var(--ease-ui,ease)}
.btn:hover:not(:disabled){background:#eef5e3}
.btn.primary{border-color:var(--primary);color:var(--primary)}
.btn.danger{border-color:#c4452f;color:#9a4638}
.btn:disabled{opacity:.55;cursor:not-allowed}
.btn:focus-visible,input:focus-visible,textarea:focus-visible,.item summary:focus-visible{outline:3px solid #83b9ee;outline-offset:2px}
.sr-only{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
@media (max-width:360px){.editor{padding:12px}.btn{padding:10px 12px}}
@media (prefers-reduced-motion:reduce){.btn{transition:none}}
[data-motion='reduced'] .btn{transition:none}
</style>
