// Igbo Week 3: Food and the market. Standard Igbo (Igbo Izugbe), Ọnwụ orthography, tones not written.
// Sources:
//   research/bloom-curriculum-2026-11-26/SCOPE-ig.md (Week 3 outcomes, grammar and vocabulary)
//   https://elias.unix.fas.harvard.edu/languages/igbo/beginning/19/food (read 2026-11-26: Nri, Mmiri, Anụ, Azụ, Akwa,
//     Achịcha, Ofe, Ose, Nnu, Mmanụ, Rie, ṅụọ; Gari and Yabasi without the dot)
//   https://elias.unix.fas.harvard.edu/languages/igbo/beginning/20/buying-and-selling (read 2026-11-26: Ahịa, Ego,
//     Ego ole, Naira, Ikwe ọnụ ahịa, Idị ọnụ)
//   https://elias.unix.fas.harvard.edu/languages/igbo/beginning/5/numbers (Puku, thousand; Ọtụtụ, many)
//   English Wiktionary Igbo entries (read 2026-11-26): osikapa, ji, ọkụkọ, akwa (egg among its four meanings)
//   Igbo API dictionary data (tools/data/ig.json, Onitsha-based, cross-check only): agwa, garị, akpụ, ụlọ ahịa, were
// Review: 'source-checked' only where the exact spelling with dotted letters was seen in one of the sources above with
// the same meaning. Every sentence and dialogue is composed for Bloom and stays 'draft' until an Igbo speaker reads it.

import type { Dialogue, LangItem, LangSentence, TrackWeek } from '../types.js'

const T = 'igbo'

/** A composed sentence: tokens and gloss tiles are the text split on single spaces. */
function s(id: string, text: string, gloss: string, itemIds: string[]): LangSentence {
  return { id, tokens: text.split(' '), gloss, glossTokens: gloss.split(' '), itemIds, review: 'draft' }
}

