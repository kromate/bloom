// Yorùbá Week 4: Getting around.
// Sources:
//   research/bloom-curriculum-2026-11-26/SCOPE-yo.md (Week 4 outcomes, grammar and vocabulary)
//   English Wiktionary Yorùbá entries via kaikki.org (tools/data/yo.json): exact tone-marked headwords checked with
//     a scratch lookup on 2026-11-26, including the day names (ọjọ́ Ajé, ọjọ́ Ìṣẹ́gun, Ọjọ́rú, Ọjọ́bọ̀, ọjọ́ Ẹtì,
//     ọjọ́ Àbámẹ́ta, ọjọ́ Àìkú), ilé ìwòsàn, ilé-ìwé and lọ́la. Items marked 'source-checked' matched a headword exactly.
//   Yorùbá Wikipedia word counts (tools/data/wiki-yo.json.gz) as a weaker second check only (báǹkì 42, ibùdókọ̀ 22,
//     ibẹ̀ 507, nítòsí 354, sílé 226).
// Changes from the scope list: `sí` (to) and `lọ́la` (tomorrow, when something happens) added as items, because the
//   scope's grammar teaches them and the sentences need them. Week 4 keeps the ordinary 7-day shape for now; the
//   checkpoint becomes its Day 7 once that day kind exists.
// Review: sentences and dialogues are composed for Bloom and stay 'draft' until a Yorùbá speaker reads them.

import type { Dialogue, LangItem, LangSentence, TrackWeek } from '../types.js'

const T = 'yoruba'

