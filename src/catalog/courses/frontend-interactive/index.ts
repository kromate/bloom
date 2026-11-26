import { referenceSources } from '../../references.js'
import domEvents from './m1-dom-events.js'
import formsValidation from './m2-forms-validation.js'
import fetchJson from './m3-fetch-json.js'
import stateRendering from './m4-state-rendering.js'
import devtools from './m5-devtools.js'
import capstone from './m6-capstone.js'

// Original lessons written for Bloom. The linked references are metadata only: nothing from them is copied or adapted here.
// Lesson and module IDs are permanent. Change a lesson’s wording freely, but never reuse or rename an ID; bump the revision in the manifest.
export default {
  catalogId: 'fe-interactive',
  title: 'Interactive Frontend',
  subject: 'Web development',
  goal: 'Build a small interactive page and debug it with browser tools.',
  pathName: 'Frontend pathway',
  color: 'sky',
  modules: [
    { id: 'dom-events', title: 'DOM & events', summary: 'Selecting, changing and listening.' },
    { id: 'forms-validation', title: 'Forms & validation UX', summary: 'Reading input and giving useful feedback.' },
    { id: 'fetch-json', title: 'Fetch & JSON in the browser', summary: 'Requests, responses and states while waiting.' },
    { id: 'state-rendering', title: 'State & rendering', summary: 'One source of truth and a function that draws it.' },
    { id: 'devtools', title: 'Debugging with devtools', summary: 'Console, elements, network and breakpoints.' },
    { id: 'capstone-tracker', title: 'Capstone: interactive tracker', summary: 'Plan and build a small tracker page, then review it yourself.' },
  ],
  lessons: [...domEvents, ...formsValidation, ...fetchJson, ...stateRendering, ...devtools, ...capstone],
  sources: referenceSources(['mdn-learn-web-development', 'mdn-javascript', 'mdn-accessibility']),
}