export const items: LangItem[] = [
  // Day 1: everyday food
  { id: 'ig-nri', text: 'nri', gloss: 'food', pos: 'noun', sayItLike: 'n-REE', review: 'source-checked' },
  { id: 'ig-mmiri', text: 'mmiri', gloss: 'water', pos: 'noun', sayItLike: 'm-MEE-ree', note: 'Also means rain.', review: 'source-checked' },
  { id: 'ig-osikapa', text: 'osikapa', gloss: 'rice', pos: 'noun', sayItLike: 'oh-see-KAH-pah', review: 'source-checked' },
  { id: 'ig-agwa', text: 'agwa', gloss: 'beans', pos: 'noun', sayItLike: 'AH-gwah', review: 'source-checked' },
  { id: 'ig-ji', text: 'ji', gloss: 'yam', pos: 'noun', sayItLike: 'jee', note: 'Yam is the king of crops in Igbo land; the New Yam Festival, Iri Ji, opens the harvest.', review: 'source-checked' },
  { id: 'ig-anu', text: 'anụ', gloss: 'meat', pos: 'noun', sayItLike: 'ah-NOO', note: 'Also means "animal".', review: 'source-checked' },
  { id: 'ig-azu', text: 'azụ', gloss: 'fish', pos: 'noun', sayItLike: 'ah-ZOO', note: 'The same letters also mean "back"; tone tells them apart.', review: 'source-checked' },
  { id: 'ig-okuko', text: 'ọkụkọ', gloss: 'chicken', pos: 'noun', sayItLike: 'aw-KOO-kaw', review: 'source-checked' },

  // Day 2: I want, I don't want
  { id: 'ig-achoro-m', text: 'Achọrọ m', gloss: 'I want', pos: 'phrase', sayItLike: 'ah-CHAW-raw m', note: 'What you want comes after it: Achọrọ m mmiri.', example: { text: 'Achọrọ m mmiri.', gloss: 'I want water.' }, review: 'draft' },
  { id: 'ig-achoghi-m', text: 'Achọghị m', gloss: "I don't want", pos: 'phrase', sayItLike: 'ah-CHAW-ghih m', note: 'The ending -ghị turns a verb into "not": achọrọ m "I want", achọghị m "I don\'t want", just like enweghị m.', review: 'draft' },
  { id: 'ig-akwa-egg', text: 'akwa', gloss: 'egg', pos: 'noun', sayItLike: 'ah-KWAH (low, then high)', note: 'The letters akwa also spell "cloth", "bed" and "crying"; only the tone differs. For egg the pitch goes low, then high.', review: 'source-checked' },
  { id: 'ig-achicha', text: 'achịcha', gloss: 'bread', pos: 'noun', sayItLike: 'ah-CHIH-chah', review: 'source-checked' },
  { id: 'ig-ofe', text: 'ofe', gloss: 'soup, stew', pos: 'noun', sayItLike: 'OH-feh', note: 'Ofe covers both soup and stew: ofe egusi, ofe onugbu.', review: 'source-checked' },
  { id: 'ig-rie', text: 'rie', gloss: 'eat', pos: 'verb', sayItLike: 'REE-eh', note: 'The form for telling someone to eat: Rie! "Eat!"', review: 'source-checked' },
  { id: 'ig-nuo', text: 'ṅụọ', gloss: 'drink', pos: 'verb', sayItLike: 'ngoo-AW', note: 'Your first word with ṅ: it is the ng of "sing", said at the start of the word.', review: 'source-checked' },
  { id: 'ig-nye-m', text: 'Nye m', gloss: 'give me', pos: 'phrase', sayItLike: 'nyeh m', note: 'Add Biko to make it polite: Biko, nye m mmiri.', review: 'draft' },

  // Day 3: how much is it?
  { id: 'ig-ego-ole', text: 'Ego ole?', gloss: 'how much is it?', pos: 'question', literal: 'money how much?', sayItLike: 'EH-goh OH-leh', review: 'source-checked' },
  { id: 'ig-ego', text: 'ego', gloss: 'money', pos: 'noun', sayItLike: 'EH-goh', review: 'source-checked' },
  { id: 'ig-naira', text: 'naira', gloss: 'naira', pos: 'noun', sayItLike: 'NAI-rah', review: 'source-checked' },
  { id: 'ig-puku', text: 'puku', gloss: 'thousand', pos: 'number', sayItLike: 'POO-koo', note: 'The number follows, as always: naira puku abụọ is two thousand naira.', review: 'source-checked' },
  { id: 'ig-ahia', text: 'ahịa', gloss: 'market', pos: 'noun', sayItLike: 'ah-HIH-ah', note: 'With na "at", written n\' before a vowel: n\'ahịa, "at the market".', review: 'source-checked' },
  { id: 'ig-ulo-ahia', text: 'ụlọ ahịa', gloss: 'shop', pos: 'noun', literal: 'house of trade', sayItLike: 'oo-LAW ah-HIH-ah', review: 'source-checked' },
  { id: 'ig-onu-ahia', text: 'ọnụ ahịa', gloss: 'price', pos: 'noun', literal: 'mouth of the market', sayItLike: 'aw-NOO ah-HIH-ah', review: 'source-checked' },
  { id: 'ig-ree', text: 'ree', gloss: 'sell', pos: 'verb', sayItLike: 'REH-eh', review: 'draft' },
  { id: 'ig-zuta', text: 'zụta', gloss: 'buy', pos: 'verb', sayItLike: 'ZOO-tah', review: 'draft' },

  // Day 4: bargaining
  { id: 'ig-o-di-onu', text: 'Ọ dị ọnụ', gloss: "it's expensive", pos: 'phrase', literal: 'it is mouth', sayItLike: 'aw dih aw-NOO', note: 'Dị joins a thing to a quality: Ọ dị mma "it is good", Ọ dị ọnụ "it is dear".', review: 'draft' },
  { id: 'ig-wetuo-onu-ya', text: 'Wetuo ọnụ ya', gloss: 'bring the price down', pos: 'phrase', literal: 'bring its mouth down', sayItLike: 'weh-TOO-oh aw-NOO yah', note: 'Bargaining is expected at the market; smile and ask, never argue.', review: 'draft' },
  { id: 'ig-ntakiri', text: 'ntakịrị', gloss: 'a little', pos: 'adverb', sayItLike: 'n-tah-KIH-rih', review: 'draft' },
  { id: 'ig-otutu', text: 'ọtụtụ', gloss: 'many, a lot', pos: 'adjective', sayItLike: 'aw-TOO-too', note: 'Comes before the noun, like otu: ọtụtụ tomato.', review: 'source-checked' },
  { id: 'ig-were', text: 'were', gloss: 'take', pos: 'verb', sayItLike: 'WEH-reh', example: { text: 'Were ya.', gloss: 'Take it.' }, review: 'source-checked' },
  { id: 'ig-aga-m-azuta-ya', text: 'Aga m azụta ya', gloss: "I'll buy it", pos: 'phrase', literal: 'I will buy it', sayItLike: 'ah-GAH m ah-ZOO-tah yah', note: 'Aga m … means "I will …"; you will use it again in Week 4.', review: 'draft' },
  { id: 'ig-tomato', text: 'tomato', gloss: 'tomato', pos: 'noun', sayItLike: 'toh-MAH-toh', review: 'draft' },
  { id: 'ig-yabasi', text: 'yabasị', accept: ['yabasi'], gloss: 'onion', pos: 'noun', sayItLike: 'yah-BAH-sih', review: 'draft' },

  // Day 5: it's tasty
  { id: 'ig-o-di-uto', text: 'Ọ dị ụtọ', gloss: "it's tasty", pos: 'phrase', literal: 'it is sweet', sayItLike: 'aw dih oo-TAW', note: 'Say it to the cook. Ụtọ means sweet or pleasant, as in Obi dị m ụtọ.', review: 'draft' },
  { id: 'ig-ose', text: 'ose', gloss: 'pepper', pos: 'noun', sayItLike: 'OH-seh', review: 'source-checked' },
  { id: 'ig-nnu', text: 'nnu', gloss: 'salt', pos: 'noun', sayItLike: 'n-NOO', review: 'source-checked' },
  { id: 'ig-mmanu', text: 'mmanụ', gloss: 'oil', pos: 'noun', sayItLike: 'm-MAH-noo', note: 'Usually palm oil, the red oil in most Igbo soups.', review: 'source-checked' },
  { id: 'ig-unere', text: 'unere', gloss: 'banana', pos: 'noun', sayItLike: 'oo-NEH-reh', review: 'draft' },
  { id: 'ig-oroma', text: 'oroma', gloss: 'orange', pos: 'noun', sayItLike: 'oh-ROH-mah', review: 'draft' },
  { id: 'ig-gari', text: 'garị', accept: ['gari'], gloss: 'garri', pos: 'noun', sayItLike: 'GAH-rih', review: 'source-checked' },
  { id: 'ig-akpu', text: 'akpụ', gloss: 'cassava, fufu', pos: 'noun', sayItLike: 'ah-KPOO', note: 'Cassava, and the soft fufu made from it, eaten with soup.', review: 'source-checked' },
]