export const items: LangItem[] = [
  // Day 1: where is it?
  { id: 'yo-ibo', text: 'ibo', gloss: 'where?', pos: 'question', sayItLike: 'ee-boh', note: 'Ibo ni … wà? asks where something is. Put the place between ni and wà: Ibo ni báǹkì wà?', review: 'draft' },
  { id: 'yo-wa-be', text: 'wà', gloss: 'to be (somewhere)', pos: 'verb', sayItLike: 'wah', note: 'Wà is "be" for places, with ní for "at": Ìyá mi wà ní ṣọ́ọ̀ṣì, my mother is at church.', review: 'source-checked' },
  { id: 'yo-ile', text: 'ilé', gloss: 'house, home', pos: 'noun', sayItLike: 'ee-LAY', review: 'source-checked' },
  { id: 'yo-ile-iwe', text: 'ilé ìwé', gloss: 'school', pos: 'noun', literal: 'house of books', sayItLike: 'ee-LAY ee-WAY', accept: ['ilé-ìwé'], review: 'source-checked' },
  { id: 'yo-ile-iwosan', text: 'ilé ìwòsàn', gloss: 'hospital', pos: 'noun', literal: 'house of healing', sayItLike: 'ee-LAY ee-woh-sahn', accept: ['ilé-ìwòsàn'], review: 'source-checked' },
  { id: 'yo-banki', text: 'báǹkì', gloss: 'bank', pos: 'noun', sayItLike: 'BAHN-kee', accept: ['báńkì'], note: 'From English. The ǹ carries its own low tone.', review: 'draft' },
  { id: 'yo-soosi', text: 'ṣọ́ọ̀ṣì', gloss: 'church', pos: 'noun', sayItLike: 'SHAW-aw-shee', review: 'source-checked' },
  { id: 'yo-mosalasi', text: 'mọ́ṣáláṣí', gloss: 'mosque', pos: 'noun', sayItLike: 'MAW-SHAH-LAH-SHEE', review: 'source-checked' },

  // Day 2: here, there, left and right
  { id: 'yo-ibi', text: 'ibí', gloss: 'here', pos: 'noun', literal: 'this place', sayItLike: 'ee-BEE', note: 'Ní ibí (at here) is usually said and often written níbí.', review: 'source-checked' },
  { id: 'yo-ibe', text: 'ibẹ̀', gloss: 'there', pos: 'noun', literal: 'that place', sayItLike: 'ee-beh', note: 'Ní ibẹ̀ is usually said níbẹ̀.', review: 'draft' },
  { id: 'yo-otun', text: 'ọ̀tún', gloss: 'right (side)', pos: 'noun', sayItLike: 'aw-TOON', review: 'source-checked' },
  { id: 'yo-osi', text: 'òsì', gloss: 'left (side)', pos: 'noun', sayItLike: 'oh-see', review: 'source-checked' },
  { id: 'yo-taara', text: 'tààrà', gloss: 'straight on', pos: 'adverb', sayItLike: 'tah-ah-rah', review: 'source-checked' },
  { id: 'yo-nitosi', text: 'nítòsí', gloss: 'near, nearby', pos: 'adverb', sayItLike: 'NEE-toh-SEE', review: 'draft' },
  { id: 'yo-jinna', text: 'jìnnà', gloss: 'to be far', pos: 'verb', sayItLike: 'jin-nah', note: 'Another quality that is a verb: Ó jìnnà, it is far.', review: 'source-checked' },
  { id: 'yo-lo', text: 'lọ', gloss: 'to go', pos: 'verb', sayItLike: 'law', note: 'A bare verb tells what happened: Mo lọ, I went. Ẹ lọ on its own tells an elder to go.', review: 'source-checked' },

  // Day 3: the bus stop at two o'clock
  { id: 'yo-aago', text: 'aago', gloss: "clock, o'clock", pos: 'noun', sayItLike: 'ah-ah-goh', note: 'Aago + the number after a noun gives the hour: aago méjì, two o\'clock. Ní aago méjì is "at two".', review: 'source-checked' },
  { id: 'yo-aago-meloo-ni', text: 'Aago mélòó ni?', gloss: 'what time is it?', pos: 'question', literal: 'clock how many is it?', sayItLike: 'ah-ah-goh MAY-loh-OH nee', review: 'draft' },
  { id: 'yo-wa-come', text: 'wá', gloss: 'to come', pos: 'verb', sayItLike: 'WAH', note: 'High tone. Wà with a low mark is "to be (somewhere)".', review: 'source-checked' },
  { id: 'yo-si-to', text: 'sí', gloss: 'to (a place)', pos: 'particle', sayItLike: 'SEE', note: 'After lọ and wá: lọ sí ọjà, go to the market. In speech it joins the next word: sọ́jà, sílé.', review: 'source-checked' },
  { id: 'yo-oko-vehicle', text: 'ọkọ̀', gloss: 'vehicle', pos: 'noun', sayItLike: 'aw-kaw', note: 'Any car, bus or boat. Mid then low: ọkọ with no marks is "husband".', review: 'source-checked' },
  { id: 'yo-ibudoko', text: 'ibùdókọ̀', gloss: 'bus stop, motor park', pos: 'noun', literal: 'place where vehicles stop', sayItLike: 'ee-boo-DOH-kaw', review: 'draft' },

  // Day 4: days of the week
  { id: 'yo-ojo', text: 'ọjọ́', gloss: 'day', pos: 'noun', sayItLike: 'aw-JAW', note: 'Every day name starts with ọjọ́. Many people also use the English names.', review: 'source-checked' },
  { id: 'yo-ojo-aje', text: 'Ọjọ́ Ajé', gloss: 'Monday', pos: 'noun', literal: 'day of wealth', sayItLike: 'aw-JAW ah-JAY', review: 'source-checked' },
  { id: 'yo-ojo-isegun', text: 'Ọjọ́ Ìṣẹ́gun', gloss: 'Tuesday', pos: 'noun', literal: 'day of victory', sayItLike: 'aw-JAW ee-SHEH-goon', review: 'source-checked' },
  { id: 'yo-ojoru', text: 'Ọjọ́rú', gloss: 'Wednesday', pos: 'noun', sayItLike: 'aw-JAW-ROO', review: 'source-checked' },
  { id: 'yo-ojobo', text: 'Ọjọ́bọ̀', gloss: 'Thursday', pos: 'noun', sayItLike: 'aw-JAW-baw', review: 'source-checked' },
  { id: 'yo-ojo-eti', text: 'Ọjọ́ Ẹtì', gloss: 'Friday', pos: 'noun', sayItLike: 'aw-JAW eh-tee', note: 'You will also hear Jímọ̀, from the Arabic name for Friday.', review: 'source-checked' },
  { id: 'yo-ojo-abameta', text: 'Ọjọ́ Àbámẹ́ta', gloss: 'Saturday', pos: 'noun', sayItLike: 'aw-JAW ah-BAH-MEH-tah', review: 'source-checked' },
  { id: 'yo-ojo-aiku', text: 'Ọjọ́ Àìkú', gloss: 'Sunday', pos: 'noun', literal: 'day of not dying', sayItLike: 'aw-JAW ah-ee-KOO', review: 'source-checked' },

  // Day 5: today and tomorrow
  { id: 'yo-oni', text: 'òní', gloss: 'today', pos: 'noun', sayItLike: 'oh-NEE', example: { text: 'Ọjọ́ Ajé ni òní.', gloss: 'Today is Monday.' }, review: 'source-checked' },
  { id: 'yo-ola', text: 'ọ̀la', gloss: 'tomorrow', pos: 'noun', sayItLike: 'aw-lah', review: 'source-checked' },
  { id: 'yo-ana', text: 'àná', gloss: 'yesterday', pos: 'noun', sayItLike: 'ah-NAH', review: 'source-checked' },
  { id: 'yo-lola', text: 'lọ́la', gloss: 'tomorrow (when something happens)', pos: 'adverb', literal: 'at tomorrow', sayItLike: 'LAW-lah', note: 'Ní ọ̀la run together. Use it at the end to say when: Mo máa lọ lọ́la.', review: 'source-checked' },
  { id: 'yo-mo-n-lo-sile', text: 'Mò ń lọ sílé', gloss: "I'm going home", pos: 'phrase', literal: 'I am going to-home', sayItLike: 'moh n law SEE-LAY', note: 'Ń before a verb means it is happening now, and mo drops to mò before it. Sílé is sí ilé run together.', review: 'draft' },
  { id: 'yo-mo-maa-lo', text: 'Mo máa lọ', gloss: 'I will go', pos: 'phrase', sayItLike: 'moh MAH-ah law', note: 'Máa before a verb means "will": Mo máa lọ sí báǹkì lọ́la.', review: 'draft' },
]

