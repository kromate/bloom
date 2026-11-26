import { referenceSources } from '../../references.js'
import greetings from './m1-greetings.js'
import numbersTime from './m2-numbers-time.js'
import familyHome from './m3-family-home.js'
import foodShopping from './m4-food-shopping.js'
import directions from './m5-directions.js'
import workSchool from './m6-work-school.js'
import plansPast from './m7-plans-past.js'

// Original lessons written for Bloom. The British Council links are metadata only: nothing from those pages is copied or adapted here.
// Listening, speak-aloud and role-play tasks are self-reviewed by the learner. Bloom does not hear, record, score or grade speech or writing; its saved question records only the text choice.
// Lesson and module IDs are permanent. Change wording freely, but never reuse or rename an ID; bump the revision in the manifest.
export default {
  catalogId: 'en-foundations',
  title: 'English Foundations',
  subject: 'English language',
  goal: 'Understand and use common everyday English in short messages, and practise listening and speaking aloud with your own self-review.',
  pathName: 'English pathway',
  color: 'coral',
  modules: [
    { id: 'greetings-introductions', title: 'Greetings & introductions', summary: 'Meeting people and saying who you are, with a first listening and speaking role-play.' },
    { id: 'numbers-time', title: 'Numbers, time & dates', summary: 'Counting, telling the time and giving dates, with a listening task for numbers.' },
    { id: 'family-home', title: 'Family & home', summary: 'People, rooms and everyday objects, with a short written and spoken description.' },
    { id: 'food-shopping', title: 'Food & shopping', summary: 'Ordering, asking prices and quantities, with café listening and shop role-plays.' },
    { id: 'directions-places', title: 'Directions & places', summary: 'Finding your way around town, and writing and saying a real route.' },
    { id: 'work-school', title: 'Work & school', summary: 'Jobs, subjects and daily routines, with workplace introductions and a speaking checkpoint.' },
    { id: 'plans-past', title: 'Plans & the past', summary: 'Future plans and what already happened, ending with a spoken and written introduction and plan checked by your own rubric.' },
  ],
  lessons: [...greetings, ...numbersTime, ...familyHome, ...foodShopping, ...directions, ...workSchool, ...plansPast],
  sources: referenceSources([
    'british-council-free-resources',
    'british-council-a1-listening',
    'british-council-starting-out',
    'british-council-meeting-team',
    'british-council-ordering-cafe',
  ]),
}