export const sentences: LangSentence[] = [
  // Day 1
  s('ig-s-nke-a-bu-osikapa-na-agwa', 'Nke a bụ osikapa na agwa.', 'This is rice and beans.', ['ig-nke-a', 'ig-bu', 'ig-osikapa', 'ig-agwa']),
  s('ig-s-enwere-m-mmiri', 'Enwere m mmiri.', 'I have water.', ['ig-enwere-m', 'ig-mmiri']),
  s('ig-s-enweghi-m-anu', 'Enweghị m anụ.', "I don't have any meat.", ['ig-enweghi-m', 'ig-anu']),
  s('ig-s-enwere-m-ji-ato', 'Enwere m ji atọ.', 'I have three yams.', ['ig-enwere-m', 'ig-ji', 'ig-ato']),
  s('ig-s-enwere-m-otu-okuko', 'Enwere m otu ọkụkọ.', 'I have one chicken.', ['ig-enwere-m', 'ig-otu', 'ig-okuko']),
  // Day 2
  s('ig-s-achoro-m-nri-na-mmiri', 'Achọrọ m nri na mmiri.', 'I want food and water.', ['ig-achoro-m', 'ig-nri', 'ig-mmiri']),
  s('ig-s-achoghi-m-azu', 'Achọghị m azụ.', "I don't want fish.", ['ig-achoghi-m', 'ig-azu']),
  s('ig-s-biko-nye-m-achicha-na-akwa', 'Biko, nye m achịcha na akwa.', 'Please give me bread and eggs.', ['ig-biko', 'ig-nye-m', 'ig-achicha', 'ig-akwa-egg']),
  s('ig-s-biko-nuo-mmiri', 'Biko, ṅụọ mmiri.', 'Please drink some water.', ['ig-biko', 'ig-nuo', 'ig-mmiri']),
  s('ig-s-rie-osikapa-na-ofe', 'Rie osikapa na ofe.', 'Eat the rice and stew.', ['ig-rie', 'ig-osikapa', 'ig-ofe']),
  // Day 3
  s('ig-s-nke-a-ego-ole', 'Nke a, ego ole?', 'How much is this one?', ['ig-nke-a', 'ig-ego-ole']),
  s('ig-s-naira-puku-abuo', 'Naira puku abụọ.', 'Two thousand naira.', ['ig-naira', 'ig-puku', 'ig-abuo']),
  s('ig-s-onu-ahia-ya-bu-naira-puku-ato', 'Ọnụ ahịa ya bụ naira puku atọ.', 'Its price is three thousand naira.', ['ig-onu-ahia', 'ig-ya', 'ig-bu', 'ig-naira', 'ig-puku', 'ig-ato']),
  s('ig-s-biko-ree-m-ji-abuo', 'Biko, ree m ji abụọ.', 'Please sell me two yams.', ['ig-biko', 'ig-ree', 'ig-ji', 'ig-abuo']),
  s('ig-s-zuta-ji-n-ahia', "Zụta ji n'ahịa.", 'Buy yams at the market.', ['ig-zuta', 'ig-ji', 'ig-ahia']),
  // Day 4
  s('ig-s-o-di-onu-biko-wetuo-onu-ya', 'Ọ dị ọnụ. Biko, wetuo ọnụ ya.', "It's expensive. Please bring the price down.", ['ig-o-di-onu', 'ig-biko', 'ig-wetuo-onu-ya']),
  s('ig-s-nye-m-ntakiri-yabasi', 'Nye m ntakịrị yabasị.', 'Give me a few onions.', ['ig-nye-m', 'ig-ntakiri', 'ig-yabasi']),
  s('ig-s-enwere-m-otutu-tomato', 'Enwere m ọtụtụ tomato.', 'I have a lot of tomatoes.', ['ig-enwere-m', 'ig-otutu', 'ig-tomato']),
  s('ig-s-were-ya', 'Were ya.', 'Take it.', ['ig-were', 'ig-ya']),
  s('ig-s-o-di-mma-aga-m-azuta-ya', 'Ọ dị mma. Aga m azụta ya.', "Okay. I'll buy it.", ['ig-o-di-mma', 'ig-aga-m-azuta-ya']),
  s('ig-s-nke-a-bu-ulo-ahia-chidi', 'Nke a bụ ụlọ ahịa Chidi.', "This is Chidi's shop.", ['ig-nke-a', 'ig-bu', 'ig-ulo-ahia', 'ig-chidi']),
  // Day 5
  s('ig-s-ofe-gi-di-uto-ada', 'Ofe gị dị ụtọ, Ada.', 'Your soup is tasty, Ada.', ['ig-ofe', 'ig-gi', 'ig-o-di-uto', 'ig-ada']),
  s('ig-s-nye-m-nnu-ose-na-mmanu', 'Nye m nnu, ose na mmanụ.', 'Give me salt, pepper and oil.', ['ig-nye-m', 'ig-nnu', 'ig-ose', 'ig-mmanu']),
  s('ig-s-achoghi-m-gari-achoro-m-akpu', 'Achọghị m garị. Achọrọ m akpụ.', "I don't want garri. I want fufu.", ['ig-achoghi-m', 'ig-gari', 'ig-achoro-m', 'ig-akpu']),
  s('ig-s-enwere-m-unere-na-oroma', 'Enwere m unere na oroma.', 'I have bananas and oranges.', ['ig-enwere-m', 'ig-unere', 'ig-oroma']),
  s('ig-s-daalu-achoro-m-mmiri', 'Daalụ. Achọrọ m mmiri.', 'Thank you. I want some water.', ['ig-daalu', 'ig-achoro-m', 'ig-mmiri']),
  s('ig-s-i-choro-ose', 'Ị chọrọ ose?', 'Do you want pepper?', ['ig-ose']),
  s('ig-s-ee-nye-m-ntakiri-ose', 'Ee, nye m ntakịrị ose.', 'Yes, give me a little pepper.', ['ig-ee', 'ig-nye-m', 'ig-ntakiri', 'ig-ose']),
  // Day 7 (conversation)
  s('ig-s-ututu-oma-achoro-m-tomato-na-yabasi', 'Ụtụtụ ọma. Achọrọ m tomato na yabasị.', 'Good morning. I want tomatoes and onions.', ['ig-ututu-oma', 'ig-achoro-m', 'ig-tomato', 'ig-yabasi']),
  s('ig-s-naira-puku-ato', 'Naira puku atọ.', 'Three thousand naira.', ['ig-naira', 'ig-puku', 'ig-ato']),
  s('ig-s-achoro-m-osikapa-na-agwa-gi-kwanu', 'Achọrọ m osikapa na agwa. Gị kwanụ?', 'I want rice and beans. And you?', ['ig-achoro-m', 'ig-osikapa', 'ig-agwa', 'ig-gi-kwanu']),
  s('ig-s-i-choro-anu', 'Ị chọrọ anụ?', 'Do you want meat?', ['ig-anu']),
  s('ig-s-mba-achoghi-m-anu-achoro-m-azu', 'Mba, achọghị m anụ. Achọrọ m azụ.', "No, I don't want meat. I want fish.", ['ig-mba', 'ig-achoghi-m', 'ig-anu', 'ig-achoro-m', 'ig-azu']),
  s('ig-s-rie-o-di-uto', 'Rie! Ọ dị ụtọ.', "Eat! It's tasty.", ['ig-rie', 'ig-o-di-uto']),
]

