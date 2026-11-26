// Hausa Week 4: Getting around (unit checkpoint week; shipped in the ordinary seven-day shape for now).
// Standard (Kano-based) Hausa in Boko spelling with ɓ ɗ ƙ; tone and vowel length are not written.
// Sources:
//   research/bloom-curriculum-2026-11-26/SCOPE-ha.md (Week 4 scope: can-do, grammar, vocabulary)
//   https://kaikki.org/dictionary/Hausa/ (English Wiktionary Hausa extract, tools/data/ha.json): headword matches for
//     gida, masallaci, makaranta, asibiti, kusa, nesa, dama, lokaci, rana, Lahadi, Litinin, Talata, Laraba, Alhamis,
//     Jumma'a, Asabar, mota, Kano, Zariya
//   https://dumps.wikimedia.org/hawiki/latest/ (Hausa Wikipedia word counts, tools/data/wiki-ha.json.gz; attested at 5+
//     occurrences with the same hooked letters): ina, banki, tasha, nan, can, hagu, gaba, juya, tafi, ƙarfe, dare, yau,
//     gobe, jiya, zan, ranar, gidan, gidana, Juma'a
// Review: 'source-checked' only where the exact spelling matched one of the lists above; sentences and dialogues are 'draft'.

import type { Dialogue, LangItem, LangSentence, TrackWeek } from '../types.js'

const T = 'hausa'

