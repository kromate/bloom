// Yorùbá track content: Week 1 in full here; Weeks 2–4 in w2.ts, w3.ts and w4.ts.
// Sources:
//   https://coerll.utexas.edu/yemi/ (Yorùbá Yé Mi, UT Austin COERLL; chapter PDFs read via
//     https://web.archive.org/web/2024id_/https://coerll.utexas.edu/yemi/pdfs/yy_ch1.pdf … yy_ch12.pdf)
//   https://omniglot.com/language/phrases/yoruba.php
//   https://www.omniglot.com/language/numbers/yoruba.htm
//   https://www.languageprofiles.ca/home/yoruba/ (cross-check only; several of its spellings are non-standard)
//   https://africa.uga.edu/Yoruba/unit_08/cultureunit12.html (Káàárọ̀ o to age-mates)
//   https://en.wikipedia.org/wiki/Yoruba_language (speaker numbers, citing Ethnologue)
// Review: every item starts as 'draft'; 'source-checked' only where the exact spelling was confirmed in a source above.

import type { TrackContent } from '../types.js'
import * as w2 from './w2.js'
import * as w3 from './w3.js'
import * as w4 from './w4.js'

const T = 'yoruba'

const content: TrackContent = {
  language: 'yo',
  trackId: T,
  name: 'Yoruba',
  nativeName: 'Yorùbá',
  locale: 'yo-NG',
  spokenIn: 'South-west Nigeria, Benin, Togo and the diaspora',
  speakers: '50 million',
  pitch: 'Learn the greetings, thanks and courtesies that open every conversation in south-west Nigeria, tones and all.',
  characterIds: ['pip', 'tola', 'tunde'],
  letters: ['ẹ', 'ọ', 'ṣ'],
  toneMarks: ['́', '̀'],
  tonal: true,
  review: 'draft',
  items: [
    // Day 1 — greetings by time of day
    { id: 'yo-e-kaaaro', text: 'Ẹ káàárọ̀', gloss: 'good morning (to an elder)', pos: 'phrase', literal: 'you (respectful) greet the morning', sayItLike: 'eh kah-ah-AH-raw', register: 'respectful', note: 'Start with Ẹ for elders and people you respect. Younger people greet first.', review: 'source-checked' },
    { id: 'yo-e-kaasan', text: 'Ẹ káàsán', gloss: 'good afternoon', pos: 'phrase', literal: 'you (respectful) greet the afternoon', sayItLike: 'eh kah-ah-SAHN', register: 'respectful', note: 'From about midday until late afternoon.', review: 'source-checked' },
    { id: 'yo-e-kuurole', text: 'Ẹ kúùrọ̀lẹ́', gloss: 'good early evening', pos: 'phrase', literal: 'you (respectful) greet the early evening', sayItLike: 'eh KOO-oo-raw-LEH', register: 'respectful', note: 'For late afternoon into dusk, roughly 4 to 7 pm.', review: 'draft' },
    { id: 'yo-e-kaale', text: 'Ẹ káalẹ́', gloss: 'good evening', pos: 'phrase', literal: 'you (respectful) greet the night', sayItLike: 'eh KAH-ah-LEH', register: 'respectful', note: 'Once it is dark.', review: 'source-checked' },
    { id: 'yo-o-daaro', text: 'Ó dàárọ̀', gloss: 'good night', pos: 'phrase', literal: 'until morning', sayItLike: 'OH dah-AH-raw', note: 'Said when parting at night or going to bed.', review: 'source-checked' },
    { id: 'yo-e-kaabo', text: 'Ẹ káàbọ̀', gloss: 'welcome', pos: 'phrase', literal: 'you (respectful) greet arriving', sayItLike: 'eh kah-ah-baw', register: 'respectful', review: 'source-checked' },
    { id: 'yo-mama', text: 'Màmá', gloss: 'Mama (to an older woman)', pos: 'noun', sayItLike: 'mah-MAH', note: 'A warm, respectful way to address a woman old enough to be your mother.', review: 'source-checked' },

    // Day 2 — how are you, elders and friends
    { id: 'yo-kaaaro', text: 'Káàárọ̀', gloss: 'good morning (to a friend)', pos: 'phrase', sayItLike: 'kah-ah-AH-raw', register: 'casual', note: 'Without Ẹ, for friends and people younger than you; you will often hear Káàárọ̀ o. Elders greet you this way too.', review: 'source-checked' },
    { id: 'yo-bawo-ni', text: 'Báwo ni?', gloss: 'how are you?', pos: 'question', literal: 'how is it?', sayItLike: 'BAH-woh nee', note: 'Also works as a friendly "hi".', review: 'source-checked' },
    { id: 'yo-daadaa-ni', text: 'Dáadáa ni', gloss: "I'm fine", pos: 'phrase', literal: 'it is well', sayItLike: 'DAH-ah-DAH-ah nee', review: 'source-checked' },
    { id: 'yo-se-alaafia-ni', text: 'Ṣé àlàáfíà ni?', gloss: 'are you well?', pos: 'question', literal: 'is it peace?', sayItLike: 'sheh ah-lah-AH-FEE-ah nee', note: 'Ṣé at the start turns a sentence into a yes-or-no question.', review: 'source-checked' },
    { id: 'yo-alaafia-ni', text: 'Àlàáfíà ni', gloss: 'all is well', pos: 'phrase', literal: 'it is peace', sayItLike: 'ah-lah-AH-FEE-ah nee', review: 'source-checked' },
    { id: 'yo-iwo-nko', text: 'Ìwọ ńkọ́?', gloss: 'and you? (to a friend)', pos: 'question', literal: 'you, what about?', sayItLike: 'ee-waw n-KAW', register: 'casual', note: 'Ìwọ is "you" for one friend or someone younger.', review: 'draft' },
    { id: 'yo-eyin-nko', text: 'Ẹ̀yin ńkọ́?', gloss: 'and you? (to an elder)', pos: 'question', literal: 'you (respectful), what about?', sayItLike: 'eh-yin n-KAW', register: 'respectful', note: 'Ẹ̀yin is the respectful "you", also used for a group.', review: 'draft' },
    { id: 'yo-tunde', text: 'Túndé', gloss: 'Tunde (a name)', pos: 'noun', sayItLike: 'TOON-DEH', note: 'Short for Babátúndé, "father has returned".', review: 'source-checked' },

    // Day 3 — thanks, please, sorry
    { id: 'yo-e-se', text: 'Ẹ ṣé', gloss: 'thank you (to an elder)', pos: 'phrase', sayItLike: 'eh SHEH', register: 'respectful', note: 'Say Ẹ to elders and people you respect; O to friends and younger people. You will also hear Ẹ ṣeun.', review: 'source-checked' },
    { id: 'yo-o-se', text: 'O ṣé', gloss: 'thanks (to a friend)', pos: 'phrase', sayItLike: 'oh SHEH', register: 'casual', review: 'source-checked' },
    { id: 'yo-mo-dupe', text: 'Mo dúpẹ́', gloss: "I'm grateful", pos: 'phrase', literal: 'I give thanks', sayItLike: 'moh DOO-PEH', note: 'Mo (I) has no tone mark: it is a mid tone.', review: 'source-checked' },
    { id: 'yo-ko-tope', text: 'Kò tọ́pẹ́', gloss: "you're welcome", pos: 'phrase', literal: "it isn't worth thanks", sayItLike: 'koh TAW-PEH', review: 'source-checked' },
    { id: 'yo-e-joo', text: 'Ẹ jọ̀ọ́', gloss: 'please (to an elder)', pos: 'phrase', sayItLike: 'eh jaw-AW', register: 'respectful', accept: ['Ẹ jọ̀wọ́'], review: 'source-checked' },
    { id: 'yo-joo', text: 'Jọ̀ọ́', gloss: 'please (to a friend)', pos: 'phrase', sayItLike: 'jaw-AW', register: 'casual', accept: ['Jọ̀wọ́'], note: 'A shortened form of Jọ̀wọ́; both are common.', review: 'source-checked' },
    { id: 'yo-e-ma-binu', text: 'Ẹ má bínú', gloss: 'sorry (to an elder)', pos: 'phrase', literal: "don't be angry (respectful)", sayItLike: 'eh MAH BEE-NOO', register: 'respectful', review: 'source-checked' },
    { id: 'yo-ma-binu', text: 'Má bínú', gloss: 'sorry (to a friend)', pos: 'phrase', literal: "don't be angry", sayItLike: 'MAH BEE-NOO', register: 'casual', review: 'source-checked' },

    // Day 4 — names
    { id: 'yo-kini-oruko-re', text: 'Kí ni orúkọ rẹ?', accept: ['Kí ni orúkọọ̀ rẹ?'], gloss: 'what is your name?', pos: 'question', sayItLike: 'KEE nee oh-ROO-kaw reh', register: 'casual', note: 'For a child, a friend or someone younger.', review: 'draft' },
    { id: 'yo-kini-oruko-yin', text: 'Kí ni orúkọ yín?', gloss: 'what is your name? (respectful)', pos: 'question', sayItLike: 'KEE nee oh-ROO-kaw YEEN', register: 'respectful', note: 'Yín is the respectful "your". Use it with adults you have just met.', review: 'source-checked' },
    { id: 'yo-oruko-mi-ni', text: 'Orúkọ mi ni', gloss: 'my name is', pos: 'phrase', literal: 'name my is', sayItLike: 'oh-ROO-kaw mee nee', example: { text: 'Orúkọ mi ni Túndé.', gloss: 'My name is Tunde.' }, review: 'source-checked' },
    { id: 'yo-oruko', text: 'orúkọ', gloss: 'name', pos: 'noun', sayItLike: 'oh-ROO-kaw', review: 'source-checked' },
    { id: 'yo-emi-ni', text: 'Èmi ni', gloss: 'I am', pos: 'phrase', literal: 'it is me', sayItLike: 'eh-mee nee', example: { text: 'Èmi ni Túndé.', gloss: 'I am Tunde.' }, review: 'source-checked' },
    { id: 'yo-ta-ni-yii', text: 'Ta ni yìí?', gloss: 'who is this?', pos: 'question', sayItLike: 'tah nee YEE', review: 'source-checked' },
    { id: 'yo-inu-mi-dun', text: 'Inú mi dùn láti mọ̀ ọ́', gloss: 'nice to meet you', pos: 'phrase', literal: 'my inside is sweet to know you', sayItLike: 'ee-NOO mee doon LAH-tee maw AW', register: 'casual', note: 'To an elder, end with yín instead: … láti mọ̀ yín.', review: 'draft' },

    // Day 5 — yes, no, goodbye
    { id: 'yo-beeni', text: 'Bẹ́ẹ̀ ni', gloss: 'yes', pos: 'phrase', literal: 'it is so', sayItLike: 'BEH-eh nee', review: 'source-checked' },
    { id: 'yo-rara', text: 'Rárá', gloss: 'no', pos: 'particle', sayItLike: 'RAH-RAH', review: 'source-checked' },
    { id: 'yo-o-dabo', text: 'Ó dàbọ̀', gloss: 'goodbye', pos: 'phrase', sayItLike: 'OH dah-baw', review: 'source-checked' },
    { id: 'yo-o-digba', text: 'Ó dìgbà', gloss: 'see you later', pos: 'phrase', literal: 'until (some) time', sayItLike: 'OH dee-gbah', review: 'source-checked' },
    { id: 'yo-o-dola', text: 'Ó dọ̀la', gloss: 'see you tomorrow', pos: 'phrase', literal: 'until tomorrow', sayItLike: 'OH daw-lah', review: 'draft' },
    { id: 'yo-o-daa', text: 'Ó dáa', gloss: 'okay', pos: 'phrase', literal: 'it is good', sayItLike: 'OH DAH-ah', review: 'source-checked' },
    { id: 'yo-e-ku-ise', text: 'Ẹ kú iṣẹ́', accept: ['Ẹ kúuṣẹ́'], gloss: 'well done (at work)', pos: 'phrase', literal: 'you (respectful) greet the work', sayItLike: 'eh KOO ee-SHEH', register: 'respectful', note: 'The greeting for anyone working: a trader at her stall, a tailor, a driver.', review: 'draft' },
    ...w2.items,
    ...w3.items,
    ...w4.items,
  ],
  sentences: [
    // Day 1
    { id: 'yo-s-e-kaaaro-mama', tokens: ['Ẹ', 'káàárọ̀,', 'Màmá.'], gloss: 'Good morning, Mama.', glossTokens: ['Good', 'morning,', 'Mama.'], itemIds: ['yo-e-kaaaro', 'yo-mama'], review: 'draft' },
    { id: 'yo-s-e-kaasan-mama', tokens: ['Ẹ', 'káàsán,', 'Màmá.'], gloss: 'Good afternoon, Mama.', glossTokens: ['Good', 'afternoon,', 'Mama.'], itemIds: ['yo-e-kaasan', 'yo-mama'], review: 'draft' },
    { id: 'yo-s-e-kaale-mama', tokens: ['Ẹ', 'káalẹ́,', 'Màmá.'], gloss: 'Good evening, Mama.', glossTokens: ['Good', 'evening,', 'Mama.'], itemIds: ['yo-e-kaale', 'yo-mama'], review: 'draft' },
    { id: 'yo-s-o-daaro-mama', tokens: ['Ó', 'dàárọ̀,', 'Màmá.'], gloss: 'Good night, Mama.', glossTokens: ['Good', 'night,', 'Mama.'], itemIds: ['yo-o-daaro', 'yo-mama'], review: 'draft' },
    // Day 2
    { id: 'yo-s-kaaaro-tunde-bawo', tokens: ['Káàárọ̀,', 'Túndé.', 'Báwo', 'ni?'], gloss: 'Good morning, Tunde. How are you?', glossTokens: ['Good', 'morning,', 'Tunde.', 'How', 'are', 'you?'], itemIds: ['yo-kaaaro', 'yo-tunde', 'yo-bawo-ni'], review: 'draft' },
    { id: 'yo-s-daadaa-iwo-nko', tokens: ['Dáadáa', 'ni.', 'Ìwọ', 'ńkọ́?'], gloss: "I'm fine. And you?", glossTokens: ["I'm", 'fine.', 'And', 'you?'], itemIds: ['yo-daadaa-ni', 'yo-iwo-nko'], review: 'draft' },
    { id: 'yo-s-e-kaaaro-mama-alaafia', tokens: ['Ẹ', 'káàárọ̀,', 'Màmá.', 'Ṣé', 'àlàáfíà', 'ni?'], gloss: 'Good morning, Mama. Are you well?', glossTokens: ['Good', 'morning,', 'Mama.', 'Are', 'you', 'well?'], itemIds: ['yo-e-kaaaro', 'yo-mama', 'yo-se-alaafia-ni'], review: 'draft' },
    { id: 'yo-s-alaafia-eyin-nko', tokens: ['Àlàáfíà', 'ni.', 'Ẹ̀yin', 'ńkọ́?'], gloss: 'All is well. And you?', glossTokens: ['All', 'is', 'well.', 'And', 'you?'], itemIds: ['yo-alaafia-ni', 'yo-eyin-nko'], review: 'draft' },
    // Day 3
    { id: 'yo-s-e-se-mama', tokens: ['Ẹ', 'ṣé,', 'Màmá.'], gloss: 'Thank you, Mama.', glossTokens: ['Thank', 'you,', 'Mama.'], itemIds: ['yo-e-se', 'yo-mama'], review: 'draft' },
    { id: 'yo-s-o-se-tunde', tokens: ['O', 'ṣé,', 'Túndé.'], gloss: 'Thanks, Tunde.', glossTokens: ['Thanks,', 'Tunde.'], itemIds: ['yo-o-se', 'yo-tunde'], review: 'draft' },
    { id: 'yo-s-e-ma-binu-mama', tokens: ['Ẹ', 'má', 'bínú,', 'Màmá.'], gloss: 'Sorry, Mama.', glossTokens: ['Sorry,', 'Mama.'], itemIds: ['yo-e-ma-binu', 'yo-mama'], review: 'draft' },
    { id: 'yo-s-ko-tope-tunde', tokens: ['Kò', 'tọ́pẹ́,', 'Túndé.'], gloss: "You're welcome, Tunde.", glossTokens: ["You're", 'welcome,', 'Tunde.'], itemIds: ['yo-ko-tope', 'yo-tunde'], review: 'draft' },
    // Day 4
    { id: 'yo-s-oruko-mi-ni-tunde', tokens: ['Orúkọ', 'mi', 'ni', 'Túndé.'], gloss: 'My name is Tunde.', glossTokens: ['My', 'name', 'is', 'Tunde.'], itemIds: ['yo-oruko-mi-ni', 'yo-oruko', 'yo-tunde'], review: 'draft' },
    { id: 'yo-s-e-kaasan-kini-oruko-yin', tokens: ['Ẹ', 'káàsán.', 'Kí', 'ni', 'orúkọ', 'yín?'], gloss: 'Good afternoon. What is your name?', glossTokens: ['Good', 'afternoon.', 'What', 'is', 'your', 'name?'], itemIds: ['yo-e-kaasan', 'yo-kini-oruko-yin', 'yo-oruko'], review: 'draft' },
    { id: 'yo-s-emi-ni-tunde', tokens: ['Èmi', 'ni', 'Túndé.'], gloss: 'I am Tunde.', glossTokens: ['I', 'am', 'Tunde.'], itemIds: ['yo-emi-ni', 'yo-tunde'], review: 'draft' },
    { id: 'yo-s-inu-mi-dun-tunde', tokens: ['Inú', 'mi', 'dùn', 'láti', 'mọ̀', 'ọ́,', 'Túndé.'], gloss: 'Nice to meet you, Tunde.', glossTokens: ['Nice', 'to', 'meet', 'you,', 'Tunde.'], itemIds: ['yo-inu-mi-dun', 'yo-tunde'], review: 'draft' },
    // Day 5
    { id: 'yo-s-beeni-mama', tokens: ['Bẹ́ẹ̀', 'ni,', 'Màmá.'], gloss: 'Yes, Mama.', glossTokens: ['Yes,', 'Mama.'], itemIds: ['yo-beeni', 'yo-mama'], review: 'draft' },
    { id: 'yo-s-e-ku-ise-mama', tokens: ['Ẹ', 'kú', 'iṣẹ́,', 'Màmá.'], gloss: 'Well done, Mama.', glossTokens: ['Well', 'done,', 'Mama.'], itemIds: ['yo-e-ku-ise', 'yo-mama'], review: 'draft' },
    { id: 'yo-s-o-dabo-mama', tokens: ['Ó', 'dàbọ̀,', 'Màmá.'], gloss: 'Goodbye, Mama.', glossTokens: ['Goodbye,', 'Mama.'], itemIds: ['yo-o-dabo', 'yo-mama'], review: 'draft' },
    { id: 'yo-s-o-daa-o-digba-tunde', tokens: ['Ó', 'dáa.', 'Ó', 'dìgbà,', 'Túndé.'], gloss: 'Okay. See you later, Tunde.', glossTokens: ['Okay.', 'See', 'you', 'later,', 'Tunde.'], itemIds: ['yo-o-daa', 'yo-o-digba', 'yo-tunde'], review: 'draft' },
    { id: 'yo-s-o-dabo-o-dola', tokens: ['Ó', 'dàbọ̀.', 'Ó', 'dọ̀la.'], gloss: 'Goodbye. See you tomorrow.', glossTokens: ['Goodbye.', 'See', 'you', 'tomorrow.'], itemIds: ['yo-o-dabo', 'yo-o-dola'], review: 'draft' },
    // Day 7 (conversation)
    { id: 'yo-s-bawo-oruko-mi-tunde', tokens: ['Báwo', 'ni?', 'Orúkọ', 'mi', 'ni', 'Túndé.'], gloss: 'Hi, how are you? My name is Tunde.', glossTokens: ['Hi,', 'how', 'are', 'you?', 'My', 'name', 'is', 'Tunde.'], itemIds: ['yo-bawo-ni', 'yo-oruko-mi-ni', 'yo-tunde'], review: 'draft' },
    ...w2.sentences,
    ...w3.sentences,
    ...w4.sentences,
  ],
  dialogues: [
    {
      id: 'yo-d-closing-time',
      scene: 'Mama Tola is folding up the cloth at her fabric stall in Ibadan as the sun goes down.',
      lines: [
        { speaker: 'tola', textId: 'yo-se-alaafia-ni' },
        { speaker: 'learner', textId: 'yo-s-beeni-mama', distractorIds: ['yo-rara', 'yo-s-e-ma-binu-mama'] },
        { speaker: 'tola', textId: 'yo-o-daa' },
        { speaker: 'learner', textId: 'yo-s-e-ku-ise-mama', distractorIds: ['yo-s-e-kaaaro-mama', 'yo-s-ko-tope-tunde'] },
        { speaker: 'tola', textId: 'yo-o-se' },
        { speaker: 'learner', textId: 'yo-s-o-dabo-mama', distractorIds: ['yo-s-e-kaasan-mama', 'yo-s-kaaaro-tunde-bawo'] },
      ],
      review: 'draft',
    },
    {
      id: 'yo-d-morning-at-the-stall',
      scene: 'Mama Tola is opening her fabric stall in Ibadan as you walk past early in the morning.',
      lines: [
        { speaker: 'tola', textId: 'yo-kaaaro' },
        { speaker: 'learner', textId: 'yo-s-e-kaaaro-mama', distractorIds: ['yo-s-o-daaro-mama', 'yo-s-e-kaasan-mama'] },
        { speaker: 'tola', textId: 'yo-bawo-ni' },
        { speaker: 'learner', textId: 'yo-s-alaafia-eyin-nko', distractorIds: ['yo-s-daadaa-iwo-nko', 'yo-s-o-dabo-mama'] },
        { speaker: 'tola', textId: 'yo-daadaa-ni' },
        { speaker: 'learner', textId: 'yo-s-e-ku-ise-mama', distractorIds: ['yo-s-ko-tope-tunde', 'yo-s-e-kaale-mama'] },
        { speaker: 'tola', textId: 'yo-o-se' },
        { speaker: 'learner', textId: 'yo-s-o-dabo-o-dola', distractorIds: ['yo-s-kaaaro-tunde-bawo', 'yo-s-e-kaasan-kini-oruko-yin'] },
      ],
      review: 'draft',
    },
    {
      id: 'yo-d-meeting-tunde',
      scene: 'Tunde, a university student visiting from Lagos, stops by Mama Tola’s stall in the afternoon and says hello.',
      lines: [
        { speaker: 'tunde', textId: 'yo-s-bawo-oruko-mi-tunde' },
        { speaker: 'learner', textId: 'yo-s-inu-mi-dun-tunde', distractorIds: ['yo-s-ko-tope-tunde', 'yo-s-o-daa-o-digba-tunde'] },
        { speaker: 'tunde', textId: 'yo-se-alaafia-ni' },
        { speaker: 'learner', textId: 'yo-s-daadaa-iwo-nko', distractorIds: ['yo-s-alaafia-eyin-nko', 'yo-s-beeni-mama'] },
        { speaker: 'tunde', textId: 'yo-daadaa-ni' },
        { speaker: 'learner', textId: 'yo-s-o-daa-o-digba-tunde', distractorIds: ['yo-s-kaaaro-tunde-bawo', 'yo-s-e-ma-binu-mama'] },
        { speaker: 'tunde', textId: 'yo-o-dabo' },
      ],
      review: 'draft',
    },
    ...w2.dialogues,
    ...w3.dialogues,
    ...w4.dialogues,
  ],
  weeks: [
    {
      number: 1,
      title: 'Greetings and you',
      outcome: 'By the end of this week you can greet elders and friends at any time of day, ask how they are, thank them, introduce yourself and say goodbye politely.',
      canSay: [
        { text: 'Ẹ káàárọ̀', gloss: 'good morning (to an elder)' },
        { text: 'Báwo ni?', gloss: 'how are you?' },
        { text: 'Dáadáa ni', gloss: "I'm fine" },
        { text: 'Ẹ ṣé', gloss: 'thank you (to an elder)' },
        { text: 'Ẹ má bínú', gloss: 'sorry (to an elder)' },
        { text: 'Kí ni orúkọ rẹ?', gloss: 'what is your name?' },
        { text: 'Orúkọ mi ni …', gloss: 'my name is …' },
        { text: 'Ẹ kú iṣẹ́', gloss: 'well done (at work)' },
        { text: 'Ó dàbọ̀', gloss: 'goodbye' },
      ],
      status: 'ready',
      days: [
        {
          id: `${T}-w1-d1`, day: 1, title: 'Good morning, Mama Tola', outcome: 'Greet anyone from morning to night, and welcome a guest.', minutes: 8, kind: 'learn',
          newItemIds: ['yo-e-kaaaro', 'yo-e-kaasan', 'yo-e-kuurole', 'yo-e-kaale', 'yo-o-daaro', 'yo-e-kaabo', 'yo-mama'],
          sentenceIds: ['yo-s-e-kaaaro-mama', 'yo-s-e-kaasan-mama', 'yo-s-e-kaale-mama', 'yo-s-o-daaro-mama'],
          dialogueIds: [],
        },
        {
          id: `${T}-w1-d2`, day: 2, title: 'Hi Tunde, how are you?', outcome: 'Ask how someone is and answer, choosing the right words for elders and friends.', minutes: 10, kind: 'learn',
          newItemIds: ['yo-kaaaro', 'yo-bawo-ni', 'yo-daadaa-ni', 'yo-se-alaafia-ni', 'yo-alaafia-ni', 'yo-iwo-nko', 'yo-eyin-nko', 'yo-tunde'],
          sentenceIds: ['yo-s-kaaaro-tunde-bawo', 'yo-s-daadaa-iwo-nko', 'yo-s-e-kaaaro-mama-alaafia', 'yo-s-alaafia-eyin-nko'],
          dialogueIds: [],
        },
        {
          id: `${T}-w1-d3`, day: 3, title: 'Thank you, please, sorry', outcome: 'Thank, ask politely and apologise to an elder or a friend.', minutes: 10, kind: 'learn',
          newItemIds: ['yo-e-se', 'yo-o-se', 'yo-mo-dupe', 'yo-ko-tope', 'yo-e-joo', 'yo-joo', 'yo-e-ma-binu', 'yo-ma-binu'],
          sentenceIds: ['yo-s-e-se-mama', 'yo-s-o-se-tunde', 'yo-s-e-ma-binu-mama', 'yo-s-ko-tope-tunde'],
          dialogueIds: [],
        },
        {
          id: `${T}-w1-d4`, day: 4, title: 'My name is Tunde', outcome: "Ask someone's name, say yours and tell them it's nice to meet them.", minutes: 10, kind: 'learn',
          newItemIds: ['yo-kini-oruko-re', 'yo-kini-oruko-yin', 'yo-oruko-mi-ni', 'yo-oruko', 'yo-emi-ni', 'yo-ta-ni-yii', 'yo-inu-mi-dun'],
          sentenceIds: ['yo-s-oruko-mi-ni-tunde', 'yo-s-e-kaasan-kini-oruko-yin', 'yo-s-emi-ni-tunde', 'yo-s-inu-mi-dun-tunde'],
          dialogueIds: [],
        },
        {
          id: `${T}-w1-d5`, day: 5, title: 'Yes, no, see you tomorrow', outcome: "Answer yes or no, praise someone's work and say goodbye.", minutes: 10, kind: 'learn',
          newItemIds: ['yo-beeni', 'yo-rara', 'yo-o-dabo', 'yo-o-digba', 'yo-o-dola', 'yo-o-daa', 'yo-e-ku-ise'],
          sentenceIds: ['yo-s-beeni-mama', 'yo-s-e-ku-ise-mama', 'yo-s-o-dabo-mama', 'yo-s-o-daa-o-digba-tunde', 'yo-s-o-dabo-o-dola'],
          dialogueIds: ['yo-d-closing-time'],
        },
        {
          id: `${T}-w1-d6`, day: 6, title: 'Review: ẹ, ọ, ṣ and the three tones', outcome: 'Spell the week’s phrases with their underdots and tone marks.', minutes: 8, kind: 'review',
          newItemIds: [],
          sentenceIds: ['yo-s-e-kaaaro-mama', 'yo-s-e-kaale-mama', 'yo-s-daadaa-iwo-nko', 'yo-s-alaafia-eyin-nko', 'yo-s-e-se-mama', 'yo-s-e-ma-binu-mama', 'yo-s-oruko-mi-ni-tunde', 'yo-s-inu-mi-dun-tunde', 'yo-s-e-ku-ise-mama'],
          dialogueIds: [],
        },
        {
          id: `${T}-w1-d7`, day: 7, title: 'Conversation: a morning with Mama Tola', outcome: 'Hold a full greeting with Mama Tola, then meet Tunde and say goodbye.', minutes: 10, kind: 'conversation',
          newItemIds: [],
          sentenceIds: ['yo-s-bawo-oruko-mi-tunde', 'yo-s-alaafia-eyin-nko', 'yo-s-o-dabo-o-dola'],
          dialogueIds: ['yo-d-morning-at-the-stall', 'yo-d-meeting-tunde'],
        },
      ],
    },
    w2.week,
    w3.week,
    w4.week,
  ],
}

export default content
