// Igbo Week 4: Getting around. Standard Igbo (Igbo Izugbe), Ọnwụ orthography, tones not written.
// Kept in the ordinary week shape for now; the unit checkpoint becomes Day 7 when that day kind exists (FRAMEWORK §5).
// Sources:
//   research/bloom-curriculum-2026-11-26/SCOPE-ig.md (Week 4 outcomes, grammar and vocabulary)
//   https://elias.unix.fas.harvard.edu/languages/igbo/beginning/21/giving-and-asking-directions (read 2026-11-26:
//     Aka nri, aka ekpe, ebe a, nso, Gaa ihu; "Kedu ebe i na-aga?")
//   https://elias.unix.fas.harvard.edu/languages/igbo/beginning/11/days-weeks-and-months-year (read 2026-11-26: Ụbọchị,
//     Mọnde, Sọnde, Tusudee, Wenesdee, Tọsdee, Fraidee, Satọdee, Eke, Orie, Afọ, Nkwọ, Echi, Taa, Ụnyahụ, Ụlọ ọgwụ)
//   https://elias.unix.fas.harvard.edu/languages/igbo/beginning/9/telling-time (read 2026-11-26: Elekere before the hour)
//   English Wiktionary Igbo entries (read 2026-11-26): ụlọ, gaa, bịa
//   Igbo API dictionary data (tools/data/ig.json, Onitsha-based, cross-check only): ebee, ụlọ akwụkwọ, ụka, aka ekpe
// Review: 'source-checked' only where the exact spelling with dotted letters was seen in one of the sources above with
// the same meaning. Day names are loanwords whose spelling varies (SCOPE-ig "What needs an Igbo speaker", point 5);
// the ELIAS spellings are accepted when typed. Every sentence and dialogue is composed for Bloom and stays 'draft'.

import type { Dialogue, LangItem, LangSentence, TrackWeek } from '../types.js'

const T = 'igbo'

/** A composed sentence: tokens and gloss tiles are the text split on single spaces. */
function s(id: string, text: string, gloss: string, itemIds: string[]): LangSentence {
  return { id, tokens: text.split(' '), gloss, glossTokens: gloss.split(' '), itemIds, review: 'draft' }
}

