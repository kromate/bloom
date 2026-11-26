import { moduleLessons } from '../../author.js'

const sourceRefs = ['language-profiles-yoruba']

// Authoring notes: listening tasks send the learner to the linked Language Profiles recordings, with text covered or a partner choosing the order. Phrases are grouped by gloss only.
export default moduleLessons('yoruba-listening-meaning', [
  {
    id: 'yoruba-thanks-yes-no', sourceRefs, title: 'Thanks, yes and no: short answers', duration: 10, practice: 'listen-and-match',
    explanation: 'Module target: hear a short phrase and say what it means, using the recordings as your listening material.\n\nFour small phrases do a lot of work. `Mó dúpẹ́` is “I thank you” and `A dúpẹ́` is “we thank you”, so choose by who is thanking. `Bẹ́ẹ̀ni` is “yes” and `Bẹ́ẹ̀kọ́` is “no”.\n\nPractise with English prompts you write yourself and answer in Yorùbá: “Would you like some water?” and you answer yes or no; “Thank the whole team” and you answer with the thanks phrase for a group.\n\nHidden-text listening round. Cover the Yorùbá and the meanings, or ask a partner to choose the order of the recordings. Play one recording at a time and write a one-word guess: thanks-one, thanks-group, yes or no. Then uncover and mark each guess right, wrong or unsure. Treat early results as practice: replay the ones you missed, back to back with their look-alike.\n\nFinish with cover-and-write. Read the English meaning, say the phrase aloud, then write it with every mark.',
    example: 'Hidden-text log\nRecording 1 → my guess: ___ → answer: ___ → right / wrong / unsure\nRecording 2 → my guess: ___ → answer: ___\nMeanings to match: `Mó dúpẹ́` I thank you · `A dúpẹ́` we thank you · `Bẹ́ẹ̀ni` yes · `Bẹ́ẹ̀kọ́` no\nEnglish prompt cards: “Would you like some water?” → my yes or no · “Thank the whole team” → my thanks',
    question: 'You and two colleagues received help, and you thank the helper for all three of you. Which phrase has the gloss that fits?',
    options: ['`Mó dúpẹ́`', '`A dúpẹ́`', '`Bẹ́ẹ̀ni`', '`Bẹ́ẹ̀kọ́`'], correctAnswer: 1,
    answerExplanation: '`A dúpẹ́` is glossed “we thank you”, which matches thanking for a group. `Mó dúpẹ́` is “I thank you” for one person, and `Bẹ́ẹ̀ni` and `Bẹ́ẹ̀kọ́` are yes and no, so they do not thank anyone.',
    hint: 'Decide who is thanking: one person or the group.',
  },
  {
    id: 'yoruba-leave-taking', sourceRefs, title: 'Leave-taking: goodbye and till tomorrow (good night)', duration: 10, practice: 'context-discrimination',
    explanation: 'Two phrases are glossed as leave-taking. `Ó dábọ̀` is glossed “goodbye”. `Ó dàárọ̀` is glossed “till tomorrow (good night)”; keep that gloss exactly as written and learn it as one phrase.\n\nChoose by the English words on a scene card. A card that says goodbye matches `Ó dábọ̀`. A card that says “till tomorrow” or “good night” matches `Ó dàárọ̀`.\n\nListening task. Play both recordings back to back with the written forms in view. Both phrases begin with the same first word; compare their second words in letters and in accents, then listen for where the voice differs. Say each phrase after its recording, cover the text, write both from memory and check every dot and accent.\n\nSorting round. Make eight cards: the six greeting glosses (hello, welcome, hope you had a great time at home, good morning, good afternoon, good evening) and the two leave-taking glosses. Shuffle them and sort into “greetings (by gloss)” and “leave-taking (by gloss)”. Check, then write the two leave-taking phrases from memory.',
    example: 'Scene cards\n“goodbye” → `Ó dábọ̀`\n“till tomorrow” or “good night” → `Ó dàárọ̀`\nSort test\n“good evening” (`Ẹ káàlẹ́ (ẹ kú alẹ́)`) → greetings (by gloss)\n“till tomorrow (good night)” (`Ó dàárọ̀`) → leave-taking (by gloss)\nWrite-from-memory check: both leave-taking phrases, every mark.',
    question: 'A scene card says “till tomorrow”. Which phrase carries that gloss?',
    options: ['`Ó dábọ̀`', '`Ẹ káàlẹ́ (ẹ kú alẹ́)`', '`Ẹ káàbọ̀ (ẹ kú àbọ̀)`', '`Ó dàárọ̀`'], correctAnswer: 3,
    answerExplanation: '`Ó dàárọ̀` is glossed “till tomorrow (good night)”, so a card reading “till tomorrow” matches it. `Ó dábọ̀` is glossed “goodbye”, and the other two pairs are glossed good evening and welcome.',
    hint: 'Look for the gloss that contains the word tomorrow.',
  },
  {
    id: 'yoruba-listening-checkpoint', sourceRefs, title: 'Checkpoint: hear it, then say what it means', kind: 'checkpoint', duration: 10, practice: 'mixed-recall',
    explanation: 'Self-check before module 5. Run a mixed listening round on phrases from modules 2 to 4. Choose six at random, play each recording once with the text and meaning covered (or let a partner choose the order), and write a meaning guess. Then uncover and mark right, wrong or unsure.\n\nKeep a four-column log: the phrase, your guess, the gloss, and a one-line cause for each miss. Typical causes: stopping before the end of the word, mixing one-person and group thanks, or mixing a greeting gloss with a leave-taking gloss. A cause line becomes a plan: replay just that pair back to back.\n\nYou are ready to continue if, for your six, you can give the gloss and name how the phrase differs in writing from its closest look-alike. Otherwise repeat the pair drills for the ones you missed.',
    example: 'Log row\nPhrase: `Bẹ́ẹ̀kọ́`\nMy guess: yes\nGloss: no\nCause: stopped listening before the end of the word\nFix: replay the yes and no recordings back to back, and listen only for where they part',
    question: 'Your log says you guessed “yes” for a recording of `Bẹ́ẹ̀kọ́` (“no”). Which log entry is the most useful?',
    options: ['Missed: `Bẹ́ẹ̀ni` is no; I confused the glosses, so relearn the English', 'Right: both start alike, so either guess counts as correct', 'Missed: `Bẹ́ẹ̀kọ́` is no; I stopped early, so replay it beside `Bẹ́ẹ̀ni`', 'Unsure: the recording may be wrong, so skip both phrases'], correctAnswer: 2,
    answerExplanation: '`Bẹ́ẹ̀kọ́` is “no” and `Bẹ́ẹ̀ni` is “yes”. A useful entry records the right pairing and a cause that leads to a drill, here replaying the two back to back. Swapping the glosses, calling the guess right, or skipping the pair leaves the error uncorrected.',
    hint: 'A good entry names the right pairing and a drill that follows from the cause.',
  },
])
