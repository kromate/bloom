import m1 from './m1-sounds-variety.js'
import m2 from './m2-greetings.js'
import m3 from './m3-introductions-repair.js'
import m4 from './m4-days-numbers-food.js'
import m5 from './m5-market-places.js'
import m6 from './m6-grammar-recognition.js'
import m7 from './m7-review-continuation.js'
import { referenceSources } from '../../references.js'

// Phrases, frames and audio links come from Peace Corps/Niger (April 2006), so regional Niger forms appear. Page-level provenance lives in source-metadata.js.
export default {
  catalogId: 'hausa-foundations',
  title: 'Hausa Foundations',
  subject: 'Hausa language',
  goal: 'Use and recognise foundational Hausa greetings, introductions, repair phrases, numbers, market expressions and basic grammar, then continue with linked listening.',
  pathName: 'Hausa',
  color: 'sun',
  modules: [
    { id: 'hausa-sounds-variety', title: 'Sounds, spelling and variety', summary: 'Recognise special-sound spellings, hear them in the linked Niger audio, and notice regional variation.' },
    { id: 'hausa-greetings', title: 'Greetings and leave-taking', summary: 'Greet, ask after health, home and work, and part for later, tomorrow or the night, then match greeting cards.' },
    { id: 'hausa-introductions-repair', title: 'Names, origin and repair', summary: 'Say your name, ask a man or a woman their name and origin, handle misunderstanding, and sort first-meeting role cards.' },
    { id: 'hausa-days-numbers-food', title: 'Days, numbers and food', summary: 'Ask the day, use today, yesterday and tomorrow, count to five, build the teens, and recognise a coffee question and its refusal.' },
    { id: 'hausa-market-places', title: 'Market, needs and places', summary: 'Ask prices, ask or state what is wanted, notice the -na forms for places and possession, and sort stall role cards.' },
    { id: 'hausa-grammar-recognition', title: 'Grammar shapes to recognise', summary: 'Recognise ne and ce, ba … ba negation, the za future and completed pronoun forms in familiar phrases.' },
    { id: 'hausa-review-continuation', title: 'Project, listening and next steps', summary: 'Plan and rehearse role cards, practise with linked audio, record yourself and choose your next study step.' },
  ],
  lessons: [...m1, ...m2, ...m3, ...m4, ...m5, ...m6, ...m7],
  sources: referenceSources(['peace-corps-niger-hausa', 'peace-corps-niger-hausa-audio', 'fsi-hausa-basic']),
}
