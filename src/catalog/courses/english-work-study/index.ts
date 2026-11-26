import { referenceSources } from '../../references.js'
import emails from './m1-emails.js'
import meetings from './m2-meetings.js'
import grammarContext from './m3-grammar-context.js'
import connectors from './m4-connectors.js'
import paragraphWriting from './m5-paragraph-writing.js'
import capstone from './m6-capstone.js'

// Original lessons written for Bloom. The British Council links are metadata only: nothing from those pages is copied or adapted here.
// Listening, speak-aloud and role-play tasks are self-reviewed by the learner. Bloom does not hear, record, score or grade speech or writing; its saved question records only the text choice.
// Lesson and module IDs are permanent. Change wording freely, but never reuse or rename an ID; bump the revision in the manifest.
export default {
  catalogId: 'en-work-study',
  title: 'English for Work & Study',
  subject: 'English language',
  goal: 'Write a clear short email and a well-organised paragraph, and rehearse the key message aloud, checking your own work against a rubric.',
  pathName: 'English pathway',
  color: 'coral',
  modules: [
    { id: 'emails', title: 'Emails', summary: 'Subject lines, openings, polite requests, follow-ups after a call and revision.' },
    { id: 'meetings', title: 'Meetings & listening', summary: 'Meeting roles, listening for actions and decisions, and polite disagreement in role-play.' },
    { id: 'grammar-context', title: 'Grammar in context', summary: 'Tenses, articles, prepositions and conditionals chosen from context.' },
    { id: 'connectors', title: 'Connectors & structure', summary: 'Linking ideas and signalling contrast, cause and sequence in writing and speaking.' },
    { id: 'paragraph-writing', title: 'Paragraph writing', summary: 'Topic sentences, support, conclusions and revision.' },
    { id: 'capstone-email-paragraph', title: 'Capstone: email & paragraph', summary: 'Write a short email and a supported paragraph, rehearse aloud, and check them yourself with a rubric in Notes.' },
  ],
  lessons: [...emails, ...meetings, ...grammarContext, ...connectors, ...paragraphWriting, ...capstone],
  sources: referenceSources([
    'british-council-free-resources',
    'british-council-b1-listening',
    'british-council-phone-customer',
    'british-council-team-diversity',
    'british-council-making-decision',
  ]),
}
