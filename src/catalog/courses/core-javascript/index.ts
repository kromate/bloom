import { referenceSources } from '../../references.js'
import values from './m1-values.js'
import decisions from './m2-decisions.js'
import functions from './m3-functions.js'
import collections from './m4-collections.js'
import scope from './m5-scope.js'
import errors from './m6-errors.js'
import capstone from './m7-capstone.js'

// Original lessons written for Bloom. The linked reference is metadata only: nothing from it is copied or adapted here.
// Lesson and module IDs are permanent. Change a lesson’s wording freely, but never reuse or rename an ID; bump the revision in the manifest.
export default {
  catalogId: 'js-core',
  title: 'Core JavaScript',
  subject: 'JavaScript programming',
  goal: 'Read and write small JavaScript programs, and explain why they behave the way they do.',
  pathName: 'JavaScript pathway',
  color: 'sun',
  modules: [
    { id: 'values-expressions', title: 'Values & expressions', summary: 'Numbers, text, true and false, and how JavaScript combines them.' },
    { id: 'decisions-repetition', title: 'Decisions & repetition', summary: 'Conditions, comparisons and loops.' },
    { id: 'functions', title: 'Functions', summary: 'Packaging logic with inputs and a result.' },
    { id: 'arrays-objects', title: 'Arrays & objects', summary: 'Lists and labelled records, and the methods that work on them.' },
    { id: 'scope-closures', title: 'Scope & closures', summary: 'Where names live and what a function remembers.' },
    { id: 'errors-debugging', title: 'Errors & debugging', summary: 'Reading failures, tracing values and handling problems on purpose.' },
    { id: 'capstone-text-utility', title: 'Capstone: text utility', summary: 'Plan and build a small text tool in your own editor, then review it yourself.' },
  ],
  lessons: [...values, ...decisions, ...functions, ...collections, ...scope, ...errors, ...capstone],
  sources: referenceSources(['mdn-javascript']),
}
