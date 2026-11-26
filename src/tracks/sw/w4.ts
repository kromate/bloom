// Swahili (Kiswahili) — Week 4: Getting around.
// Sources (read 2026-11-26; an item is 'source-checked' only when its exact spelling appeared in the source):
// - English Wiktionary Swahili entries via the kaikki.org extract (research/bloom-curriculum-2026-11-26/tools/data/sw.json, CC BY-SA),
//   looked up headword by headword: wapi, kiko (ki-class “is at”), yuko, choo (plural vyoo), benki, hoteli, hospitali, hapa, pale,
//   karibu na (adverb “near”), mbali, kulia (adverb “right”), kushoto, moja kwa moja (“straight on”), nenda (imperative of -enda),
//   saa, saa + ngapi (word by word for “Saa ngapi?”), asubuhi, mchana, jioni, usiku, basi, Jumatatu, Jumanne, Jumatano, Alhamisi,
//   Ijumaa, Jumamosi, Jumapili, leo, matatu (with daladala as the Tanzanian word), kituo cha basi, nauli, kwenda, jana, nilikwenda.
// - Not found as written in the extract, so 'draft': iko, nilikula.
// - Grammar facts (KI-VI class; kiko / iko / yuko wapi?; Swahili hours from sunrise; past -li-, one-syllable verbs keep ku-):
//   SCOPE-sw.md Week 4, from the University of Kansas Kiswahili lessons and Almasi, Fallon and Wared (see SOURCES.md).
// Respellings, notes and all sentences/dialogues were written for this course and are 'draft' until a speaker reviews them.
import type { Dialogue, LangItem, LangSentence, TrackWeek } from '../types.js'