export const items: LangItem[] = [
  // Day 1: where is it?
  { id: 'ig-ebee', text: 'ebee', gloss: 'where?', pos: 'question', sayItLike: 'eh-BEH-eh', note: 'Ebee ka … dị? asks where a place or thing is: Ebee ka ahịa dị?', review: 'source-checked' },
  { id: 'ig-di-be', text: 'dị', gloss: 'is (somewhere)', pos: 'verb', sayItLike: 'dih', note: 'Use dị for places and things. For people, use nọ.', review: 'draft' },
  { id: 'ig-no', text: 'nọ', gloss: 'is (of a person, somewhere)', pos: 'verb', sayItLike: 'naw', example: { text: "Ada nọ n'ụlọ.", gloss: 'Ada is at home.' }, review: 'draft' },
  { id: 'ig-ulo', text: 'ụlọ', gloss: 'house, home', pos: 'noun', sayItLike: 'oo-LAW', note: 'Na "at" becomes n\' before a vowel: n\'ụlọ "at home", n\'ụka "at church".', review: 'source-checked' },
  { id: 'ig-ulo-akwukwo', text: 'ụlọ akwụkwọ', gloss: 'school', pos: 'noun', literal: 'house of books', sayItLike: 'oo-LAW ah-KWOO-kwaw', review: 'source-checked' },
  { id: 'ig-ulo-ogwu', text: 'ụlọ ọgwụ', gloss: 'hospital', pos: 'noun', literal: 'house of medicine', sayItLike: 'oo-LAW aw-GWOO', review: 'source-checked' },
  { id: 'ig-ulo-aku', text: 'ụlọ akụ', gloss: 'bank', pos: 'noun', literal: 'house of wealth', sayItLike: 'oo-LAW ah-KOO', review: 'draft' },
  { id: 'ig-uka', text: 'ụka', gloss: 'church', pos: 'noun', sayItLike: 'OO-kah', note: 'The building is also called ụlọ ụka.', review: 'source-checked' },

  // Day 2: directions
  { id: 'ig-ebe-a', text: 'ebe a', gloss: 'here', pos: 'adverb', literal: 'this place', sayItLike: 'eh-beh AH', review: 'source-checked' },
  { id: 'ig-ebe-ahu', text: 'ebe ahụ', gloss: 'there', pos: 'adverb', literal: 'that place', sayItLike: 'eh-beh ah-HOO', review: 'draft' },
  { id: 'ig-aka-nri', text: 'aka nri', gloss: 'right (side)', pos: 'noun', literal: 'the eating hand', sayItLike: 'ah-kah n-REE', note: 'Literally the hand you eat with. Give and take things with it, too: using the left is rude.', review: 'source-checked' },
  { id: 'ig-aka-ekpe', text: 'aka ekpe', gloss: 'left (side)', pos: 'noun', literal: 'left hand', sayItLike: 'ah-kah EH-kpeh', review: 'source-checked' },
  { id: 'ig-n-ihu', text: "n'ihu", gloss: 'straight ahead', pos: 'adverb', literal: 'at the face', sayItLike: 'nee-HOO', example: { text: "Gaa n'ihu.", gloss: 'Go straight on.' }, review: 'draft' },
  { id: 'ig-nso', text: 'nso', gloss: 'near', pos: 'adverb', sayItLike: 'n-SOH', review: 'source-checked' },
  { id: 'ig-anya', text: 'anya', gloss: 'far', pos: 'adverb', sayItLike: 'AH-nyah', note: 'The same word means "eye". Ọ dị anya: "it\'s far".', review: 'draft' },
  { id: 'ig-gaa', text: 'gaa', gloss: 'go', pos: 'verb', sayItLike: 'GAH-ah', review: 'source-checked' },

  // Day 3: come at four o'clock
  { id: 'ig-bia', text: 'bịa', gloss: 'come', pos: 'verb', sayItLike: 'BIH-ah', review: 'source-checked' },
  { id: 'ig-elekere', text: 'elekere', gloss: "o'clock", pos: 'noun', literal: 'clock', sayItLike: 'eh-leh-KEH-reh', note: 'Elekere comes before the number: elekere anọ, "four o\'clock".', review: 'source-checked' },
  { id: 'ig-odu-ugboala', text: 'ọdụ ụgbọala', accept: ['ọdụ ụgbọ ala'], gloss: 'motor park', pos: 'noun', literal: 'station of vehicles', sayItLike: 'aw-DOO oo-gbaw-AH-lah', review: 'draft' },
  { id: 'ig-ugboala', text: 'ụgbọala', accept: ['ụgbọ ala'], gloss: 'car, vehicle', pos: 'noun', literal: 'land vessel', sayItLike: 'oo-gbaw-AH-lah', review: 'draft' },
  { id: 'ig-taa', text: 'taa', gloss: 'today', pos: 'adverb', sayItLike: 'TAH-ah', review: 'source-checked' },

  // Day 4: the days of the week and the market week
  { id: 'ig-ubochi', text: 'ụbọchị', gloss: 'day', pos: 'noun', sayItLike: 'oo-BAW-chih', review: 'source-checked' },
  { id: 'ig-monde', text: 'Mọnde', gloss: 'Monday', pos: 'noun', sayItLike: 'MAWN-deh', review: 'source-checked' },
  { id: 'ig-tuzde', text: 'Tuzde', accept: ['Tusudee'], gloss: 'Tuesday', pos: 'noun', sayItLike: 'TOOZ-deh', review: 'draft' },
  { id: 'ig-wenezde', text: 'Wenezde', accept: ['Wenesdee'], gloss: 'Wednesday', pos: 'noun', sayItLike: 'WEH-nehz-deh', review: 'draft' },
  { id: 'ig-tozde', text: 'Tọzde', accept: ['Tọsdee'], gloss: 'Thursday', pos: 'noun', sayItLike: 'TAWZ-deh', review: 'draft' },
  { id: 'ig-fraide', text: 'Fraịde', accept: ['Fraidee'], gloss: 'Friday', pos: 'noun', sayItLike: 'FRAH-ih-deh', review: 'draft' },
  { id: 'ig-satode', text: 'Satọde', accept: ['Satọdee'], gloss: 'Saturday', pos: 'noun', sayItLike: 'SAH-taw-deh', review: 'draft' },
  { id: 'ig-sonde', text: 'Sọnde', gloss: 'Sunday', pos: 'noun', sayItLike: 'SAWN-deh', review: 'source-checked' },
  { id: 'ig-eke-orie-afo-nkwo', text: 'Eke, Orie, Afọ, Nkwọ', gloss: 'the four market days', pos: 'noun', sayItLike: 'EH-keh, OH-ree-eh, AH-faw, n-KWAW', note: 'The Igbo market week has four days, and many markets are named after theirs, like Nkwọ Nnewi or Eke Awka.', review: 'source-checked' },

  // Day 5: today and tomorrow
  { id: 'ig-echi', text: 'echi', gloss: 'tomorrow', pos: 'adverb', sayItLike: 'EH-chee', review: 'source-checked' },
  { id: 'ig-unyaahu', text: 'ụnyaahụ', accept: ['ụnyahụ'], gloss: 'yesterday', pos: 'adverb', sayItLike: 'oo-NYAH-ah-hoo', review: 'draft' },
  { id: 'ig-ana-m-aga-ulo', text: 'Ana m aga ụlọ', gloss: "I'm going home", pos: 'phrase', sayItLike: 'ah-NAH m ah-GAH oo-LAW', note: 'Ana m aga is "I am going"; with he or she it is Ọ na-aga. The a- before the verb matches its vowel: Ọ na-eri, "she is eating".', review: 'draft' },
  { id: 'ig-aga-m-aga', text: 'Aga m aga', gloss: 'I will go', pos: 'phrase', sayItLike: 'ah-GAH m ah-GAH', note: 'Ga- marks what will happen: Aga m aga echi "I will go tomorrow", Ọ ga-abịa "he will come".', review: 'draft' },
]

