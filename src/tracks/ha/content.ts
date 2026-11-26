// Hausa track content: Week 1 in full here; Weeks 2–4 in w2.ts, w3.ts and w4.ts.
// Standard Boko orthography with the hooked letters ɓ ɗ ƙ (and ʼy); tone and vowel length are not marked.
// Sources:
//   https://fsi-languages.yojik.eu/languages/PeaceCorps/Hausa/NE_Hausa_Language_Lessons.pdf (Peace Corps/Niger; Niger dialect, hooks mostly omitted)
//   https://www.bu.edu/africa/files/2012/10/Hausa-Skit-1-Transcript.pdf (and Skits 2, 3, 5, 6; Boston University African Language Program)
//   https://omniglot.com/language/phrases/hausa.php
//   https://en.wikivoyage.org/wiki/Hausa_phrasebook
//   https://www.nkenne.com/blog/polite-expressions-in-hausa
//   https://www.lingalot.com/hello-in-hausa/
//   https://ha.wikipedia.org/ (exact-phrase searches for hooked-letter spellings in running text)
//   https://en.wikipedia.org/wiki/Hausa_language (speaker numbers, citing Ethnologue)
// Review: every item starts as 'draft'; 'source-checked' only where the exact spelling was confirmed in a source above.

import type { TrackContent } from '../types.js'
import * as w2 from './w2.js'
import * as w3 from './w3.js'
import * as w4 from './w4.js'

const T = 'hausa'

