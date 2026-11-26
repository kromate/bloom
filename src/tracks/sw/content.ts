// Swahili (Kiswahili) — Weeks 1–4 content (Weeks 2–4 in w2.ts–w4.ts).
// Sources (read 2026-11-25; an item is 'source-checked' only when its exact spelling appeared in at least one of these):
// - https://nulib-oer.github.io/swahili/topics/greetings (Northwestern University Library OER, "Salamu za Kiswahili/Swahili Greetings"):
//   Habari, Habari gani, Habari za asubuhi, Habari za mchana, Nzuri, Nzuri sana, Salama, Hujambo/Sijambo, Hamjambo/Hatujambo,
//   Shikamoo/Marahaba (usage: young person to an elder), Mambo?/Poa, Asante, Asante sana, Asanteni, Karibu, Mama,
//   Jina langu ni, Unaitwa nani, Naitwa, Mimi, Na wewe je, Nimefurahi kukufahamu, Kwaheri/Kwaherini, Tutaonana.
// - https://en.wikivoyage.org/wiki/Swahili_phrasebook: Jambo (response Sijambo), Habari za jioni, Tafadhali, Samahani (excuse me / sorry for
//   minor slips), Karibu (you're welcome), Jina lako nani?, Ndiyo, Hapana, Kwaheri, Lala salama, Usiku mwema, Shikamoo (to an older person).
// - https://en.wikibooks.org/wiki/Wikijunior:Languages/Swahili: Jambo, Hujambo, Sijambo, Habari gani, Nzuri, Salama, Asante sana, Tafadhali,
//   Pole, Karibu, Jina lako nani, Ndiyo, Hapana, Kwa heri, Kwa herini, Tutaonana, Tutaonana kesho, Lala salama, Usiku mwema.
// Respellings, notes and all sentences/dialogues were written for this course and are 'draft' until a speaker reviews them.
import type { TrackContent } from '../types.js'
import * as w2 from './w2.js'
import * as w3 from './w3.js'
import * as w4 from './w4.js'