export const sentences: LangSentence[] = [
  // Day 1
  s('ig-s-biko-ebee-ka-ulo-aku-di', 'Biko, ebee ka ụlọ akụ dị?', 'Please, where is the bank?', ['ig-biko', 'ig-ebee', 'ig-ulo-aku', 'ig-di-be']),
  s('ig-s-ebee-ka-chidi-no', 'Ebee ka Chidi nọ?', 'Where is Chidi?', ['ig-ebee', 'ig-chidi', 'ig-no']),
  s('ig-s-ada-no-n-ulo-ogwu', "Ada nọ n'ụlọ ọgwụ.", 'Ada is at the hospital.', ['ig-ada', 'ig-no', 'ig-ulo-ogwu']),
  s('ig-s-nne-m-no-n-uka', "Nne m nọ n'ụka.", 'My mother is at church.', ['ig-nne-m', 'ig-no', 'ig-uka']),
  s('ig-s-nna-m-no-n-ulo', "Nna m nọ n'ụlọ.", 'My father is at home.', ['ig-nna-m', 'ig-no', 'ig-ulo']),
  // Day 2
  s('ig-s-o-di-ebe-a', 'Ọ dị ebe a.', "It's here.", ['ig-di-be', 'ig-ebe-a']),
  s('ig-s-ulo-aku-di-ebe-ahu', 'Ụlọ akụ dị ebe ahụ.', 'The bank is over there.', ['ig-ulo-aku', 'ig-di-be', 'ig-ebe-ahu']),
  s('ig-s-biko-gaa-n-ihu', "Biko, gaa n'ihu.", 'Please go straight on.', ['ig-biko', 'ig-gaa', 'ig-n-ihu']),
  s('ig-s-ulo-akwukwo-di-n-aka-nri', "Ụlọ akwụkwọ dị n'aka nri.", 'The school is on the right.', ['ig-ulo-akwukwo', 'ig-di-be', 'ig-aka-nri']),
  s('ig-s-ulo-ogwu-di-n-aka-ekpe', "Ụlọ ọgwụ dị n'aka ekpe.", 'The hospital is on the left.', ['ig-ulo-ogwu', 'ig-di-be', 'ig-aka-ekpe']),
  s('ig-s-o-di-nso-o-dighi-anya', 'Ọ dị nso. Ọ dịghị anya.', "It's near. It isn't far.", ['ig-di-be', 'ig-nso', 'ig-anya']),
  // Day 3
  s('ig-s-bia-n-elekere-ano', "Bịa n'elekere anọ.", "Come at four o'clock.", ['ig-bia', 'ig-elekere', 'ig-ano']),
  s('ig-s-o-bu-elekere-ise', 'Ọ bụ elekere ise.', "It's five o'clock.", ['ig-bu', 'ig-elekere', 'ig-ise']),
  s('ig-s-ebee-ka-odu-ugboala-di', 'Ebee ka ọdụ ụgbọala dị?', 'Where is the motor park?', ['ig-ebee', 'ig-odu-ugboala', 'ig-di-be']),
  s('ig-s-ugboala-anyi-di-ebe-ahu', 'Ụgbọala anyị dị ebe ahụ.', 'Our car is over there.', ['ig-ugboala', 'ig-anyi', 'ig-di-be', 'ig-ebe-ahu']),
  s('ig-s-bia-n-odu-ugboala-taa', "Bịa n'ọdụ ụgbọala taa.", 'Come to the motor park today.', ['ig-bia', 'ig-odu-ugboala', 'ig-taa']),
  // Day 4
  s('ig-s-taa-bu-monde', 'Taa bụ Mọnde.', 'Today is Monday.', ['ig-taa', 'ig-bu', 'ig-monde']),
  s('ig-s-nne-m-no-n-uka-na-sonde', "Nne m nọ n'ụka na Sọnde.", 'My mother is at church on Sunday.', ['ig-nne-m', 'ig-no', 'ig-uka', 'ig-sonde']),
  s('ig-s-ada-no-n-ulo-ogwu-na-tuzde-na-tozde', "Ada nọ n'ụlọ ọgwụ na Tuzde na Tọzde.", 'Ada is at the hospital on Tuesday and Thursday.', ['ig-ada', 'ig-no', 'ig-ulo-ogwu', 'ig-tuzde', 'ig-tozde']),
  s('ig-s-bia-na-fraide-n-elekere-asato', "Bịa na Fraịde, n'elekere asatọ.", "Come on Friday at eight o'clock.", ['ig-bia', 'ig-fraide', 'ig-elekere', 'ig-asato']),
  s('ig-s-taa-bu-ubochi-eke', 'Taa bụ ụbọchị Eke.', 'Today is Eke day.', ['ig-taa', 'ig-bu', 'ig-ubochi', 'ig-eke-orie-afo-nkwo']),
  s('ig-s-taa-bu-wenezde-mba-o-bu-satode', 'Taa bụ Wenezde? Mba, ọ bụ Satọde.', "Is today Wednesday? No, it's Saturday.", ['ig-taa', 'ig-bu', 'ig-wenezde', 'ig-mba', 'ig-satode']),
  // Day 5
  s('ig-s-ana-m-aga-ahia-taa', 'Ana m aga ahịa taa.', "I'm going to the market today.", ['ig-ana-m-aga-ulo', 'ig-ahia', 'ig-taa']),
  s('ig-s-aga-m-aga-ulo-akwukwo-echi', 'Aga m aga ụlọ akwụkwọ echi.', 'I will go to school tomorrow.', ['ig-aga-m-aga', 'ig-ulo-akwukwo', 'ig-echi']),
  s('ig-s-ada-ga-abia-echi', 'Ada ga-abịa echi.', 'Ada will come tomorrow.', ['ig-ada', 'ig-bia', 'ig-echi']),
  s('ig-s-unyaahu-bu-sonde', 'Ụnyaahụ bụ Sọnde.', 'Yesterday was Sunday.', ['ig-unyaahu', 'ig-bu', 'ig-sonde']),
  s('ig-s-ebee-ka-i-na-aga', 'Ebee ka ị na-aga?', 'Where are you going?', ['ig-ebee']),
  s('ig-s-ahia-di-anya', 'Ahịa dị anya.', 'The market is far.', ['ig-ahia', 'ig-di-be', 'ig-anya']),
  s('ig-s-gaa-n-ihu-o-di-n-aka-nri', "Gaa n'ihu. Ọ dị n'aka nri.", "Go straight on. It's on the right.", ['ig-gaa', 'ig-n-ihu', 'ig-di-be', 'ig-aka-nri']),
  // Day 7 (conversation)
  s('ig-s-biko-ebee-ka-odu-ugboala-di', 'Biko, ebee ka ọdụ ụgbọala dị?', 'Please, where is the motor park?', ['ig-biko', 'ig-ebee', 'ig-odu-ugboala', 'ig-di-be']),
  s('ig-s-gaa-n-ihu-o-di-n-aka-ekpe', "Gaa n'ihu. Ọ dị n'aka ekpe.", "Go straight on. It's on the left.", ['ig-gaa', 'ig-n-ihu', 'ig-di-be', 'ig-aka-ekpe']),
  s('ig-s-o-di-nso', 'Ọ dị nso?', 'Is it near?', ['ig-di-be', 'ig-nso']),
  s('ig-s-ee-o-di-nso', 'Ee, ọ dị nso.', "Yes, it's near.", ['ig-ee', 'ig-di-be', 'ig-nso']),
  s('ig-s-i-ga-abia-echi', 'Ị ga-abịa echi?', 'Will you come tomorrow?', ['ig-bia', 'ig-echi']),
  s('ig-s-ee-aga-m-abia-echi', 'Ee, aga m abịa echi.', "Yes, I'll come tomorrow.", ['ig-ee', 'ig-bia', 'ig-echi']),
  s('ig-s-bia-n-ulo-ahia-m', "Bịa n'ụlọ ahịa m.", 'Come to my shop.', ['ig-bia', 'ig-ulo-ahia', 'ig-m']),
  s('ig-s-n-elekere-ole', "N'elekere ole?", 'At what time?', ['ig-elekere', 'ig-ole']),
  s('ig-s-ana-m-aga-ulo-ka-o-di-echi', 'Ana m aga ụlọ. Ka ọ dị echi!', "I'm going home. See you tomorrow!", ['ig-ana-m-aga-ulo', 'ig-ka-o-di-echi']),
]

