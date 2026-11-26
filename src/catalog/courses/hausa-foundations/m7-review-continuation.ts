import { moduleLessons } from '../../author.js'

const sourceRefs = ['peace-corps-niger-hausa', 'peace-corps-niger-hausa-audio']

// Authoring notes: prose uses ’ for apostrophes; Hausa forms are quoted exactly as printed in the Peace Corps/Niger source; inline code uses single backticks.
export default moduleLessons('hausa-review-continuation', [
  {
    id: 'hausa-supported-exchange-project', sourceRefs, title: 'Project: rehearse role cards', kind: 'project', duration: 10, practice: 'plan-rehearse-check',
    explanation: 'Choose one scene: a neighbour visit or a stall. Write six to eight cards using phrases you can retrieve from this course, and give each card a role: asker, seller or customer. Decide whether the other person is a man or a woman and keep that choice in every addressee-marked card (`sunanka` or `sunanki`, `kake` or `kike`).\n\nRehearse each role. Say your cards aloud, record them if you wish, and listen to the matching track for pace and rhythm. Mark any missing reply, origin answer, price or closing as “listen / ask” and use the linked recordings or a teacher to fill it later.\n\nFinish with a check: which cards did you remember without looking, which did you glance at, and which male/female choices did you change? Carry the misses into your next study session.',
    example: 'Neighbour-visit cards (asker, to a woman)\n`Sannu!` · `Mi sunanki?` · `Daga ina kike?` · `Sai gobe.`\nYour own card: `Sunana` + your name\nGaps: what is said back, her answers → listen / ask\n\nStall cards (to a woman customer)\nSeller: `Sannu!` · `Mi kike bukata?` · price → listen / ask\nCustomer: `Ina son abinci.` · `Nawa ne?` · `Na gode!`\n\nRecord → listen to the matching track → note misses → rehearse again.',
    question: 'You are the asker and the other person is a woman. Which set of cards uses the female addressee form throughout?',
    options: ['`Mi sunanki?` · `Daga ina kake?` · `Mi kike bukata?`', '`Mi sunanki?` · `Daga ina kike?` · `Mi kake so?`', '`Mi sunanka?` · `Daga ina kake?` · `Mi kake so?`', '`Mi sunanki?` · `Daga ina kike?` · `Mi kike bukata?`'], correctAnswer: 3,
    answerExplanation: '`Mi sunanki?` · `Daga ina kike?` · `Mi kike bukata?` keeps the female forms `sunanki` and `kike` throughout. The sets containing `kake`, `kake so` or `sunanka` introduce male forms.',
    hint: 'Every addressee-marked card must use the female ending here.',
  },
  {
    id: 'hausa-listening-self-recording', sourceRefs, title: 'Listening and self-recording', duration: 9, practice: 'listen-record-compare',
    explanation: 'Use the linked Niger recordings as a three-step loop: listen to a short stretch without reading, say it back aloud, and then compare.\n\nChoose lesson audio 6 (greeting dialogue), 7 (repair expressions) and 15 (price questions). For each one, play a few seconds, pause, repeat, and record your repeat if you like. Check the number of syllables, the order of phrases, pace and whether you kept the right male or female form. Note which special sounds you could not hear clearly, and ask a teacher or Hausa speaker about those.\n\nThese recordings teach Niger forms. A speaker from another region may use a different form or sound, so listen for the variety they use.',
    example: 'Loop for each track\n1. Open the public audio directory.\n2. Play lesson 6, 7 or 15 without text.\n3. Pause and say it back.\n4. Record if you choose.\n5. Compare recall and pace.\n6. Write one thing for a teacher to check.',
    question: 'After repeating a short recording, which self-check will help you improve?',
    options: ['Compare recall, pace and male/female choices, then ask a teacher or speaker about the sounds', 'Judge every special consonant from spelling alone', 'Assume every Hausa speaker uses the same regional forms', 'Compare only how loudly you spoke'], correctAnswer: 0,
    answerExplanation: 'Comparing recall, pace and the forms you chose gives you useful feedback, while a teacher or speaker can check the sounds. Spelling, volume and one regional recording cannot answer every pronunciation question.',
    hint: 'Choose the check that combines your own listening with feedback from a person.',
  },
  {
    id: 'hausa-review-next-steps', sourceRefs: [...sourceRefs, 'fsi-hausa-basic'], title: 'Review and where to continue', kind: 'checkpoint', duration: 8, practice: 'review-and-plan',
    explanation: 'You can now retrieve greetings and leave-taking, names and where-from questions with male/female forms, repair phrases, today and tomorrow, numbers one to five and the teens frame, food and price questions, needs, and the shapes `ne`/`ce`, `ba … ba`, -na and `za`. You have also sorted phrase cards for short meetings and market roles.\n\nNext, work through the linked Niger lessons and their 24 audio tracks. For wider practice, continue with the FSI Hausa Basic Course and its ten tape units. Then find a teacher or tutor who speaks the variety you want and use your missed cards to decide what to practise with them.',
    example: 'What you practised\nGreetings · names · repair · days · numbers 1–5 · food and prices · needs · ne/ce · ba … ba · -na · za\n\nNext\n1. The linked Niger lessons and their 24 tracks\n2. FSI Hausa Basic Course and tape units\n3. A teacher or tutor for feedback\n4. A reference for the variety you want, if it differs from this one',
    question: 'Which next step best builds on the phrases and listening you have practised?',
    options: ['Stop listening because the written forms are enough', 'Work through the linked Niger audio, continue with the FSI course, and practise missed cards with a teacher or tutor', 'Move straight to unscripted translation without checking your forms', 'Treat every regional difference as a mistake'], correctAnswer: 1,
    answerExplanation: 'The linked audio extends the same material, the FSI course adds wider practice, and a teacher or tutor can help with sounds and regional usage. The other choices remove listening, skip checking or misread variation.',
    hint: 'Choose the route that combines more listening, broader study and human feedback.',
  },
])