export const items: LangItem[] = [
  // Day 1 — where is it?
  { id: 'sw-wapi', text: 'wapi?', gloss: 'where?', pos: 'question', sayItLike: 'WAH-pee', note: 'Goes at the end: Choo kiko wapi?', review: 'source-checked' },
  { id: 'sw-kiko', text: 'kiko', gloss: 'is at (for ki- things)', pos: 'verb', sayItLike: 'KEE-koh', note: 'The “is at” word agrees with the noun: things like choo and kituo take kiko.', review: 'source-checked' },
  { id: 'sw-iko', text: 'iko', gloss: 'is at (for n- things)', pos: 'verb', sayItLike: 'EE-koh', note: 'Nouns that don’t change in the plural, like benki and hoteli, take iko.', review: 'draft' },
  { id: 'sw-yuko', text: 'yuko', gloss: 'is at (for a person)', pos: 'verb', sayItLike: 'YOO-koh', note: 'For people: Baraka yuko wapi? Where is Baraka?', review: 'source-checked' },
  { id: 'sw-choo', text: 'choo', gloss: 'toilet', pos: 'noun', sayItLike: 'CHOH-oh', note: 'KI-VI class: many toilets are vyoo. Say the double o as two beats.', review: 'source-checked' },
  { id: 'sw-benki', text: 'benki', gloss: 'bank', pos: 'noun', sayItLike: 'BEHN-kee', review: 'source-checked' },
  { id: 'sw-hoteli', text: 'hoteli', gloss: 'hotel; small restaurant', pos: 'noun', sayItLike: 'hoh-TEH-lee', note: 'A hoteli is often a simple place to eat, not somewhere to sleep.', review: 'source-checked' },
  { id: 'sw-hospitali', text: 'hospitali', gloss: 'hospital', pos: 'noun', sayItLike: 'hohs-pee-TAH-lee', review: 'source-checked' },

  // Day 2 — left, right, straight on
  { id: 'sw-hapa', text: 'hapa', gloss: 'here', pos: 'adverb', sayItLike: 'HAH-pah', review: 'source-checked' },
  { id: 'sw-pale', text: 'pale', gloss: 'over there', pos: 'adverb', sayItLike: 'PAH-leh', note: 'For a place you can see or point at.', review: 'source-checked' },
  { id: 'sw-karibu-na', text: 'karibu na', gloss: 'near (to)', pos: 'adverb', sayItLike: 'kah-REE-boo nah', note: 'Karibu alone is welcome; with na it means near: karibu na benki.', review: 'source-checked' },
  { id: 'sw-mbali', text: 'mbali', gloss: 'far', pos: 'adverb', sayItLike: 'm-BAH-lee', review: 'source-checked' },
  { id: 'sw-kulia', text: 'kulia', gloss: 'on the right', pos: 'adverb', sayItLike: 'koo-LEE-ah', review: 'source-checked' },
  { id: 'sw-kushoto', text: 'kushoto', gloss: 'on the left', pos: 'adverb', sayItLike: 'koo-SHOH-toh', review: 'source-checked' },
  { id: 'sw-moja-kwa-moja', text: 'moja kwa moja', gloss: 'straight on', pos: 'phrase', literal: 'one by one', sayItLike: 'MOH-jah kwah MOH-jah', review: 'source-checked' },
  { id: 'sw-nenda', text: 'nenda', gloss: 'go! (to one person)', pos: 'verb', sayItLike: 'NEHN-dah', note: 'The command form of kwenda, to go.', review: 'source-checked' },

  // Day 3 — Swahili time
  { id: 'sw-saa', text: 'saa', gloss: 'hour; clock; o’clock', pos: 'noun', sayItLike: 'SAH-ah', note: 'Swahili hours count from sunrise, so saa moja asubuhi is 7 a.m. Add or take away six from the clock.', review: 'source-checked' },
  { id: 'sw-saa-ngapi', text: 'Saa ngapi?', gloss: 'what time is it?', pos: 'question', literal: 'hour how many?', sayItLike: 'SAH-ah n-GAH-pee', note: 'Often asked as Ni saa ngapi?', review: 'source-checked' },
  { id: 'sw-asubuhi', text: 'asubuhi', gloss: 'morning', pos: 'noun', sayItLike: 'ah-soo-BOO-hee', review: 'source-checked' },
  { id: 'sw-mchana', text: 'mchana', gloss: 'afternoon, daytime', pos: 'noun', sayItLike: 'm-CHAH-nah', review: 'source-checked' },
  { id: 'sw-jioni', text: 'jioni', gloss: 'evening', pos: 'noun', sayItLike: 'jee-OH-nee', review: 'source-checked' },
  { id: 'sw-usiku', text: 'usiku', gloss: 'night', pos: 'noun', sayItLike: 'oo-SEE-koo', review: 'source-checked' },
  { id: 'sw-basi', text: 'basi', gloss: 'bus', pos: 'noun', sayItLike: 'BAH-see', note: 'At the start of a sentence basi can also mean “well” or “so”.', review: 'source-checked' },

  // Day 4 — days of the week
  { id: 'sw-jumatatu', text: 'Jumatatu', gloss: 'Monday', pos: 'noun', sayItLike: 'joo-mah-TAH-too', note: 'The week counts from Saturday: Jumamosi is day one, Jumapili two, Jumatatu three (tatu).', review: 'source-checked' },
  { id: 'sw-jumanne', text: 'Jumanne', gloss: 'Tuesday', pos: 'noun', sayItLike: 'joo-mahn-N-neh', note: 'Day four: nne. Keep both n sounds.', review: 'source-checked' },
  { id: 'sw-jumatano', text: 'Jumatano', gloss: 'Wednesday', pos: 'noun', sayItLike: 'joo-mah-TAH-noh', note: 'Day five: tano.', review: 'source-checked' },
  { id: 'sw-alhamisi', text: 'Alhamisi', gloss: 'Thursday', pos: 'noun', sayItLike: 'ahl-hah-MEE-see', note: 'From the Arabic for “the fifth”, so it doesn’t follow the Juma- pattern.', review: 'source-checked' },
  { id: 'sw-ijumaa', text: 'Ijumaa', gloss: 'Friday', pos: 'noun', sayItLike: 'ee-joo-MAH-ah', note: 'Say the double a as two beats.', review: 'source-checked' },
  { id: 'sw-jumamosi', text: 'Jumamosi', gloss: 'Saturday', pos: 'noun', sayItLike: 'joo-mah-MOH-see', note: 'Day one of the Swahili week.', review: 'source-checked' },
  { id: 'sw-jumapili', text: 'Jumapili', gloss: 'Sunday', pos: 'noun', sayItLike: 'joo-mah-PEE-lee', review: 'source-checked' },
  { id: 'sw-leo', text: 'leo', gloss: 'today', pos: 'adverb', sayItLike: 'LEH-oh', review: 'source-checked' },

  // Day 5 — buses, and what you did yesterday
  { id: 'sw-matatu', text: 'matatu', gloss: 'minibus (Kenya)', pos: 'noun', sayItLike: 'mah-TAH-too', note: 'In Tanzania the same minibus is a daladala.', review: 'source-checked' },
  { id: 'sw-kituo-cha-basi', text: 'kituo cha basi', gloss: 'bus stop', pos: 'phrase', literal: 'station of bus', sayItLike: 'kee-TOO-oh chah BAH-see', note: 'Kituo is a KI-VI noun, so it takes kiko: Kituo cha basi kiko wapi?', review: 'source-checked' },
  { id: 'sw-nauli', text: 'nauli', gloss: 'fare', pos: 'noun', sayItLike: 'nah-OO-lee', review: 'source-checked' },
  { id: 'sw-kwenda', text: 'kwenda', gloss: 'to go', pos: 'verb', sayItLike: 'KWEHN-dah', note: 'Infinitives start with ku-; before -enda it becomes kw-.', review: 'source-checked' },
  { id: 'sw-jana', text: 'jana', gloss: 'yesterday', pos: 'adverb', sayItLike: 'JAH-nah', review: 'source-checked' },
  { id: 'sw-nilikwenda', text: 'nilikwenda', gloss: 'I went', pos: 'verb', literal: 'I-past-go', sayItLike: 'nee-lee-KWEHN-dah', note: '-li- marks the past: ni-li-kwenda. You will also hear nilienda.', review: 'source-checked' },
  { id: 'sw-nilikula', text: 'nilikula', gloss: 'I ate', pos: 'verb', sayItLike: 'nee-lee-KOO-lah', note: 'One-syllable verbs like kula (to eat) keep their ku- after -li-.', review: 'draft' },
]