export const dialogues: Dialogue[] = [
  {
    id: 'ig-d-off-to-market',
    scene: 'You meet Chidi outside his shop as you set off for Ogbete Market.',
    lines: [
      { speaker: 'chidi', textId: 'ig-s-ebee-ka-i-na-aga' },
      { speaker: 'learner', textId: 'ig-s-ana-m-aga-ahia-taa', distractorIds: ['ig-s-unyaahu-bu-sonde', 'ig-s-o-di-nso-o-dighi-anya'] },
      { speaker: 'chidi', textId: 'ig-s-ahia-di-anya' },
      { speaker: 'learner', textId: 'ig-s-ebee-ka-odu-ugboala-di', distractorIds: ['ig-s-nna-m-no-n-ulo', 'ig-s-taa-bu-monde'] },
      { speaker: 'chidi', textId: 'ig-s-gaa-n-ihu-o-di-n-aka-nri' },
      { speaker: 'learner', textId: 'ig-s-daalu-nke-ukwuu-chidi', distractorIds: ['ig-s-biko-gaa-n-ihu', 'ig-s-ada-no-n-ulo-ogwu'] },
    ],
    review: 'draft',
  },
  {
    id: 'ig-d-way-to-motor-park',
    scene: 'On your way to the motor park you stop at Chidi’s phone shop, because you are not sure of the road.',
    lines: [
      { speaker: 'chidi', textId: 'ig-s-ututu-oma-nnoo' },
      { speaker: 'learner', textId: 'ig-s-ututu-oma-chidi', distractorIds: ['ig-s-ka-chi-foo-nna', 'ig-s-unyaahu-bu-sonde'] },
      { speaker: 'chidi', textId: 'ig-s-ebee-ka-i-na-aga' },
      { speaker: 'learner', textId: 'ig-s-biko-ebee-ka-odu-ugboala-di', distractorIds: ['ig-s-taa-bu-ubochi-eke', 'ig-s-nna-m-no-n-ulo'] },
      { speaker: 'chidi', textId: 'ig-s-gaa-n-ihu-o-di-n-aka-ekpe' },
      { speaker: 'learner', textId: 'ig-s-o-di-nso', distractorIds: ['ig-s-o-bu-elekere-ise', 'ig-s-ahia-di-anya'] },
      { speaker: 'chidi', textId: 'ig-s-ee-o-di-nso' },
      { speaker: 'learner', textId: 'ig-s-daalu-nke-ukwuu-chidi', distractorIds: ['ig-s-ada-ga-abia-echi', 'ig-s-taa-bu-monde'] },
    ],
    review: 'draft',
  },
  {
    id: 'ig-d-time-to-meet',
    scene: 'Chidi has nearly finished fixing your phone and asks you to come back for it.',
    lines: [
      { speaker: 'chidi', textId: 'ig-s-i-ga-abia-echi' },
      { speaker: 'learner', textId: 'ig-s-ee-aga-m-abia-echi', distractorIds: ['ig-s-unyaahu-bu-sonde', 'ig-s-ana-m-aga-ahia-taa'] },
      { speaker: 'chidi', textId: 'ig-s-bia-n-ulo-ahia-m' },
      { speaker: 'learner', textId: 'ig-s-n-elekere-ole', distractorIds: ['ig-s-ebee-ka-chidi-no', 'ig-s-o-di-ebe-a'] },
      { speaker: 'chidi', textId: 'ig-s-bia-n-elekere-ano' },
      { speaker: 'learner', textId: 'ig-o-di-mma', distractorIds: ['ig-s-ahia-di-anya', 'ig-s-taa-bu-monde'] },
      { speaker: 'chidi', textId: 'ig-s-daalu-ije-oma' },
      { speaker: 'learner', textId: 'ig-s-ana-m-aga-ulo-ka-o-di-echi', distractorIds: ['ig-s-ebee-ka-i-na-aga', 'ig-s-ulo-aku-di-ebe-ahu'] },
    ],
    review: 'draft',
  },
]