const content: TrackContent = {
  language: 'sw',
  trackId: 'swahili',
  name: 'Swahili',
  nativeName: 'Kiswahili',
  locale: 'sw-KE',
  spokenIn: 'Kenya, Tanzania, Uganda and across East and Central Africa',
  speakers: '200 million',
  pitch: 'The shared language of East Africa: learn to greet an elder properly, order at a café in Dar es Salaam and make friends on the coast.',
  characterIds: ['pip', 'baraka', 'neema'],
  letters: [],
  toneMarks: [],
  tonal: false,
  review: 'draft',
  items: [
    // Day 1 — greetings through the day
    { id: 'sw-jambo', text: 'Jambo', gloss: 'hello (the short form visitors hear)', pos: 'phrase', sayItLike: 'JAHM-boh', note: 'Friendly and fine to use, but Swahili speakers usually say Hujambo? or Habari? to each other. The reply is Sijambo.', register: 'casual', review: 'source-checked' },
    { id: 'sw-habari-gani', text: 'Habari gani?', gloss: 'how are things?', pos: 'question', literal: 'news which?', sayItLike: 'hah-BAH-ree GAH-nee', note: 'Answer with good news: Nzuri. You almost never answer a habari greeting with bad news.', review: 'source-checked' },
    { id: 'sw-nzuri', text: 'Nzuri', gloss: 'fine, good', pos: 'adjective', sayItLike: 'n-ZOO-ree', note: 'The usual answer to any habari greeting. Start with a short hum on the n.', review: 'source-checked' },
    { id: 'sw-salama', text: 'Salama', gloss: 'peaceful, all is well', pos: 'adjective', sayItLike: 'sah-LAH-mah', note: 'Another answer to habari greetings, a little warmer than Nzuri.', review: 'source-checked' },
    { id: 'sw-habari-za-asubuhi', text: 'Habari za asubuhi?', gloss: 'good morning', pos: 'question', literal: 'news of the morning?', sayItLike: 'hah-BAH-ree zah ah-soo-BOO-hee', review: 'source-checked' },
    { id: 'sw-habari-za-mchana', text: 'Habari za mchana?', gloss: 'good afternoon', pos: 'question', literal: 'news of the daytime?', sayItLike: 'hah-BAH-ree zah m-CHAH-nah', review: 'source-checked' },
    { id: 'sw-habari-za-jioni', text: 'Habari za jioni?', gloss: 'good evening', pos: 'question', literal: 'news of the evening?', sayItLike: 'hah-BAH-ree zah jee-OH-nee', review: 'source-checked' },
    { id: 'sw-mama', text: 'mama', gloss: 'mother; madam (to an older woman)', pos: 'noun', sayItLike: 'MAH-mah', note: 'Used politely to address a woman older than you, not only your own mother.', register: 'respectful', review: 'source-checked' },

    // Day 2 — elders and friends
    { id: 'sw-hujambo', text: 'Hujambo?', gloss: 'how are you? (to one person)', pos: 'question', literal: 'you have no matter?', sayItLike: 'hoo-JAHM-boh', note: 'Common between people of about the same age.', review: 'source-checked' },
    { id: 'sw-sijambo', text: 'Sijambo', gloss: 'I am fine (reply to Hujambo)', pos: 'phrase', literal: 'I have no matter', sayItLike: 'see-JAHM-boh', review: 'source-checked' },
    { id: 'sw-hamjambo', text: 'Hamjambo?', gloss: 'how are you all?', pos: 'question', sayItLike: 'hahm-JAHM-boh', note: 'Use it to greet a group.', review: 'source-checked' },
    { id: 'sw-hatujambo', text: 'Hatujambo', gloss: 'we are fine', pos: 'phrase', sayItLike: 'hah-too-JAHM-boh', review: 'source-checked' },
    { id: 'sw-shikamoo', text: 'Shikamoo', gloss: 'respectful greeting to an elder', pos: 'phrase', sayItLike: 'shee-kah-MOH', note: 'Shikamoo is how you greet an elder; they reply Marahaba. Never say it to someone younger than you.', register: 'respectful', review: 'source-checked' },
    { id: 'sw-marahaba', text: 'Marahaba', gloss: 'an elder’s reply to Shikamoo', pos: 'phrase', sayItLike: 'mah-rah-HAH-bah', note: 'Only the older person says this.', review: 'source-checked' },
    { id: 'sw-mambo', text: 'Mambo?', gloss: 'what’s up? (casual)', pos: 'question', literal: 'matters?', sayItLike: 'MAHM-boh', note: 'Street-friendly and young. Use it with friends, never with elders.', register: 'casual', review: 'source-checked' },
    { id: 'sw-poa', text: 'Poa', gloss: 'cool, all good (reply to Mambo)', pos: 'phrase', sayItLike: 'POH-ah', register: 'casual', review: 'source-checked' },

    // Day 3 — thanks, please, sorry
    { id: 'sw-asante', text: 'Asante', gloss: 'thank you', pos: 'phrase', sayItLike: 'ah-SAHN-teh', review: 'source-checked' },
    { id: 'sw-asante-sana', text: 'Asante sana', gloss: 'thank you very much', pos: 'phrase', sayItLike: 'ah-SAHN-teh SAH-nah', review: 'source-checked' },
    { id: 'sw-asanteni', text: 'Asanteni', gloss: 'thank you (to a group)', pos: 'phrase', sayItLike: 'ah-sahn-TEH-nee', review: 'source-checked' },
    { id: 'sw-tafadhali', text: 'Tafadhali', gloss: 'please', pos: 'particle', sayItLike: 'tah-fah-THAH-lee', note: 'The dh sounds like the th in “this”.', review: 'source-checked' },
    { id: 'sw-samahani', text: 'Samahani', gloss: 'excuse me; sorry (my mistake)', pos: 'phrase', sayItLike: 'sah-mah-HAH-nee', note: 'Use it to get attention or to apologise for a small slip.', review: 'source-checked' },
    { id: 'sw-pole', text: 'Pole', gloss: 'sorry (sympathy for someone)', pos: 'phrase', sayItLike: 'POH-leh', note: 'Say it when something bad happens to someone else, even if it is not your fault.', review: 'source-checked' },
    { id: 'sw-karibu', text: 'Karibu', gloss: 'welcome; you’re welcome', pos: 'phrase', sayItLike: 'kah-REE-boo', note: 'Welcomes a guest, and is also the reply to Asante.', review: 'source-checked' },

    // Day 4 — names
    { id: 'sw-jina-lako-nani', text: 'Jina lako nani?', gloss: 'what is your name?', pos: 'question', literal: 'name your who?', sayItLike: 'JEE-nah LAH-koh NAH-nee', review: 'source-checked' },
    { id: 'sw-unaitwa-nani', text: 'Unaitwa nani?', gloss: 'what are you called?', pos: 'question', literal: 'you are called who?', sayItLike: 'oo-nah-EET-wah NAH-nee', review: 'source-checked' },
    { id: 'sw-jina-langu-ni', text: 'Jina langu ni …', gloss: 'my name is …', pos: 'phrase', sayItLike: 'JEE-nah LAHN-goo nee', review: 'source-checked' },
    { id: 'sw-naitwa', text: 'Naitwa …', gloss: 'I am called …', pos: 'phrase', sayItLike: 'nah-EET-wah', note: 'Answers Unaitwa nani? A fuller form is Mimi ninaitwa …', review: 'source-checked' },
    { id: 'sw-mimi', text: 'mimi', gloss: 'I, me', pos: 'pronoun', sayItLike: 'MEE-mee', review: 'source-checked' },
    { id: 'sw-na-wewe-je', text: 'Na wewe je?', gloss: 'and you?', pos: 'question', sayItLike: 'nah WEH-weh jeh', review: 'source-checked' },
    { id: 'sw-nimefurahi-kukufahamu', text: 'Nimefurahi kukufahamu', gloss: 'pleased to meet you', pos: 'phrase', literal: 'I am happy to know you', sayItLike: 'nee-meh-foo-RAH-hee koo-koo-fah-HAH-moo', review: 'source-checked' },

    // Day 5 — yes, no, goodbye
    { id: 'sw-ndiyo', text: 'Ndiyo', gloss: 'yes', pos: 'particle', sayItLike: 'n-DEE-yoh', review: 'source-checked' },
    { id: 'sw-hapana', text: 'Hapana', gloss: 'no', pos: 'particle', sayItLike: 'hah-PAH-nah', review: 'source-checked' },
    { id: 'sw-kwa-heri', text: 'Kwa heri', gloss: 'goodbye (to one person)', pos: 'phrase', literal: 'with blessing', sayItLike: 'kwah HEH-ree', accept: ['Kwaheri'], note: 'Also written as one word, kwaheri.', review: 'source-checked' },
    { id: 'sw-kwa-herini', text: 'Kwa herini', gloss: 'goodbye (to a group)', pos: 'phrase', sayItLike: 'kwah heh-REE-nee', accept: ['Kwaherini'], review: 'source-checked' },
    { id: 'sw-tutaonana', text: 'Tutaonana', gloss: 'see you later', pos: 'phrase', literal: 'we will see each other', sayItLike: 'too-tah-oh-NAH-nah', review: 'source-checked' },
    { id: 'sw-kesho', text: 'kesho', gloss: 'tomorrow', pos: 'adverb', sayItLike: 'KEH-shoh', review: 'source-checked' },
    { id: 'sw-lala-salama', text: 'Lala salama', gloss: 'sleep well', pos: 'phrase', sayItLike: 'LAH-lah sah-LAH-mah', review: 'source-checked' },
    { id: 'sw-usiku-mwema', text: 'Usiku mwema', gloss: 'good night', pos: 'phrase', literal: 'good night-time', sayItLike: 'oo-SEE-koo MWEH-mah', review: 'source-checked' },
    ...w2.items,
    ...w3.items,
    ...w4.items,
  ],
  sentences: [
    // Day 1
    { id: 'sw-s-habari-za-asubuhi-mama', tokens: ['Habari', 'za', 'asubuhi,', 'mama?'], gloss: 'Good morning, madam.', glossTokens: ['Good', 'morning,', 'madam.'], itemIds: ['sw-habari-za-asubuhi', 'sw-mama'], review: 'draft' },
    { id: 'sw-s-nzuri-habari-gani', tokens: ['Nzuri.', 'Habari', 'gani?'], gloss: 'Fine. How are things?', glossTokens: ['Fine.', 'How', 'are', 'things?'], itemIds: ['sw-nzuri', 'sw-habari-gani'], review: 'draft' },
    { id: 'sw-s-jambo-neema', tokens: ['Jambo,', 'Neema.'], gloss: 'Hello, Neema.', glossTokens: ['Hello,', 'Neema.'], itemIds: ['sw-jambo'], review: 'draft' },
    { id: 'sw-s-habari-za-mchana-baraka', tokens: ['Habari', 'za', 'mchana,', 'Baraka?'], gloss: 'Good afternoon, Baraka.', glossTokens: ['Good', 'afternoon,', 'Baraka.'], itemIds: ['sw-habari-za-mchana'], review: 'draft' },
    // Day 2
    { id: 'sw-s-shikamoo-mama', tokens: ['Shikamoo,', 'mama.'], gloss: 'My respects, madam.', glossTokens: ['My', 'respects,', 'madam.'], itemIds: ['sw-shikamoo', 'sw-mama'], review: 'draft' },
    { id: 'sw-s-hujambo-baraka', tokens: ['Hujambo,', 'Baraka?'], gloss: 'How are you, Baraka?', glossTokens: ['How', 'are', 'you,', 'Baraka?'], itemIds: ['sw-hujambo'], review: 'draft' },
    { id: 'sw-s-mambo-neema', tokens: ['Mambo,', 'Neema?'], gloss: 'What’s up, Neema?', glossTokens: ['What’s', 'up,', 'Neema?'], itemIds: ['sw-mambo'], review: 'draft' },
    { id: 'sw-s-hatujambo-mama', tokens: ['Hatujambo,', 'mama.'], gloss: 'We are fine, madam.', glossTokens: ['We', 'are', 'fine,', 'madam.'], itemIds: ['sw-hatujambo', 'sw-mama'], review: 'draft' },
    // Day 3
    { id: 'sw-s-asante-sana-neema', tokens: ['Asante', 'sana,', 'Neema.'], gloss: 'Thank you very much, Neema.', glossTokens: ['Thank', 'you', 'very', 'much,', 'Neema.'], itemIds: ['sw-asante-sana'], review: 'draft' },
    { id: 'sw-s-karibu-baraka', tokens: ['Karibu,', 'Baraka.'], gloss: 'You’re welcome, Baraka.', glossTokens: ['You’re', 'welcome,', 'Baraka.'], itemIds: ['sw-karibu'], review: 'draft' },
    { id: 'sw-s-samahani-mama', tokens: ['Samahani,', 'mama.'], gloss: 'Excuse me, madam.', glossTokens: ['Excuse', 'me,', 'madam.'], itemIds: ['sw-samahani', 'sw-mama'], review: 'draft' },
    { id: 'sw-s-pole-baraka', tokens: ['Pole,', 'Baraka.'], gloss: 'I’m sorry to hear that, Baraka.', glossTokens: ['I’m', 'sorry', 'to', 'hear', 'that,', 'Baraka.'], itemIds: ['sw-pole'], review: 'draft' },
    // Day 4
    { id: 'sw-s-jina-langu-ni-baraka', tokens: ['Jina', 'langu', 'ni', 'Baraka.'], gloss: 'My name is Baraka.', glossTokens: ['My', 'name', 'is', 'Baraka.'], itemIds: ['sw-jina-langu-ni'], review: 'draft' },
    { id: 'sw-s-habari-gani-unaitwa-nani', tokens: ['Habari', 'gani?', 'Unaitwa', 'nani?'], gloss: 'How are things? What are you called?', glossTokens: ['How', 'are', 'things?', 'What', 'are', 'you', 'called?'], itemIds: ['sw-habari-gani', 'sw-unaitwa-nani'], review: 'draft' },
    { id: 'sw-s-naitwa-neema-na-wewe', tokens: ['Naitwa', 'Neema.', 'Na', 'wewe', 'je?'], gloss: 'I’m called Neema. And you?', glossTokens: ['I’m', 'called', 'Neema.', 'And', 'you?'], itemIds: ['sw-naitwa', 'sw-na-wewe-je'], review: 'draft' },
    { id: 'sw-s-nimefurahi-kukufahamu-neema', tokens: ['Nimefurahi', 'kukufahamu,', 'Neema.'], gloss: 'Pleased to meet you, Neema.', glossTokens: ['Pleased', 'to', 'meet', 'you,', 'Neema.'], itemIds: ['sw-nimefurahi-kukufahamu'], review: 'draft' },
    // Day 5
    { id: 'sw-s-ndiyo-asante', tokens: ['Ndiyo,', 'asante.'], gloss: 'Yes, thank you.', glossTokens: ['Yes,', 'thank', 'you.'], itemIds: ['sw-ndiyo', 'sw-asante'], review: 'draft' },
    { id: 'sw-s-hapana-asante', tokens: ['Hapana,', 'asante.'], gloss: 'No, thank you.', glossTokens: ['No,', 'thank', 'you.'], itemIds: ['sw-hapana', 'sw-asante'], review: 'draft' },
    { id: 'sw-s-kwa-heri-tutaonana-kesho', tokens: ['Kwa', 'heri,', 'Neema.', 'Tutaonana', 'kesho.'], gloss: 'Goodbye, Neema. See you tomorrow.', glossTokens: ['Goodbye,', 'Neema.', 'See', 'you', 'tomorrow.'], itemIds: ['sw-kwa-heri', 'sw-tutaonana', 'sw-kesho'], review: 'draft' },
    { id: 'sw-s-lala-salama-mama', tokens: ['Lala', 'salama,', 'mama.'], gloss: 'Sleep well, madam.', glossTokens: ['Sleep', 'well,', 'madam.'], itemIds: ['sw-lala-salama', 'sw-mama'], review: 'draft' },

    // Dialogue lines
    { id: 'sw-s-dl-tutaonana-kesho', tokens: ['Tutaonana', 'kesho?'], gloss: 'See you tomorrow?', glossTokens: ['See', 'you', 'tomorrow?'], itemIds: ['sw-tutaonana', 'sw-kesho'], review: 'draft' },
    { id: 'sw-s-dl-ndiyo-kwa-heri-neema', tokens: ['Ndiyo.', 'Kwa', 'heri,', 'Neema.'], gloss: 'Yes. Goodbye, Neema.', glossTokens: ['Yes.', 'Goodbye,', 'Neema.'], itemIds: ['sw-ndiyo', 'sw-kwa-heri'], review: 'draft' },
    { id: 'sw-s-dl-kwa-heri-lala-salama', tokens: ['Kwa', 'heri.', 'Lala', 'salama.'], gloss: 'Goodbye. Sleep well.', glossTokens: ['Goodbye.', 'Sleep', 'well.'], itemIds: ['sw-kwa-heri', 'sw-lala-salama'], review: 'draft' },
    { id: 'sw-s-dl-asante-usiku-mwema', tokens: ['Asante.', 'Usiku', 'mwema.'], gloss: 'Thank you. Good night.', glossTokens: ['Thank', 'you.', 'Good', 'night.'], itemIds: ['sw-asante', 'sw-usiku-mwema'], review: 'draft' },
    { id: 'sw-s-dl-jambo-karibu-mombasa', tokens: ['Jambo.', 'Karibu', 'Mombasa.'], gloss: 'Hello. Welcome to Mombasa.', glossTokens: ['Hello.', 'Welcome', 'to', 'Mombasa.'], itemIds: ['sw-jambo', 'sw-karibu'], review: 'draft' },
    { id: 'sw-s-dl-sijambo-asante-sana', tokens: ['Sijambo.', 'Asante', 'sana.'], gloss: 'I’m fine. Thank you very much.', glossTokens: ['I’m', 'fine.', 'Thank', 'you', 'very', 'much.'], itemIds: ['sw-sijambo', 'sw-asante-sana'], review: 'draft' },
    { id: 'sw-s-dl-baraka-jina-langu', tokens: ['Nzuri', 'sana.', 'Jina', 'langu', 'ni', 'Baraka.', 'Unaitwa', 'nani?'], gloss: 'Very good. My name is Baraka. What are you called?', glossTokens: ['Very', 'good.', 'My', 'name', 'is', 'Baraka.', 'What', 'are', 'you', 'called?'], itemIds: ['sw-nzuri', 'sw-jina-langu-ni', 'sw-unaitwa-nani'], review: 'draft' },
    { id: 'sw-s-dl-naitwa-ngozi-nimefurahi', tokens: ['Naitwa', 'Ngozi.', 'Nimefurahi', 'kukufahamu.'], gloss: 'I’m called Ngozi. Pleased to meet you.', glossTokens: ['I’m', 'called', 'Ngozi.', 'Pleased', 'to', 'meet', 'you.'], itemIds: ['sw-naitwa', 'sw-nimefurahi-kukufahamu'], review: 'draft' },
    { id: 'sw-s-dl-karibu-ngozi-tutaonana', tokens: ['Karibu,', 'Ngozi.', 'Tutaonana', 'kesho.'], gloss: 'Welcome, Ngozi. See you tomorrow.', glossTokens: ['Welcome,', 'Ngozi.', 'See', 'you', 'tomorrow.'], itemIds: ['sw-karibu', 'sw-tutaonana', 'sw-kesho'], review: 'draft' },
    { id: 'sw-s-dl-asante-sana-kwa-heri', tokens: ['Asante', 'sana.', 'Kwa', 'heri.'], gloss: 'Thank you very much. Goodbye.', glossTokens: ['Thank', 'you', 'very', 'much.', 'Goodbye.'], itemIds: ['sw-asante-sana', 'sw-kwa-heri'], review: 'draft' },
    { id: 'sw-s-dl-nzuri-shikamoo-mama', tokens: ['Nzuri.', 'Shikamoo,', 'mama.'], gloss: 'Fine. My respects, madam.', glossTokens: ['Fine.', 'My', 'respects,', 'madam.'], itemIds: ['sw-nzuri', 'sw-shikamoo', 'sw-mama'], review: 'draft' },
    { id: 'sw-s-dl-marahaba-karibu', tokens: ['Marahaba.', 'Karibu.'], gloss: 'I accept your respects. Welcome.', glossTokens: ['I', 'accept', 'your', 'respects.', 'Welcome.'], itemIds: ['sw-marahaba', 'sw-karibu'], review: 'draft' },
    { id: 'sw-s-dl-asante-sana-mama', tokens: ['Asante', 'sana,', 'mama.'], gloss: 'Thank you very much, madam.', glossTokens: ['Thank', 'you', 'very', 'much,', 'madam.'], itemIds: ['sw-asante-sana', 'sw-mama'], review: 'draft' },
    { id: 'sw-s-dl-jina-langu-ni-ngozi', tokens: ['Jina', 'langu', 'ni', 'Ngozi.'], gloss: 'My name is Ngozi.', glossTokens: ['My', 'name', 'is', 'Ngozi.'], itemIds: ['sw-jina-langu-ni'], review: 'draft' },
    { id: 'sw-s-dl-neema-naitwa-neema', tokens: ['Naitwa', 'Neema.', 'Nimefurahi', 'kukufahamu.'], gloss: 'I’m called Neema. Pleased to meet you.', glossTokens: ['I’m', 'called', 'Neema.', 'Pleased', 'to', 'meet', 'you.'], itemIds: ['sw-naitwa', 'sw-nimefurahi-kukufahamu'], review: 'draft' },
    { id: 'sw-s-dl-asante-mama-kwa-heri', tokens: ['Asante,', 'mama.', 'Kwa', 'heri.'], gloss: 'Thank you, madam. Goodbye.', glossTokens: ['Thank', 'you,', 'madam.', 'Goodbye.'], itemIds: ['sw-asante', 'sw-mama', 'sw-kwa-heri'], review: 'draft' },
    ...w2.sentences,
    ...w3.sentences,
    ...w4.sentences,
  ],
  dialogues: [
    {
      id: 'sw-d-neema-closing',
      scene: 'Neema is closing her café in Dar es Salaam for the night as you leave.',
      lines: [
        { speaker: 'neema', textId: 'sw-s-dl-tutaonana-kesho' },
        { speaker: 'learner', textId: 'sw-s-dl-ndiyo-kwa-heri-neema', distractorIds: ['sw-s-shikamoo-mama', 'sw-s-habari-za-asubuhi-mama'] },
        { speaker: 'neema', textId: 'sw-s-dl-kwa-heri-lala-salama' },
        { speaker: 'learner', textId: 'sw-s-dl-asante-usiku-mwema', distractorIds: ['sw-s-hapana-asante', 'sw-s-samahani-mama'] },
      ],
      review: 'draft',
    },
    {
      id: 'sw-d-baraka-mombasa',
      scene: 'Baraka, a tour guide, meets you outside your hotel in Mombasa on your first morning.',
      lines: [
        { speaker: 'baraka', textId: 'sw-s-dl-jambo-karibu-mombasa' },
        { speaker: 'learner', textId: 'sw-s-dl-sijambo-asante-sana', distractorIds: ['sw-s-lala-salama-mama', 'sw-s-kwa-heri-tutaonana-kesho'] },
        { speaker: 'baraka', textId: 'sw-habari-za-asubuhi' },
        { speaker: 'learner', textId: 'sw-s-nzuri-habari-gani', distractorIds: ['sw-s-hapana-asante', 'sw-marahaba'] },
        { speaker: 'baraka', textId: 'sw-s-dl-baraka-jina-langu' },
        { speaker: 'learner', textId: 'sw-s-dl-naitwa-ngozi-nimefurahi', distractorIds: ['sw-s-shikamoo-mama', 'sw-s-samahani-mama'] },
        { speaker: 'baraka', textId: 'sw-s-dl-karibu-ngozi-tutaonana' },
        { speaker: 'learner', textId: 'sw-s-dl-asante-sana-kwa-heri', distractorIds: ['sw-s-hujambo-baraka', 'sw-jina-lako-nani'] },
      ],
      review: 'draft',
    },
    {
      id: 'sw-d-neema-cafe',
      scene: 'Neema, who is older than you, greets you at her café in Dar es Salaam one afternoon.',
      lines: [
        { speaker: 'neema', textId: 'sw-habari-za-mchana' },
        { speaker: 'learner', textId: 'sw-s-dl-nzuri-shikamoo-mama', distractorIds: ['sw-s-mambo-neema', 'sw-s-kwa-heri-tutaonana-kesho'] },
        { speaker: 'neema', textId: 'sw-s-dl-marahaba-karibu' },
        { speaker: 'learner', textId: 'sw-s-dl-asante-sana-mama', distractorIds: ['sw-s-pole-baraka', 'sw-s-hatujambo-mama'] },
        { speaker: 'neema', textId: 'sw-unaitwa-nani' },
        { speaker: 'learner', textId: 'sw-s-dl-jina-langu-ni-ngozi', distractorIds: ['sw-s-ndiyo-asante', 'sw-s-lala-salama-mama'] },
        { speaker: 'neema', textId: 'sw-s-dl-neema-naitwa-neema' },
        { speaker: 'learner', textId: 'sw-s-dl-asante-mama-kwa-heri', distractorIds: ['sw-s-hujambo-baraka', 'sw-s-jambo-neema'] },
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
      title: 'Greetings and names',
      outcome: 'By the end of this week you can greet friends and elders at any time of day, introduce yourself, say thank you and sorry, and say goodbye in Swahili.',
      canSay: [
        { text: 'Habari za asubuhi?', gloss: 'good morning' },
        { text: 'Nzuri.', gloss: 'fine (the reply)' },
        { text: 'Shikamoo, mama.', gloss: 'my respects, madam (to an elder)' },
        { text: 'Hujambo? — Sijambo.', gloss: 'how are you? — I am fine' },
        { text: 'Asante sana.', gloss: 'thank you very much' },
        { text: 'Samahani.', gloss: 'excuse me; sorry' },
        { text: 'Jina langu ni Baraka.', gloss: 'my name is Baraka' },
        { text: 'Nimefurahi kukufahamu.', gloss: 'pleased to meet you' },
        { text: 'Kwa heri. Tutaonana kesho.', gloss: 'goodbye, see you tomorrow' },
      ],
      status: 'ready',
      days: [
        {
          id: 'swahili-w1-d1', day: 1, title: 'Habari, morning to evening', outcome: 'Greet anyone with the right habari greeting for the time of day, and answer it', minutes: 8, kind: 'learn',
          newItemIds: ['sw-jambo', 'sw-habari-gani', 'sw-nzuri', 'sw-salama', 'sw-habari-za-asubuhi', 'sw-habari-za-mchana', 'sw-habari-za-jioni', 'sw-mama'],
          sentenceIds: ['sw-s-habari-za-asubuhi-mama', 'sw-s-nzuri-habari-gani', 'sw-s-jambo-neema', 'sw-s-habari-za-mchana-baraka'],
          dialogueIds: [],
        },
        {
          id: 'swahili-w1-d2', day: 2, title: 'Elders and friends', outcome: 'Greet an elder with Shikamoo, a friend with Mambo, and a group with Hamjambo', minutes: 9, kind: 'learn',
          newItemIds: ['sw-hujambo', 'sw-sijambo', 'sw-hamjambo', 'sw-hatujambo', 'sw-shikamoo', 'sw-marahaba', 'sw-mambo', 'sw-poa'],
          sentenceIds: ['sw-s-shikamoo-mama', 'sw-s-hujambo-baraka', 'sw-s-mambo-neema', 'sw-s-hatujambo-mama'],
          dialogueIds: [],
        },
        {
          id: 'swahili-w1-d3', day: 3, title: 'Thanks, please, sorry', outcome: 'Thank people, ask politely, and choose between Samahani and Pole', minutes: 9, kind: 'learn',
          newItemIds: ['sw-asante', 'sw-asante-sana', 'sw-asanteni', 'sw-tafadhali', 'sw-samahani', 'sw-pole', 'sw-karibu'],
          sentenceIds: ['sw-s-asante-sana-neema', 'sw-s-karibu-baraka', 'sw-s-samahani-mama', 'sw-s-pole-baraka'],
          dialogueIds: [],
        },
        {
          id: 'swahili-w1-d4', day: 4, title: 'What’s your name?', outcome: 'Ask someone’s name, give yours and say you are pleased to meet them', minutes: 9, kind: 'learn',
          newItemIds: ['sw-jina-lako-nani', 'sw-unaitwa-nani', 'sw-jina-langu-ni', 'sw-naitwa', 'sw-mimi', 'sw-na-wewe-je', 'sw-nimefurahi-kukufahamu'],
          sentenceIds: ['sw-s-jina-langu-ni-baraka', 'sw-s-habari-gani-unaitwa-nani', 'sw-s-naitwa-neema-na-wewe', 'sw-s-nimefurahi-kukufahamu-neema'],
          dialogueIds: [],
        },
        {
          id: 'swahili-w1-d5', day: 5, title: 'Yes, no and goodbye', outcome: 'Say yes or no politely and say goodbye for today, tomorrow or the night', minutes: 10, kind: 'learn',
          newItemIds: ['sw-ndiyo', 'sw-hapana', 'sw-kwa-heri', 'sw-kwa-herini', 'sw-tutaonana', 'sw-kesho', 'sw-lala-salama', 'sw-usiku-mwema'],
          sentenceIds: ['sw-s-ndiyo-asante', 'sw-s-hapana-asante', 'sw-s-kwa-heri-tutaonana-kesho', 'sw-s-lala-salama-mama'],
          dialogueIds: ['sw-d-neema-closing'],
        },
        {
          id: 'swahili-w1-d6', day: 6, title: 'Review: spell it as you hear it', outcome: 'Spell the week’s phrases from sound, including dh in tafadhali and the hummed n in nzuri and ndiyo', minutes: 9, kind: 'review',
          newItemIds: [],
          sentenceIds: ['sw-s-habari-za-asubuhi-mama', 'sw-s-shikamoo-mama', 'sw-s-asante-sana-neema', 'sw-s-samahani-mama', 'sw-s-jina-langu-ni-baraka', 'sw-s-naitwa-neema-na-wewe', 'sw-s-kwa-heri-tutaonana-kesho'],
          dialogueIds: [],
        },
        {
          id: 'swahili-w1-d7', day: 7, title: 'Conversation: Mombasa and Dar', outcome: 'Hold a greeting-and-names conversation with a guide and with an elder', minutes: 10, kind: 'conversation',
          newItemIds: [],
          sentenceIds: ['sw-s-hujambo-baraka', 'sw-s-nimefurahi-kukufahamu-neema'],
          dialogueIds: ['sw-d-baraka-mombasa', 'sw-d-neema-cafe'],
        },
      ],
    },
    w2.week,
    w3.week,
    w4.week,
  ],
}

export default content
