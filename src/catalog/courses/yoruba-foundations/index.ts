import m1 from './m1-source-writing.js'
import m2 from './m2-sounds-tones.js'
import m3 from './m3-greetings-names.js'
import m4 from './m4-listening-meaning.js'
import m5 from './m5-practice-retrieval.js'
import m6 from './m6-review-continuation.js'
import { referenceSources } from '../../references.js'

// The 15 taught entries and their linked recordings come from the Language Profiles Project Yorùbá page. One additional page row is recorded but excluded because its English direction note is ambiguous. The FSI scan informs scope only and COERLL Yé Mi is a link-only next step. Page-level provenance lives in source-metadata.js.
export default {
  catalogId: 'yoruba-foundations',
  title: 'Yorùbá Foundations',
  subject: 'Yorùbá language',
  goal: 'Recognise, retrieve, listen to and rehearse 15 source-printed Yorùbá greetings, name, wellbeing, thanks, yes/no and leave-taking entries, then plan where to continue.',
  pathName: 'Yorùbá',
  color: 'lilac',
  modules: [
    { id: 'yoruba-source-writing', title: 'Phrase map, marks and exact writing', summary: 'Map the 15 taught entries by job, see how the three tones are written, and practise copying dots and accents exactly, with a writing checkpoint.' },
    { id: 'yoruba-sounds-tones', title: 'Listening loop and near neighbours', summary: 'Run a repeatable listening loop with the linked recordings, tell look-alike phrases apart, and check the contrasts from memory.' },
    { id: 'yoruba-greetings-names', title: 'Greetings, names and wellbeing', summary: 'Choose greetings by scene, retrieve the time-of-day pairs, ask and give a name, ask how someone is, and recall the entries from memory.' },
    { id: 'yoruba-listening-meaning', title: 'Listening for meaning', summary: 'Match thanks, yes, no and leave-taking to their meanings with hidden-text listening, and keep a listening log you can check.' },
    { id: 'yoruba-practice-retrieval', title: 'Practice and retrieval', summary: 'Sort the 15 taught entries by role-card job, rebuild exact forms from meaning, and test the whole set from memory.' },
    { id: 'yoruba-review-continuation', title: 'Project, review and next steps', summary: 'Build, listen to and rehearse a card sheet, review it against a rubric, and plan your next study.' },
  ],
  lessons: [...m1, ...m2, ...m3, ...m4, ...m5, ...m6],
  sources: referenceSources(['language-profiles-yoruba', 'fsi-yoruba-basic', 'ut-yoruba-yemi']),
}