export const sentences: LangSentence[] = [
  // Day 1
  { id: 'sw-s-choo-kiko-wapi', tokens: ['Choo', 'kiko', 'wapi?'], gloss: 'Where is the toilet?', glossTokens: ['Where', 'is', 'the', 'toilet?'], itemIds: ['sw-choo', 'sw-kiko', 'sw-wapi'], review: 'draft' },
  { id: 'sw-s-benki-iko-wapi', tokens: ['Benki', 'iko', 'wapi?'], gloss: 'Where is the bank?', glossTokens: ['Where', 'is', 'the', 'bank?'], itemIds: ['sw-benki', 'sw-iko', 'sw-wapi'], review: 'draft' },
  { id: 'sw-s-samahani-hospitali-iko-wapi', tokens: ['Samahani,', 'hospitali', 'iko', 'wapi?'], gloss: 'Excuse me, where is the hospital?', glossTokens: ['Excuse', 'me,', 'where', 'is', 'the', 'hospital?'], itemIds: ['sw-samahani', 'sw-hospitali', 'sw-iko', 'sw-wapi'], review: 'draft' },
  { id: 'sw-s-baraka-yuko-wapi', tokens: ['Baraka', 'yuko', 'wapi?'], gloss: 'Where is Baraka?', glossTokens: ['Where', 'is', 'Baraka?'], itemIds: ['sw-yuko', 'sw-wapi'], review: 'draft' },
  { id: 'sw-s-hoteli-iko-wapi-tafadhali', tokens: ['Hoteli', 'iko', 'wapi,', 'tafadhali?'], gloss: 'Where is the hotel, please?', glossTokens: ['Where', 'is', 'the', 'hotel,', 'please?'], itemIds: ['sw-hoteli', 'sw-iko', 'sw-wapi', 'sw-tafadhali'], review: 'draft' },
  // Day 2
  { id: 'sw-s-choo-kiko-hapa', tokens: ['Choo', 'kiko', 'hapa.'], gloss: 'The toilet is here.', glossTokens: ['The', 'toilet', 'is', 'here.'], itemIds: ['sw-choo', 'sw-kiko', 'sw-hapa'], review: 'draft' },
  { id: 'sw-s-benki-iko-pale-kulia', tokens: ['Benki', 'iko', 'pale,', 'kulia.'], gloss: 'The bank is over there, on the right.', glossTokens: ['The', 'bank', 'is', 'over', 'there,', 'on', 'the', 'right.'], itemIds: ['sw-benki', 'sw-iko', 'sw-pale', 'sw-kulia'], review: 'draft' },
  { id: 'sw-s-hoteli-karibu-na-benki', tokens: ['Hoteli', 'iko', 'karibu', 'na', 'benki.'], gloss: 'The hotel is near the bank.', glossTokens: ['The', 'hotel', 'is', 'near', 'the', 'bank.'], itemIds: ['sw-hoteli', 'sw-iko', 'sw-karibu-na', 'sw-benki'], review: 'draft' },
  { id: 'sw-s-hospitali-mbali-si-mbali', tokens: ['Hospitali', 'iko', 'mbali?', 'Hapana,', 'si', 'mbali.'], gloss: 'Is the hospital far? No, it’s not far.', glossTokens: ['Is', 'the', 'hospital', 'far?', 'No,', 'it’s', 'not', 'far.'], itemIds: ['sw-hospitali', 'sw-iko', 'sw-mbali', 'sw-hapana', 'sw-si'], review: 'draft' },
  { id: 'sw-s-nenda-moja-kwa-moja-kushoto', tokens: ['Nenda', 'moja', 'kwa', 'moja.', 'Choo', 'kiko', 'kushoto.'], gloss: 'Go straight on. The toilet is on the left.', glossTokens: ['Go', 'straight', 'on.', 'The', 'toilet', 'is', 'on', 'the', 'left.'], itemIds: ['sw-nenda', 'sw-moja-kwa-moja', 'sw-choo', 'sw-kiko', 'sw-kushoto'], review: 'draft' },
  // Day 3
  { id: 'sw-s-samahani-ni-saa-ngapi', tokens: ['Samahani,', 'ni', 'saa', 'ngapi?'], gloss: 'Excuse me, what time is it?', glossTokens: ['Excuse', 'me,', 'what', 'time', 'is', 'it?'], itemIds: ['sw-samahani', 'sw-ni', 'sw-saa-ngapi'], review: 'draft' },
  { id: 'sw-s-ni-saa-moja-asubuhi', tokens: ['Ni', 'saa', 'moja', 'asubuhi.'], gloss: 'It’s seven in the morning.', glossTokens: ['It’s', 'seven', 'in', 'the', 'morning.'], itemIds: ['sw-ni', 'sw-saa', 'sw-moja', 'sw-asubuhi'], review: 'draft' },
  { id: 'sw-s-ni-saa-sita-mchana', tokens: ['Ni', 'saa', 'sita', 'mchana.'], gloss: 'It’s twelve noon.', glossTokens: ['It’s', 'twelve', 'noon.'], itemIds: ['sw-ni', 'sw-saa', 'sw-sita', 'sw-mchana'], review: 'draft' },
  { id: 'sw-s-ni-saa-kumi-jioni', tokens: ['Ni', 'saa', 'kumi', 'jioni.'], gloss: 'It’s four in the afternoon.', glossTokens: ['It’s', 'four', 'in', 'the', 'afternoon.'], itemIds: ['sw-ni', 'sw-saa', 'sw-kumi', 'sw-jioni'], review: 'draft' },
  { id: 'sw-s-basi-ni-saa-mbili-asubuhi', tokens: ['Basi', 'ni', 'saa', 'mbili', 'asubuhi.'], gloss: 'The bus is at eight in the morning.', glossTokens: ['The', 'bus', 'is', 'at', 'eight', 'in', 'the', 'morning.'], itemIds: ['sw-basi', 'sw-ni', 'sw-saa', 'sw-mbili', 'sw-asubuhi'], review: 'draft' },
  // Day 4
  { id: 'sw-s-leo-ni-jumatatu', tokens: ['Leo', 'ni', 'Jumatatu.'], gloss: 'Today is Monday.', glossTokens: ['Today', 'is', 'Monday.'], itemIds: ['sw-leo', 'sw-ni', 'sw-jumatatu'], review: 'draft' },
  { id: 'sw-s-kesho-ni-jumanne', tokens: ['Kesho', 'ni', 'Jumanne.'], gloss: 'Tomorrow is Tuesday.', glossTokens: ['Tomorrow', 'is', 'Tuesday.'], itemIds: ['sw-kesho', 'sw-ni', 'sw-jumanne'], review: 'draft' },
  { id: 'sw-s-leo-jumatano-hapana-alhamisi', tokens: ['Leo', 'ni', 'Jumatano?', 'Hapana,', 'leo', 'ni', 'Alhamisi.'], gloss: 'Is today Wednesday? No, today is Thursday.', glossTokens: ['Is', 'today', 'Wednesday?', 'No,', 'today', 'is', 'Thursday.'], itemIds: ['sw-leo', 'sw-ni', 'sw-jumatano', 'sw-hapana', 'sw-alhamisi'], review: 'draft' },
  { id: 'sw-s-leo-ijumaa-kesho-jumamosi', tokens: ['Leo', 'ni', 'Ijumaa,', 'kesho', 'ni', 'Jumamosi.'], gloss: 'Today is Friday, tomorrow is Saturday.', glossTokens: ['Today', 'is', 'Friday,', 'tomorrow', 'is', 'Saturday.'], itemIds: ['sw-leo', 'sw-ni', 'sw-ijumaa', 'sw-kesho', 'sw-jumamosi'], review: 'draft' },
  { id: 'sw-s-tutaonana-jumapili-saa-nne', tokens: ['Tutaonana', 'Jumapili,', 'saa', 'nne', 'asubuhi.'], gloss: 'See you on Sunday at ten in the morning.', glossTokens: ['See', 'you', 'on', 'Sunday', 'at', 'ten', 'in', 'the', 'morning.'], itemIds: ['sw-tutaonana', 'sw-jumapili', 'sw-saa', 'sw-nne', 'sw-asubuhi'], review: 'draft' },
  // Day 5
  { id: 'sw-s-matatu-iko-pale', tokens: ['Matatu', 'iko', 'pale.'], gloss: 'The minibus is over there.', glossTokens: ['The', 'minibus', 'is', 'over', 'there.'], itemIds: ['sw-matatu', 'sw-iko', 'sw-pale'], review: 'draft' },
  { id: 'sw-s-nauli-bei-gani', tokens: ['Nauli,', 'bei', 'gani?'], gloss: 'How much is the fare?', glossTokens: ['How', 'much', 'is', 'the', 'fare?'], itemIds: ['sw-nauli', 'sw-bei-gani'], review: 'draft' },
  { id: 'sw-s-nataka-kwenda-malindi', tokens: ['Nataka', 'kwenda', 'Malindi.'], gloss: 'I want to go to Malindi.', glossTokens: ['I', 'want', 'to', 'go', 'to', 'Malindi.'], itemIds: ['sw-nataka', 'sw-kwenda'], review: 'draft' },
  { id: 'sw-s-jana-nilikwenda-benki', tokens: ['Jana', 'nilikwenda', 'benki.'], gloss: 'Yesterday I went to the bank.', glossTokens: ['Yesterday', 'I', 'went', 'to', 'the', 'bank.'], itemIds: ['sw-jana', 'sw-nilikwenda', 'sw-benki'], review: 'draft' },
  { id: 'sw-s-jana-nilikula-wali-na-samaki', tokens: ['Jana', 'nilikula', 'wali', 'na', 'samaki.'], gloss: 'Yesterday I ate rice and fish.', glossTokens: ['Yesterday', 'I', 'ate', 'rice', 'and', 'fish.'], itemIds: ['sw-jana', 'sw-nilikula', 'sw-wali', 'sw-na', 'sw-samaki'], review: 'draft' },
  // Day 6 and Day 7
  { id: 'sw-s-ni-saa-moja-usiku', tokens: ['Ni', 'saa', 'moja', 'usiku.'], gloss: 'It’s seven in the evening.', glossTokens: ['It’s', 'seven', 'in', 'the', 'evening.'], itemIds: ['sw-ni', 'sw-saa', 'sw-moja', 'sw-usiku'], review: 'draft' },
  { id: 'sw-s-mama-yako-yuko-wapi', tokens: ['Mama', 'yako', 'yuko', 'wapi?'], gloss: 'Where is your mother?', glossTokens: ['Where', 'is', 'your', 'mother?'], itemIds: ['sw-mama', 'sw-yako', 'sw-yuko', 'sw-wapi'], review: 'draft' },
  { id: 'sw-s-kituo-cha-basi-kiko-wapi', tokens: ['Kituo', 'cha', 'basi', 'kiko', 'wapi?'], gloss: 'Where is the bus stop?', glossTokens: ['Where', 'is', 'the', 'bus', 'stop?'], itemIds: ['sw-kituo-cha-basi', 'sw-kiko', 'sw-wapi'], review: 'draft' },

  // Dialogue lines
  { id: 'sw-s-dl-nzuri-kituo-cha-basi', tokens: ['Nzuri.', 'Samahani,', 'kituo', 'cha', 'basi', 'kiko', 'wapi?'], gloss: 'Fine. Excuse me, where is the bus stop?', glossTokens: ['Fine.', 'Excuse', 'me,', 'where', 'is', 'the', 'bus', 'stop?'], itemIds: ['sw-nzuri', 'sw-samahani', 'sw-kituo-cha-basi', 'sw-kiko', 'sw-wapi'], review: 'draft' },
  { id: 'sw-s-dl-kiko-pale-karibu-na-benki', tokens: ['Kiko', 'pale,', 'karibu', 'na', 'benki.'], gloss: 'It’s over there, near the bank.', glossTokens: ['It’s', 'over', 'there,', 'near', 'the', 'bank.'], itemIds: ['sw-kiko', 'sw-pale', 'sw-karibu-na', 'sw-benki'], review: 'draft' },
  { id: 'sw-s-dl-asante-ni-mbali', tokens: ['Asante.', 'Ni', 'mbali?'], gloss: 'Thank you. Is it far?', glossTokens: ['Thank', 'you.', 'Is', 'it', 'far?'], itemIds: ['sw-asante', 'sw-ni', 'sw-mbali'], review: 'draft' },
  { id: 'sw-s-dl-hapana-si-mbali-nenda', tokens: ['Hapana,', 'si', 'mbali.', 'Nenda', 'moja', 'kwa', 'moja.'], gloss: 'No, it’s not far. Go straight on.', glossTokens: ['No,', 'it’s', 'not', 'far.', 'Go', 'straight', 'on.'], itemIds: ['sw-hapana', 'sw-si', 'sw-mbali', 'sw-nenda', 'sw-moja-kwa-moja'], review: 'draft' },
  { id: 'sw-s-dl-mambo-leo-ni-jumamosi', tokens: ['Mambo?', 'Leo', 'ni', 'Jumamosi!'], gloss: 'What’s up? Today is Saturday!', glossTokens: ['What’s', 'up?', 'Today', 'is', 'Saturday!'], itemIds: ['sw-mambo', 'sw-leo', 'sw-ni', 'sw-jumamosi'], review: 'draft' },
  { id: 'sw-s-dl-poa-nataka-kwenda-malindi', tokens: ['Poa!', 'Nataka', 'kwenda', 'Malindi.'], gloss: 'Cool! I want to go to Malindi.', glossTokens: ['Cool!', 'I', 'want', 'to', 'go', 'to', 'Malindi.'], itemIds: ['sw-poa', 'sw-nataka', 'sw-kwenda'], review: 'draft' },
  { id: 'sw-s-dl-sawa-basi-saa-mbili', tokens: ['Sawa.', 'Basi', 'ni', 'saa', 'mbili', 'asubuhi.'], gloss: 'OK. The bus is at eight in the morning.', glossTokens: ['OK.', 'The', 'bus', 'is', 'at', 'eight', 'in', 'the', 'morning.'], itemIds: ['sw-sawa', 'sw-basi', 'sw-ni', 'sw-saa', 'sw-mbili', 'sw-asubuhi'], review: 'draft' },
  { id: 'sw-s-dl-kiko-karibu-na-hoteli', tokens: ['Kiko', 'karibu', 'na', 'hoteli.', 'Si', 'mbali.'], gloss: 'It’s near the hotel. It’s not far.', glossTokens: ['It’s', 'near', 'the', 'hotel.', 'It’s', 'not', 'far.'], itemIds: ['sw-kiko', 'sw-karibu-na', 'sw-hoteli', 'sw-si', 'sw-mbali'], review: 'draft' },
  { id: 'sw-s-dl-si-ghali-ni-rahisi-sana', tokens: ['Si', 'ghali.', 'Ni', 'rahisi', 'sana.'], gloss: 'It’s not expensive. It’s very cheap.', glossTokens: ['It’s', 'not', 'expensive.', 'It’s', 'very', 'cheap.'], itemIds: ['sw-si', 'sw-ghali', 'sw-ni', 'sw-rahisi', 'sw-sana'], review: 'draft' },
  { id: 'sw-s-dl-sawa-tutaonana-saa-mbili', tokens: ['Sawa.', 'Tutaonana', 'saa', 'mbili', 'asubuhi!'], gloss: 'OK. See you at eight in the morning!', glossTokens: ['OK.', 'See', 'you', 'at', 'eight', 'in', 'the', 'morning!'], itemIds: ['sw-sawa', 'sw-tutaonana', 'sw-saa', 'sw-mbili', 'sw-asubuhi'], review: 'draft' },
  { id: 'sw-s-dl-nzuri-sana-jana-malindi', tokens: ['Nzuri', 'sana.', 'Jana', 'nilikwenda', 'Malindi.'], gloss: 'Very good. Yesterday I went to Malindi.', glossTokens: ['Very', 'good.', 'Yesterday', 'I', 'went', 'to', 'Malindi.'], itemIds: ['sw-nzuri', 'sw-sana', 'sw-jana', 'sw-nilikwenda'], review: 'draft' },
  { id: 'sw-s-dl-pole-malindi-ni-mbali', tokens: ['Pole,', 'Malindi', 'ni', 'mbali!'], gloss: 'Oh dear, Malindi is a long way!', glossTokens: ['Oh', 'dear,', 'Malindi', 'is', 'a', 'long', 'way!'], itemIds: ['sw-pole', 'sw-ni', 'sw-mbali'], review: 'draft' },
  { id: 'sw-s-dl-asante-nilikula-samaki', tokens: ['Asante.', 'Nilikula', 'samaki', 'na', 'wali.'], gloss: 'Thank you. I ate fish and rice.', glossTokens: ['Thank', 'you.', 'I', 'ate', 'fish', 'and', 'rice.'], itemIds: ['sw-asante', 'sw-nilikula', 'sw-samaki', 'sw-na', 'sw-wali'], review: 'draft' },
  { id: 'sw-s-dl-kesho-jumatatu-tutaonana', tokens: ['Nzuri!', 'Kesho', 'ni', 'Jumatatu.', 'Tutaonana', 'saa', 'tatu', 'asubuhi?'], gloss: 'Great! Tomorrow is Monday. See you at nine in the morning?', glossTokens: ['Great!', 'Tomorrow', 'is', 'Monday.', 'See', 'you', 'at', 'nine', 'in', 'the', 'morning?'], itemIds: ['sw-nzuri', 'sw-kesho', 'sw-ni', 'sw-jumatatu', 'sw-tutaonana', 'sw-saa', 'sw-tatu', 'sw-asubuhi'], review: 'draft' },
  { id: 'sw-s-dl-ndiyo-sawa-kwa-heri-baraka', tokens: ['Ndiyo,', 'sawa.', 'Kwa', 'heri,', 'Baraka!'], gloss: 'Yes, OK. Goodbye, Baraka!', glossTokens: ['Yes,', 'OK.', 'Goodbye,', 'Baraka!'], itemIds: ['sw-ndiyo', 'sw-sawa', 'sw-kwa-heri'], review: 'draft' },
]