const content: TrackContent = {
  language: 'ha',
  trackId: T,
  name: 'Hausa',
  nativeName: 'Harshen Hausa',
  locale: 'ha-NG',
  spokenIn: 'Northern Nigeria, Niger, Ghana and across West Africa',
  speakers: '90 million',
  pitch: 'One of Africa’s most widely spoken languages, with warm, unhurried greetings you will use every single day.',
  characterIds: ['pip', 'aisha', 'musa'],
  letters: ['ɓ', 'ɗ', 'ƙ', 'ƴ'],
  toneMarks: [],
  tonal: false,
  review: 'draft',
  items: [
    // Day 1 — greetings by time of day
    { id: 'ha-sannu', text: 'Sannu', gloss: 'hello', pos: 'phrase', sayItLike: 'SAN-noo', note: 'The all-purpose greeting. You will also hear it as sympathy when someone is tired or hurt.', review: 'source-checked' },
    { id: 'ha-ina-kwana', text: 'Ina kwana?', gloss: 'did you sleep well?', pos: 'question', literal: 'how is the night?', sayItLike: 'ee-nah KWAH-nah', note: 'The usual morning greeting, especially to elders. The reply is Lafiya lau.', review: 'source-checked' },
    { id: 'ha-ina-wuni', text: 'Ina wuni?', gloss: 'how is your day?', pos: 'question', literal: 'how is the day spent?', sayItLike: 'ee-nah WOO-nee', note: 'Used from late morning until evening.', review: 'source-checked' },
    { id: 'ha-barka-da-safiya', text: 'Barka da safiya', gloss: 'good morning', pos: 'phrase', literal: 'blessings on the morning', sayItLike: 'BAR-kah dah sah-FEE-yah', review: 'source-checked' },
    { id: 'ha-barka-da-yamma', text: 'Barka da yamma', gloss: 'good evening', pos: 'phrase', literal: 'blessings on the evening', sayItLike: 'BAR-kah dah YAM-mah', note: 'Said from mid-afternoon onwards.', review: 'source-checked' },
    { id: 'ha-sai-da-safe', text: 'Sai da safe', gloss: 'good night', pos: 'phrase', literal: 'until the morning', sayItLike: 'sigh dah SAH-feh', review: 'source-checked' },
    { id: 'ha-barka-da-zuwa', text: 'Barka da zuwa', gloss: 'welcome', pos: 'phrase', literal: 'blessings on coming', sayItLike: 'BAR-kah dah ZOO-wah', review: 'source-checked' },
    { id: 'ha-malam', text: 'Malam', gloss: 'sir (title for a man)', pos: 'noun', sayItLike: 'mah-LAHM', register: 'respectful', note: 'A polite title for a man, and also the word for a teacher.', review: 'source-checked' },

    // Day 2 — how are you, family and work
    { id: 'ha-malama', text: 'Malama', gloss: 'madam (title for a woman)', pos: 'noun', sayItLike: 'mah-LAH-mah', register: 'respectful', review: 'source-checked' },
    { id: 'ha-lafiya-lau', text: 'Lafiya lau', gloss: "I'm fine", pos: 'phrase', literal: 'health, fine', sayItLike: 'lah-FEE-yah lau', note: 'The answer to almost every greeting question.', review: 'source-checked' },
    { id: 'ha-lafiya-kalau', text: 'Lafiya ƙalau', gloss: 'very well', pos: 'phrase', literal: 'health, perfectly', sayItLike: 'lah-FEE-yah k’ah-LAU', note: 'ƙ is a k with a sharp pop from the throat; it is a different letter from k.', review: 'source-checked' },
    { id: 'ha-ina-gida', text: 'Ina gida?', gloss: "how's the family?", pos: 'question', literal: 'how is home?', sayItLike: 'ee-nah GEE-dah', review: 'source-checked' },
    { id: 'ha-ina-aiki', text: 'Ina aiki?', gloss: "how's work?", pos: 'question', literal: 'how is the work?', sayItLike: 'ee-nah EYE-kee', review: 'source-checked' },
    { id: 'ha-kai-fa', text: 'Kai fa?', gloss: 'and you? (to a man)', pos: 'question', sayItLike: 'kye fah', note: 'Hausa has a different "you" for a man (kai) and a woman (ke). Keep it for friends; with an elder, add Ranka ya daɗe instead.', review: 'source-checked' },
    { id: 'ha-ke-fa', text: 'Ke fa?', gloss: 'and you? (to a woman)', pos: 'question', sayItLike: 'keh fah', review: 'source-checked' },
    { id: 'ha-aisha', text: 'Aisha', gloss: 'Aisha (a name)', pos: 'noun', sayItLike: 'EYE-shah', review: 'draft' },

    // Day 3 — thanks, please, sorry, respect
    { id: 'ha-na-gode', text: 'Na gode', gloss: 'thank you', pos: 'phrase', literal: 'I thank', sayItLike: 'nah GOH-deh', review: 'source-checked' },
    { id: 'ha-na-gode-kwarai', text: 'Na gode ƙwarai', gloss: 'thank you very much', pos: 'phrase', literal: 'I thank greatly', sayItLike: 'nah GOH-deh k’wah-RYE', review: 'draft' },
    { id: 'ha-don-allah', text: 'Don Allah', gloss: 'please', pos: 'phrase', literal: 'for the sake of God', sayItLike: 'don AL-lah', review: 'source-checked' },
    { id: 'ha-yi-hakuri', text: 'Yi haƙuri', gloss: 'sorry', pos: 'phrase', literal: 'have patience', sayItLike: 'yee hah-K’OO-ree', note: 'Asks someone to be patient with you: the everyday way to apologise.', review: 'source-checked' },
    { id: 'ha-ba-komai', text: 'Ba komai', accept: ['Ba kome'], gloss: "it's nothing", pos: 'phrase', literal: 'not anything', sayItLike: 'bah KOH-my', note: 'A kind reply to thanks or to an apology.', review: 'source-checked' },
    { id: 'ha-babu-damuwa', text: 'Babu damuwa', gloss: 'no problem', pos: 'phrase', literal: 'there is no worry', sayItLike: 'BAH-boo dah-MOO-wah', review: 'source-checked' },
    { id: 'ha-ranka-ya-dade', text: 'Ranka ya daɗe', gloss: 'long life to you (to a man)', pos: 'phrase', literal: 'may your life be long', sayItLike: 'RAN-kah yah DAH-deh', register: 'respectful', note: 'A respectful way to address an older man or someone in authority. ɗ is a d made with a small inward pop.', review: 'source-checked' },
    { id: 'ha-ranki-ya-dade', text: 'Ranki ya daɗe', gloss: 'long life to you (to a woman)', pos: 'phrase', literal: 'may your life be long', sayItLike: 'RAN-kee yah DAH-deh', register: 'respectful', review: 'draft' },

    // Day 4 — names
    { id: 'ha-yaya-sunanka', text: 'Yaya sunanka?', gloss: "what's your name? (to a man)", pos: 'question', literal: 'how is your name?', sayItLike: 'YAH-yah soo-NAN-kah', review: 'draft' },
    { id: 'ha-yaya-sunanki', text: 'Yaya sunanki?', gloss: "what's your name? (to a woman)", pos: 'question', literal: 'how is your name?', sayItLike: 'YAH-yah soo-NAN-kee', review: 'draft' },
    { id: 'ha-sunana', text: 'Sunana', gloss: 'my name is', pos: 'phrase', literal: 'my name', sayItLike: 'soo-NAH-nah', note: 'Put your name straight after it: Sunana Musa.', example: { text: 'Sunana Musa.', gloss: 'My name is Musa.' }, review: 'source-checked' },
    { id: 'ha-suna', text: 'suna', gloss: 'name', pos: 'noun', sayItLike: 'SOO-nah', review: 'source-checked' },
    { id: 'ha-na-ji-dadin-saninka', text: 'Na ji daɗin saninka', gloss: 'nice to meet you (to a man)', pos: 'phrase', literal: 'I enjoyed knowing you', sayItLike: 'nah jee DAH-din sah-NIN-kah', review: 'draft' },
    { id: 'ha-na-ji-dadin-saninki', text: 'Na ji daɗin saninki', gloss: 'nice to meet you (to a woman)', pos: 'phrase', literal: 'I enjoyed knowing you', sayItLike: 'nah jee DAH-din sah-NIN-kee', review: 'draft' },
    { id: 'ha-musa', text: 'Musa', gloss: 'Musa (a name)', pos: 'noun', sayItLike: 'MOO-sah', review: 'draft' },

    // Day 5 — yes, no, goodbye
    { id: 'ha-i', text: 'I', gloss: 'yes', pos: 'particle', sayItLike: 'ee', note: 'A long "ee". You will also hear Eh.', review: 'source-checked' },
    { id: 'ha-a-a', text: "A'a", gloss: 'no', pos: 'particle', sayItLike: 'AH-ah (with a catch in the middle)', accept: ['A’a', 'Aʼa'], review: 'source-checked' },
    { id: 'ha-to', text: 'To', gloss: 'okay', pos: 'particle', sayItLike: 'toh', review: 'source-checked' },
    { id: 'ha-sai-an-jima', text: 'Sai an jima', gloss: 'see you later', pos: 'phrase', literal: 'until a while has passed', sayItLike: 'sigh an JEE-mah', review: 'source-checked' },
    { id: 'ha-sai-gobe', text: 'Sai gobe', gloss: 'see you tomorrow', pos: 'phrase', literal: 'until tomorrow', sayItLike: 'sigh GOH-beh', review: 'source-checked' },
    { id: 'ha-sannu-da-aiki', text: 'Sannu da aiki', gloss: 'well done (at work)', pos: 'phrase', literal: 'greetings with the work', sayItLike: 'SAN-noo dah EYE-kee', note: 'Greet anyone you find working with this.', review: 'source-checked' },
    { id: 'ha-sai-wata-rana', text: 'Sai wata rana', gloss: 'see you another day', pos: 'phrase', literal: 'until another day', sayItLike: 'sigh WAH-tah RAH-nah', review: 'source-checked' },
    ...w2.items,
    ...w3.items,
    ...w4.items,
  ],
  sentences: [
    // Day 1
    { id: 'ha-s-ina-kwana-malam', tokens: ['Ina', 'kwana,', 'Malam?'], gloss: 'Good morning, sir.', glossTokens: ['Good', 'morning,', 'sir.'], itemIds: ['ha-ina-kwana', 'ha-malam'], review: 'draft' },
    { id: 'ha-s-barka-da-yamma-malam', tokens: ['Barka', 'da', 'yamma,', 'Malam.'], gloss: 'Good evening, sir.', glossTokens: ['Good', 'evening,', 'sir.'], itemIds: ['ha-barka-da-yamma', 'ha-malam'], review: 'draft' },
    { id: 'ha-s-sannu-barka-da-zuwa', tokens: ['Sannu.', 'Barka', 'da', 'zuwa.'], gloss: 'Hello. Welcome.', glossTokens: ['Hello.', 'Welcome.'], itemIds: ['ha-sannu', 'ha-barka-da-zuwa'], review: 'draft' },
    { id: 'ha-s-sai-da-safe-malam', tokens: ['Sai', 'da', 'safe,', 'Malam.'], gloss: 'Good night, sir.', glossTokens: ['Good', 'night,', 'sir.'], itemIds: ['ha-sai-da-safe', 'ha-malam'], review: 'draft' },
    // Day 2
    { id: 'ha-s-ina-kwana-malama-ina-gida', tokens: ['Ina', 'kwana,', 'Malama?', 'Ina', 'gida?'], gloss: "Good morning, madam. How's the family?", glossTokens: ['Good', 'morning,', 'madam.', "How's", 'the', 'family?'], itemIds: ['ha-ina-kwana', 'ha-malama', 'ha-ina-gida'], review: 'draft' },
    { id: 'ha-s-lafiya-lau-kai-fa', tokens: ['Lafiya', 'lau.', 'Kai', 'fa?'], gloss: "I'm fine. And you?", glossTokens: ["I'm", 'fine.', 'And', 'you?'], itemIds: ['ha-lafiya-lau', 'ha-kai-fa'], review: 'draft' },
    { id: 'ha-s-lafiya-kalau-ke-fa', tokens: ['Lafiya', 'ƙalau.', 'Ke', 'fa?'], gloss: 'Very well. And you?', glossTokens: ['Very', 'well.', 'And', 'you?'], itemIds: ['ha-lafiya-kalau', 'ha-ke-fa'], review: 'draft' },
    { id: 'ha-s-sannu-aisha-ina-aiki', tokens: ['Sannu,', 'Aisha.', 'Ina', 'aiki?'], gloss: "Hello, Aisha. How's work?", glossTokens: ['Hello,', 'Aisha.', "How's", 'work?'], itemIds: ['ha-sannu', 'ha-aisha', 'ha-ina-aiki'], review: 'draft' },
    // Day 3
    { id: 'ha-s-na-gode-malama', tokens: ['Na', 'gode,', 'Malama.'], gloss: 'Thank you, madam.', glossTokens: ['Thank', 'you,', 'madam.'], itemIds: ['ha-na-gode', 'ha-malama'], review: 'draft' },
    { id: 'ha-s-na-gode-kwarai-aisha', tokens: ['Na', 'gode', 'ƙwarai,', 'Aisha.'], gloss: 'Thank you very much, Aisha.', glossTokens: ['Thank', 'you', 'very', 'much,', 'Aisha.'], itemIds: ['ha-na-gode-kwarai', 'ha-aisha'], review: 'draft' },
    { id: 'ha-s-yi-hakuri-malam', tokens: ['Yi', 'haƙuri,', 'Malam.'], gloss: 'Sorry, sir.', glossTokens: ['Sorry,', 'sir.'], itemIds: ['ha-yi-hakuri', 'ha-malam'], review: 'draft' },
    { id: 'ha-s-na-gode-ranka-ya-dade', tokens: ['Na', 'gode,', 'ranka', 'ya', 'daɗe.'], gloss: 'Thank you, long life to you.', glossTokens: ['Thank', 'you,', 'long', 'life', 'to', 'you.'], itemIds: ['ha-na-gode', 'ha-ranka-ya-dade'], review: 'draft' },
    // Day 4
    { id: 'ha-s-sunana-musa', tokens: ['Sunana', 'Musa.'], gloss: 'My name is Musa.', glossTokens: ['My', 'name', 'is', 'Musa.'], itemIds: ['ha-sunana', 'ha-musa'], review: 'draft' },
    { id: 'ha-s-sannu-yaya-sunanka', tokens: ['Sannu.', 'Yaya', 'sunanka?'], gloss: "Hello. What's your name?", glossTokens: ['Hello.', "What's", 'your', 'name?'], itemIds: ['ha-sannu', 'ha-yaya-sunanka'], review: 'draft' },
    { id: 'ha-s-na-ji-dadin-saninki-aisha', tokens: ['Na', 'ji', 'daɗin', 'saninki,', 'Aisha.'], gloss: 'Nice to meet you, Aisha.', glossTokens: ['Nice', 'to', 'meet', 'you,', 'Aisha.'], itemIds: ['ha-na-ji-dadin-saninki', 'ha-aisha'], review: 'draft' },
    { id: 'ha-s-na-ji-dadin-saninka-malam-musa', tokens: ['Na', 'ji', 'daɗin', 'saninka,', 'Malam', 'Musa.'], gloss: 'Nice to meet you, Malam Musa.', glossTokens: ['Nice', 'to', 'meet', 'you,', 'Malam', 'Musa.'], itemIds: ['ha-na-ji-dadin-saninka', 'ha-malam', 'ha-musa'], review: 'draft' },
    // Day 5
    { id: 'ha-s-i-malam', tokens: ['I,', 'Malam.'], gloss: 'Yes, sir.', glossTokens: ['Yes,', 'sir.'], itemIds: ['ha-i', 'ha-malam'], review: 'draft' },
    { id: 'ha-s-a-a-na-gode', tokens: ["A'a,", 'na', 'gode.'], gloss: 'No, thank you.', glossTokens: ['No,', 'thank', 'you.'], itemIds: ['ha-a-a', 'ha-na-gode'], review: 'draft' },
    { id: 'ha-s-to-sai-gobe', tokens: ['To,', 'sai', 'gobe.'], gloss: 'Okay, see you tomorrow.', glossTokens: ['Okay,', 'see', 'you', 'tomorrow.'], itemIds: ['ha-to', 'ha-sai-gobe'], review: 'draft' },
    { id: 'ha-s-sannu-da-aiki-aisha', tokens: ['Sannu', 'da', 'aiki,', 'Aisha.'], gloss: 'Well done at work, Aisha.', glossTokens: ['Well', 'done', 'at', 'work,', 'Aisha.'], itemIds: ['ha-sannu-da-aiki', 'ha-aisha'], review: 'draft' },
    { id: 'ha-s-sai-an-jima-malam', tokens: ['Sai', 'an', 'jima,', 'Malam.'], gloss: 'See you later, sir.', glossTokens: ['See', 'you', 'later,', 'sir.'], itemIds: ['ha-sai-an-jima', 'ha-malam'], review: 'draft' },
    // Day 7 (conversation)
    { id: 'ha-s-lafiya-kalau-na-gode', tokens: ['Lafiya', 'ƙalau,', 'na', 'gode.'], gloss: 'Very well, thank you.', glossTokens: ['Very', 'well,', 'thank', 'you.'], itemIds: ['ha-lafiya-kalau', 'ha-na-gode'], review: 'draft' },
    { id: 'ha-s-lafiya-lau-ranka-ya-dade', tokens: ['Lafiya', 'lau,', 'ranka', 'ya', 'daɗe.'], gloss: "I'm fine, long life to you.", glossTokens: ["I'm", 'fine,', 'long', 'life', 'to', 'you.'], itemIds: ['ha-lafiya-lau', 'ha-ranka-ya-dade'], review: 'draft' },
    ...w2.sentences,
    ...w3.sentences,
    ...w4.sentences,
  ],
  dialogues: [
    {
      id: 'ha-d-aishas-shop',
      scene: 'Aisha is threading her sewing machine at her tailoring shop in Kano when you walk in one morning.',
      lines: [
        { speaker: 'aisha', textId: 'ha-s-sannu-barka-da-zuwa' },
        { speaker: 'learner', textId: 'ha-s-ina-kwana-malama-ina-gida', distractorIds: ['ha-s-sai-da-safe-malam', 'ha-s-barka-da-yamma-malam'] },
        { speaker: 'aisha', textId: 'ha-lafiya-lau' },
        { speaker: 'learner', textId: 'ha-s-sannu-aisha-ina-aiki', distractorIds: ['ha-s-yi-hakuri-malam', 'ha-s-sai-an-jima-malam'] },
        { speaker: 'aisha', textId: 'ha-s-lafiya-kalau-na-gode' },
        { speaker: 'learner', textId: 'ha-s-sannu-da-aiki-aisha', distractorIds: ['ha-s-sunana-musa', 'ha-s-na-ji-dadin-saninka-malam-musa'] },
        { speaker: 'aisha', textId: 'ha-na-gode-kwarai' },
        { speaker: 'learner', textId: 'ha-ba-komai', distractorIds: ['ha-yi-hakuri', 'ha-barka-da-zuwa'] },
      ],
      review: 'draft',
    },
    {
      id: 'ha-d-evening-with-malam-musa',
      scene: 'Malam Musa, a retired teacher, is resting on a bench outside his house in Zaria one evening as you walk by.',
      lines: [
        { speaker: 'musa', textId: 'ha-sannu' },
        { speaker: 'learner', textId: 'ha-s-barka-da-yamma-malam', distractorIds: ['ha-s-ina-kwana-malam', 'ha-s-sai-da-safe-malam'] },
        { speaker: 'musa', textId: 'ha-ina-gida' },
        { speaker: 'learner', textId: 'ha-s-lafiya-lau-ranka-ya-dade', distractorIds: ['ha-s-lafiya-kalau-ke-fa', 'ha-a-a'] },
        { speaker: 'musa', textId: 'ha-s-sunana-musa' },
        { speaker: 'learner', textId: 'ha-s-na-ji-dadin-saninka-malam-musa', distractorIds: ['ha-s-na-ji-dadin-saninki-aisha', 'ha-s-yi-hakuri-malam'] },
        { speaker: 'musa', textId: 'ha-s-to-sai-gobe' },
        { speaker: 'learner', textId: 'ha-s-sai-da-safe-malam', distractorIds: ['ha-s-ina-kwana-malam', 'ha-barka-da-zuwa'] },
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
      title: 'Greetings and introductions',
      outcome: 'By the end of this week you can greet people at any time of day, ask after their family and work, thank them, introduce yourself and say goodbye.',
      canSay: [
        { text: 'Sannu', gloss: 'hello' },
        { text: 'Ina kwana?', gloss: 'good morning (did you sleep well?)' },
        { text: 'Lafiya lau', gloss: "I'm fine" },
        { text: 'Na gode', gloss: 'thank you' },
        { text: 'Don Allah', gloss: 'please' },
        { text: 'Yi haƙuri', gloss: 'sorry' },
        { text: 'Yaya sunanka?', gloss: "what's your name? (to a man)" },
        { text: 'Sunana …', gloss: 'my name is …' },
        { text: 'Sai an jima', gloss: 'see you later' },
      ],
      status: 'ready',
      days: [
        {
          id: `${T}-w1-d1`, day: 1, title: 'Good morning, Malam', outcome: 'Greet people from morning to night, and welcome a guest.', minutes: 8, kind: 'learn',
          newItemIds: ['ha-sannu', 'ha-ina-kwana', 'ha-ina-wuni', 'ha-barka-da-safiya', 'ha-barka-da-yamma', 'ha-sai-da-safe', 'ha-barka-da-zuwa', 'ha-malam'],
          sentenceIds: ['ha-s-ina-kwana-malam', 'ha-s-barka-da-yamma-malam', 'ha-s-sannu-barka-da-zuwa', 'ha-s-sai-da-safe-malam'],
          dialogueIds: [],
        },
        {
          id: `${T}-w1-d2`, day: 2, title: 'Lafiya lau, Aisha', outcome: 'Ask after someone’s family and work, and answer that all is well.', minutes: 10, kind: 'learn',
          newItemIds: ['ha-malama', 'ha-lafiya-lau', 'ha-lafiya-kalau', 'ha-ina-gida', 'ha-ina-aiki', 'ha-kai-fa', 'ha-ke-fa', 'ha-aisha'],
          sentenceIds: ['ha-s-ina-kwana-malama-ina-gida', 'ha-s-lafiya-lau-kai-fa', 'ha-s-lafiya-kalau-ke-fa', 'ha-s-sannu-aisha-ina-aiki'],
          dialogueIds: [],
        },
        {
          id: `${T}-w1-d3`, day: 3, title: 'Thank you, please, sorry', outcome: 'Thank people, ask politely, apologise and show respect to elders.', minutes: 10, kind: 'learn',
          newItemIds: ['ha-na-gode', 'ha-na-gode-kwarai', 'ha-don-allah', 'ha-yi-hakuri', 'ha-ba-komai', 'ha-babu-damuwa', 'ha-ranka-ya-dade', 'ha-ranki-ya-dade'],
          sentenceIds: ['ha-s-na-gode-malama', 'ha-s-na-gode-kwarai-aisha', 'ha-s-yi-hakuri-malam', 'ha-s-na-gode-ranka-ya-dade'],
          dialogueIds: [],
        },
        {
          id: `${T}-w1-d4`, day: 4, title: 'My name is Musa', outcome: 'Ask a man or a woman their name, say yours and tell them it’s nice to meet them.', minutes: 10, kind: 'learn',
          newItemIds: ['ha-yaya-sunanka', 'ha-yaya-sunanki', 'ha-sunana', 'ha-suna', 'ha-na-ji-dadin-saninka', 'ha-na-ji-dadin-saninki', 'ha-musa'],
          sentenceIds: ['ha-s-sunana-musa', 'ha-s-sannu-yaya-sunanka', 'ha-s-na-ji-dadin-saninki-aisha', 'ha-s-na-ji-dadin-saninka-malam-musa'],
          dialogueIds: [],
        },
        {
          id: `${T}-w1-d5`, day: 5, title: 'Yes, no, see you tomorrow', outcome: 'Answer yes or no, praise someone’s work and say goodbye.', minutes: 10, kind: 'learn',
          newItemIds: ['ha-i', 'ha-a-a', 'ha-to', 'ha-sai-an-jima', 'ha-sai-gobe', 'ha-sannu-da-aiki', 'ha-sai-wata-rana'],
          sentenceIds: ['ha-s-i-malam', 'ha-s-a-a-na-gode', 'ha-s-to-sai-gobe', 'ha-s-sannu-da-aiki-aisha', 'ha-s-sai-an-jima-malam'],
          dialogueIds: [],
        },
        {
          id: `${T}-w1-d6`, day: 6, title: 'Review: the hooked letters ƙ and ɗ', outcome: 'Spell the week’s phrases with ƙ and ɗ, and hear how they differ from k and d.', minutes: 8, kind: 'review',
          newItemIds: [],
          sentenceIds: ['ha-s-ina-kwana-malam', 'ha-s-lafiya-kalau-ke-fa', 'ha-s-na-gode-kwarai-aisha', 'ha-s-yi-hakuri-malam', 'ha-s-na-gode-ranka-ya-dade', 'ha-s-na-ji-dadin-saninki-aisha', 'ha-s-sunana-musa', 'ha-s-sannu-da-aiki-aisha', 'ha-s-to-sai-gobe'],
          dialogueIds: [],
        },
        {
          id: `${T}-w1-d7`, day: 7, title: 'Conversation: Aisha’s shop and Malam Musa', outcome: 'Greet Aisha at her shop and Malam Musa at his door, and say goodbye to each.', minutes: 10, kind: 'conversation',
          newItemIds: [],
          sentenceIds: ['ha-s-lafiya-kalau-na-gode', 'ha-s-lafiya-lau-ranka-ya-dade', 'ha-s-sannu-aisha-ina-aiki'],
          dialogueIds: ['ha-d-aishas-shop', 'ha-d-evening-with-malam-musa'],
        },
      ],
    },
    w2.week,
    w3.week,
    w4.week,
  ],
}

export default content
