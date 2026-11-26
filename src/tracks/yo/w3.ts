// Yorùbá Week 3: Food and the market.
// Sources:
//   research/bloom-curriculum-2026-11-26/SCOPE-yo.md (Week 3 outcomes, grammar and vocabulary)
//   English Wiktionary Yorùbá entries via kaikki.org (tools/data/yo.json): exact tone-marked headwords checked with
//     a scratch lookup on 2026-11-26. Items marked 'source-checked' matched a headword exactly (gàrí is the
//     Wiktionary spelling; the scope's gààrí is accepted as a variant).
//   Yorùbá Wikipedia word counts (tools/data/wiki-yo.json.gz) as a weaker second check only (Èló 9).
// Changes from the scope list: `àti` (and) and `ẹgbẹ̀rún` (a thousand) added so meals and real prices can be said;
//   `jàra` left out (no source found for its spelling or tones; see content-notes-w2-4-yo.md).
// Review: sentences and dialogues are composed for Bloom and stay 'draft' until a Yorùbá speaker reads them.

import type { Dialogue, LangItem, LangSentence, TrackWeek } from '../types.js'

const T = 'yoruba'

export const items: LangItem[] = [
  // Day 1: I want…
  { id: 'yo-mo-fe', text: 'Mo fẹ́', gloss: 'I want', pos: 'phrase', sayItLike: 'moh FEH', note: 'Mo fẹ́ + a thing is "I want it"; Mo fẹ́ + a verb is "I want to": Mo fẹ́ jẹ.', review: 'draft' },
  { id: 'yo-mi-o-fe', text: 'Mi ò fẹ́', gloss: "I don't want", pos: 'phrase', sayItLike: 'mee oh FEH', accept: ['N kò fẹ́'], note: 'Mi ò before a verb means "I don\'t". You will also see it written N kò fẹ́.', review: 'draft' },
  { id: 'yo-ounje', text: 'oúnjẹ', gloss: 'food', pos: 'noun', sayItLike: 'oh-OON-jeh', review: 'source-checked' },
  { id: 'yo-omi', text: 'omi', gloss: 'water', pos: 'noun', sayItLike: 'oh-mee', review: 'source-checked' },
  { id: 'yo-iresi', text: 'ìrẹsì', gloss: 'rice', pos: 'noun', sayItLike: 'ee-reh-see', review: 'source-checked' },
  { id: 'yo-ewa-beans', text: 'ẹ̀wà', gloss: 'beans', pos: 'noun', sayItLike: 'eh-wah', note: 'Two low tones. Ẹ̀wá with a high end is "ten" from last week.', review: 'source-checked' },
  { id: 'yo-eran', text: 'ẹran', gloss: 'meat', pos: 'noun', sayItLike: 'eh-rahn', review: 'source-checked' },
  { id: 'yo-eja', text: 'ẹja', gloss: 'fish', pos: 'noun', sayItLike: 'eh-jah', review: 'source-checked' },

  // Day 2: eat and drink
  { id: 'yo-je-eat', text: 'jẹ', gloss: 'to eat', pos: 'verb', sayItLike: 'jeh', note: 'Mid tone. Jẹ́ with a high mark is "to be" from last week.', review: 'source-checked' },
  { id: 'yo-mu-drink', text: 'mu', gloss: 'to drink', pos: 'verb', sayItLike: 'moo', review: 'source-checked' },
  { id: 'yo-ati', text: 'àti', gloss: 'and', pos: 'particle', sayItLike: 'ah-tee', note: 'Joins two things: búrẹ́dì àti ẹyin, bread and egg.', review: 'source-checked' },
  { id: 'yo-adiye', text: 'adìyẹ', gloss: 'chicken', pos: 'noun', sayItLike: 'ah-dee-yeh', accept: ['adìẹ'], review: 'source-checked' },
  { id: 'yo-eyin-egg', text: 'ẹyin', gloss: 'egg', pos: 'noun', sayItLike: 'eh-yin', note: 'No tone marks. Ẹ̀yin with a low mark is the respectful "you" from Week 1.', review: 'source-checked' },
  { id: 'yo-buredi', text: 'búrẹ́dì', gloss: 'bread', pos: 'noun', sayItLike: 'BOO-REH-dee', review: 'source-checked' },
  { id: 'yo-isu', text: 'iṣu', gloss: 'yam', pos: 'noun', sayItLike: 'ee-shoo', review: 'source-checked' },
  { id: 'yo-iyan', text: 'iyán', gloss: 'pounded yam', pos: 'noun', sayItLike: 'ee-YAHN', note: 'Yam boiled and pounded smooth, eaten with ọbẹ̀.', review: 'source-checked' },
  { id: 'yo-obe', text: 'ọbẹ̀', gloss: 'soup, stew', pos: 'noun', sayItLike: 'aw-beh', review: 'source-checked' },

  // Day 3: how much is it?
  { id: 'yo-elo-ni', text: 'Èló ni?', gloss: 'how much is it?', pos: 'question', sayItLike: 'ay-LOH nee', note: 'Add the thing after ni to ask its price: Èló ni aṣọ yìí?', review: 'draft' },
  { id: 'yo-owo', text: 'owó', gloss: 'money', pos: 'noun', sayItLike: 'oh-WOH', review: 'source-checked' },
  { id: 'yo-naira', text: 'náírà', gloss: 'naira', pos: 'noun', sayItLike: 'NAH-EE-rah', review: 'source-checked' },
  { id: 'yo-egberun', text: 'ẹgbẹ̀rún', gloss: 'a thousand', pos: 'number', sayItLike: 'eh-gbeh-ROON', note: 'Prices: ẹgbẹ̀rún méjì náírà is two thousand naira. In Lagos many people also say prices in English.', review: 'source-checked' },
  { id: 'yo-oja', text: 'ọjà', gloss: 'market', pos: 'noun', sayItLike: 'aw-jah', note: 'Also the goods on sale there.', review: 'source-checked' },
  { id: 'yo-sobu', text: 'ṣọ́ọ̀bù', gloss: 'shop', pos: 'noun', sayItLike: 'SHAW-aw-boo', review: 'source-checked' },
  { id: 'yo-ra-buy', text: 'rà', gloss: 'to buy', pos: 'verb', sayItLike: 'rah', note: 'In fast speech the vowels run together: rà aṣọ often sounds like ràṣọ, and rà ẹja like rẹja. We still write both words.', review: 'source-checked' },
  { id: 'yo-ta-sell', text: 'tà', gloss: 'to sell', pos: 'verb', sayItLike: 'tah', review: 'source-checked' },
  { id: 'yo-aso', text: 'aṣọ', gloss: 'cloth, fabric', pos: 'noun', sayItLike: 'ah-shaw', note: 'Also clothes in general.', review: 'source-checked' },

  // Day 4: a little less, please
  { id: 'yo-o-won-ju', text: 'Ó wọ́n jù', gloss: "it's too expensive", pos: 'phrase', literal: 'it is dear exceeds', sayItLike: 'OH WAWN joo', note: 'Qualities are verbs in Yorùbá: wọ́n is "to be expensive", and jù adds "too".', review: 'draft' },
  { id: 'yo-e-din-in-ku', text: 'Ẹ dín in kù', gloss: 'bring the price down (to an elder)', pos: 'phrase', literal: 'you (respectful) reduce it remain', sayItLike: 'eh DEEN in koo', register: 'respectful', note: 'Bargaining is normal at the market. Ask with a smile, and add Ẹ jọ̀ọ́.', review: 'draft' },
  { id: 'yo-die', text: 'díẹ̀', gloss: 'a little', pos: 'adverb', sayItLike: 'DEE-eh', review: 'source-checked' },
  { id: 'yo-pupo', text: 'púpọ̀', gloss: 'much, many', pos: 'adverb', sayItLike: 'KPOO-kpaw', note: 'P in Yorùbá is said "kp", lips and back of the tongue together.', review: 'source-checked' },
  { id: 'yo-e-fun-mi-ni', text: 'Ẹ fún mi ní', gloss: 'give me (to an elder)', pos: 'phrase', sayItLike: 'eh FOON mee NEE', register: 'respectful', example: { text: 'Ẹ fún mi ní omi.', gloss: 'Give me some water, please.' }, note: 'Put the thing you want at the end. To a friend, drop the Ẹ.', review: 'draft' },
  { id: 'yo-gba', text: 'gbà', gloss: 'to take, accept', pos: 'verb', sayItLike: 'gbah', note: 'Gb is one sound: say g and b at the same time.', review: 'source-checked' },
  { id: 'yo-mo-maa-ra-a', text: 'Mo máa rà á', gloss: "I'll buy it", pos: 'phrase', literal: 'I will buy it', sayItLike: 'moh MAH-ah rah AH', note: 'Máa before a verb means "will". The final á is "it", copying the verb\'s vowel.', review: 'draft' },
  { id: 'yo-ogede', text: 'ọ̀gẹ̀dẹ̀', gloss: 'plantain, banana', pos: 'noun', sayItLike: 'aw-geh-deh', note: 'Three low tones.', review: 'source-checked' },

  // Day 5: it's tasty
  { id: 'yo-o-dun', text: 'Ó dùn', gloss: "it's tasty", pos: 'phrase', literal: 'it is sweet', sayItLike: 'OH doon', note: 'Dùn is "to be tasty" or "to be sweet": Ọbẹ̀ yìí dùn.', review: 'draft' },
  { id: 'yo-ata', text: 'ata', gloss: 'pepper', pos: 'noun', sayItLike: 'ah-tah', review: 'source-checked' },
  { id: 'yo-iyo', text: 'iyọ̀', gloss: 'salt', pos: 'noun', sayItLike: 'ee-yaw', review: 'source-checked' },
  { id: 'yo-epo', text: 'epo', gloss: 'palm oil, oil', pos: 'noun', sayItLike: 'ay-kpoh', review: 'source-checked' },
  { id: 'yo-tomati', text: 'tòmátì', gloss: 'tomato', pos: 'noun', sayItLike: 'toh-MAH-tee', review: 'source-checked' },
  { id: 'yo-alubosa', text: 'àlùbọ́sà', gloss: 'onion', pos: 'noun', sayItLike: 'ah-loo-BAW-sah', review: 'source-checked' },
  { id: 'yo-osan', text: 'ọsàn', gloss: 'orange', pos: 'noun', sayItLike: 'aw-sahn', review: 'source-checked' },
  { id: 'yo-gari', text: 'gàrí', gloss: 'garri', pos: 'noun', sayItLike: 'gah-REE', accept: ['gààrí'], note: 'Toasted cassava grains, soaked in cold water or made into ẹ̀bà. Also written gààrí.', review: 'source-checked' },
  { id: 'yo-amala', text: 'àmàlà', gloss: 'amala (yam-flour meal)', pos: 'noun', sayItLike: 'ah-mah-lah', note: 'A soft brown swallow made from yam flour, an Ibadan favourite with ewédú and gbẹ̀gìrì soups.', review: 'source-checked' },
]