export const dialogues: Dialogue[] = [
  {
    id: 'ig-d-lunch-with-ada',
    scene: 'Ada has cooked rice and stew at home and calls you to the table.',
    lines: [
      { speaker: 'ada', textId: 'ig-s-rie-osikapa-na-ofe' },
      { speaker: 'learner', textId: 'ig-s-daalu-achoro-m-mmiri', distractorIds: ['ig-s-naira-puku-abuo', 'ig-s-enweghi-m-anu'] },
      { speaker: 'ada', textId: 'ig-s-biko-nuo-mmiri' },
      { speaker: 'learner', textId: 'ig-s-ofe-gi-di-uto-ada', distractorIds: ['ig-s-o-di-onu-biko-wetuo-onu-ya', 'ig-s-nke-a-ego-ole'] },
      { speaker: 'ada', textId: 'ig-s-i-choro-ose' },
      { speaker: 'learner', textId: 'ig-s-ee-nye-m-ntakiri-ose', distractorIds: ['ig-s-were-ya', 'ig-s-zuta-ji-n-ahia'] },
    ],
    review: 'draft',
  },
  {
    id: 'ig-d-tomato-stall',
    scene: 'Saturday at Ogbete Market in Enugu: Ada is minding her mother’s tomato stall when you come to buy.',
    lines: [
      { speaker: 'ada', textId: 'ig-s-ututu-oma-nnoo' },
      { speaker: 'learner', textId: 'ig-s-ututu-oma-achoro-m-tomato-na-yabasi', distractorIds: ['ig-ka-chi-foo', 'ig-s-were-ya'] },
      { speaker: 'ada', textId: 'ig-s-enwere-m-otutu-tomato' },
      { speaker: 'learner', textId: 'ig-s-nke-a-ego-ole', distractorIds: ['ig-s-enwere-m-ji-ato', 'ig-s-biko-nuo-mmiri'] },
      { speaker: 'ada', textId: 'ig-s-naira-puku-ato' },
      { speaker: 'learner', textId: 'ig-s-o-di-onu-biko-wetuo-onu-ya', distractorIds: ['ig-s-ofe-gi-di-uto-ada', 'ig-s-enwere-m-unere-na-oroma'] },
      { speaker: 'ada', textId: 'ig-s-naira-puku-abuo' },
      { speaker: 'learner', textId: 'ig-s-o-di-mma-aga-m-azuta-ya', distractorIds: ['ig-s-achoghi-m-azu', 'ig-s-zuta-ji-n-ahia'] },
    ],
    review: 'draft',
  },
  {
    id: 'ig-d-lunch-at-chidis',
    scene: 'After the market you stop at Chidi’s shop, where he is sharing out lunch from the buka next door.',
    lines: [
      { speaker: 'chidi', textId: 'ig-s-achoro-m-osikapa-na-agwa-gi-kwanu' },
      { speaker: 'learner', textId: 'ig-s-achoghi-m-gari-achoro-m-akpu', distractorIds: ['ig-s-naira-puku-abuo', 'ig-s-biko-ree-m-ji-abuo'] },
      { speaker: 'chidi', textId: 'ig-s-i-choro-anu' },
      { speaker: 'learner', textId: 'ig-s-mba-achoghi-m-anu-achoro-m-azu', distractorIds: ['ig-s-enwere-m-otu-okuko', 'ig-s-were-ya'] },
      { speaker: 'chidi', textId: 'ig-s-rie-o-di-uto' },
      { speaker: 'learner', textId: 'ig-s-daalu-nke-ukwuu-chidi', distractorIds: ['ig-s-o-di-onu-biko-wetuo-onu-ya', 'ig-s-enweghi-m-anu'] },
    ],
    review: 'draft',
  },
]

