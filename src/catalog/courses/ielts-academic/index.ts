import { referenceSources } from '../../references.js'
import listening from './m1-listening.js'
import reading from './m2-reading.js'
import taskOne from './m3-task-one.js'
import taskTwo from './m4-task-two.js'
import speaking from './m5-speaking.js'

// Original, bounded IELTS-format practice written for Bloom. Official links document formats and criteria;
// no official question, passage, recording, answer or band judgment is copied into this course.
export default {
  catalogId: 'ielts-academic-practice',
  title: 'IELTS Academic Practice',
  subject: 'English exam preparation',
  goal: 'Build a repeatable approach to IELTS Academic Listening, Reading, Writing and Speaking through original, self-reviewed practice.',
  pathName: 'IELTS pathway',
  color: 'sky',
  expectations: {
    version: 1,
    level: 'Intermediate English and above',
    prerequisites: [
      'Able to understand intermediate English instructions and short non-specialist texts.',
      'A quiet place and device audio for optional listening and speaking practice.',
      'Check the entry requirement of your institution or registration body before choosing IELTS Academic.',
    ],
    outcomes: [
      'Use a one-play listening routine to follow details, corrections, notes and directions.',
      'Map original academic-style passages and answer detail, heading and evidence questions from the text.',
      'Plan and write an original 150-word Task 1 report from a text table.',
      'Plan and write an original 250-word Task 2 essay under a 40-minute practice timer.',
      'Rehearse all three Speaking parts with role cards and an evidence-based self-review.',
    ],
    assessment: 'Each lesson combines a knowledge check with games or writing and speaking practice. Writing and speaking are self-reviewed against rubrics. Listening practice uses original scripts; it is not an official IELTS recording. This 20-lesson course is not a full mock test, examiner assessment, band prediction, certificate or claim of exam readiness.',
  },
  modules: [
    { id: 'academic-listening', title: 'Listening: details to routes', summary: 'Use original listening conversations and talks to practise first-pass notes, corrections, completion and directions.' },
    { id: 'academic-reading', title: 'Academic Reading', summary: 'Map original non-specialist passages, locate evidence, separate False from Not Given and follow an argument.' },
    { id: 'academic-writing-one', title: 'Academic Writing Task 1', summary: 'Read text-native tables, select features, write an overview and complete a timed 150-word report.' },
    { id: 'academic-writing-two', title: 'Academic Writing Task 2', summary: 'Interpret the instruction, develop paragraphs, revise cohesion and complete a timed 250-word essay.' },
    { id: 'academic-speaking', title: 'Speaking: Parts 1–3', summary: 'Extend familiar answers, follow a long-turn route, analyse broader questions and self-review a connected sequence.' },
  ],
  lessons: [...listening, ...reading, ...taskOne, ...taskTwo, ...speaking],
  sources: referenceSources([
    'ielts-test-types',
    'ielts-listening-format',
    'ielts-academic-reading-format',
    'ielts-academic-writing-format',
    'ielts-speaking-format',
    'ielts-writing-criteria',
    'ielts-speaking-criteria',
    'ielts-academic-samples',
  ]),
}