export const dialogues: Dialogue[] = [
  {
    id: 'sw-d-neema-bus-stop',
    scene: 'You step out of Neema’s café in Dar es Salaam and ask her the way to the bus stop.',
    lines: [
      { speaker: 'neema', textId: 'sw-habari-za-asubuhi' },
      { speaker: 'learner', textId: 'sw-s-dl-nzuri-kituo-cha-basi', distractorIds: ['sw-s-leo-ni-jumatatu', 'sw-s-jana-nilikula-wali-na-samaki'] },
      { speaker: 'neema', textId: 'sw-s-dl-kiko-pale-karibu-na-benki' },
      { speaker: 'learner', textId: 'sw-s-dl-asante-ni-mbali', distractorIds: ['sw-s-nataka-kwenda-malindi', 'sw-s-ni-saa-moja-asubuhi'] },
      { speaker: 'neema', textId: 'sw-s-dl-hapana-si-mbali-nenda' },
      { speaker: 'learner', textId: 'sw-s-dl-asante-sana-mama', distractorIds: ['sw-s-matatu-iko-pale', 'sw-s-tutaonana-jumapili-saa-nne'] },
    ],
    review: 'draft',
  },
  {
    id: 'sw-d-baraka-trip-plan',
    scene: 'On Saturday morning in Mombasa, Baraka helps you plan a day trip up the coast to Malindi.',
    lines: [
      { speaker: 'baraka', textId: 'sw-s-dl-mambo-leo-ni-jumamosi' },
      { speaker: 'learner', textId: 'sw-s-dl-poa-nataka-kwenda-malindi', distractorIds: ['sw-s-jana-nilikwenda-benki', 'sw-s-dl-asante-ni-mbali'] },
      { speaker: 'baraka', textId: 'sw-s-dl-sawa-basi-saa-mbili' },
      { speaker: 'learner', textId: 'sw-s-kituo-cha-basi-kiko-wapi', distractorIds: ['sw-s-choo-kiko-wapi', 'sw-s-leo-ni-jumatatu'] },
      { speaker: 'baraka', textId: 'sw-s-dl-kiko-karibu-na-hoteli' },
      { speaker: 'learner', textId: 'sw-s-nauli-bei-gani', distractorIds: ['sw-s-embe-bei-gani', 'sw-s-samahani-ni-saa-ngapi'] },
      { speaker: 'baraka', textId: 'sw-s-dl-si-ghali-ni-rahisi-sana' },
      { speaker: 'learner', textId: 'sw-s-dl-sawa-tutaonana-saa-mbili', distractorIds: ['sw-s-dl-hapana-si-mbali-nenda', 'sw-s-jana-nilikula-wali-na-samaki'] },
    ],
    review: 'draft',
  },
  {
    id: 'sw-d-baraka-yesterday',
    scene: 'It is Sunday morning. Baraka asks how your trip to Malindi went yesterday.',
    lines: [
      { speaker: 'baraka', textId: 'sw-habari-za-asubuhi' },
      { speaker: 'learner', textId: 'sw-s-dl-nzuri-sana-jana-malindi', distractorIds: ['sw-s-tutaonana-jumapili-saa-nne', 'sw-s-dl-asante-ni-mbali'] },
      { speaker: 'baraka', textId: 'sw-s-dl-pole-malindi-ni-mbali' },
      { speaker: 'learner', textId: 'sw-s-dl-asante-nilikula-samaki', distractorIds: ['sw-s-sipendi-nyama', 'sw-s-matatu-iko-pale'] },
      { speaker: 'baraka', textId: 'sw-s-dl-kesho-jumatatu-tutaonana' },
      { speaker: 'learner', textId: 'sw-s-dl-ndiyo-sawa-kwa-heri-baraka', distractorIds: ['sw-s-dl-hapana-si-mbali-nenda', 'sw-s-leo-ijumaa-kesho-jumamosi'] },
    ],
    review: 'draft',
  },
]