export const sentences: LangSentence[] = [
  // Day 1
  { id: 'yo-s-mo-fe-omi', tokens: ['Mo', 'fẹ́', 'omi.'], gloss: 'I want water.', glossTokens: ['I', 'want', 'water.'], itemIds: ['yo-mo-fe', 'yo-omi'], review: 'draft' },
  { id: 'yo-s-mi-o-fe-eran', tokens: ['Mi', 'ò', 'fẹ́', 'ẹran.'], gloss: "I don't want meat.", glossTokens: ['I', "don't", 'want', 'meat.'], itemIds: ['yo-mi-o-fe', 'yo-eran'], review: 'draft' },
  { id: 'yo-s-se-o-fe-ounje', tokens: ['Ṣé', 'o', 'fẹ́', 'oúnjẹ?'], gloss: 'Do you want food?', glossTokens: ['Do', 'you', 'want', 'food?'], itemIds: ['yo-o-you', 'yo-ounje'], review: 'draft' },
  { id: 'yo-s-e-joo-mo-fe-eja', tokens: ['Ẹ', 'jọ̀ọ́,', 'mo', 'fẹ́', 'ẹja.'], gloss: 'Please, I want fish.', glossTokens: ['Please,', 'I', 'want', 'fish.'], itemIds: ['yo-e-joo', 'yo-mo-fe', 'yo-eja'], review: 'draft' },
  { id: 'yo-s-rara-mi-o-fe-ewa', tokens: ['Rárá,', 'mi', 'ò', 'fẹ́', 'ẹ̀wà.'], gloss: "No, I don't want beans.", glossTokens: ['No,', 'I', "don't", 'want', 'beans.'], itemIds: ['yo-rara', 'yo-mi-o-fe', 'yo-ewa-beans'], review: 'draft' },
  // Day 2
  { id: 'yo-s-mo-fe-je-iyan', tokens: ['Mo', 'fẹ́', 'jẹ', 'iyán.'], gloss: 'I want to eat pounded yam.', glossTokens: ['I', 'want', 'to', 'eat', 'pounded', 'yam.'], itemIds: ['yo-mo-fe', 'yo-je-eat', 'yo-iyan'], review: 'draft' },
  { id: 'yo-s-mo-fe-mu-omi', tokens: ['Mo', 'fẹ́', 'mu', 'omi.'], gloss: 'I want to drink water.', glossTokens: ['I', 'want', 'to', 'drink', 'water.'], itemIds: ['yo-mo-fe', 'yo-mu-drink', 'yo-omi'], review: 'draft' },
  { id: 'yo-s-buredi-ati-eyin', tokens: ['Mo', 'fẹ́', 'búrẹ́dì', 'àti', 'ẹyin.'], gloss: 'I want bread and egg.', glossTokens: ['I', 'want', 'bread', 'and', 'egg.'], itemIds: ['yo-mo-fe', 'yo-buredi', 'yo-ati', 'yo-eyin-egg'], review: 'draft' },
  { id: 'yo-s-iresi-ati-ewa', tokens: ['Ṣé', 'ẹ', 'fẹ́', 'ìrẹsì', 'àti', 'ẹ̀wà?'], gloss: 'Do you want rice and beans?', glossTokens: ['Do', 'you', 'want', 'rice', 'and', 'beans?'], itemIds: ['yo-e-you', 'yo-iresi', 'yo-ati', 'yo-ewa-beans'], review: 'draft' },
  { id: 'yo-s-omo-mi-fe-je-adiye', tokens: ['Ọmọ', 'mi', 'fẹ́', 'jẹ', 'adìyẹ.'], gloss: 'My child wants to eat chicken.', glossTokens: ['My', 'child', 'wants', 'to', 'eat', 'chicken.'], itemIds: ['yo-omo', 'yo-mi', 'yo-je-eat', 'yo-adiye'], review: 'draft' },
  // Day 3
  { id: 'yo-s-elo-ni-aso-yii', tokens: ['Èló', 'ni', 'aṣọ', 'yìí?'], gloss: 'How much is this cloth?', glossTokens: ['How', 'much', 'is', 'this', 'cloth?'], itemIds: ['yo-elo-ni', 'yo-aso'], review: 'draft' },
  { id: 'yo-s-egberun-meta-naira', tokens: ['Ẹgbẹ̀rún', 'mẹ́ta', 'náírà', 'ni.'], gloss: "It's three thousand naira.", glossTokens: ["It's", 'three', 'thousand', 'naira.'], itemIds: ['yo-egberun', 'yo-meta', 'yo-naira'], review: 'draft' },
  { id: 'yo-s-mo-fe-ra-aso', tokens: ['Mo', 'fẹ́', 'rà', 'aṣọ.'], gloss: 'I want to buy cloth.', glossTokens: ['I', 'want', 'to', 'buy', 'cloth.'], itemIds: ['yo-mo-fe', 'yo-ra-buy', 'yo-aso'], review: 'draft' },
  { id: 'yo-s-mi-o-ni-owo', tokens: ['Mi', 'ò', 'ní', 'owó.'], gloss: "I don't have money.", glossTokens: ['I', "don't", 'have', 'money.'], itemIds: ['yo-ni-have', 'yo-owo'], review: 'draft' },
  { id: 'yo-s-sobu-mi-ni-yii', tokens: ['Ṣọ́ọ̀bù', 'mi', 'ni', 'yìí.'], gloss: 'This is my shop.', glossTokens: ['This', 'is', 'my', 'shop.'], itemIds: ['yo-sobu', 'yo-mi'], review: 'draft' },
  // Day 4
  { id: 'yo-s-o-won-ju-mama', tokens: ['Ó', 'wọ́n', 'jù,', 'Màmá.'], gloss: "It's too expensive, Mama.", glossTokens: ["It's", 'too', 'expensive,', 'Mama.'], itemIds: ['yo-o-won-ju', 'yo-mama'], review: 'draft' },
  { id: 'yo-s-e-joo-e-din-in-ku-die', tokens: ['Ẹ', 'jọ̀ọ́,', 'ẹ', 'dín', 'in', 'kù', 'díẹ̀.'], gloss: 'Please, bring it down a little.', glossTokens: ['Please,', 'bring', 'it', 'down', 'a', 'little.'], itemIds: ['yo-e-joo', 'yo-e-din-in-ku', 'yo-die'], review: 'draft' },
  { id: 'yo-s-e-gba-egberun-meji', tokens: ['Ẹ', 'gbà', 'ẹgbẹ̀rún', 'méjì.'], gloss: 'Take two thousand.', glossTokens: ['Take', 'two', 'thousand.'], itemIds: ['yo-e-you', 'yo-gba', 'yo-egberun', 'yo-meji'], review: 'draft' },
  { id: 'yo-s-o-daa-mo-maa-ra-a', tokens: ['Ó', 'dáa,', 'mo', 'máa', 'rà', 'á.'], gloss: "Okay, I'll buy it.", glossTokens: ['Okay,', "I'll", 'buy', 'it.'], itemIds: ['yo-o-daa', 'yo-mo-maa-ra-a'], review: 'draft' },
  { id: 'yo-s-e-fun-mi-ni-ogede-meji', tokens: ['Ẹ', 'fún', 'mi', 'ní', 'ọ̀gẹ̀dẹ̀', 'méjì.'], gloss: 'Give me two plantains, please.', glossTokens: ['Give', 'me', 'two', 'plantains,', 'please.'], itemIds: ['yo-e-fun-mi-ni', 'yo-ogede', 'yo-meji'], review: 'draft' },
  // Day 5
  { id: 'yo-s-o-dun-mama-e-se', tokens: ['Ó', 'dùn,', 'Màmá.', 'Ẹ', 'ṣé.'], gloss: "It's tasty, Mama. Thank you.", glossTokens: ["It's", 'tasty,', 'Mama.', 'Thank', 'you.'], itemIds: ['yo-o-dun', 'yo-mama', 'yo-e-se'], review: 'draft' },
  { id: 'yo-s-mo-fe-amala-ati-obe', tokens: ['Mo', 'fẹ́', 'àmàlà', 'àti', 'ọbẹ̀.'], gloss: 'I want amala and stew.', glossTokens: ['I', 'want', 'amala', 'and', 'stew.'], itemIds: ['yo-mo-fe', 'yo-amala', 'yo-ati', 'yo-obe'], review: 'draft' },
  { id: 'yo-s-e-fun-mi-ni-iyo-die', tokens: ['Ẹ', 'fún', 'mi', 'ní', 'iyọ̀', 'díẹ̀.'], gloss: 'Give me a little salt, please.', glossTokens: ['Give', 'me', 'a', 'little', 'salt,', 'please.'], itemIds: ['yo-e-fun-mi-ni', 'yo-iyo', 'yo-die'], review: 'draft' },
  { id: 'yo-s-mi-o-fe-ata-pupo', tokens: ['Mi', 'ò', 'fẹ́', 'ata', 'púpọ̀.'], gloss: "I don't want much pepper.", glossTokens: ['I', "don't", 'want', 'much', 'pepper.'], itemIds: ['yo-mi-o-fe', 'yo-ata', 'yo-pupo'], review: 'draft' },
  { id: 'yo-s-se-o-dun', tokens: ['Ṣé', 'ó', 'dùn?'], gloss: 'Is it tasty?', glossTokens: ['Is', 'it', 'tasty?'], itemIds: ['yo-o-dun'], review: 'draft' },
  // Day 7
  { id: 'yo-s-e-se-mama-mo-fe-ra-aso', tokens: ['Ẹ', 'ṣé,', 'Màmá.', 'Mo', 'fẹ́', 'rà', 'aṣọ.'], gloss: 'Thank you, Mama. I want to buy cloth.', glossTokens: ['Thank', 'you,', 'Mama.', 'I', 'want', 'to', 'buy', 'cloth.'], itemIds: ['yo-e-se', 'yo-mama', 'yo-mo-fe', 'yo-ra-buy', 'yo-aso'], review: 'draft' },
  { id: 'yo-s-aso-yii-nko', tokens: ['Aṣọ', 'yìí', 'ńkọ́?'], gloss: 'What about this cloth?', glossTokens: ['What', 'about', 'this', 'cloth?'], itemIds: ['yo-aso'], review: 'draft' },
  { id: 'yo-s-o-daa-egberun-meji-naira', tokens: ['Ó', 'dáa,', 'ẹgbẹ̀rún', 'méjì', 'náírà.'], gloss: 'All right, two thousand naira.', glossTokens: ['All', 'right,', 'two', 'thousand', 'naira.'], itemIds: ['yo-o-daa', 'yo-egberun', 'yo-meji', 'yo-naira'], review: 'draft' },
  { id: 'yo-s-o-daa-mo-ni-owo', tokens: ['Ó', 'dáa.', 'Mo', 'ní', 'owó.'], gloss: 'Okay. I have money.', glossTokens: ['Okay.', 'I', 'have', 'money.'], itemIds: ['yo-o-daa', 'yo-mo-i', 'yo-ni-have', 'yo-owo'], review: 'draft' },
]