export const sentences: LangSentence[] = [
  // Day 1
  { id: 'yo-s-ibo-ni-banki-wa', tokens: ['Ibo', 'ni', 'báǹkì', 'wà?'], gloss: 'Where is the bank?', glossTokens: ['Where', 'is', 'the', 'bank?'], itemIds: ['yo-ibo', 'yo-banki', 'yo-wa-be'], review: 'draft' },
  { id: 'yo-s-e-joo-ibo-ni-ile-iwosan-wa', tokens: ['Ẹ', 'jọ̀ọ́,', 'ibo', 'ni', 'ilé', 'ìwòsàn', 'wà?'], gloss: 'Please, where is the hospital?', glossTokens: ['Please,', 'where', 'is', 'the', 'hospital?'], itemIds: ['yo-e-joo', 'yo-ibo', 'yo-ile-iwosan', 'yo-wa-be'], review: 'draft' },
  { id: 'yo-s-ibo-ni-oja-wa', tokens: ['Ibo', 'ni', 'ọjà', 'wà?'], gloss: 'Where is the market?', glossTokens: ['Where', 'is', 'the', 'market?'], itemIds: ['yo-ibo', 'yo-oja', 'yo-wa-be'], review: 'draft' },
  { id: 'yo-s-iya-mi-wa-ni-soosi', tokens: ['Ìyá', 'mi', 'wà', 'ní', 'ṣọ́ọ̀ṣì.'], gloss: 'My mother is at church.', glossTokens: ['My', 'mother', 'is', 'at', 'church.'], itemIds: ['yo-iya', 'yo-mi', 'yo-wa-be', 'yo-soosi'], review: 'draft' },
  // Day 2
  { id: 'yo-s-oja-wa-ni-ibe', tokens: ['Ọjà', 'wà', 'ní', 'ibẹ̀.'], gloss: 'The market is there.', glossTokens: ['The', 'market', 'is', 'there.'], itemIds: ['yo-oja', 'yo-wa-be', 'yo-ibe'], review: 'draft' },
  { id: 'yo-s-se-o-jinna', tokens: ['Ṣé', 'ó', 'jìnnà?'], gloss: 'Is it far?', glossTokens: ['Is', 'it', 'far?'], itemIds: ['yo-o-he', 'yo-jinna'], review: 'draft' },
  { id: 'yo-s-rara-o-wa-nitosi', tokens: ['Rárá,', 'ó', 'wà', 'nítòsí.'], gloss: "No, it's near.", glossTokens: ['No,', "it's", 'near.'], itemIds: ['yo-rara', 'yo-o-he', 'yo-wa-be', 'yo-nitosi'], review: 'draft' },
  { id: 'yo-s-e-lo-taara', tokens: ['Ẹ', 'lọ', 'tààrà.'], gloss: 'Go straight on.', glossTokens: ['Go', 'straight', 'on.'], itemIds: ['yo-e-you', 'yo-lo', 'yo-taara'], review: 'draft' },
  { id: 'yo-s-mosalasi-wa-ni-osi', tokens: ['Mọ́ṣáláṣí', 'wà', 'ní', 'òsì.'], gloss: 'The mosque is on the left.', glossTokens: ['The', 'mosque', 'is', 'on', 'the', 'left.'], itemIds: ['yo-mosalasi', 'yo-wa-be', 'yo-osi'], review: 'draft' },
  // Day 3
  { id: 'yo-s-aago-meji-ni', tokens: ['Aago', 'méjì', 'ni.'], gloss: "It's two o'clock.", glossTokens: ["It's", 'two', "o'clock."], itemIds: ['yo-aago', 'yo-meji'], review: 'draft' },
  { id: 'yo-s-ibo-ni-ibudoko-wa', tokens: ['Ibo', 'ni', 'ibùdókọ̀', 'wà?'], gloss: 'Where is the bus stop?', glossTokens: ['Where', 'is', 'the', 'bus', 'stop?'], itemIds: ['yo-ibo', 'yo-ibudoko', 'yo-wa-be'], review: 'draft' },
  { id: 'yo-s-ibudoko-wa-ni-otun', tokens: ['Ibùdókọ̀', 'wà', 'ní', 'ọ̀tún.'], gloss: 'The bus stop is on the right.', glossTokens: ['The', 'bus', 'stop', 'is', 'on', 'the', 'right.'], itemIds: ['yo-ibudoko', 'yo-wa-be', 'yo-otun'], review: 'draft' },
  { id: 'yo-s-wa-si-ibi-tunde', tokens: ['Wá', 'sí', 'ibí,', 'Túndé.'], gloss: 'Come here, Tunde.', glossTokens: ['Come', 'here,', 'Tunde.'], itemIds: ['yo-wa-come', 'yo-si-to', 'yo-ibi', 'yo-tunde'], review: 'draft' },
  { id: 'yo-s-oko-wa-ni-ibudoko', tokens: ['Ọkọ̀', 'wà', 'ní', 'ibùdókọ̀.'], gloss: 'The bus is at the motor park.', glossTokens: ['The', 'bus', 'is', 'at', 'the', 'motor', 'park.'], itemIds: ['yo-oko-vehicle', 'yo-wa-be', 'yo-ibudoko'], review: 'draft' },
  // Day 4
  { id: 'yo-s-mo-lo-si-oja-ni-ojoru', tokens: ['Mo', 'lọ', 'sí', 'ọjà', 'ní', 'Ọjọ́rú.'], gloss: 'I went to the market on Wednesday.', glossTokens: ['I', 'went', 'to', 'the', 'market', 'on', 'Wednesday.'], itemIds: ['yo-mo-i', 'yo-lo', 'yo-si-to', 'yo-oja', 'yo-ojoru'], review: 'draft' },
  { id: 'yo-s-tunde-wa-ni-ojobo', tokens: ['Túndé', 'wá', 'ní', 'Ọjọ́bọ̀.'], gloss: 'Tunde came on Thursday.', glossTokens: ['Tunde', 'came', 'on', 'Thursday.'], itemIds: ['yo-tunde', 'yo-wa-come', 'yo-ojobo'], review: 'draft' },
  { id: 'yo-s-iya-mi-lo-si-soosi-ni-ojo-aiku', tokens: ['Ìyá', 'mi', 'lọ', 'sí', 'ṣọ́ọ̀ṣì', 'ní', 'Ọjọ́', 'Àìkú.'], gloss: 'My mother went to church on Sunday.', glossTokens: ['My', 'mother', 'went', 'to', 'church', 'on', 'Sunday.'], itemIds: ['yo-iya', 'yo-mi', 'yo-lo', 'yo-si-to', 'yo-soosi', 'yo-ojo-aiku'], review: 'draft' },
  { id: 'yo-s-ojo-abameta-ni', tokens: ['Ọjọ́', 'Àbámẹ́ta', 'ni.'], gloss: "It's Saturday.", glossTokens: ["It's", 'Saturday.'], itemIds: ['yo-ojo-abameta'], review: 'draft' },
  // Day 5
  { id: 'yo-s-ojo-aje-ni-oni', tokens: ['Ọjọ́', 'Ajé', 'ni', 'òní.'], gloss: 'Today is Monday.', glossTokens: ['Today', 'is', 'Monday.'], itemIds: ['yo-ojo-aje', 'yo-oni'], review: 'draft' },
  { id: 'yo-s-ojo-aiku-ni-ana', tokens: ['Ọjọ́', 'Àìkú', 'ni', 'àná.'], gloss: 'Yesterday was Sunday.', glossTokens: ['Yesterday', 'was', 'Sunday.'], itemIds: ['yo-ojo-aiku', 'yo-ana'], review: 'draft' },
  { id: 'yo-s-mo-maa-lo-si-banki-lola', tokens: ['Mo', 'máa', 'lọ', 'sí', 'báǹkì', 'lọ́la.'], gloss: 'I will go to the bank tomorrow.', glossTokens: ['I', 'will', 'go', 'to', 'the', 'bank', 'tomorrow.'], itemIds: ['yo-mo-maa-lo', 'yo-si-to', 'yo-banki', 'yo-lola'], review: 'draft' },
  { id: 'yo-s-ibo-ni-o-n-lo', tokens: ['Ibo', 'ni', 'ò', 'ń', 'lọ?'], gloss: 'Where are you going?', glossTokens: ['Where', 'are', 'you', 'going?'], itemIds: ['yo-ibo', 'yo-o-you', 'yo-lo'], review: 'draft' },
  { id: 'yo-s-se-o-maa-wa-lola', tokens: ['Ṣé', 'o', 'máa', 'wá', 'lọ́la?'], gloss: 'Will you come tomorrow?', glossTokens: ['Will', 'you', 'come', 'tomorrow?'], itemIds: ['yo-o-you', 'yo-wa-come', 'yo-lola'], review: 'draft' },
  { id: 'yo-s-beeni-mo-maa-wa-ni-aago-meji', tokens: ['Bẹ́ẹ̀', 'ni,', 'mo', 'máa', 'wá', 'ní', 'aago', 'méjì.'], gloss: "Yes, I'll come at two o'clock.", glossTokens: ['Yes,', "I'll", 'come', 'at', 'two', "o'clock."], itemIds: ['yo-beeni', 'yo-wa-come', 'yo-aago', 'yo-meji'], review: 'draft' },
  // Day 7
  { id: 'yo-s-ojo-eti-ni-oni', tokens: ['Ọjọ́', 'Ẹtì', 'ni', 'òní.'], gloss: 'Today is Friday.', glossTokens: ['Today', 'is', 'Friday.'], itemIds: ['yo-ojo-eti', 'yo-oni'], review: 'draft' },
  { id: 'yo-s-beeni-ojo-abameta-ni-ola', tokens: ['Bẹ́ẹ̀', 'ni.', 'Ọjọ́', 'Àbámẹ́ta', 'ni', 'ọ̀la.'], gloss: 'Yes. Tomorrow is Saturday.', glossTokens: ['Yes.', 'Tomorrow', 'is', 'Saturday.'], itemIds: ['yo-beeni', 'yo-ojo-abameta', 'yo-ola'], review: 'draft' },
  { id: 'yo-s-se-o-maa-wa-si-oja-lola', tokens: ['Ṣé', 'o', 'máa', 'wá', 'sí', 'ọjà', 'lọ́la?'], gloss: 'Will you come to the market tomorrow?', glossTokens: ['Will', 'you', 'come', 'to', 'the', 'market', 'tomorrow?'], itemIds: ['yo-o-you', 'yo-wa-come', 'yo-si-to', 'yo-oja', 'yo-lola'], review: 'draft' },
]