export const items: LangItem[] = [
  // Day 1 — where is it?
  { id: 'ha-ina-where', text: 'ina?', gloss: 'where?', pos: 'question', sayItLike: 'EE-nah', accept: ['ina'], note: 'Ina…? asks where something is: Ina banki? It is the same ina that asks "how" in Ina kwana?', review: 'source-checked' },
  { id: 'ha-gida', text: 'gida', gloss: 'house, home', pos: 'noun', sayItLike: 'GEE-dah', note: 'Add -n to say whose house: gidan Musa (Musa’s house). "My house" is gidana.', review: 'source-checked' },
  { id: 'ha-masallaci', text: 'masallaci', gloss: 'mosque', pos: 'noun', sayItLike: 'mah-sal-LAH-chee', review: 'source-checked' },
  { id: 'ha-makaranta', text: 'makaranta', gloss: 'school', pos: 'noun', sayItLike: 'mah-kah-RAN-tah', review: 'source-checked' },
  { id: 'ha-asibiti', text: 'asibiti', gloss: 'hospital', pos: 'noun', sayItLike: 'ah-see-BEE-tee', review: 'source-checked' },
  { id: 'ha-banki', text: 'banki', gloss: 'bank', pos: 'noun', sayItLike: 'BAN-kee', review: 'source-checked' },

  // Day 2 — here, there, left, right
  { id: 'ha-nan', text: 'nan', gloss: 'here', pos: 'adverb', sayItLike: 'nan', note: 'To say where a place is, use yana after a masculine noun and tana after a feminine one: Banki yana nan; makaranta tana can.', review: 'source-checked' },
  { id: 'ha-can', text: 'can', gloss: 'there', pos: 'adverb', sayItLike: 'chan', note: 'c is always "ch": can sounds like "chan".', review: 'source-checked' },
  { id: 'ha-kusa', text: 'kusa', gloss: 'near', pos: 'adverb', sayItLike: 'KOO-sah', note: 'Near something is kusa da…: kusa da banki (near the bank).', review: 'source-checked' },
  { id: 'ha-nesa', text: 'nesa', gloss: 'far', pos: 'adverb', sayItLike: 'NEH-sah', review: 'source-checked' },
  { id: 'ha-dama', text: 'dama', gloss: 'right (side)', pos: 'noun', sayItLike: 'DAH-mah', note: 'You will also hear hannun dama, "the right hand".', review: 'source-checked' },
  { id: 'ha-hagu', text: 'hagu', gloss: 'left (side)', pos: 'noun', sayItLike: 'HAH-goo', note: 'Use your right hand, not your left, to give, take or eat.', review: 'source-checked' },
  { id: 'ha-gaba', text: 'gaba', gloss: 'ahead, in front', pos: 'noun', sayItLike: 'GAH-bah', review: 'source-checked' },
  { id: 'ha-juya', text: 'juya', gloss: 'to turn', pos: 'verb', sayItLike: 'JOO-yah', note: 'The plain verb is a command to one person: Juya hagu (turn left).', review: 'source-checked' },

  // Day 3 — what time is it? I will go
  { id: 'ha-karfe', text: 'ƙarfe', gloss: "o'clock; iron", pos: 'noun', sayItLike: 'K’AR-feh', note: 'Ƙarfe + a number tells the hour: ƙarfe uku (three o’clock). Ask the time with Ƙarfe nawa ne?', review: 'source-checked' },
  { id: 'ha-lokaci', text: 'lokaci', gloss: 'time', pos: 'noun', sayItLike: 'loh-KAH-chee', review: 'source-checked' },
  { id: 'ha-dare', text: 'dare', gloss: 'night', pos: 'noun', sayItLike: 'DAH-reh', note: 'Dare ya yi means "night has come".', review: 'source-checked' },
  { id: 'ha-tafi', text: 'tafi', gloss: 'to go', pos: 'verb', sayItLike: 'TAH-fee', note: 'No word for "to" is needed before a place: Zan tafi gida (I’ll go home).', review: 'source-checked' },
  { id: 'ha-zan', text: 'zan', gloss: 'I will', pos: 'pronoun', sayItLike: 'zan', note: 'The future goes on the pronoun: zan (I will), za ka / za ki (you, m / f), zai (he), za ta (she), za mu (we), za su (they). The verb stays the same: Zan tafi.', review: 'source-checked' },

  // Day 4 — the days of the week
  { id: 'ha-rana', text: 'rana', gloss: 'day; sun', pos: 'noun', sayItLike: 'RAH-nah', note: 'Before a day’s name it becomes ranar: ranar Litinin (on Monday).', review: 'source-checked' },
  { id: 'ha-lahadi', text: 'Lahadi', gloss: 'Sunday', pos: 'noun', sayItLike: 'lah-HAH-dee', note: 'Most day names come from Arabic; Lahadi means "the first".', review: 'source-checked' },
  { id: 'ha-litinin', text: 'Litinin', gloss: 'Monday', pos: 'noun', sayItLike: 'lee-tee-NIN', review: 'source-checked' },
  { id: 'ha-talata', text: 'Talata', gloss: 'Tuesday', pos: 'noun', sayItLike: 'tah-LAH-tah', review: 'source-checked' },
  { id: 'ha-laraba', text: 'Laraba', gloss: 'Wednesday', pos: 'noun', sayItLike: 'lah-RAH-bah', review: 'source-checked' },
  { id: 'ha-alhamis', text: 'Alhamis', gloss: 'Thursday', pos: 'noun', sayItLike: 'al-hah-MEES', review: 'source-checked' },
  { id: 'ha-jummaa', text: "Jumma'a", gloss: 'Friday', pos: 'noun', sayItLike: 'JOOM-mah-ah (with a catch before the last a)', accept: ['Jumma’a', 'Jummaʼa', "Juma'a", 'Juma’a', 'Jumaʼa'], note: 'Friday midday prayer makes it the busiest day at the mosque; many shops close for a while.', review: 'source-checked' },
  { id: 'ha-asabar', text: 'Asabar', gloss: 'Saturday', pos: 'noun', sayItLike: 'ah-sah-BAR', review: 'source-checked' },

  // Day 5 — today, tomorrow, yesterday, travelling
  { id: 'ha-yau', text: 'yau', gloss: 'today', pos: 'adverb', sayItLike: 'yow (as in "now")', review: 'source-checked' },
  { id: 'ha-gobe', text: 'gobe', gloss: 'tomorrow', pos: 'adverb', sayItLike: 'GOH-beh', note: 'The same gobe as in Sai gobe.', review: 'source-checked' },
  { id: 'ha-jiya', text: 'jiya', gloss: 'yesterday', pos: 'adverb', sayItLike: 'JEE-yah', note: 'For what you did yesterday, use na (I did), as in Na gode: Jiya na tafi kasuwa.', review: 'source-checked' },
  { id: 'ha-mota', text: 'mota', gloss: 'car', pos: 'noun', sayItLike: 'MOH-tah', note: 'Feminine, so mota tana nan (the car is here).', review: 'source-checked' },
  { id: 'ha-tasha', text: 'tasha', gloss: 'motor park', pos: 'noun', sayItLike: 'TAH-shah', note: 'Where shared cars and buses leave for other towns; also a bus or railway station.', review: 'source-checked' },
  { id: 'ha-kano', text: 'Kano', gloss: 'Kano (a city)', pos: 'noun', sayItLike: 'KAH-noh', note: 'Aisha’s city, the largest in northern Nigeria.', review: 'source-checked' },
  { id: 'ha-zariya', text: 'Zariya', gloss: 'Zaria (a city)', pos: 'noun', sayItLike: 'ZAH-ree-yah', accept: ['Zaria'], note: 'The Hausa spelling of Zaria, Malam Musa’s town.', review: 'source-checked' },
]

