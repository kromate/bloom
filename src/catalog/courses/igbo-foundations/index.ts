import m1 from './m1-source-variety-unicode.js'
import m2 from './m2-greetings.js'
import m3 from './m3-introductions-work.js'
import m4 from './m4-pronouns-time.js'
import m5 from './m5-daily-routine.js'
import m6 from './m6-health-review.js'
import { referenceSources } from '../../references.js'

// Short forms come from Harvard ELIAS beginning Igbo (2018) and six public UNN phrases; the UNN page declares Igbo-Izugbe and warns that dialects are not all mutually intelligible. Page-level provenance lives in source-metadata.js.
export default {
  catalogId: 'igbo-foundations',
  title: 'Igbo Foundations',
  subject: 'Igbo language',
  goal: 'Recall Igbo greetings, introductions, pronouns, parts of the day, everyday verb roots and six health and courtesy phrases, practise them with cards and listening, and know where to keep learning.',
  pathName: 'Igbo',
  color: 'leaf',
  modules: [
    { id: 'igbo-source-variety-unicode', title: 'Spelling and dotted letters', summary: 'Meet three everyday phrases, see why the dotted letters ị, ọ and ụ matter, and practise copying phrases exactly.' },
    { id: 'igbo-greetings', title: 'Greetings', summary: 'Match two greeting questions to their replies, then learn the phrases for thanks and sympathy.' },
    { id: 'igbo-introductions-work', title: 'Introductions and work', summary: 'Ask and answer questions about your name, where you live and your work.' },
    { id: 'igbo-pronouns-time', title: 'Pronouns and time', summary: 'Recognise the personal pronouns, the parts of the day and the question “What time is it?”.' },
    { id: 'igbo-daily-routine', title: 'Daily routine', summary: 'Recognise nine everyday verb roots, the words for putting a day in order, and the question “What is your day like?”.' },
    { id: 'igbo-health-review', title: 'Health and review', summary: 'Learn six phrases for feeling unwell, sympathy and thanks, rehearse everything with a card deck, and plan how to keep learning.' },
  ],
  lessons: [...m1, ...m2, ...m3, ...m4, ...m5, ...m6],
  sources: referenceSources(['harvard-elias-igbo-greetings', 'harvard-elias-igbo-introductions', 'harvard-elias-igbo-time', 'harvard-elias-igbo-routine', 'unn-igbo-course', 'peace-corps-igbo-guide']),
}