export const dialogues: Dialogue[] = [
  {
    id: 'yo-d-where-are-you-going',
    scene: 'Late on Monday afternoon, Tunde spots you walking past the bus stop near Bodija market.',
    lines: [
      { speaker: 'tunde', textId: 'yo-bawo-ni' },
      { speaker: 'learner', textId: 'yo-s-daadaa-iwo-nko', distractorIds: ['yo-s-alaafia-eyin-nko', 'yo-s-o-dabo-o-dola'] },
      { speaker: 'tunde', textId: 'yo-s-ibo-ni-o-n-lo' },
      { speaker: 'learner', textId: 'yo-mo-n-lo-sile', distractorIds: ['yo-s-ojo-aje-ni-oni', 'yo-s-mo-lo-si-oja-ni-ojoru'] },
      { speaker: 'tunde', textId: 'yo-s-se-o-maa-wa-lola' },
      { speaker: 'learner', textId: 'yo-s-beeni-mo-maa-wa-ni-aago-meji', distractorIds: ['yo-s-ojo-aiku-ni-ana', 'yo-s-aago-meji-ni'] },
    ],
    review: 'draft',
  },
  {
    id: 'yo-d-finding-the-bus-stop',
    scene: 'Tunde is heading back to Lagos, and you have both come out of the bank in Ibadan looking for the motor park.',
    lines: [
      { speaker: 'learner', textId: 'yo-s-ibo-ni-ibudoko-wa', distractorIds: ['yo-aago-meloo-ni', 'yo-s-ojo-abameta-ni'] },
      { speaker: 'tunde', textId: 'yo-s-ibudoko-wa-ni-otun' },
      { speaker: 'learner', textId: 'yo-s-se-o-jinna', distractorIds: ['yo-s-se-o-maa-wa-lola', 'yo-s-iya-mi-wa-ni-soosi'] },
      { speaker: 'tunde', textId: 'yo-s-rara-o-wa-nitosi' },
      { speaker: 'learner', textId: 'yo-aago-meloo-ni', distractorIds: ['yo-s-ibo-ni-o-n-lo', 'yo-s-ojo-aiku-ni-ana'] },
      { speaker: 'tunde', textId: 'yo-s-aago-meji-ni' },
      { speaker: 'learner', textId: 'yo-s-o-se-tunde', distractorIds: ['yo-s-e-se-mama', 'yo-s-ko-tope-tunde'] },
      { speaker: 'tunde', textId: 'yo-ko-tope' },
    ],
    review: 'draft',
  },
  {
    id: 'yo-d-meet-tomorrow',
    scene: 'On Friday evening Tunde calls to plan a trip to the market before the weekend is over.',
    lines: [
      { speaker: 'tunde', textId: 'yo-s-ojo-eti-ni-oni' },
      { speaker: 'learner', textId: 'yo-s-beeni-ojo-abameta-ni-ola', distractorIds: ['yo-s-ojo-aiku-ni-ana', 'yo-s-ojo-aje-ni-oni'] },
      { speaker: 'tunde', textId: 'yo-s-se-o-maa-wa-si-oja-lola' },
      { speaker: 'learner', textId: 'yo-s-beeni-mo-maa-wa-ni-aago-meji', distractorIds: ['yo-mo-n-lo-sile', 'yo-aago-meloo-ni'] },
      { speaker: 'tunde', textId: 'yo-o-daa' },
      { speaker: 'learner', textId: 'yo-s-o-dabo-o-dola', distractorIds: ['yo-s-o-daaro-mama', 'yo-s-e-ku-ise-mama'] },
    ],
    review: 'draft',
  },
]