export const week: TrackWeek = {
  number: 3,
  title: 'Food and the market',
  outcome: 'By the end of this week you can ask for food and drink, ask the price and buy politely at the market.',
  canSay: [
    { text: 'Achọrọ m mmiri', gloss: 'I want water' },
    { text: 'Achọghị m azụ', gloss: "I don't want fish" },
    { text: 'Nke a, ego ole?', gloss: 'how much is this one?' },
    { text: 'Naira puku abụọ', gloss: 'two thousand naira' },
    { text: 'Ọ dị ọnụ', gloss: "it's expensive" },
    { text: 'Biko, wetuo ọnụ ya', gloss: 'please bring the price down' },
    { text: 'Aga m azụta ya', gloss: "I'll buy it" },
    { text: 'Ọ dị ụtọ', gloss: "it's tasty" },
  ],
  status: 'ready',
  days: [
    {
      id: `${T}-w3-d1`, day: 1, title: 'Rice, yam and water', outcome: 'Name everyday foods and say what food you have.', minutes: 15, kind: 'learn',
      newItemIds: ['ig-nri', 'ig-mmiri', 'ig-osikapa', 'ig-agwa', 'ig-ji', 'ig-anu', 'ig-azu', 'ig-okuko'],
      sentenceIds: ['ig-s-nke-a-bu-osikapa-na-agwa', 'ig-s-enwere-m-mmiri', 'ig-s-enweghi-m-anu', 'ig-s-enwere-m-ji-ato', 'ig-s-enwere-m-otu-okuko'],
      dialogueIds: [],
    },
    {
      id: `${T}-w3-d2`, day: 2, title: 'I want, I don’t want', outcome: 'Say what you want and what you don’t, and offer food and drink.', minutes: 15, kind: 'learn',
      newItemIds: ['ig-achoro-m', 'ig-achoghi-m', 'ig-akwa-egg', 'ig-achicha', 'ig-ofe', 'ig-rie', 'ig-nuo', 'ig-nye-m'],
      sentenceIds: ['ig-s-achoro-m-nri-na-mmiri', 'ig-s-achoghi-m-azu', 'ig-s-biko-nye-m-achicha-na-akwa', 'ig-s-biko-nuo-mmiri', 'ig-s-rie-osikapa-na-ofe'],
      dialogueIds: [],
    },
    {
      id: `${T}-w3-d3`, day: 3, title: 'How much is it?', outcome: 'Ask the price and understand an answer in thousands of naira.', minutes: 15, kind: 'learn',
      newItemIds: ['ig-ego-ole', 'ig-ego', 'ig-naira', 'ig-puku', 'ig-ahia', 'ig-ulo-ahia', 'ig-onu-ahia', 'ig-ree', 'ig-zuta'],
      sentenceIds: ['ig-s-nke-a-ego-ole', 'ig-s-naira-puku-abuo', 'ig-s-onu-ahia-ya-bu-naira-puku-ato', 'ig-s-biko-ree-m-ji-abuo', 'ig-s-zuta-ji-n-ahia'],
      dialogueIds: [],
    },
    {
      id: `${T}-w3-d4`, day: 4, title: 'A little less, please', outcome: 'Say a price is too high, ask for a better one and agree to buy.', minutes: 15, kind: 'learn',
      newItemIds: ['ig-o-di-onu', 'ig-wetuo-onu-ya', 'ig-ntakiri', 'ig-otutu', 'ig-were', 'ig-aga-m-azuta-ya', 'ig-tomato', 'ig-yabasi'],
      sentenceIds: ['ig-s-o-di-onu-biko-wetuo-onu-ya', 'ig-s-nye-m-ntakiri-yabasi', 'ig-s-enwere-m-otutu-tomato', 'ig-s-were-ya', 'ig-s-o-di-mma-aga-m-azuta-ya', 'ig-s-nke-a-bu-ulo-ahia-chidi'],
      dialogueIds: [],
    },
    {
      id: `${T}-w3-d5`, day: 5, title: 'It’s tasty!', outcome: 'Tell the cook the food is tasty and ask for salt, pepper and oil.', minutes: 15, kind: 'learn',
      newItemIds: ['ig-o-di-uto', 'ig-ose', 'ig-nnu', 'ig-mmanu', 'ig-unere', 'ig-oroma', 'ig-gari', 'ig-akpu'],
      sentenceIds: ['ig-s-ofe-gi-di-uto-ada', 'ig-s-nye-m-nnu-ose-na-mmanu', 'ig-s-achoghi-m-gari-achoro-m-akpu', 'ig-s-enwere-m-unere-na-oroma', 'ig-s-daalu-achoro-m-mmiri', 'ig-s-i-choro-ose', 'ig-s-ee-nye-m-ntakiri-ose'],
      dialogueIds: ['ig-d-lunch-with-ada'],
    },
    {
      id: `${T}-w3-d6`, day: 6, title: 'Review: market words and the letter ṅ', outcome: 'Spell the week’s food and market words with ị, ọ and ụ, and tell the ṅ of ṅụọ from the n of nnu.', minutes: 12, kind: 'review',
      newItemIds: [],
      sentenceIds: ['ig-s-nke-a-bu-osikapa-na-agwa', 'ig-s-enwere-m-otu-okuko', 'ig-s-achoghi-m-azu', 'ig-s-biko-nuo-mmiri', 'ig-s-nke-a-ego-ole', 'ig-s-naira-puku-abuo', 'ig-s-o-di-onu-biko-wetuo-onu-ya', 'ig-s-enwere-m-otutu-tomato', 'ig-s-nye-m-nnu-ose-na-mmanu', 'ig-s-achoghi-m-gari-achoro-m-akpu'],
      dialogueIds: [],
    },
    {
      id: `${T}-w3-d7`, day: 7, title: 'Conversation: Ogbete Market', outcome: 'Buy tomatoes at the market with Ada’s help, agree a fair price and choose your lunch.', minutes: 12, kind: 'conversation',
      newItemIds: [],
      sentenceIds: ['ig-s-ututu-oma-achoro-m-tomato-na-yabasi', 'ig-s-enwere-m-otutu-tomato', 'ig-s-nke-a-ego-ole', 'ig-s-naira-puku-ato', 'ig-s-o-di-onu-biko-wetuo-onu-ya', 'ig-s-naira-puku-abuo', 'ig-s-o-di-mma-aga-m-azuta-ya', 'ig-s-achoro-m-osikapa-na-agwa-gi-kwanu', 'ig-s-i-choro-anu', 'ig-s-mba-achoghi-m-anu-achoro-m-azu', 'ig-s-rie-o-di-uto'],
      dialogueIds: ['ig-d-tomato-stall', 'ig-d-lunch-at-chidis'],
    },
  ],
}