export const sentences: LangSentence[] = [
  // Day 1
  { id: 'ha-s-ina-banki', tokens: ['Ina', 'banki?'], gloss: 'Where is the bank?', glossTokens: ['Where', 'is', 'the', 'bank?'], itemIds: ['ha-ina-where', 'ha-banki'], review: 'draft' },
  { id: 'ha-s-ina-makaranta-malam', tokens: ['Ina', 'makaranta,', 'Malam?'], gloss: 'Where is the school, sir?', glossTokens: ['Where', 'is', 'the', 'school,', 'sir?'], itemIds: ['ha-ina-where', 'ha-makaranta', 'ha-malam'], review: 'draft' },
  { id: 'ha-s-makaranta-ce-a-a-asibiti-ne', tokens: ['Makaranta', 'ce?', "A'a,", 'asibiti', 'ne.'], gloss: "Is it a school? No, it's a hospital.", glossTokens: ['Is', 'it', 'a', 'school?', 'No,', "it's", 'a', 'hospital.'], itemIds: ['ha-makaranta', 'ha-ce', 'ha-a-a', 'ha-asibiti', 'ha-ne'], review: 'draft' },
  { id: 'ha-s-ina-gidan-malam-musa', tokens: ['Ina', 'gidan', 'Malam', 'Musa?'], gloss: "Where is Malam Musa's house?", glossTokens: ['Where', 'is', 'Malam', "Musa's", 'house?'], itemIds: ['ha-ina-where', 'ha-gida', 'ha-malam', 'ha-musa'], review: 'draft' },
  { id: 'ha-s-yi-hakuri-ina-masallaci', tokens: ['Yi', 'haƙuri,', 'ina', 'masallaci?'], gloss: 'Sorry, where is the mosque?', glossTokens: ['Sorry,', 'where', 'is', 'the', 'mosque?'], itemIds: ['ha-yi-hakuri', 'ha-ina-where', 'ha-masallaci'], review: 'draft' },
  // Day 2
  { id: 'ha-s-banki-yana-kusa', tokens: ['Banki', 'yana', 'kusa.'], gloss: 'The bank is near.', glossTokens: ['The', 'bank', 'is', 'near.'], itemIds: ['ha-banki', 'ha-kusa'], review: 'draft' },
  { id: 'ha-s-makaranta-tana-nesa', tokens: ['Makaranta', 'tana', 'nesa?'], gloss: 'Is the school far?', glossTokens: ['Is', 'the', 'school', 'far?'], itemIds: ['ha-makaranta', 'ha-nesa'], review: 'draft' },
  { id: 'ha-s-masallaci-yana-can', tokens: ['Masallaci', 'yana', 'can.'], gloss: 'The mosque is over there.', glossTokens: ['The', 'mosque', 'is', 'over', 'there.'], itemIds: ['ha-masallaci', 'ha-can'], review: 'draft' },
  { id: 'ha-s-asibiti-yana-kusa-da-banki', tokens: ['Asibiti', 'yana', 'kusa', 'da', 'banki.'], gloss: 'The hospital is near the bank.', glossTokens: ['The', 'hospital', 'is', 'near', 'the', 'bank.'], itemIds: ['ha-asibiti', 'ha-kusa', 'ha-banki'], review: 'draft' },
  { id: 'ha-s-juya-dama', tokens: ['Juya', 'dama.'], gloss: 'Turn right.', glossTokens: ['Turn', 'right.'], itemIds: ['ha-juya', 'ha-dama'], review: 'draft' },
  { id: 'ha-s-a-a-juya-hagu', tokens: ["A'a,", 'juya', 'hagu.'], gloss: 'No, turn left.', glossTokens: ['No,', 'turn', 'left.'], itemIds: ['ha-a-a', 'ha-juya', 'ha-hagu'], review: 'draft' },
  // Day 3
  { id: 'ha-s-karfe-nawa-ne', tokens: ['Ƙarfe', 'nawa', 'ne?'], gloss: 'What time is it?', glossTokens: ['What', 'time', 'is', 'it?'], itemIds: ['ha-karfe', 'ha-nawa', 'ha-ne'], review: 'draft' },
  { id: 'ha-s-karfe-uku-ne', tokens: ['Ƙarfe', 'uku', 'ne.'], gloss: "It's three o'clock.", glossTokens: ["It's", 'three', "o'clock."], itemIds: ['ha-karfe', 'ha-uku', 'ha-ne'], review: 'draft' },
  { id: 'ha-s-zan-tafi-gida', tokens: ['Zan', 'tafi', 'gida.'], gloss: "I'll go home.", glossTokens: ["I'll", 'go', 'home.'], itemIds: ['ha-zan', 'ha-tafi', 'ha-gida'], review: 'draft' },
  { id: 'ha-s-zan-tafi-kasuwa-karfe-goma', tokens: ['Zan', 'tafi', 'kasuwa', 'ƙarfe', 'goma.'], gloss: "I'll go to the market at ten o'clock.", glossTokens: ["I'll", 'go', 'to', 'the', 'market', 'at', 'ten', "o'clock."], itemIds: ['ha-zan', 'ha-tafi', 'ha-kasuwa', 'ha-karfe', 'ha-goma'], review: 'draft' },
  { id: 'ha-s-dare-ya-yi-sai-da-safe', tokens: ['Dare', 'ya', 'yi.', 'Sai', 'da', 'safe!'], gloss: "It's night. Good night!", glossTokens: ["It's", 'night.', 'Good', 'night!'], itemIds: ['ha-dare', 'ha-sai-da-safe'], review: 'draft' },
  { id: 'ha-s-ba-ni-da-lokaci', tokens: ['Ba', 'ni', 'da', 'lokaci.'], gloss: "I don't have time.", glossTokens: ['I', "don't", 'have', 'time.'], itemIds: ['ha-ba-ni-da', 'ha-lokaci'], review: 'draft' },
  { id: 'ha-s-tafi-gaba-juya-dama', tokens: ['Tafi', 'gaba,', 'juya', 'dama.'], gloss: 'Go straight ahead, then turn right.', glossTokens: ['Go', 'straight', 'ahead,', 'then', 'turn', 'right.'], itemIds: ['ha-tafi', 'ha-gaba', 'ha-juya', 'ha-dama'], review: 'draft' },
  // Day 4
  { id: 'ha-s-zan-tafi-masallaci-ranar-jummaa', tokens: ['Zan', 'tafi', 'masallaci', 'ranar', "Jumma'a."], gloss: "I'll go to the mosque on Friday.", glossTokens: ["I'll", 'go', 'to', 'the', 'mosque', 'on', 'Friday.'], itemIds: ['ha-zan', 'ha-tafi', 'ha-masallaci', 'ha-rana', 'ha-jummaa'], review: 'draft' },
  { id: 'ha-s-zan-tafi-banki-ranar-litinin', tokens: ['Zan', 'tafi', 'banki', 'ranar', 'Litinin.'], gloss: "I'll go to the bank on Monday.", glossTokens: ["I'll", 'go', 'to', 'the', 'bank', 'on', 'Monday.'], itemIds: ['ha-zan', 'ha-tafi', 'ha-banki', 'ha-rana', 'ha-litinin'], review: 'draft' },
  { id: 'ha-s-lahadi-zuwa-laraba', tokens: ['Lahadi,', 'Litinin,', 'Talata,', 'Laraba.'], gloss: 'Sunday, Monday, Tuesday, Wednesday.', glossTokens: ['Sunday,', 'Monday,', 'Tuesday,', 'Wednesday.'], itemIds: ['ha-lahadi', 'ha-litinin', 'ha-talata', 'ha-laraba'], review: 'draft' },
  { id: 'ha-s-alhamis-zuwa-asabar', tokens: ['Alhamis,', "Jumma'a,", 'Asabar.'], gloss: 'Thursday, Friday, Saturday.', glossTokens: ['Thursday,', 'Friday,', 'Saturday.'], itemIds: ['ha-alhamis', 'ha-jummaa', 'ha-asabar'], review: 'draft' },
  { id: 'ha-s-sai-ranar-talata', tokens: ['Sai', 'ranar', 'Talata!'], gloss: 'See you on Tuesday!', glossTokens: ['See', 'you', 'on', 'Tuesday!'], itemIds: ['ha-rana', 'ha-talata'], review: 'draft' },
  { id: 'ha-s-ranar-laraba-ba-ni-da-lokaci', tokens: ['Ranar', 'Laraba,', 'ba', 'ni', 'da', 'lokaci.'], gloss: "On Wednesday I don't have time.", glossTokens: ['On', 'Wednesday', 'I', "don't", 'have', 'time.'], itemIds: ['ha-rana', 'ha-laraba', 'ha-ba-ni-da', 'ha-lokaci'], review: 'draft' },
  // Day 5
  { id: 'ha-s-yau-zan-tafi-tasha', tokens: ['Yau', 'zan', 'tafi', 'tasha.'], gloss: "Today I'll go to the motor park.", glossTokens: ['Today', "I'll", 'go', 'to', 'the', 'motor', 'park.'], itemIds: ['ha-yau', 'ha-zan', 'ha-tafi', 'ha-tasha'], review: 'draft' },
  { id: 'ha-s-gobe-zan-tafi-zariya', tokens: ['Gobe', 'zan', 'tafi', 'Zariya.'], gloss: "Tomorrow I'll go to Zaria.", glossTokens: ['Tomorrow', "I'll", 'go', 'to', 'Zaria.'], itemIds: ['ha-gobe', 'ha-zan', 'ha-tafi', 'ha-zariya'], review: 'draft' },
  { id: 'ha-s-jiya-na-tafi-kano', tokens: ['Jiya', 'na', 'tafi', 'Kano.'], gloss: 'Yesterday I went to Kano.', glossTokens: ['Yesterday', 'I', 'went', 'to', 'Kano.'], itemIds: ['ha-jiya', 'ha-tafi', 'ha-kano'], review: 'draft' },
  { id: 'ha-s-ina-da-mota', tokens: ['Ina', 'da', 'mota.'], gloss: 'I have a car.', glossTokens: ['I', 'have', 'a', 'car.'], itemIds: ['ha-ina-da', 'ha-mota'], review: 'draft' },
  { id: 'ha-s-sai-gobe-karfe-takwas', tokens: ['Sai', 'gobe,', 'ƙarfe', 'takwas.'], gloss: "See you tomorrow at eight o'clock.", glossTokens: ['See', 'you', 'tomorrow', 'at', 'eight', "o'clock."], itemIds: ['ha-sai-gobe', 'ha-gobe', 'ha-karfe', 'ha-takwas'], review: 'draft' },
  // Day 5 dialogue
  { id: 'ha-s-yi-hakuri-malam-ina-tasha', tokens: ['Yi', 'haƙuri,', 'Malam.', 'Ina', 'tasha?'], gloss: 'Sorry, sir. Where is the motor park?', glossTokens: ['Sorry,', 'sir.', 'Where', 'is', 'the', 'motor', 'park?'], itemIds: ['ha-yi-hakuri', 'ha-malam', 'ha-ina-where', 'ha-tasha'], review: 'draft' },
  { id: 'ha-s-tasha-tana-nesa', tokens: ['Tasha', 'tana', 'nesa.'], gloss: 'The motor park is far.', glossTokens: ['The', 'motor', 'park', 'is', 'far.'], itemIds: ['ha-tasha', 'ha-nesa'], review: 'draft' },
  // Day 7 (conversation)
  { id: 'ha-s-yana-can', tokens: ['Yana', 'can?'], gloss: 'Is it over there?', glossTokens: ['Is', 'it', 'over', 'there?'], itemIds: ['ha-can'], review: 'draft' },
  { id: 'ha-s-gidana-yana-kusa-da-masallaci', tokens: ['Gidana', 'yana', 'kusa', 'da', 'masallaci.'], gloss: 'My house is near the mosque.', glossTokens: ['My', 'house', 'is', 'near', 'the', 'mosque.'], itemIds: ['ha-gida', 'ha-kusa', 'ha-masallaci'], review: 'draft' },
  { id: 'ha-s-karfe-nawa-malam', tokens: ['Ƙarfe', 'nawa,', 'Malam?'], gloss: 'At what time, sir?', glossTokens: ['At', 'what', 'time,', 'sir?'], itemIds: ['ha-karfe', 'ha-nawa', 'ha-malam'], review: 'draft' },
  { id: 'ha-s-gobe-karfe-hudu', tokens: ['Gobe,', 'ƙarfe', 'huɗu.'], gloss: "Tomorrow, at four o'clock.", glossTokens: ['Tomorrow,', 'at', 'four', "o'clock."], itemIds: ['ha-gobe', 'ha-karfe', 'ha-hudu'], review: 'draft' },
  { id: 'ha-s-gobe-ba-ni-da-lokaci', tokens: ['Gobe', 'ba', 'ni', 'da', 'lokaci.'], gloss: "Tomorrow I don't have time.", glossTokens: ['Tomorrow', 'I', "don't", 'have', 'time.'], itemIds: ['ha-gobe', 'ha-ba-ni-da', 'ha-lokaci'], review: 'draft' },
  { id: 'ha-s-to-ranar-asabar', tokens: ['To,', 'ranar', 'Asabar?'], gloss: 'All right, on Saturday?', glossTokens: ['All', 'right,', 'on', 'Saturday?'], itemIds: ['ha-to', 'ha-rana', 'ha-asabar'], review: 'draft' },
  { id: 'ha-s-i-ranar-asabar-karfe-hudu', tokens: ['I,', 'ranar', 'Asabar,', 'ƙarfe', 'huɗu.'], gloss: "Yes, on Saturday, at four o'clock.", glossTokens: ['Yes,', 'on', 'Saturday,', 'at', 'four', "o'clock."], itemIds: ['ha-i', 'ha-rana', 'ha-asabar', 'ha-karfe', 'ha-hudu'], review: 'draft' },
  { id: 'ha-s-to-sai-ranar-asabar', tokens: ['To,', 'sai', 'ranar', 'Asabar.'], gloss: 'Okay, see you on Saturday.', glossTokens: ['Okay,', 'see', 'you', 'on', 'Saturday.'], itemIds: ['ha-to', 'ha-rana', 'ha-asabar'], review: 'draft' },
]

