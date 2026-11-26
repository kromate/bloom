import { moduleLessons } from '../../author.js'

// Authoring notes: prose uses ’ for apostrophes; Igbo forms are quoted exactly as printed in the cited ELIAS pages (dot-below letters kept, NFC, no tone marks added); inline code uses single backticks. Pronouns are recognition only; no sentence is built from the list and no clock answer is supplied.
export default moduleLessons('igbo-pronouns-time', [
  {
    id: 'igbo-pronoun-recognition', sourceRefs: ['harvard-elias-igbo-introductions'], title: 'Recognising the personal pronouns', duration: 8, practice: 'match-by-gloss',
    explanation: 'Pronouns are the small words for “I”, “you”, “we” and “they”. The ELIAS introductions page lists them with their meanings: `M, mu` (I), `anyị` (we/us), `i, ị, gi` (you), `unu` (you all), `o, ọ, ya` (he/she/it) and `ha` (they).\n\nSeveral meanings have more than one form. The page also warns that `i`, `ị`, `o` and `ọ` are subject forms, while `gị` is another printed form of “you” that can also be an object. You have already seen `m` in `Aha m bụ Ada` and `M bụ nwa akwụkwọ`, where `M bụ` means “I am”.\n\nThis lesson is for recognition. Learn to see a pronoun and name its meaning. Choosing the right form for a new sentence is something to ask a teacher about.\n\nPractice: cover the English, read each pronoun group aloud, say what it means, then check. Notice the dots in `anyị`, `ị` and `ọ`.',
    example: '`M, mu` — I\n`anyị` — we/us\n`i, ị, gi` — you\n`unu` — you all\n`o, ọ, ya` — he/she/it\n`ha` — they\n\nNote: `i`, `ị`, `o` and `ọ` are subject forms; `gị` can also be an object.',
    question: 'Which form means “you all”, as opposed to the single-person “you” forms?',
    options: ['`ha`', '`anyị`', '`ya`', '`unu`'], correctAnswer: 3,
    answerExplanation: '`unu` means “you all”. `ha` is “they”, `anyị` is “we/us” and `ya` is one of the “he/she/it” forms.',
    hint: 'The single-person you forms are i, ị and gi; pick the plural one.',
  },
  {
    id: 'igbo-time-of-day-and-clock-question', sourceRefs: ['harvard-elias-igbo-time'], title: 'Time of day and the clock question', duration: 9, practice: 'match-by-gloss',
    explanation: 'Four parts of the day: `ụtụtụ` (morning), `ehihie` (afternoon), `uhuruchi` or `mgbede` (evening) and `abalị` or `anyasị` (night).\n\nEvening and night each have two forms listed together, and so does the question “What time is it?”: `Kedụ ihe na-akụ?` or `Gini na-akụ?`. Learn to recognise both forms in each pair, and ask a speaker which one they use.\n\nThree clock words go with the time question: `ọkara` (half), `gafee` (minutes past) and `na-aga` (minutes to). This course stops there. Number words and the answers to the time question are not covered, so for now you can ask the question and recognise these clock words.\n\nPractice: cover the English, say each word aloud, then check. Record yourself if you like and listen for whether you kept the pairs straight.',
    example: '`ụtụtụ` — morning · `ehihie` — afternoon\n`uhuruchi` / `mgbede` — evening\n`abalị` / `anyasị` — night\n`Kedụ ihe na-akụ?` / `Gini na-akụ?` — What time is it?\n`ọkara` — half · `gafee` — minutes past · `na-aga` — minutes to',
    question: 'Which pair are two forms for “evening”?',
    options: ['`uhuruchi` and `mgbede`', '`ụtụtụ` and `ehihie`', '`abalị` and `anyasị`', '`ọkara` and `gafee`'], correctAnswer: 0,
    answerExplanation: '`uhuruchi` and `mgbede` are the two evening forms. `abalị` and `anyasị` are the night pair, `ụtụtụ` is morning and `ehihie` is afternoon, and `ọkara` and `gafee` are clock words.',
    hint: 'One pair is evening; the other word pairs are morning/afternoon, night and clock words.',
  },
  {
    id: 'igbo-pronouns-time-checkpoint', sourceRefs: ['harvard-elias-igbo-introductions', 'harvard-elias-igbo-time'], title: 'Checkpoint: pronouns and time', kind: 'checkpoint', duration: 8, practice: 'match-the-cards',
    explanation: 'Retrieve the two sets as cards. For pronouns, match each meaning to its printed form or forms and recall the warning that `i`, `ị`, `o` and `ọ` are subject forms while `gị` can also be an object. For time, match each part of the day and each clock word to its meaning, and recognise both forms of the question “What time is it?”.\n\nSelf-check. You are ready to continue if you can: (1) give the meaning of all six pronoun groups; (2) say which forms are subject forms; (3) give all four parts of the day, including both forms of evening and night; (4) give the meanings of `ọkara`, `gafee` and `na-aga`. Say the cards aloud once, record them if you wish, and compare only recall.',
    example: 'Pronouns: `M, mu` I · `anyị` we/us · `i, ị, gi` you · `unu` you all · `o, ọ, ya` he/she/it · `ha` they\nTime: `ụtụtụ` · `ehihie` · `uhuruchi` / `mgbede` · `abalị` / `anyasị`\nClock: `Kedụ ihe na-akụ?` / `Gini na-akụ?` · `ọkara` · `gafee` · `na-aga`',
    question: 'Which line gives the right meaning for both forms?',
    options: ['`ha` — we/us; `ụtụtụ` — morning', '`unu` — you all; `ehihie` — afternoon', '`ya` — they; `abalị` — night', '`anyị` — we/us; `ọkara` — minutes past'], correctAnswer: 1,
    answerExplanation: '`unu` means “you all” and `ehihie` means “afternoon”. In the other lines `ha` is “they” not “we/us”, `ya` is “he/she/it” not “they”, and `ọkara` is “half” not “minutes past”.',
    hint: 'Check both halves of each line; every wrong line has one mismatched half.',
  },
])
