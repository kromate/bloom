import { moduleLessons } from '../../author.js'

const sourceRefs = ['language-profiles-yoruba']

// Authoring notes: the only spoken question-and-reply pairing asserted is `báwó ni` → `Dáadáa ni`, which the source states. Name and scene cards are learner-designed role-play chosen by gloss.
export default moduleLessons('yoruba-greetings-names', [
  {
    id: 'yoruba-hello-welcome-arrival', sourceRefs, title: 'Hello and welcome', duration: 9, practice: 'meaning-to-phrase',
    explanation: 'Module target: choose a greeting by its source gloss, keep its exact printed form, and recall it from meaning.\n\nStart with two greetings. `ẹ ǹlẹ́` is glossed hello. `Ẹ káàbọ̀ (ẹ kú àbọ̀)` is glossed welcome; the source prints a main form followed by an alternative in parentheses, so copy the complete entry exactly.\n\nBuild two-sided cards. Put hello or welcome on the front. Put the matching Yorùbá entry on the back. Shuffle the cards, retrieve each entry from its meaning, then play the linked recording and say the entry after the voice. Finish by covering the back and writing both entries from memory, checking every accent, dot, space, capital and parenthesis.',
    example: 'Meaning → source entry\nhello → `ẹ ǹlẹ́`\nwelcome → `Ẹ káàbọ̀ (ẹ kú àbọ̀)`\nRetrieval round: cover the Yorùbá, say and write the entry for each meaning, then uncover and compare character by character.\nListening round: cover the meanings, play the two recordings in a shuffled order, and identify hello or welcome before checking.',
    question: 'Which source entry is glossed “welcome”?',
    options: ['`Ó dábọ̀`', '`Ẹ káàbọ̀ (ẹ kú àbọ̀)`', '`ẹ ǹlẹ́`', '`Ó dàárọ̀`'], correctAnswer: 1,
    answerExplanation: '`Ẹ káàbọ̀ (ẹ kú àbọ̀)` is the complete source entry glossed “welcome”. `ẹ ǹlẹ́` is hello, `Ó dábọ̀` is goodbye, and `Ó dàárọ̀` is till tomorrow (good night).',
    hint: 'Retrieve the entry with the parenthesised alternative.',
  },
  {
    id: 'yoruba-times-of-day', sourceRefs, title: 'Morning, afternoon and evening greetings', duration: 10, practice: 'context-discrimination',
    explanation: 'Three time-of-day greetings are printed with a main form followed by an alternative in parentheses. Morning: `Ẹ káàrọ́ọ̀ (ẹ kú àárọ̀)`. Afternoon: `Ẹ káàsán (ẹ kú ọ̀sán)`. Evening: `Ẹ káàlẹ́ (ẹ kú alẹ́)`. Learn each complete source entry with its gloss, keeping the parentheses, spacing and every mark.\n\nScene first, entry second: breakfast points to good morning, a meeting after lunch to good afternoon, and a supper gathering to good evening.\n\nListening round with a cover or a partner. Cover the written entries and meanings, play a recording, and choose morning, afternoon or evening. Then uncover and compare with the intact source entry and its gloss. Mark right, wrong or unsure, and replay the ones you missed beside their neighbours.',
    example: 'Scene → source entry\nBreakfast with a neighbour → `Ẹ káàrọ́ọ̀ (ẹ kú àárọ̀)` (good morning)\nA meeting after lunch → `Ẹ káàsán (ẹ kú ọ̀sán)` (good afternoon)\nA supper gathering → `Ẹ káàlẹ́ (ẹ kú alẹ́)` (good evening)\nRecall test: cover the Yorùbá, read only “good morning · good afternoon · good evening”, and write the three complete entries from memory.',
    question: 'At a supper gathering you want the good evening greeting. Which card is right?',
    options: ['`Ẹ káàrọ́ọ̀ (ẹ kú àárọ̀)`', '`Ẹ káàsán (ẹ kú ọ̀sán)`', '`Ẹ káàbọ̀ (ẹ kú àbọ̀)`', '`Ẹ káàlẹ́ (ẹ kú alẹ́)`'], correctAnswer: 3,
    answerExplanation: '`Ẹ káàlẹ́ (ẹ kú alẹ́)` is the complete source entry glossed good evening. The other entries are good morning, good afternoon and welcome.',
    hint: 'Match the time of day first, then find the pair glossed good evening.',
  },
  {
    id: 'yoruba-names-and-wellbeing', sourceRefs, title: 'Names and how-are-you', duration: 10, practice: 'role-card-matching',
    explanation: 'Two small exchanges to retrieve and role-play.\n\nNames: `Kílorúkọ̀ o rẹ` asks “what is your name?” and `Orúkọ̀ o mi ní Mọ́remí` is the name card, “my name is Mọ́remí”. Use it as a role-play line: say it aloud as Mọ́remí. If you later want to say your own name, ask a teacher or speaker to confirm your sentence.\n\nWellbeing: `báwó ni` asks “how are you?” and `Dáadáa ni` (“it is good”) is a common response to it.\n\nPractice in four moves. (1) Play the four recordings and write the meaning you expect for each before you read the gloss. (2) Cover the Yorùbá and say each phrase from its meaning. (3) Write all four from memory and audit every mark. (4) Role-play, alone or with a partner: ask `báwó ni` and answer `Dáadáa ni`; ask `Kílorúkọ̀ o rẹ` and answer as Mọ́remí with the name card.',
    example: 'Role-play cards (your own order)\nAsk after someone → `báwó ni` (how are you?) → common response: `Dáadáa ni` (it is good)\nAsk a name → `Kílorúkọ̀ o rẹ` (what is your name?) → answer as Mọ́remí: `Orúkọ̀ o mi ní Mọ́remí` (my name is Mọ́remí)\nListening task: play the four recordings. For each, write the meaning you expect before you check the gloss.\nNotes line: “My own name sentence: ask a teacher or speaker.”',
    question: 'Which phrase is a common response to `báwó ni` (“how are you?”)?',
    options: ['`Orúkọ̀ o mi ní Mọ́remí`', '`Bẹ́ẹ̀ni`', '`Dáadáa ni`', '`Mó dúpẹ́`'], correctAnswer: 2,
    answerExplanation: '`Dáadáa ni` (“it is good”) is the common response to “how are you?”. A name statement, yes and a thanks phrase are all supported phrases, but none of them is given as a response to `báwó ni`.',
    hint: 'Only one phrase is glossed as a common response to how are you.',
  },
  {
    id: 'yoruba-greetings-checkpoint', sourceRefs, title: 'Checkpoint: greetings, names and wellbeing', kind: 'checkpoint', duration: 9, practice: 'mixed-recall',
    explanation: 'Self-check before module 4, on the nine entries practised in this module.\n\nRound 1, meaning to form. Cover the list. For each meaning below, say the entry and then write it from memory. Audit every dot, accent, capital, space and parenthesis.\n\nRound 2, listening match. Have a partner choose five recordings at random, or shuffle five yourself and cover the text. Play each one, say the meaning you hear, then uncover and mark right, wrong or unsure.\n\nRound 3, role cards. A card gives a job, such as “greet a guest at breakfast, then ask their name”. Choose entries by job. The order inside a card is yours; when you use both, `Dáadáa ni` follows `báwó ni`.',
    example: 'Recall prompts (cover the answers)\n1. hello → `ẹ ǹlẹ́`\n2. welcome → `Ẹ káàbọ̀ (ẹ kú àbọ̀)`\n3. good morning → `Ẹ káàrọ́ọ̀ (ẹ kú àárọ̀)`\n4. good afternoon → `Ẹ káàsán (ẹ kú ọ̀sán)`\n5. good evening → `Ẹ káàlẹ́ (ẹ kú alẹ́)`\n6. what is your name? → `Kílorúkọ̀ o rẹ`\n7. my name is Mọ́remí → `Orúkọ̀ o mi ní Mọ́remí`\n8. how are you? → `báwó ni`\n9. it is good → `Dáadáa ni`',
    question: 'A role card says: “Greet a guest at breakfast time, then ask their name.” Which two phrases, in that order, fit the card?',
    options: ['`Ẹ káàrọ́ọ̀ (ẹ kú àárọ̀)`, then `Kílorúkọ̀ o rẹ`', '`Ẹ káàlẹ́ (ẹ kú alẹ́)`, then `Kílorúkọ̀ o rẹ`', '`Ẹ káàrọ́ọ̀ (ẹ kú àárọ̀)`, then `Orúkọ̀ o mi ní Mọ́remí`', '`Ẹ káàbọ̀ (ẹ kú àbọ̀)`, then `báwó ni`'], correctAnswer: 0,
    answerExplanation: 'Breakfast calls for the entry glossed good morning, and asking a name is `Kílorúkọ̀ o rẹ` (“what’s your name?”). The evening entry is wrong for breakfast, `Orúkọ̀ o mi ní Mọ́remí` gives a name instead of asking for one, and the final option uses welcome and how are you rather than the two requested jobs.',
    hint: 'Match the time of day, then the job: ask a name, not give one.',
  },
])