export const week: TrackWeek = {
  number: 4,
  title: 'Getting around',
  outcome: 'By the end of this week you can ask where places are, follow simple directions, tell Swahili time, name the days and say a few things you did yesterday.',
  canSay: [
    { text: 'Choo kiko wapi?', gloss: 'where is the toilet?' },
    { text: 'Benki iko pale, kulia.', gloss: 'the bank is over there, on the right' },
    { text: 'Nenda moja kwa moja.', gloss: 'go straight on' },
    { text: 'Samahani, ni saa ngapi?', gloss: 'excuse me, what time is it?' },
    { text: 'Ni saa moja asubuhi.', gloss: 'it’s seven in the morning' },
    { text: 'Leo ni Jumatatu.', gloss: 'today is Monday' },
    { text: 'Nauli, bei gani?', gloss: 'how much is the fare?' },
    { text: 'Jana nilikwenda Malindi.', gloss: 'yesterday I went to Malindi' },
  ],
  status: 'ready',
  days: [
    {
      id: 'swahili-w4-d1', day: 1, title: 'Where is it?', outcome: 'Ask where the toilet, bank, hotel or a person is, with kiko, iko and yuko', minutes: 12, kind: 'learn',
      newItemIds: ['sw-wapi', 'sw-kiko', 'sw-iko', 'sw-yuko', 'sw-choo', 'sw-benki', 'sw-hoteli', 'sw-hospitali'],
      sentenceIds: ['sw-s-choo-kiko-wapi', 'sw-s-benki-iko-wapi', 'sw-s-samahani-hospitali-iko-wapi', 'sw-s-baraka-yuko-wapi', 'sw-s-hoteli-iko-wapi-tafadhali'],
      dialogueIds: [],
    },
    {
      id: 'swahili-w4-d2', day: 2, title: 'Left, right, straight on', outcome: 'Understand and give simple directions: here, over there, near, far, left, right and straight on', minutes: 12, kind: 'learn',
      newItemIds: ['sw-hapa', 'sw-pale', 'sw-karibu-na', 'sw-mbali', 'sw-kulia', 'sw-kushoto', 'sw-moja-kwa-moja', 'sw-nenda'],
      sentenceIds: ['sw-s-choo-kiko-hapa', 'sw-s-benki-iko-pale-kulia', 'sw-s-hoteli-karibu-na-benki', 'sw-s-hospitali-mbali-si-mbali', 'sw-s-nenda-moja-kwa-moja-kushoto'],
      dialogueIds: [],
    },
    {
      id: 'swahili-w4-d3', day: 3, title: 'Swahili time', outcome: 'Ask the time and tell it the Swahili way, counting the hours from sunrise', minutes: 13, kind: 'learn',
      newItemIds: ['sw-saa', 'sw-saa-ngapi', 'sw-asubuhi', 'sw-mchana', 'sw-jioni', 'sw-usiku', 'sw-basi'],
      sentenceIds: ['sw-s-samahani-ni-saa-ngapi', 'sw-s-ni-saa-moja-asubuhi', 'sw-s-ni-saa-sita-mchana', 'sw-s-ni-saa-kumi-jioni', 'sw-s-basi-ni-saa-mbili-asubuhi'],
      dialogueIds: [],
    },
    {
      id: 'swahili-w4-d4', day: 4, title: 'Days of the week', outcome: 'Name the seven days and say what day it is today and tomorrow', minutes: 12, kind: 'learn',
      newItemIds: ['sw-jumatatu', 'sw-jumanne', 'sw-jumatano', 'sw-alhamisi', 'sw-ijumaa', 'sw-jumamosi', 'sw-jumapili', 'sw-leo'],
      sentenceIds: ['sw-s-leo-ni-jumatatu', 'sw-s-kesho-ni-jumanne', 'sw-s-leo-jumatano-hapana-alhamisi', 'sw-s-leo-ijumaa-kesho-jumamosi', 'sw-s-tutaonana-jumapili-saa-nne'],
      dialogueIds: [],
    },
    {
      id: 'swahili-w4-d5', day: 5, title: 'Matatu, fares and yesterday', outcome: 'Find the bus stop, ask the fare and say where you went and what you ate yesterday', minutes: 15, kind: 'learn',
      newItemIds: ['sw-matatu', 'sw-kituo-cha-basi', 'sw-nauli', 'sw-kwenda', 'sw-jana', 'sw-nilikwenda', 'sw-nilikula'],
      sentenceIds: ['sw-s-matatu-iko-pale', 'sw-s-nauli-bei-gani', 'sw-s-nataka-kwenda-malindi', 'sw-s-jana-nilikwenda-benki', 'sw-s-jana-nilikula-wali-na-samaki'],
      dialogueIds: ['sw-d-neema-bus-stop'],
    },
    {
      id: 'swahili-w4-d6', day: 6, title: 'Review: places, days and time by ear', outcome: 'Spell the week’s place, day and time words from sound, including the double vowels in choo, saa and Ijumaa and the ki- of kiko and kituo', minutes: 12, kind: 'review',
      newItemIds: [],
      sentenceIds: ['sw-s-choo-kiko-wapi', 'sw-s-benki-iko-pale-kulia', 'sw-s-samahani-ni-saa-ngapi', 'sw-s-ni-saa-moja-asubuhi', 'sw-s-ni-saa-moja-usiku', 'sw-s-leo-ni-jumatatu', 'sw-s-mama-yako-yuko-wapi', 'sw-s-jana-nilikwenda-benki'],
      dialogueIds: [],
    },
    {
      id: 'swahili-w4-d7', day: 7, title: 'Conversation: a day out with Baraka', outcome: 'Plan a trip with Baraka (where, which bus, what time, how much) and tell him about it the next day', minutes: 14, kind: 'conversation',
      newItemIds: [],
      sentenceIds: ['sw-s-kituo-cha-basi-kiko-wapi', 'sw-s-matatu-iko-pale'],
      dialogueIds: ['sw-d-baraka-trip-plan', 'sw-d-baraka-yesterday'],
    },
  ],
}