export const dialogues: Dialogue[] = [
  {
    id: 'yo-d-lunch-at-the-stall',
    scene: 'At lunchtime Mama Tola unwraps her food at the fabric stall and offers you some.',
    lines: [
      { speaker: 'tola', textId: 'yo-s-se-o-fe-ounje' },
      { speaker: 'learner', textId: 'yo-s-mo-fe-amala-ati-obe', distractorIds: ['yo-s-mi-o-ni-owo', 'yo-s-egberun-meta-naira'] },
      { speaker: 'tola', textId: 'yo-o-daa' },
      { speaker: 'learner', textId: 'yo-s-mi-o-fe-ata-pupo', distractorIds: ['yo-s-o-won-ju-mama', 'yo-s-o-daa-mo-maa-ra-a'] },
      { speaker: 'tola', textId: 'yo-s-se-o-dun' },
      { speaker: 'learner', textId: 'yo-s-o-dun-mama-e-se', distractorIds: ['yo-s-o-won-ju-mama', 'yo-s-e-joo-e-din-in-ku-die'] },
    ],
    review: 'draft',
  },
  {
    id: 'yo-d-buying-fabric',
    scene: 'You stop at Mama Tola’s fabric stall in Ibadan to buy cloth for a family wedding.',
    lines: [
      { speaker: 'tola', textId: 'yo-e-kaabo' },
      { speaker: 'learner', textId: 'yo-s-e-se-mama-mo-fe-ra-aso', distractorIds: ['yo-s-mo-fe-mu-omi', 'yo-s-mi-o-fe-eran'] },
      { speaker: 'tola', textId: 'yo-s-aso-yii-nko' },
      { speaker: 'learner', textId: 'yo-s-elo-ni-aso-yii', distractorIds: ['yo-ta-ni-yii', 'yo-s-mi-o-ni-owo'] },
      { speaker: 'tola', textId: 'yo-s-egberun-meta-naira' },
      { speaker: 'learner', textId: 'yo-s-e-joo-e-din-in-ku-die', distractorIds: ['yo-s-o-dun-mama-e-se', 'yo-s-mo-fe-je-iyan'] },
      { speaker: 'tola', textId: 'yo-s-o-daa-egberun-meji-naira' },
      { speaker: 'learner', textId: 'yo-s-o-daa-mo-maa-ra-a', distractorIds: ['yo-s-o-won-ju-mama', 'yo-s-rara-mi-o-fe-ewa'] },
      { speaker: 'tola', textId: 'yo-o-se' },
      { speaker: 'learner', textId: 'yo-s-o-dabo-mama', distractorIds: ['yo-s-e-kaaaro-mama', 'yo-s-ko-tope-tunde'] },
    ],
    review: 'draft',
  },
  {
    id: 'yo-d-lunch-with-tunde',
    scene: 'Tunde takes you to a food seller at Bodija market for lunch.',
    lines: [
      { speaker: 'tunde', textId: 'yo-s-se-o-fe-ounje' },
      { speaker: 'learner', textId: 'yo-s-mo-fe-je-iyan', distractorIds: ['yo-s-mi-o-ni-owo', 'yo-s-e-fun-mi-ni-ogede-meji'] },
      { speaker: 'tunde', textId: 'yo-s-mo-fe-amala-ati-obe' },
      { speaker: 'learner', textId: 'yo-s-mo-fe-mu-omi', distractorIds: ['yo-s-omo-mi-fe-je-adiye', 'yo-s-egberun-meta-naira'] },
      { speaker: 'tunde', textId: 'yo-s-mi-o-ni-owo' },
      { speaker: 'learner', textId: 'yo-s-o-daa-mo-ni-owo', distractorIds: ['yo-s-o-won-ju-mama', 'yo-s-sobu-mi-ni-yii'] },
      { speaker: 'tunde', textId: 'yo-o-se' },
    ],
    review: 'draft',
  },
]