export const week: TrackWeek = {
  number: 4,
  title: 'Getting around',
  outcome: 'By the end of this week you can ask the way, tell the time, name the days and say where you are going today and tomorrow.',
  canSay: [
    { text: 'Biko, ebee ka ụlọ akụ dị?', gloss: 'please, where is the bank?' },
    { text: 'Ebee ka Chidi nọ?', gloss: 'where is Chidi?' },
    { text: "Gaa n'ihu", gloss: 'go straight on' },
    { text: "Ọ dị n'aka nri", gloss: "it's on the right" },
    { text: "Bịa n'elekere anọ", gloss: "come at four o'clock" },
    { text: 'Taa bụ Mọnde', gloss: 'today is Monday' },
    { text: 'Ana m aga ụlọ', gloss: "I'm going home" },
    { text: 'Aga m abịa echi', gloss: "I'll come tomorrow" },
  ],
  status: 'ready',
  days: [
    {
      id: `${T}-w4-d1`, day: 1, title: 'Where is it?', outcome: 'Ask where a place is and say where someone is.', minutes: 15, kind: 'learn',
      newItemIds: ['ig-ebee', 'ig-di-be', 'ig-no', 'ig-ulo', 'ig-ulo-akwukwo', 'ig-ulo-ogwu', 'ig-ulo-aku', 'ig-uka'],
      sentenceIds: ['ig-s-biko-ebee-ka-ulo-aku-di', 'ig-s-ebee-ka-chidi-no', 'ig-s-ada-no-n-ulo-ogwu', 'ig-s-nne-m-no-n-uka', 'ig-s-nna-m-no-n-ulo'],
      dialogueIds: [],
    },
    {
      id: `${T}-w4-d2`, day: 2, title: 'Left, right, straight on', outcome: 'Follow and give simple directions: left, right, straight on, near and far.', minutes: 15, kind: 'learn',
      newItemIds: ['ig-ebe-a', 'ig-ebe-ahu', 'ig-aka-nri', 'ig-aka-ekpe', 'ig-n-ihu', 'ig-nso', 'ig-anya', 'ig-gaa'],
      sentenceIds: ['ig-s-o-di-ebe-a', 'ig-s-ulo-aku-di-ebe-ahu', 'ig-s-biko-gaa-n-ihu', 'ig-s-ulo-akwukwo-di-n-aka-nri', 'ig-s-ulo-ogwu-di-n-aka-ekpe', 'ig-s-o-di-nso-o-dighi-anya'],
      dialogueIds: [],
    },
    {
      id: `${T}-w4-d3`, day: 3, title: 'Come at four o’clock', outcome: 'Say a clock time and arrange to meet at the motor park.', minutes: 15, kind: 'learn',
      newItemIds: ['ig-bia', 'ig-elekere', 'ig-odu-ugboala', 'ig-ugboala', 'ig-taa'],
      sentenceIds: ['ig-s-bia-n-elekere-ano', 'ig-s-o-bu-elekere-ise', 'ig-s-ebee-ka-odu-ugboala-di', 'ig-s-ugboala-anyi-di-ebe-ahu', 'ig-s-bia-n-odu-ugboala-taa'],
      dialogueIds: [],
    },
    {
      id: `${T}-w4-d4`, day: 4, title: 'Monday to Sunday, Eke to Nkwọ', outcome: 'Name the seven days of the week and the four Igbo market days.', minutes: 15, kind: 'learn',
      newItemIds: ['ig-ubochi', 'ig-monde', 'ig-tuzde', 'ig-wenezde', 'ig-tozde', 'ig-fraide', 'ig-satode', 'ig-sonde', 'ig-eke-orie-afo-nkwo'],
      sentenceIds: ['ig-s-taa-bu-monde', 'ig-s-nne-m-no-n-uka-na-sonde', 'ig-s-ada-no-n-ulo-ogwu-na-tuzde-na-tozde', 'ig-s-bia-na-fraide-n-elekere-asato', 'ig-s-taa-bu-ubochi-eke', 'ig-s-taa-bu-wenezde-mba-o-bu-satode'],
      dialogueIds: [],
    },
    {
      id: `${T}-w4-d5`, day: 5, title: 'Today and tomorrow', outcome: 'Say where you are going today and what you will do tomorrow.', minutes: 15, kind: 'learn',
      newItemIds: ['ig-echi', 'ig-unyaahu', 'ig-ana-m-aga-ulo', 'ig-aga-m-aga'],
      sentenceIds: ['ig-s-ana-m-aga-ahia-taa', 'ig-s-aga-m-aga-ulo-akwukwo-echi', 'ig-s-ada-ga-abia-echi', 'ig-s-unyaahu-bu-sonde', 'ig-s-ebee-ka-i-na-aga', 'ig-s-ahia-di-anya', 'ig-s-gaa-n-ihu-o-di-n-aka-nri'],
      dialogueIds: ['ig-d-off-to-market'],
    },
    {
      id: `${T}-w4-d6`, day: 6, title: 'Review: n’ and the dotted vowels', outcome: 'Hear and spell n’ before a vowel, as in n’ụlọ, n’ihu and n’elekere, and the dotted vowels in places and days.', minutes: 12, kind: 'review',
      newItemIds: [],
      sentenceIds: ['ig-s-ebee-ka-chidi-no', 'ig-s-nna-m-no-n-ulo', 'ig-s-biko-gaa-n-ihu', 'ig-s-ulo-ogwu-di-n-aka-ekpe', 'ig-s-o-di-nso-o-dighi-anya', 'ig-s-bia-n-elekere-ano', 'ig-s-ebee-ka-odu-ugboala-di', 'ig-s-taa-bu-ubochi-eke', 'ig-s-aga-m-aga-ulo-akwukwo-echi', 'ig-s-unyaahu-bu-sonde'],
      dialogueIds: [],
    },
    {
      id: `${T}-w4-d7`, day: 7, title: 'Conversation: the way to the motor park', outcome: 'Ask Chidi for directions and agree a time to meet.', minutes: 12, kind: 'conversation',
      newItemIds: [],
      sentenceIds: ['ig-s-biko-ebee-ka-odu-ugboala-di', 'ig-s-gaa-n-ihu-o-di-n-aka-ekpe', 'ig-s-o-di-nso', 'ig-s-ee-o-di-nso', 'ig-s-i-ga-abia-echi', 'ig-s-ee-aga-m-abia-echi', 'ig-s-bia-n-ulo-ahia-m', 'ig-s-n-elekere-ole', 'ig-s-bia-n-elekere-ano', 'ig-s-ana-m-aga-ulo-ka-o-di-echi'],
      dialogueIds: ['ig-d-way-to-motor-park', 'ig-d-time-to-meet'],
    },
  ],
}
