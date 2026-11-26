import { referenceSources } from '../../references.js'
import listening from './m1-listening.js'
import reading from './m2-reading.js'
import letters from './m3-letters.js'
import taskTwo from './m4-task-two.js'
import speaking from './m5-speaking.js'

// Original, bounded IELTS-format practice written for Bloom. Official links document formats and criteria;
// no official question, passage, recording, answer or band judgment is copied into this course.
export default {
  catalogId: 'ielts-general-practice',
  title: 'IELTS General Training Practice',
  subject: 'English exam preparation',
  goal: 'Build a repeatable approach to IELTS General Training Listening, Reading, Writing and Speaking through original, self-reviewed practice.',
  pathName: 'IELTS pathway',
  color: 'coral',
  expectations: {
    version: 1,
    level: 'Intermediate English and above',
    prerequisites: [
      'Able to understand intermediate English instructions and everyday or workplace texts.',
      'A quiet place and device audio for optional listening and speaking practice.',
      'Check the requirement of your migration, work or training destination before choosing General Training.',
    ],
    outcomes: [
      'Use a one-play listening routine for form details, routes, speaker views and processes.',
      'Scan original everyday notices, apply workplace rules and trace evidence in a longer general-interest text.',
      'Plan and write an original 150-word letter with suitable purpose, coverage and register.',
      'Plan and write an original 250-word Task 2 essay under a 40-minute practice timer.',
      'Rehearse all three Speaking parts with role cards and an evidence-based self-review.',
    ],
    assessment: 'Each lesson combines a knowledge check with games or writing and speaking practice. Writing and speaking are self-reviewed against rubrics. Listening practice uses original scripts; it is not an official IELTS recording. This 20-lesson course is not a full mock test, examiner assessment, band prediction, certificate or claim of exam readiness.',
  },
  modules: [
    { id: 'general-listening', title: 'Listening: forms to processes', summary: 'Use original listening calls, announcements, discussions and briefings to practise one-play listening.' },
    { id: 'general-reading', title: 'General Training Reading', summary: 'Scan everyday notices, apply workplace conditions and trace evidence through an original longer text.' },
    { id: 'general-writing-one', title: 'General Writing Task 1', summary: 'Choose register, cover three bullets, make clear requests and complete a timed 150-word letter.' },
    { id: 'general-writing-two', title: 'General Writing Task 2', summary: 'Interpret the instruction, develop reasons, revise the argument and complete a timed 250-word essay.' },
    { id: 'general-speaking', title: 'Speaking: Parts 1–3', summary: 'Extend familiar answers, shape a long-turn story, compare broader choices and self-review a connected sequence.' },
  ],
  lessons: [...listening, ...reading, ...letters, ...taskTwo, ...speaking],
  sources: referenceSources([
    'ielts-test-types',
    'ielts-listening-format',
    'ielts-general-reading-format',
    'ielts-general-writing-format',
    'ielts-speaking-format',
    'ielts-writing-criteria',
    'ielts-speaking-criteria',
    'ielts-general-samples',
  ]),
}