export const week: TrackWeek = {
  number: 4,
  title: 'Getting around',
  outcome: 'By the end of this week you can ask the way, tell the time, name the days and say where you are going today and tomorrow.',
  canSay: [
    { text: 'Ibo ni báǹkì wà?', gloss: 'where is the bank?' },
    { text: 'Ṣé ó jìnnà?', gloss: 'is it far?' },
    { text: 'Ẹ lọ tààrà', gloss: 'go straight on' },
    { text: 'Aago mélòó ni?', gloss: 'what time is it?' },
    { text: 'Aago méjì ni', gloss: "it's two o'clock" },
    { text: 'Ọjọ́ Ajé ni òní', gloss: 'today is Monday' },
    { text: 'Mò ń lọ sílé', gloss: "I'm going home" },
    { text: 'Mo máa lọ sí báǹkì lọ́la', gloss: 'I will go to the bank tomorrow' },
  ],
  status: 'ready',
  days: [
    {
      id: `${T}-w4-d1`, day: 1, title: 'Where is the bank?', outcome: 'Ask where a place in town is, from the bank to the mosque.', minutes: 12, kind: 'learn',
      newItemIds: ['yo-ibo', 'yo-wa-be', 'yo-ile', 'yo-ile-iwe', 'yo-ile-iwosan', 'yo-banki', 'yo-soosi', 'yo-mosalasi'],
      sentenceIds: ['yo-s-ibo-ni-banki-wa', 'yo-s-e-joo-ibo-ni-ile-iwosan-wa', 'yo-s-ibo-ni-oja-wa', 'yo-s-iya-mi-wa-ni-soosi'],
      dialogueIds: [],
    },
    {
      id: `${T}-w4-d2`, day: 2, title: 'Left, right, straight on', outcome: 'Understand simple directions and ask whether a place is far.', minutes: 12, kind: 'learn',
      newItemIds: ['yo-ibi', 'yo-ibe', 'yo-otun', 'yo-osi', 'yo-taara', 'yo-nitosi', 'yo-jinna', 'yo-lo'],
      sentenceIds: ['yo-s-oja-wa-ni-ibe', 'yo-s-se-o-jinna', 'yo-s-rara-o-wa-nitosi', 'yo-s-e-lo-taara', 'yo-s-mosalasi-wa-ni-osi'],
      dialogueIds: [],
    },
    {
      id: `${T}-w4-d3`, day: 3, title: 'The bus stop at two o’clock', outcome: 'Ask the time, tell it on the hour and find the bus stop.', minutes: 12, kind: 'learn',
      newItemIds: ['yo-aago', 'yo-aago-meloo-ni', 'yo-wa-come', 'yo-si-to', 'yo-oko-vehicle', 'yo-ibudoko'],
      sentenceIds: ['yo-s-aago-meji-ni', 'yo-s-ibo-ni-ibudoko-wa', 'yo-s-ibudoko-wa-ni-otun', 'yo-s-wa-si-ibi-tunde', 'yo-s-oko-wa-ni-ibudoko'],
      dialogueIds: [],
    },
    {
      id: `${T}-w4-d4`, day: 4, title: 'Monday to Sunday', outcome: 'Name the seven days and say on which day something happened.', minutes: 12, kind: 'learn',
      newItemIds: ['yo-ojo', 'yo-ojo-aje', 'yo-ojo-isegun', 'yo-ojoru', 'yo-ojobo', 'yo-ojo-eti', 'yo-ojo-abameta', 'yo-ojo-aiku'],
      sentenceIds: ['yo-s-mo-lo-si-oja-ni-ojoru', 'yo-s-tunde-wa-ni-ojobo', 'yo-s-iya-mi-lo-si-soosi-ni-ojo-aiku', 'yo-s-ojo-abameta-ni'],
      dialogueIds: [],
    },
    {
      id: `${T}-w4-d5`, day: 5, title: 'Today and tomorrow', outcome: 'Say what day it is, where you are going now and where you will go tomorrow.', minutes: 14, kind: 'learn',
      newItemIds: ['yo-oni', 'yo-ola', 'yo-ana', 'yo-lola', 'yo-mo-n-lo-sile', 'yo-mo-maa-lo'],
      sentenceIds: ['yo-s-ojo-aje-ni-oni', 'yo-s-ojo-aiku-ni-ana', 'yo-s-mo-maa-lo-si-banki-lola', 'yo-s-ibo-ni-o-n-lo', 'yo-s-se-o-maa-wa-lola', 'yo-s-beeni-mo-maa-wa-ni-aago-meji'],
      dialogueIds: ['yo-d-where-are-you-going'],
    },
    {
      id: `${T}-w4-d6`, day: 6, title: 'Review: wà and wá, ọkọ and ọkọ̀', outcome: 'Spell the week’s places, days and times with their marks, and tell wà from wá and ọkọ from ọkọ̀ by their tones.', minutes: 12, kind: 'review',
      newItemIds: [],
      sentenceIds: ['yo-s-ibo-ni-banki-wa', 'yo-s-wa-si-ibi-tunde', 'yo-s-oko-wa-ni-ibudoko', 'yo-s-oko-re-ni-yii', 'yo-s-se-o-jinna', 'yo-s-mo-lo-si-oja-ni-ojoru', 'yo-s-tunde-wa-ni-ojobo', 'yo-s-mo-maa-lo-si-banki-lola', 'yo-s-ojo-aje-ni-oni'],
      dialogueIds: [],
    },
    {
      id: `${T}-w4-d7`, day: 7, title: 'Conversation: finding the bus stop with Tunde', outcome: 'Ask Tunde the way to the motor park, then agree a day and time to meet.', minutes: 14, kind: 'conversation',
      newItemIds: [],
      sentenceIds: ['yo-s-ojo-eti-ni-oni', 'yo-s-beeni-ojo-abameta-ni-ola', 'yo-s-se-o-maa-wa-si-oja-lola'],
      dialogueIds: ['yo-d-finding-the-bus-stop', 'yo-d-meet-tomorrow'],
    },
  ],
}
