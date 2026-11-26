import { moduleLessons } from '../../author.js'

// Device-voice samples and role cards are original Bloom practice. Learner speech is self-reviewed.
export default moduleLessons('academic-speaking', [
  {
    id: 'ia-speaking-part-one-extend', title: 'Speaking Part 1: answer and extend naturally', duration: 18, practice: 'speak-short',
    explanation: 'IELTS Speaking is the same for Academic and General Training. Part 1 lasts about four to five minutes and asks about familiar topics. A useful response often has two moves: answer the question directly, then add a reason, example or brief detail. Memorised speeches can sound detached from the exact question; practise flexible answers instead.\n\nRole card: Examiner asks, “Do you prefer studying early in the morning or later in the day?” Prepare for ten seconds, then answer for twenty to thirty seconds. Repeat with “Has that preference changed?” Review whether you answered each question before adding detail.',
    example: 'Direct answer + reason + detail: I usually study early in the morning because I can concentrate before messages start arriving. If I have a difficult reading assignment, I begin around seven and keep the evening for simpler review.',
    question: 'Which response best answers and extends “Do you prefer studying early or late?”',
    options: ['Studying is important.', 'Early, because I concentrate better before the day becomes busy; I use that time for difficult reading.', 'There are many times in a day.', 'I memorised a talk about education.'], correctAnswer: 1,
    answerExplanation: 'It gives a direct preference and develops it with a reason and specific detail.',
    hint: 'Choose the response that answers the exact choice first.',
    sourceRefs: ['ielts-speaking-format', 'ielts-speaking-criteria'],
    experience: { version: 1, media: [
      { id: 'part-one-model', kind: 'speech', caption: 'Listening: original Part 1 response model', transcript: 'I usually study early in the morning because I can concentrate before messages start arriving. If I have a difficult reading assignment, I begin around seven and keep the evening for simpler review.', locale: 'en-GB', attribution: 'Bloom original practice response' },
    ], activities: [
      { id: 'part-one-speak', type: 'speak', prompt: 'Answer both role-card questions aloud. Give a direct answer, then one reason and one concrete detail.', sample: 'Question one: Do you prefer studying early in the morning or later in the day? Question two: Has that preference changed?', rubric: ['Each response answers the exact question.', 'A reason or example extends the answer.', 'Ideas are connected and easy to follow.', 'Speech is understandable without forcing a borrowed accent.'], durationSeconds: 120, locale: 'en-GB', explanation: 'Listen to yourself and note one repair. Bloom does not hear or grade the response.' },
    ] },
  },
  {
    id: 'ia-speaking-part-two-card', title: 'Speaking Part 2: build a two-minute route', duration: 22, practice: 'speak-long',
    explanation: 'In Part 2, you have one minute to prepare and are expected to keep talking for up to two minutes from a task card. Use preparation time for a route, not a script: note the scene, two or three stages, sensory or factual detail, and why the experience mattered. If one bullet is brief, connect it to another rather than repeating the same sentence.\n\nOriginal role card: Describe a place where you learned something outside a classroom. Say where it was, what you learned, who was with you, and explain why you remember it. Prepare for 60 seconds and speak for up to two minutes.',
    example: 'Note route: community garden → first Saturday → coordinator showed compost layers → worked with cousin → saw heat in pile → memorable because a textbook idea became physical. Notes are prompts; the spoken answer supplies sentences and links.',
    question: 'Which preparation note is most useful for a two-minute answer?',
    options: ['Memorise a full essay.', 'garden → compost demonstration → cousin → surprising heat → theory became real', 'good place good learning good day', 'List ten unrelated places.'], correctAnswer: 1,
    answerExplanation: 'The note line creates a chronological and reflective route while leaving the speaker free to form natural sentences.',
    hint: 'Choose notes that show a sequence and a reason the memory matters.',
    sourceRefs: ['ielts-speaking-format', 'ielts-speaking-criteria'],
    experience: { version: 1, media: [], activities: [
      { id: 'long-turn-speak', type: 'speak', prompt: 'Take 60 seconds to make brief notes, then speak for up to two minutes on the original role card.', sample: 'Describe a place where you learned something outside a classroom. Say where it was, what you learned, who was with you, and explain why you remember it.', rubric: ['The talk covers every bullet on the card.', 'Ideas follow a clear route rather than a memorised list.', 'Examples and details extend the talk.', 'Vocabulary is varied enough for the story.', 'Speech remains understandable and self-corrections do not stop progress.'], durationSeconds: 180, locale: 'en-GB', explanation: 'The timer includes one minute of preparation and up to two minutes of speaking. Self-review only.' },
    ] },
  },
  {
    id: 'ia-speaking-part-three-reason', title: 'Speaking Part 3: move from opinion to analysis', duration: 20, practice: 'speak-discuss',
    explanation: 'Part 3 lasts about four to five minutes and develops more general or abstract questions related to Part 2. Move beyond personal preference by stating a position, explaining a cause or effect, considering a condition, and using an example. You may qualify: “This is more likely when...” or “That depends on...”. A thoughtful qualification is clearer than pretending every case is identical.\n\nDiscussion question: “Should universities require every course to include learning outside the classroom?” Build a response with position, reason, limitation and example.',
    example: 'I would encourage it, but I would not make the same requirement for every subject. Field observation can make environmental science concrete, whereas some mathematics courses may gain more from a problem workshop. The principle should be meaningful application, with the form chosen by the course rather than by a universal rule.',
    question: 'What makes the example analytical rather than purely personal?',
    options: ['It names the speaker’s favourite place.', 'It compares how the principle may work differently across subjects.', 'It repeats the question.', 'It avoids giving any position.'], correctAnswer: 1,
    answerExplanation: 'The response applies the idea to contrasting subjects and explains a condition on the recommendation.',
    hint: 'Look for a general comparison and a reasoned boundary.',
    sourceRefs: ['ielts-speaking-format', 'ielts-speaking-criteria'],
    experience: { version: 1, media: [
      { id: 'part-three-model', kind: 'speech', caption: 'Listening: original Part 3 response model', transcript: 'I would encourage it, but I would not make the same requirement for every subject. Field observation can make environmental science concrete, whereas some mathematics courses may gain more from a problem workshop. The principle should be meaningful application, with the form chosen by the course rather than by a universal rule.', locale: 'en-GB', attribution: 'Bloom original practice response' },
    ], activities: [
      { id: 'analysis-match', type: 'match', prompt: 'Match each speaking move to its role.', pairs: [{ left: 'Position', right: 'State the main answer' }, { left: 'Reason', right: 'Explain why' }, { left: 'Condition', right: 'Define when the claim changes' }, { left: 'Example', right: 'Make the reasoning concrete' }], explanation: 'The moves are flexible. Their purpose is to build a connected answer, not a rigid memorised formula.' },
      { id: 'discussion-speak', type: 'speak', prompt: 'Answer: How might online learning change the value of physical university spaces? Include a position, cause or effect, condition and example.', sample: 'Start from one clear claim, then test where it applies and where it may not.', rubric: ['A clear answer appears early.', 'Reasons and examples develop rather than repeat the answer.', 'At least one condition or alternative is considered.', 'The response stays on the abstract question.', 'Speech is intelligible and logically connected.'], durationSeconds: 150, locale: 'en-GB', explanation: 'Review the recording or your memory of it. No band is produced.' },
    ] },
  },
  {
    id: 'ia-speaking-integrated-checkpoint', title: 'Speaking checkpoint: three connected parts', kind: 'checkpoint', duration: 28, practice: 'speak-review',
    explanation: 'Run a short original sequence across all three parts. Part 1: answer two questions about how you learn new skills. Part 2: use one minute to prepare and up to two minutes to describe a useful skill you learned from another person. Part 3: discuss whether communities should fund more opportunities for adults to learn practical skills. Keep the transition from personal experience to general analysis clear.\n\nThis practice is shorter than a full 11–14 minute Speaking test, uses a device timer rather than an examiner and cannot predict a band. Use the official criterion areas—fluency and coherence, lexical resource, grammatical range and accuracy, and pronunciation—as self-review lenses, not scores.',
    example: 'Review note\nFluency/coherence: one long pause when moving to the example.\nVocabulary: “useful” repeated four times; replace two instances precisely.\nGrammar: check past tense in the story.\nPronunciation: one key term was unclear; repeat the sentence at a comfortable pace.\nNext action: practise the Part 2 route once more.',
    question: 'Which is an appropriate conclusion from this checkpoint?',
    options: ['The learner has earned an official Band 7.', 'The learner is fully exam-ready.', 'The learner identified a repeatable repair for the next speaking attempt.', 'The device voice has graded pronunciation.'], correctAnswer: 2,
    answerExplanation: 'A bounded self-reviewed practice can reveal a specific repair. It cannot award an official band, prove exam readiness or grade pronunciation.',
    hint: 'Choose the claim supported by self-review evidence.',
    sourceRefs: ['ielts-test-types', 'ielts-speaking-format', 'ielts-speaking-criteria'],
    experience: { version: 1, media: [], activities: [
      { id: 'three-part-speak', type: 'speak', prompt: 'Complete the three-part sequence: learning habits; a skill learned from someone; public support for adult practical learning.', sample: 'Part 1: How do you usually begin learning a new skill? Do you prefer learning alone? Part 2: Describe a useful skill learned from another person. Part 3: Should communities fund more adult practical learning?', rubric: ['Part 1 answers are direct and extended.', 'Part 2 follows a route and covers the role card.', 'Part 3 explains and qualifies general ideas.', 'Vocabulary and grammar communicate meaning with some variety.', 'Speech is understandable and paced for the listener.'], durationSeconds: 720, locale: 'en-GB', explanation: 'Self-review only. Save one concrete next action in Notes; do not infer a band from this shortened sequence.' },
      { id: 'review-write', type: 'write', prompt: 'Write a four-line review under the official criterion headings, then one next action.', sample: 'Fluency/coherence: ...\nLexical resource: ...\nGrammar: ...\nPronunciation: ...\nNext action: ...', rubric: ['Each line cites something noticed in this attempt.', 'The language describes evidence rather than assigning a band.', 'The next action is specific and repeatable.'], minWords: 35, durationSeconds: 300, explanation: 'This note supports deliberate practice; it is not examiner feedback.' },
    ] },
  },
])