export const week: TrackWeek = {
  number: 3,
  title: 'Food and the market',
  outcome: 'By the end of this week you can ask for food and drink, ask the price and buy politely at the market.',
  canSay: [
    { text: 'Mo fẹ́ omi', gloss: 'I want water' },
    { text: 'Mi ò fẹ́ ẹran', gloss: "I don't want meat" },
    { text: 'Mo fẹ́ jẹ iyán', gloss: 'I want to eat pounded yam' },
    { text: 'Èló ni aṣọ yìí?', gloss: 'how much is this cloth?' },
    { text: 'Ó wọ́n jù', gloss: "it's too expensive" },
    { text: 'Ẹ jọ̀ọ́, ẹ dín in kù díẹ̀', gloss: 'please, bring it down a little' },
    { text: 'Mo máa rà á', gloss: "I'll buy it" },
    { text: 'Ó dùn', gloss: "it's tasty" },
  ],
  status: 'ready',
  days: [
    {
      id: `${T}-w3-d1`, day: 1, title: 'Water, rice and fish', outcome: 'Say what food and drink you want, and what you don’t.', minutes: 12, kind: 'learn',
      newItemIds: ['yo-mo-fe', 'yo-mi-o-fe', 'yo-ounje', 'yo-omi', 'yo-iresi', 'yo-ewa-beans', 'yo-eran', 'yo-eja'],
      sentenceIds: ['yo-s-mo-fe-omi', 'yo-s-mi-o-fe-eran', 'yo-s-se-o-fe-ounje', 'yo-s-e-joo-mo-fe-eja', 'yo-s-rara-mi-o-fe-ewa'],
      dialogueIds: [],
    },
    {
      id: `${T}-w3-d2`, day: 2, title: 'Pounded yam and stew', outcome: 'Say what you want to eat and drink, and put two foods together with "and".', minutes: 13, kind: 'learn',
      newItemIds: ['yo-je-eat', 'yo-mu-drink', 'yo-ati', 'yo-adiye', 'yo-eyin-egg', 'yo-buredi', 'yo-isu', 'yo-iyan', 'yo-obe'],
      sentenceIds: ['yo-s-mo-fe-je-iyan', 'yo-s-mo-fe-mu-omi', 'yo-s-buredi-ati-eyin', 'yo-s-iresi-ati-ewa', 'yo-s-omo-mi-fe-je-adiye'],
      dialogueIds: [],
    },
    {
      id: `${T}-w3-d3`, day: 3, title: 'How much is it?', outcome: 'Ask the price of something and understand a price in thousands of naira.', minutes: 13, kind: 'learn',
      newItemIds: ['yo-elo-ni', 'yo-owo', 'yo-naira', 'yo-egberun', 'yo-oja', 'yo-sobu', 'yo-ra-buy', 'yo-ta-sell', 'yo-aso'],
      sentenceIds: ['yo-s-elo-ni-aso-yii', 'yo-s-egberun-meta-naira', 'yo-s-mo-fe-ra-aso', 'yo-s-mi-o-ni-owo', 'yo-s-sobu-mi-ni-yii'],
      dialogueIds: [],
    },
    {
      id: `${T}-w3-d4`, day: 4, title: 'A little less, please', outcome: 'Say a price is too high, ask kindly for a better one and agree to buy.', minutes: 13, kind: 'learn',
      newItemIds: ['yo-o-won-ju', 'yo-e-din-in-ku', 'yo-die', 'yo-pupo', 'yo-e-fun-mi-ni', 'yo-gba', 'yo-mo-maa-ra-a', 'yo-ogede'],
      sentenceIds: ['yo-s-o-won-ju-mama', 'yo-s-e-joo-e-din-in-ku-die', 'yo-s-e-gba-egberun-meji', 'yo-s-o-daa-mo-maa-ra-a', 'yo-s-e-fun-mi-ni-ogede-meji'],
      dialogueIds: [],
    },
    {
      id: `${T}-w3-d5`, day: 5, title: 'It’s tasty, Mama', outcome: 'Name what goes into a stew, say food is tasty and thank the cook.', minutes: 14, kind: 'learn',
      newItemIds: ['yo-o-dun', 'yo-ata', 'yo-iyo', 'yo-epo', 'yo-tomati', 'yo-alubosa', 'yo-osan', 'yo-gari', 'yo-amala'],
      sentenceIds: ['yo-s-o-dun-mama-e-se', 'yo-s-mo-fe-amala-ati-obe', 'yo-s-e-fun-mi-ni-iyo-die', 'yo-s-mi-o-fe-ata-pupo', 'yo-s-se-o-dun'],
      dialogueIds: ['yo-d-lunch-at-the-stall'],
    },
    {
      id: `${T}-w3-d6`, day: 6, title: 'Review: food words and running vowels', outcome: 'Spell the week’s food words with their marks, tell ẹ̀wà from ẹ̀wá and ẹyin from ẹ̀yin, and hear rà aṣọ run together as ràṣọ.', minutes: 12, kind: 'review',
      newItemIds: [],
      sentenceIds: ['yo-s-iresi-ati-ewa', 'yo-s-buredi-ati-eyin', 'yo-s-mo-fe-ra-aso', 'yo-s-elo-ni-aso-yii', 'yo-s-o-won-ju-mama', 'yo-s-e-joo-e-din-in-ku-die', 'yo-s-mi-o-fe-ata-pupo', 'yo-s-mo-fe-je-iyan', 'yo-s-e-fun-mi-ni-iyo-die'],
      dialogueIds: [],
    },
    {
      id: `${T}-w3-d7`, day: 7, title: 'Conversation: buying fabric from Mama Tola', outcome: 'Buy fabric from Mama Tola and agree a fair price, then order lunch with Tunde.', minutes: 15, kind: 'conversation',
      newItemIds: [],
      sentenceIds: ['yo-s-e-se-mama-mo-fe-ra-aso', 'yo-s-aso-yii-nko', 'yo-s-o-daa-egberun-meji-naira', 'yo-s-o-daa-mo-ni-owo'],
      dialogueIds: ['yo-d-buying-fabric', 'yo-d-lunch-with-tunde'],
    },
  ],
}
