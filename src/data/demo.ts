import type { Course, CourseAttempt, CourseSource } from '../domain.js'
import type { SessionResult, TrackEnrollment } from '../tracks/types.js'

export const curatedSources = [
  { id: 'mdn-flexbox', title: 'CSS flexible box layout', owner: 'MDN Web Docs', subject: 'Web design', level: 'Beginner', session: 'Suggested 35-minute start', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout', summary: 'A clear, reference-led introduction to one-dimensional page layout.', color: 'sky' },
  { id: 'openstax-bio', title: 'Biology 2e: cell structure', owner: 'OpenStax', subject: 'Biology', level: 'Beginner', session: 'Suggested 40-minute start', url: 'https://openstax.org/books/biology-2e/pages/4-introduction', summary: 'Open textbook material for understanding organelles and how cells are organized.', color: 'leaf' },
  { id: 'khan-stats', title: 'Describing data', owner: 'Khan Academy', subject: 'Statistics', level: 'Beginner', session: 'Suggested 30-minute start', url: 'https://www.khanacademy.org/math/statistics-probability', summary: 'Short explanations and practice for reading distributions and summary measures.', color: 'lilac' },
  { id: 'ocw-writing', title: 'Writing and reading the essay', owner: 'MIT OpenCourseWare', subject: 'Writing', level: 'Intermediate', session: 'Suggested 30-minute browse', url: 'https://ocw.mit.edu/courses/21w-755-writing-and-reading-the-essay-fall-2016/', summary: 'A university course collection about close reading, structure, and revision.', color: 'sun' },
  { id: 'javascript-info', title: 'JavaScript fundamentals', owner: 'The Modern JavaScript Tutorial', subject: 'Programming', level: 'Beginner', session: 'Suggested 30-minute start', url: 'https://javascript.info/first-steps', summary: 'A careful path through values, functions, conditions, and loops.', color: 'coral' },
  { id: 'coursera-learning', title: 'Learning how to learn', owner: 'Coursera', subject: 'Study skills', level: 'All levels', session: 'Suggested 25-minute browse', url: 'https://www.coursera.org/learn/learning-how-to-learn', summary: 'Practical ideas for focus, recall, and working with difficult material.', color: 'sky' },
] as const satisfies readonly CourseSource[]

const cssLessons = [
  {
    id: 'flex-axis', version: 1, title: 'See the two axes', duration: 7,
    explanation: 'Flexbox arranges items along a main axis and a cross axis. The main axis follows flex-direction; the cross axis runs perpendicular to it.',
    example: 'With flex-direction: row, justify-content moves items left or right. align-items moves them up or down inside the row.',
    question: 'A row has extra horizontal space. Which property distributes items across that space?',
    options: ['align-items', 'justify-content', 'flex-wrap', 'gap'], correctAnswer: 1,
    answerExplanation: 'justify-content works on the main axis. In a row, that axis is horizontal.',
    hint: 'First identify which direction the main axis runs.', sourceRefs: ['mdn-flexbox'],
  },
  {
    id: 'flex-sizing', version: 1, title: 'Let items grow and shrink', duration: 8,
    explanation: 'The flex shorthand controls how an item grows, shrinks, and chooses its starting size. This makes a layout respond without hard-coded widths.',
    example: 'flex: 1 gives siblings equal access to remaining space. flex: 2 gives one item twice the growth share of a flex: 1 sibling.',
    question: 'Two siblings use flex: 1. What happens to available space?',
    options: ['The first takes all of it', 'They share it evenly', 'Neither may grow', 'Their height changes'], correctAnswer: 1,
    answerExplanation: 'Equal flex-grow values split the available main-axis space evenly.',
    hint: 'Compare the growth values of the two siblings.', sourceRefs: ['mdn-flexbox'],
  },
  {
    id: 'flex-pattern', version: 1, title: 'Build a useful pattern', duration: 10,
    explanation: 'A robust layout combines a flexible content area with a fixed or content-sized action area. Gap handles spacing without special margins.',
    example: '.row { display: flex; gap: 1rem } .content { flex: 1 } keeps the action visible while content uses the remaining width.',
    question: 'Which declaration lets the content area consume remaining width?',
    options: ['width: auto', 'flex: 1', 'margin: 1', 'gap: 1'], correctAnswer: 1,
    answerExplanation: 'flex: 1 allows the content item to grow into the remaining space.',
    hint: 'Choose the declaration that participates in flex sizing.', sourceRefs: ['mdn-flexbox'],
  },
]

function course(overrides: Omit<Course, 'schemaVersion' | 'pathName' | 'sources' | 'notes' | 'attempts' | 'createdAt' | 'updatedAt'> & Partial<Pick<Course, 'pathName' | 'sources' | 'notes' | 'attempts'>>): Course {
  const now = '2026-10-22T08:00:00.000Z'
  return { schemaVersion: 1, pathName: '', sources: [], notes: [], attempts: [], createdAt: now, updatedAt: now, ...overrides }
}

// Example language learning for the local demo (never used in production): Yorùbá four days in with one rest day, Igbo just started.
// Add ?demo=new to the address to see the new-learner state instead.
const DAY_MS = 86_400_000
const demoAt = (daysAgo: number, hour: number): string => { const at = new Date(Date.now() - daysAgo * DAY_MS); at.setHours(hour, 12, 0, 0); return at.toISOString() }
const demoSession = (xp: number, exercises: number, firstTryCorrect: number, seconds: number, spoke = 1): SessionResult => ({ schemaVersion: 1, xp, exercises, firstTryCorrect, seconds, missedItemIds: [], practisedItemIds: [], spoke })
const demoAttempt = (lessonId: string, daysAgo: number, session: SessionResult): CourseAttempt => ({ id: `demo-${lessonId}`, lessonId, lessonVersion: 1, questionSnapshot: null, firstAnswer: 0, correct: true, hintUsed: false, timestamp: demoAt(daysAgo, daysAgo === 0 ? 0 : 8), dueAt: '', session })
const demoTrack = (trackId: string, language: TrackEnrollment['language'], daysAgo: number, reason: TrackEnrollment['reason']): TrackEnrollment => ({ schemaVersion: 1, trackId, language, enrolledAt: demoAt(daysAgo, 7), reason, goalMinutes: 10, startWeek: 1 })
const demoNewLearner = typeof location !== 'undefined' && new URLSearchParams(location.search).get('demo') === 'new'
const demoTrackCourses: Course[] = demoNewLearner ? [] : [
  course({ id: 'demo-yoruba', title: 'Yorùbá', subject: 'Language', goal: 'Speak Yoruba a few minutes a day', pathName: 'Bloom languages', color: 'sun', lessons: [], track: demoTrack('yoruba', 'yo', 5, 'family'), attempts: [
    demoAttempt('yoruba-w1-d1', 5, demoSession(42, 14, 12, 430)),
    demoAttempt('yoruba-w1-d2', 4, demoSession(38, 13, 10, 465)),
    demoAttempt('yoruba-w1-d3', 2, demoSession(45, 15, 14, 410)),
    demoAttempt('yoruba-w1-d4', 0, demoSession(40, 14, 11, 372)),
  ] }),
  course({ id: 'demo-igbo', title: 'Asụsụ Igbo', subject: 'Language', goal: 'Speak Igbo a few minutes a day', pathName: 'Bloom languages', color: 'leaf', lessons: [], track: demoTrack('igbo', 'ig', 1, 'friends'), attempts: [
    demoAttempt('igbo-w1-d1', 1, demoSession(36, 13, 9, 445)),
  ] }),
]

export const demoCourses = [
  ...demoTrackCourses,
  course({ id: 'css-layouts', title: 'CSS layouts that make sense', subject: 'Web design', goal: 'Build responsive page layouts without guessing', pathName: 'Frontend foundations', color: 'sky', lessons: cssLessons, sources: [curatedSources[0]] }),
  course({
    id: 'cell-biology', title: 'Inside the cell', subject: 'Biology', goal: 'Explain how cell structures work together', color: 'leaf', sources: [curatedSources[1]],
    lessons: [
      { id: 'cell-map', version: 1, title: 'Map the cell', duration: 8, explanation: 'Cells use specialized structures called organelles. Their shapes and locations support the work they do.', example: 'The cell membrane controls exchange; the nucleus stores genetic instructions; ribosomes assemble proteins.', question: 'Which structure directly assembles proteins?', options: ['Nucleus', 'Ribosome', 'Cell membrane', 'Vacuole'], correctAnswer: 1, answerExplanation: 'Ribosomes translate instructions into chains of amino acids.', hint: 'Think of the cell structure that acts like a tiny assembly station.', sourceRefs: ['openstax-bio'] },
      { id: 'cell-energy', version: 1, title: 'Follow the energy', duration: 9, explanation: 'Mitochondria transform energy from nutrients into ATP, a form cells can readily use.', example: 'Muscle cells need a steady ATP supply, so they contain many mitochondria.', question: 'Why do active muscle cells contain many mitochondria?', options: ['To store DNA', 'To make more ATP', 'To divide faster', 'To absorb light'], correctAnswer: 1, answerExplanation: 'More mitochondria support the cell’s high demand for usable energy.', hint: 'Connect the organelle to the form of energy cells spend.', sourceRefs: ['openstax-bio'] },
    ],
  }),
  course({
    id: 'describing-data', title: 'Tell the story in data', subject: 'Statistics', goal: 'Read a distribution and explain what matters', color: 'lilac', sources: [curatedSources[2]],
    lessons: [
      { id: 'center-spread', version: 1, title: 'Center and spread', duration: 9, explanation: 'Center describes a typical value; spread describes how much values vary. A useful summary needs both.', example: 'Two classes can share a mean score while one class has scores clustered tightly and the other varies widely.', question: 'What does standard deviation describe?', options: ['The typical category', 'The spread around the mean', 'The largest value', 'The number of rows'], correctAnswer: 1, answerExplanation: 'Standard deviation summarizes how far values typically sit from the mean.', hint: 'Look for the choice about variation.', sourceRefs: ['khan-stats'] },
    ],
  }),
  course({
    id: 'everyday-spanish', title: 'Everyday Spanish — example course', subject: 'Spanish', goal: 'Recognize and use a few basic greetings', pathName: 'Example course', color: 'coral', sources: [],
    lessons: [
      { id: 'spanish-hello', version: 1, title: 'Say hello', duration: 6, explanation: 'Hola is a general greeting. Buenos días is commonly used in the morning, while buenas tardes suits the afternoon.', example: 'You arrive at a café in the morning: “Buenos días.”', question: 'Which greeting fits a morning arrival?', options: ['Buenas noches', 'Buenos días', 'Adiós', 'Gracias'], correctAnswer: 1, answerExplanation: 'Buenos días is the morning greeting in this set.', hint: 'Look for the greeting that includes días.', sourceRefs: [] },
      { id: 'spanish-how-are-you', version: 1, title: 'Ask how someone is', duration: 7, explanation: '¿Cómo estás? is an informal way to ask one person how they are. Estoy bien means “I am well.”', example: 'A friend says “¿Cómo estás?” You can answer “Estoy bien, gracias.”', question: 'Which phrase asks a friend how they are?', options: ['¿Cómo estás?', 'Hasta luego', 'Por favor', 'Me llamo'], correctAnswer: 0, answerExplanation: '¿Cómo estás? asks “How are you?” informally.', hint: 'Choose the option written as a question.', sourceRefs: [] },
      { id: 'spanish-goodbye', version: 1, title: 'Close a short exchange', duration: 6, explanation: 'Adiós means goodbye. Hasta luego means “see you later” and fits when you expect to meet again.', example: 'You leave class and expect to return tomorrow: “Hasta luego.”', question: 'Which phrase suggests you may see the person later?', options: ['Hola', 'Buenos días', 'Hasta luego', 'Estoy bien'], correctAnswer: 2, answerExplanation: 'Hasta luego is a friendly “see you later.”', hint: 'Look for the phrase about meeting again later.', sourceRefs: [] },
    ],
  }),
]

export const exampleDrafts = {
  'photography-light': course({
    id: 'draft-photography', title: 'Read light before you shoot', subject: 'Photography', goal: 'Choose better natural light for portraits', color: 'sun',
    sources: [],
    lessons: [
      { id: 'light-direction', version: 1, title: 'Notice direction', duration: 8, explanation: 'Light direction changes which features appear bright, soft, or dimensional.', example: 'Side light reveals form through a gradual change from highlight to shadow.', question: 'Which light direction most clearly reveals form?', options: ['Flat front light', 'Side light', 'No light', 'Direct flash'], correctAnswer: 1, answerExplanation: 'Side light creates visible transitions between highlight and shadow.', hint: 'Look for light that crosses the subject.', sourceRefs: [] },
      { id: 'light-quality', version: 1, title: 'Compare hard and soft light', duration: 8, explanation: 'A large nearby light source creates softer shadow edges; a small or distant source creates harder edges.', example: 'A subject beside a large window often has softer shadows than the same subject in direct noon sun.', question: 'What usually makes shadow edges softer?', options: ['A larger apparent source', 'A smaller aperture', 'A faster shutter', 'A darker background'], correctAnswer: 0, answerExplanation: 'A larger apparent light source wraps around the subject and softens transitions.', hint: 'Think about the apparent size of the light.', sourceRefs: [] },
      { id: 'light-practice', version: 1, title: 'Make a window-light portrait', duration: 12, explanation: 'Choose one window, turn off competing room lights, and move the subject until the shadow shape supports the face.', example: 'Rotate the subject slowly while watching the catchlight and the cheek shadow.', question: 'What should you change first when the light looks flat?', options: ['The camera brand', 'The subject’s angle', 'The file format', 'The memory card'], correctAnswer: 1, answerExplanation: 'Changing the subject’s angle changes how directional light shapes the face.', hint: 'Move the relationship between face and light.', sourceRefs: [] },
    ],
  }),
  'exam-notes': course({
    id: 'draft-exam', title: 'Turn lecture notes into recall', subject: 'Study skills', goal: 'Create a small exam review path from my notes', color: 'coral', lessons: [
      { id: 'notes-questions', version: 1, title: 'Change statements into questions', duration: 7, explanation: 'A note becomes more useful for retrieval when you hide the answer and turn its main idea into a question.', example: '“Mitochondria make ATP” becomes “What do mitochondria produce, and why does it matter?”', question: 'Which prompt best supports retrieval?', options: ['Reread this paragraph', 'What are the three causes?', 'Highlight this line', 'Copy this sentence'], correctAnswer: 1, answerExplanation: 'A direct question asks you to produce the idea from memory.', hint: 'Choose the option that requires an answer before feedback.', sourceRefs: [] },
    ] }),
}

export function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}