export const dialogues: Dialogue[] = [
  {
    id: 'ha-d-way-to-the-motor-park',
    scene: 'One afternoon in Zaria you meet Malam Musa outside the mosque. You need the motor park.',
    lines: [
      { speaker: 'musa', textId: 'ha-sannu' },
      { speaker: 'learner', textId: 'ha-s-yi-hakuri-malam-ina-tasha', distractorIds: ['ha-s-ina-kwana-malam', 'ha-s-zan-tafi-gida'] },
      { speaker: 'musa', textId: 'ha-s-tasha-tana-nesa' },
      { speaker: 'learner', textId: 'ha-s-ina-da-mota', distractorIds: ['ha-s-karfe-uku-ne', 'ha-s-dare-ya-yi-sai-da-safe'] },
      { speaker: 'musa', textId: 'ha-s-tafi-gaba-juya-dama' },
      { speaker: 'learner', textId: 'ha-s-na-gode-ranka-ya-dade', distractorIds: ['ha-s-a-a-juya-hagu', 'ha-s-sai-ranar-talata'] },
    ],
    review: 'draft',
  },
  {
    id: 'ha-d-way-to-the-bank',
    scene: 'You have just arrived in Zaria. Malam Musa is walking home from the mosque, and you need a bank.',
    lines: [
      { speaker: 'musa', textId: 'ha-s-sannu-barka-da-zuwa' },
      { speaker: 'learner', textId: 'ha-s-ina-banki', distractorIds: ['ha-s-jiya-na-tafi-kano', 'ha-s-karfe-uku-ne'] },
      { speaker: 'musa', textId: 'ha-s-banki-yana-kusa' },
      { speaker: 'learner', textId: 'ha-s-yana-can', distractorIds: ['ha-s-makaranta-tana-nesa', 'ha-s-gobe-zan-tafi-zariya'] },
      { speaker: 'musa', textId: 'ha-s-a-a-juya-hagu' },
      { speaker: 'learner', textId: 'ha-s-na-gode-ranka-ya-dade', distractorIds: ['ha-s-ba-ni-da-lokaci', 'ha-s-ina-makaranta-malam'] },
      { speaker: 'musa', textId: 'ha-sai-an-jima' },
      { speaker: 'learner', textId: 'ha-s-sai-an-jima-malam', distractorIds: ['ha-s-ina-kwana-malam', 'ha-s-dare-ya-yi-sai-da-safe'] },
    ],
    review: 'draft',
  },
  {
    id: 'ha-d-a-time-to-visit',
    scene: 'Before you leave, Malam Musa invites you to visit him at home.',
    lines: [
      { speaker: 'musa', textId: 'ha-s-gidana-yana-kusa-da-masallaci' },
      { speaker: 'learner', textId: 'ha-s-karfe-nawa-malam', distractorIds: ['ha-s-yi-hakuri-malam-ina-tasha', 'ha-s-ina-da-mota'] },
      { speaker: 'musa', textId: 'ha-s-gobe-karfe-hudu' },
      { speaker: 'learner', textId: 'ha-s-gobe-ba-ni-da-lokaci', distractorIds: ['ha-s-jiya-na-tafi-kano', 'ha-s-to-na-saya'] },
      { speaker: 'musa', textId: 'ha-s-to-ranar-asabar' },
      { speaker: 'learner', textId: 'ha-s-i-ranar-asabar-karfe-hudu', distractorIds: ['ha-s-ranar-laraba-ba-ni-da-lokaci', 'ha-s-karfe-nawa-ne'] },
      { speaker: 'musa', textId: 'ha-s-to-sai-ranar-asabar' },
      { speaker: 'learner', textId: 'ha-na-gode-kwarai', distractorIds: ['ha-s-ina-banki', 'ha-yi-hakuri'] },
    ],
    review: 'draft',
  },
]

