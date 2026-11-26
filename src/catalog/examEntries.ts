// Finite manifest additions for the IELTS pathway. These arrays keep exam-specific metadata separate so
// manifest.js and references.js can merge them without teaching the generic catalog about one exam.
import type { CatalogEntry, CatalogPathway } from '../domain.js'
export const examReferences = [
  { id: 'ielts-test-types', title: 'IELTS test types: Academic and General Training', owner: 'IELTS', url: 'https://ielts.org/take-a-test/test-types' },
  { id: 'ielts-listening-format', title: 'IELTS Academic: Listening test format', owner: 'IELTS', url: 'https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-listening' },
  { id: 'ielts-academic-reading-format', title: 'IELTS Academic: Reading test format', owner: 'IELTS', url: 'https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-reading' },
  { id: 'ielts-general-reading-format', title: 'IELTS General Training: Reading test format', owner: 'IELTS', url: 'https://ielts.org/take-a-test/test-types/ielts-general-training-test/ielts-general-training-format-reading' },
  { id: 'ielts-academic-writing-format', title: 'IELTS Academic: Writing test format', owner: 'IELTS', url: 'https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-writing' },
  { id: 'ielts-general-writing-format', title: 'IELTS General Training: Writing test format', owner: 'IELTS', url: 'https://ielts.org/take-a-test/test-types/ielts-general-training-test/ielts-general-training-format-writing' },
  { id: 'ielts-speaking-format', title: 'IELTS Academic: Speaking test format', owner: 'IELTS', url: 'https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-speaking' },
  { id: 'ielts-writing-criteria', title: 'IELTS Writing Band Descriptors', owner: 'IELTS', url: 'https://ielts.org/cdn/ielts-guides/ielts-writing-band-descriptors.pdf' },
  { id: 'ielts-speaking-criteria', title: 'IELTS Speaking Band Descriptors', owner: 'IELTS', url: 'https://ielts.org/cdn/ielts-guides/ielts-speaking-band-descriptors.pdf' },
  { id: 'ielts-academic-samples', title: 'IELTS Academic sample test questions', owner: 'IELTS', url: 'https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test' },
  { id: 'ielts-general-samples', title: 'IELTS General Training sample test questions', owner: 'IELTS', url: 'https://ielts.org/take-a-test/preparation-resources/sample-test-questions/general-training-test' },
]

export const examPathways: CatalogPathway[] = [
  {
    id: 'ielts', kind: 'choice',
    title: 'IELTS practice',
    tone: 'sky',
    summary: 'Choose Academic or General Training, then practise all four skills with original tasks, listening scripts and self-review rubrics.',
    courseIds: ['ielts-academic-practice', 'ielts-general-practice'],
  },
]

export const examEntries: CatalogEntry[] = [
  {
    catalogId: 'ielts-academic-practice', pathwayId: 'ielts', order: 1, title: 'IELTS Academic Practice', subject: 'English exam preparation', color: 'sky', level: 'Intermediate and above · self-reviewed', revision: 1, availability: 'available',
    summary: 'Progress from short Listening and Reading drills to timed Academic Task 1 and Task 2 writing and a three-part Speaking rehearsal.',
    goal: 'Build a repeatable approach to IELTS Academic Listening, Reading, Writing and Speaking through original, self-reviewed practice.',
    prerequisites: ['Able to follow intermediate English instructions and read short non-specialist texts.', 'Check the entry requirement of your institution or registration body before choosing IELTS Academic.'],
    outcomes: ['Follow details, corrections, notes and directions in original one-play listening scripts.', 'Map original academic-style passages and answer from textual evidence.', 'Write a 150-word Task 1 report from a text-native table.', 'Write a 250-word Task 2 essay under a 40-minute practice timer.', 'Rehearse all three Speaking parts and record a specific next action.'],
    lessonCount: 20, moduleCount: 5, minutes: 443,
    modules: [
      { id: 'academic-listening', title: 'Listening: details to routes', summary: 'Use original listening conversations and talks to practise first-pass notes, corrections, completion and directions.' },
      { id: 'academic-reading', title: 'Academic Reading', summary: 'Map original non-specialist passages, locate evidence, separate False from Not Given and follow an argument.' },
      { id: 'academic-writing-one', title: 'Academic Writing Task 1', summary: 'Read text-native tables, select features, write an overview and complete a timed 150-word report.' },
      { id: 'academic-writing-two', title: 'Academic Writing Task 2', summary: 'Interpret the instruction, develop paragraphs, revise cohesion and complete a timed 250-word essay.' },
      { id: 'academic-speaking', title: 'Speaking: Parts 1–3', summary: 'Extend familiar answers, follow a long-turn route, analyse broader questions and self-review a connected sequence.' },
    ],
    project: { title: 'Two timed writing tasks and a speaking rehearsal', summary: 'Complete one original 150-word report, one original 250-word essay and a shortened three-part speaking sequence. All are self-reviewed; this is not a full mock or band assessment.' },
    referenceIds: ['ielts-test-types', 'ielts-listening-format', 'ielts-academic-reading-format', 'ielts-academic-writing-format', 'ielts-speaking-format', 'ielts-writing-criteria', 'ielts-speaking-criteria', 'ielts-academic-samples'],
  },
  {
    catalogId: 'ielts-general-practice', pathwayId: 'ielts', order: 2, title: 'IELTS General Training Practice', subject: 'English exam preparation', color: 'coral', level: 'Intermediate and above · self-reviewed', revision: 1, availability: 'available',
    summary: 'Progress from short Listening drills and everyday Reading texts to timed letter and essay writing and a three-part Speaking rehearsal.',
    goal: 'Build a repeatable approach to IELTS General Training Listening, Reading, Writing and Speaking through original, self-reviewed practice.',
    prerequisites: ['Able to follow intermediate English instructions and read everyday or workplace texts.', 'Check the requirement of your migration, work or training destination before choosing General Training.'],
    outcomes: ['Follow form details, routes, speaker views and processes in original one-play listening scripts.', 'Scan notices, apply workplace rules and trace evidence in original longer texts.', 'Write a 150-word letter with suitable coverage and register.', 'Write a 250-word Task 2 essay under a 40-minute practice timer.', 'Rehearse all three Speaking parts and record a specific next action.'],
    lessonCount: 20, moduleCount: 5, minutes: 439,
    modules: [
      { id: 'general-listening', title: 'Listening: forms to processes', summary: 'Use original listening calls, announcements, discussions and briefings to practise one-play listening.' },
      { id: 'general-reading', title: 'General Training Reading', summary: 'Scan everyday notices, apply workplace conditions and trace evidence through an original longer text.' },
      { id: 'general-writing-one', title: 'General Writing Task 1', summary: 'Choose register, cover three bullets, make clear requests and complete a timed 150-word letter.' },
      { id: 'general-writing-two', title: 'General Writing Task 2', summary: 'Interpret the instruction, develop reasons, revise the argument and complete a timed 250-word essay.' },
      { id: 'general-speaking', title: 'Speaking: Parts 1–3', summary: 'Extend familiar answers, shape a long-turn story, compare broader choices and self-review a connected sequence.' },
    ],
    project: { title: 'A timed letter, essay and speaking rehearsal', summary: 'Complete one original 150-word letter, one original 250-word essay and a shortened three-part speaking sequence. All are self-reviewed; this is not a full mock or band assessment.' },
    referenceIds: ['ielts-test-types', 'ielts-listening-format', 'ielts-general-reading-format', 'ielts-general-writing-format', 'ielts-speaking-format', 'ielts-writing-criteria', 'ielts-speaking-criteria', 'ielts-general-samples'],
  },
]
