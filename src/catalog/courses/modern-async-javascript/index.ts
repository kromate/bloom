import { referenceSources } from '../../references.js'
import syntax from './m1-modern-syntax.js'
import modules from './m2-modules.js'
import classes from './m3-classes.js'
import promises from './m4-promises.js'
import asyncFetch from './m5-async-fetch.js'
import capstone from './m6-capstone.js'

// Original lessons written for Bloom. The linked reference is metadata only: nothing from it is copied or adapted here.
// Lesson and module IDs are permanent. Change a lesson’s wording freely, but never reuse or rename an ID; bump the revision in the manifest.
export default {
  catalogId: 'js-modern-async',
  title: 'Modern & Async JavaScript',
  subject: 'JavaScript programming',
  goal: 'Write modern JavaScript and fetch data without losing track of errors.',
  pathName: 'JavaScript pathway',
  color: 'sun',
  modules: [
    { id: 'modern-syntax', title: 'Modern syntax', summary: 'Destructuring, spread, rest and optional chaining.' },
    { id: 'modules', title: 'Modules', summary: 'Imports, exports and organising files.' },
    { id: 'classes', title: 'Classes & objects', summary: 'Classes, methods, and when composition is simpler.' },
    { id: 'promises', title: 'Promises', summary: 'From callbacks to promises, chaining and failure.' },
    { id: 'async-fetch', title: 'async/await & fetch', summary: 'Async functions, fetching JSON and handling errors.' },
    { id: 'capstone-data-fetch', title: 'Capstone: data-fetch utility', summary: 'Plan and build a small module that fetches and reshapes data.' },
  ],
  lessons: [...syntax, ...modules, ...classes, ...promises, ...asyncFetch, ...capstone],
  sources: referenceSources(['mdn-javascript']),
}