export const week: TrackWeek = {
  number: 4,
  title: 'Getting around',
  outcome: 'By the end of this week you can ask where places are, follow simple directions, tell the time on the hour, name the days and say where you will go.',
  canSay: [
    { text: 'Ina banki?', gloss: 'where is the bank?' },
    { text: 'Yana kusa', gloss: "it's near" },
    { text: 'Juya hagu', gloss: 'turn left' },
    { text: 'Tafi gaba', gloss: 'go straight ahead' },
    { text: 'Ƙarfe nawa ne?', gloss: 'what time is it?' },
    { text: 'Ƙarfe uku ne', gloss: "it's three o'clock" },
    { text: 'Zan tafi gida', gloss: "I'll go home" },
    { text: 'Gobe zan tafi Zariya', gloss: "tomorrow I'll go to Zaria" },
    { text: 'Sai ranar Asabar', gloss: 'see you on Saturday' },
  ],
  status: 'ready',
  days: [
    {
      id: `${T}-w4-d1`, day: 1, title: 'Where is the bank?', outcome: 'Ask where a school, mosque, hospital, bank or house is.', minutes: 12, kind: 'learn',
      newItemIds: ['ha-ina-where', 'ha-gida', 'ha-masallaci', 'ha-makaranta', 'ha-asibiti', 'ha-banki'],
      sentenceIds: ['ha-s-ina-banki', 'ha-s-ina-makaranta-malam', 'ha-s-makaranta-ce-a-a-asibiti-ne', 'ha-s-ina-gidan-malam-musa', 'ha-s-yi-hakuri-ina-masallaci'],
      dialogueIds: [],
    },
    {
      id: `${T}-w4-d2`, day: 2, title: 'Near, far, left and right', outcome: 'Say whether a place is here, there, near or far, and follow left and right.', minutes: 13, kind: 'learn',
      newItemIds: ['ha-nan', 'ha-can', 'ha-kusa', 'ha-nesa', 'ha-dama', 'ha-hagu', 'ha-gaba', 'ha-juya'],
      sentenceIds: ['ha-s-banki-yana-kusa', 'ha-s-makaranta-tana-nesa', 'ha-s-masallaci-yana-can', 'ha-s-asibiti-yana-kusa-da-banki', 'ha-s-juya-dama', 'ha-s-a-a-juya-hagu'],
      dialogueIds: [],
    },
    {
      id: `${T}-w4-d3`, day: 3, title: 'What time is it? I will go', outcome: 'Ask and tell the time on the hour, and say where you will go.', minutes: 13, kind: 'learn',
      newItemIds: ['ha-karfe', 'ha-lokaci', 'ha-dare', 'ha-tafi', 'ha-zan'],
      sentenceIds: ['ha-s-karfe-nawa-ne', 'ha-s-karfe-uku-ne', 'ha-s-zan-tafi-gida', 'ha-s-zan-tafi-kasuwa-karfe-goma', 'ha-s-dare-ya-yi-sai-da-safe', 'ha-s-ba-ni-da-lokaci', 'ha-s-tafi-gaba-juya-dama'],
      dialogueIds: [],
    },
    {
      id: `${T}-w4-d4`, day: 4, title: 'Lahadi to Asabar', outcome: 'Name the seven days and say on which day you will go somewhere.', minutes: 13, kind: 'learn',
      newItemIds: ['ha-rana', 'ha-lahadi', 'ha-litinin', 'ha-talata', 'ha-laraba', 'ha-alhamis', 'ha-jummaa', 'ha-asabar'],
      sentenceIds: ['ha-s-zan-tafi-masallaci-ranar-jummaa', 'ha-s-zan-tafi-banki-ranar-litinin', 'ha-s-lahadi-zuwa-laraba', 'ha-s-alhamis-zuwa-asabar', 'ha-s-sai-ranar-talata', 'ha-s-ranar-laraba-ba-ni-da-lokaci'],
      dialogueIds: [],
    },
    {
      id: `${T}-w4-d5`, day: 5, title: 'Today, tomorrow, yesterday', outcome: 'Say where you went yesterday and where you will go today or tomorrow, and ask for the motor park.', minutes: 14, kind: 'learn',
      newItemIds: ['ha-yau', 'ha-gobe', 'ha-jiya', 'ha-mota', 'ha-tasha', 'ha-kano', 'ha-zariya'],
      sentenceIds: ['ha-s-yau-zan-tafi-tasha', 'ha-s-gobe-zan-tafi-zariya', 'ha-s-jiya-na-tafi-kano', 'ha-s-ina-da-mota', 'ha-s-sai-gobe-karfe-takwas'],
      dialogueIds: ['ha-d-way-to-the-motor-park'],
    },
    {
      id: `${T}-w4-d6`, day: 6, title: 'Review: ƙarfe, Jumma’a, yana or tana', outcome: 'Spell ƙarfe and Jumma’a with the hook and the apostrophe, and choose yana or tana to say where a place is.', minutes: 12, kind: 'review',
      newItemIds: [],
      sentenceIds: ['ha-s-makaranta-ce-a-a-asibiti-ne', 'ha-s-ina-gidan-malam-musa', 'ha-s-masallaci-yana-can', 'ha-s-makaranta-tana-nesa', 'ha-s-asibiti-yana-kusa-da-banki', 'ha-s-karfe-uku-ne', 'ha-s-zan-tafi-kasuwa-karfe-goma', 'ha-s-zan-tafi-masallaci-ranar-jummaa', 'ha-s-alhamis-zuwa-asabar', 'ha-s-tasha-tana-nesa', 'ha-s-gobe-zan-tafi-zariya'],
      dialogueIds: [],
    },
    {
      id: `${T}-w4-d7`, day: 7, title: 'Conversation: Malam Musa shows the way', outcome: 'Ask Malam Musa the way in Zaria and agree a day and time to visit him.', minutes: 14, kind: 'conversation',
      newItemIds: [],
      sentenceIds: ['ha-s-yana-can', 'ha-s-gidana-yana-kusa-da-masallaci', 'ha-s-karfe-nawa-malam', 'ha-s-gobe-karfe-hudu', 'ha-s-gobe-ba-ni-da-lokaci', 'ha-s-to-ranar-asabar', 'ha-s-i-ranar-asabar-karfe-hudu', 'ha-s-to-sai-ranar-asabar'],
      dialogueIds: ['ha-d-way-to-the-bank', 'ha-d-a-time-to-visit'],
    },
  ],
}
