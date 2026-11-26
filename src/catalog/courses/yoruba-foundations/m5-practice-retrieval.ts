import { moduleLessons } from '../../author.js'

const sourceRefs = ['language-profiles-yoruba']

// Authoring notes: role cards select phrases by gloss. The only asserted question-and-reply pairing is `báwó ni` → `Dáadáa ni`.
export default moduleLessons('yoruba-practice-retrieval', [
  {
    id: 'yoruba-role-card-sort', sourceRefs, title: 'Role cards: sort the 15 taught entries by job', duration: 10, practice: 'scene-sorting',
    explanation: 'Module target: pull entries out of memory by job, without rereading the list, then check yourself.\n\nA role card has a scene and a job, such as “thank the whole team” or “say till tomorrow”. Sort the 15 taught entries into five jobs: greetings (by gloss), names and wellbeing, thanks, answers and leave-taking (by gloss). Sorting first and recalling second is better practice than rereading, because the job is your cue.\n\nBuild ten cards in Notes: the scene and job on one side, the source entry and its meaning on the other. Where the source prints a parenthesised alternative, put the complete entry on the card. Draw five cards at random, say the entry aloud, turn the card over and write it, then check every mark. The order inside a role is your own to choose; when you use both, `Dáadáa ni` follows `báwó ni`.\n\nRepeat with the cards you missed first.',
    example: 'Five jobs, all 15 taught entries\nGreetings (by gloss): `ẹ ǹlẹ́` · `Ẹ káàbọ̀ (ẹ kú àbọ̀)` · `Ẹ káàrọ́ọ̀ (ẹ kú àárọ̀)` · `Ẹ káàsán (ẹ kú ọ̀sán)` · `Ẹ káàlẹ́ (ẹ kú alẹ́)`\nNames and wellbeing: `Kílorúkọ̀ o rẹ` · `Orúkọ̀ o mi ní Mọ́remí` · `báwó ni` · `Dáadáa ni`\nThanks: `Mó dúpẹ́` · `A dúpẹ́`\nAnswers: `Bẹ́ẹ̀ni` · `Bẹ́ẹ̀kọ́`\nLeave-taking (by gloss): `Ó dábọ̀` · `Ó dàárọ̀`',
    question: 'Which list contains only phrases from the “names and wellbeing” job?',
    options: ['`Kílorúkọ̀ o rẹ`, `Orúkọ̀ o mi ní Mọ́remí`, `báwó ni`, `Dáadáa ni`', '`Kílorúkọ̀ o rẹ`, `Mó dúpẹ́`, `báwó ni`, `Dáadáa ni`', '`Orúkọ̀ o mi ní Mọ́remí`, `Bẹ́ẹ̀ni`, `báwó ni`, `Ó dábọ̀`', '`Kílorúkọ̀ o rẹ`, `Orúkọ̀ o mi ní Mọ́remí`, `báwó ni`, `Ẹ káàbọ̀ (ẹ kú àbọ̀)`'], correctAnswer: 0,
    answerExplanation: 'The job holds the name question, the name card, how-are-you and its common response. `Mó dúpẹ́` is thanks, `Bẹ́ẹ̀ni` is an answer, `Ó dábọ̀` is leave-taking, and `Ẹ káàbọ̀ (ẹ kú àbọ̀)` is welcome.',
    hint: 'Names and wellbeing means asking and giving a name, and how-are-you with its reply.',
  },
  {
    id: 'yoruba-rebuild-from-meaning', sourceRefs, title: 'Rebuild exact forms from meaning', duration: 10, practice: 'reconstruction',
    explanation: 'Retrieval has a ladder. Climb it phrase by phrase. Rung 1: read the meaning and say the phrase aloud. Rung 2: cover the list and write the form from the meaning alone. Rung 3: mark audit, comparing your writing with the list for dots, accents, capitals and spaces. Rung 4: play the recording and compare it with what you said.\n\nThe mark audit is the step people skip. For each phrase, count the dotted letters and accents on the list, then count them in your own writing. For `Orúkọ̀ o mi ní Mọ́remí`, check the accent and dotted ọ in the first word, and the dotted, accented ọ in the name. If a count differs, find the lost mark, re-copy the phrase and put it first in the next round.\n\nSpace the rounds: one now, one after a break and one on another day. A lost mark caught in a quiet audit is a cheap lesson; the same loss in a final card sheet is not.\n\nYour check key is the list below. Keep it covered until you have written all 15 taught entries.',
    example: 'Check key (cover until you have written all 15 taught entries)\nhello `ẹ ǹlẹ́` · goodbye `Ó dábọ̀` · till tomorrow (good night) `Ó dàárọ̀`\nI thank you `Mó dúpẹ́` · we thank you `A dúpẹ́`\nyes `Bẹ́ẹ̀ni` · no `Bẹ́ẹ̀kọ́`\nwhat’s your name? `Kílorúkọ̀ o rẹ` · my name is Mọ́remí `Orúkọ̀ o mi ní Mọ́remí`\nhow are you? `báwó ni` · it is good `Dáadáa ni`\nwelcome `Ẹ káàbọ̀ (ẹ kú àbọ̀)`\ngood morning `Ẹ káàrọ́ọ̀ (ẹ kú àárọ̀)` · good afternoon `Ẹ káàsán (ẹ kú ọ̀sán)` · good evening `Ẹ káàlẹ́ (ẹ kú alẹ́)`',
    question: 'Which complete source entry matches the meaning “My name is Mọ́remí”?',
    options: ['`Kílorúkọ̀ o rẹ`', '`Orúkọ̀ o mi ní Mọ́remí`', '`Mó dúpẹ́`', '`báwó ni`'], correctAnswer: 1,
    answerExplanation: '`Orúkọ̀ o mi ní Mọ́remí` is the complete source entry glossed “My name is Mọ́remí”. The other entries mean “What’s your name?”, “I thank you” and “How are you?”.',
    hint: 'Retrieve the full name statement, including its spaces and marks.',
  },
  {
    id: 'yoruba-practice-checkpoint', sourceRefs, title: 'Checkpoint: all 15 taught entries from memory', kind: 'checkpoint', duration: 11, practice: 'full-set-recall',
    explanation: 'Self-check before the project. Do a full no-look round. Write the 15 meanings in a column, close the list, and write the entry beside each one. Mark each line exact, lost-mark or blank, using the list afterwards.\n\nRead your tally as a plan. If most lines are exact, go straight to the project. If many are lost-mark, do another mark-audit round before you build cards. If many are blank, redo the role-card sort for the jobs that held the blanks, and the back-to-back listening for their look-alikes.\n\nThen choose three entries that gave you trouble and run the full ladder on them: say the meaning, write the entry, audit the marks, listen and compare.\n\nYour own honest tally is the evidence of progress here.',
    example: 'Tally sheet\nExact: ___ / 15\nLost a mark: ___ (list them)\nBlank: ___ (list them)\nNext round starts with: the lost-mark and blank entries\nPairs to listen to again: ___',
    question: 'Which form-and-meaning pair is correct?',
    options: ['`Ó dábọ̀` — till tomorrow (good night)', '`A dúpẹ́` — I thank you', '`Bẹ́ẹ̀ni` — no', '`Ó dàárọ̀` — till tomorrow (good night)'], correctAnswer: 3,
    answerExplanation: '`Ó dàárọ̀` is “till tomorrow (good night)”. `Ó dábọ̀` is “goodbye”, `A dúpẹ́` is “we thank you”, and `Bẹ́ẹ̀ni` is “yes”.',
    hint: 'Two of these phrases look alike; check the second word.',
  },
])
