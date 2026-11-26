// Hausa Week 3: Food and the market.
// Standard (Kano-based) Hausa in Boko spelling with ɓ ɗ ƙ; tone and vowel length are not written.
// Sources:
//   research/bloom-curriculum-2026-11-26/SCOPE-ha.md (Week 3 scope: can-do, grammar, vocabulary)
//   https://kaikki.org/dictionary/Hausa/ (English Wiktionary Hausa extract, tools/data/ha.json): headword matches for
//     ruwa, shinkafa, nama, kifi, kaza, ƙwai, tuwo, miya, shayi, sukari, mai, albasa, barkono, ayaba, lemo, kasuwa, kuɗi,
//     naira, dubu, yawa
//   https://dumps.wikimedia.org/hawiki/latest/ (Hausa Wikipedia word counts, tools/data/wiki-ha.json.gz; attested at 5+
//     occurrences with the same hooked letters): abinci, wake, burodi, madara, gishiri, tumatir, shago, so, son, tsada,
//     araha, arha, rage, mini, akwai, babu, saya, kaɗan, daɗi, lemu
// Review: 'source-checked' only where the exact spelling matched one of the lists above; sentences and dialogues are 'draft'.

import type { Dialogue, LangItem, LangSentence, TrackWeek } from '../types.js'

const T = 'hausa'

export const items: LangItem[] = [
  // Day 1 — food and drink
  { id: 'ha-abinci', text: 'abinci', gloss: 'food', pos: 'noun', sayItLike: 'ah-BIN-chee', note: 'c in Hausa always sounds like the ch in "church".', review: 'source-checked' },
  { id: 'ha-ruwa', text: 'ruwa', gloss: 'water', pos: 'noun', sayItLike: 'ROO-wah', review: 'source-checked' },
  { id: 'ha-shinkafa', text: 'shinkafa', gloss: 'rice', pos: 'noun', sayItLike: 'shin-KAH-fah', review: 'source-checked' },
  { id: 'ha-wake', text: 'wake', gloss: 'beans', pos: 'noun', sayItLike: 'WAH-keh', note: 'Da joins two foods: shinkafa da wake (rice and beans).', review: 'source-checked' },
  { id: 'ha-nama', text: 'nama', gloss: 'meat', pos: 'noun', sayItLike: 'NAH-mah', review: 'source-checked' },
  { id: 'ha-kifi', text: 'kifi', gloss: 'fish', pos: 'noun', sayItLike: 'KEE-fee', review: 'source-checked' },
  { id: 'ha-kaza', text: 'kaza', gloss: 'chicken', pos: 'noun', sayItLike: 'KAH-zah', note: 'Feminine, so it takes ce: Kaza ce (it’s chicken).', review: 'source-checked' },
  { id: 'ha-kwai', text: 'ƙwai', gloss: 'egg', pos: 'noun', sayItLike: 'k’wai (popped k)', note: 'ƙw is one sound: a popped k with rounded lips.', review: 'source-checked' },

  // Day 2 — I want, I don't want, give me
  { id: 'ha-ina-so', text: 'Ina so', gloss: 'I want', pos: 'phrase', literal: 'I am wanting', sayItLike: 'ee-nah SOH', note: 'Ina so is "I want"; swap ina for kana / kina (you, m / f), yana (he) or tana (she) for other people. Before a noun so becomes son: Ina son shayi.', review: 'source-checked' },
  { id: 'ha-ba-na-so', text: 'Ba na so', gloss: "I don't want", pos: 'phrase', literal: 'not I am wanting', sayItLike: 'bah nah SOH', note: 'Before a noun it is Ba na son…: Ba na son madara.', review: 'source-checked' },
  { id: 'ha-ba-ni', text: 'ba ni', gloss: 'give me', pos: 'phrase', sayItLike: 'BAH nee', note: 'Ba ni ruwa = give me water. Don’t mix it up with Ba ni da (I don’t have).', review: 'source-checked' },
  { id: 'ha-burodi', text: 'burodi', gloss: 'bread', pos: 'noun', sayItLike: 'boo-ROH-dee', review: 'source-checked' },
  { id: 'ha-shayi', text: 'shayi', gloss: 'tea', pos: 'noun', sayItLike: 'SHAH-yee', review: 'source-checked' },
  { id: 'ha-madara', text: 'madara', gloss: 'milk', pos: 'noun', sayItLike: 'mah-DAH-rah', review: 'source-checked' },
  { id: 'ha-sukari', text: 'sukari', gloss: 'sugar', pos: 'noun', sayItLike: 'soo-KAH-ree', review: 'source-checked' },
  { id: 'ha-lemo', text: 'lemo', gloss: 'orange; soft drink', pos: 'noun', sayItLike: 'LEH-moh', accept: ['lemu'], note: 'In Kano a "lemo" is often a bottle of soft drink as well as an orange.', review: 'source-checked' },

  // Day 3 — at the market: is there any…?
  { id: 'ha-kasuwa', text: 'kasuwa', gloss: 'market', pos: 'noun', sayItLike: 'KAH-soo-wah', review: 'source-checked' },
  { id: 'ha-shago', text: 'shago', gloss: 'shop', pos: 'noun', sayItLike: 'SHAH-goh', review: 'source-checked' },
  { id: 'ha-akwai', text: 'akwai', gloss: 'there is', pos: 'particle', sayItLike: 'ah-KWAI', note: 'Akwai… means "there is"; babu… means "there isn’t any". Raise your voice at the end to ask: Akwai tumatir?', review: 'source-checked' },
  { id: 'ha-babu', text: 'babu', gloss: "there isn't", pos: 'particle', sayItLike: 'BAH-boo', note: 'The same babu as in Babu damuwa (there is no worry).', review: 'source-checked' },
  { id: 'ha-tumatir', text: 'tumatir', gloss: 'tomato', pos: 'noun', sayItLike: 'too-MAH-teer', review: 'source-checked' },
  { id: 'ha-albasa', text: 'albasa', gloss: 'onion', pos: 'noun', sayItLike: 'al-BAH-sah', review: 'source-checked' },
  { id: 'ha-barkono', text: 'barkono', gloss: 'pepper', pos: 'noun', sayItLike: 'bar-KOH-noh', note: 'Hot chilli pepper, ground or fresh.', review: 'source-checked' },
  { id: 'ha-mai', text: 'mai', gloss: 'oil', pos: 'noun', sayItLike: 'my', note: 'Cooking oil; also petrol at a filling station.', review: 'source-checked' },
  { id: 'ha-gishiri', text: 'gishiri', gloss: 'salt', pos: 'noun', sayItLike: 'gee-SHEE-ree', review: 'source-checked' },

  // Day 4 — how much is it?
  { id: 'ha-nawa-ne', text: 'Nawa ne?', gloss: 'how much is it?', pos: 'question', literal: 'how much is (it)?', sayItLike: 'NAH-wah neh', note: 'Point and ask Nawa ne? You may also hear Nawa ce? when the thing is feminine.', review: 'source-checked' },
  { id: 'ha-kudi', text: 'kuɗi', gloss: 'money', pos: 'noun', sayItLike: 'KOO-dee (inward-popped d)', note: 'Also "price": kuɗinsa means "its price".', review: 'source-checked' },
  { id: 'ha-naira', text: 'naira', gloss: 'naira', pos: 'noun', sayItLike: 'NAI-rah', note: 'Say naira first, then the amount: naira dubu biyu (₦2,000).', review: 'source-checked' },
  { id: 'ha-dubu', text: 'dubu', gloss: 'thousand', pos: 'number', sayItLike: 'DOO-boo', note: 'Market prices are mostly in thousands: dubu uku is three thousand.', review: 'source-checked' },
  { id: 'ha-saya', text: 'saya', gloss: 'to buy', pos: 'verb', sayItLike: 'SAH-yah', note: 'To close a deal, say To, na saya (okay, I’ll take it); na is the "I" of Na gode.', review: 'source-checked' },
  { id: 'ha-doya', text: 'doya', gloss: 'yam', pos: 'noun', sayItLike: 'DOH-yah', review: 'source-checked' },
  { id: 'ha-ayaba', text: 'ayaba', gloss: 'banana', pos: 'noun', sayItLike: 'ah-YAH-bah', review: 'source-checked' },
  { id: 'ha-da-yawa', text: 'da yawa', gloss: 'many, a lot', pos: 'adverb', literal: 'with quantity', sayItLike: 'dah YAH-wah', review: 'source-checked' },

  // Day 5 — too dear, a little less, tasty
  { id: 'ha-tsada', text: 'tsada', gloss: 'expensiveness', pos: 'noun', sayItLike: 'TSAH-dah (sharp ts)', note: 'ts is a sharp, spat-out s sound.', review: 'source-checked' },
  { id: 'ha-araha', text: 'araha', gloss: 'cheapness', pos: 'noun', sayItLike: 'AR-hah', accept: ['arha'], note: 'Yana da araha = it’s cheap (it has cheapness). Often spelt and said arha.', review: 'source-checked' },
  { id: 'ha-ya-yi-tsada', text: 'Ya yi tsada', gloss: "it's too expensive", pos: 'phrase', literal: 'it has done expensiveness', sayItLike: 'yah yee TSAH-dah', note: 'The polite, expected first reply to any price.', review: 'source-checked' },
  { id: 'ha-rage-mini', text: 'rage mini', gloss: 'lower the price for me', pos: 'phrase', literal: 'reduce for me', sayItLike: 'RAH-geh MEE-nee', note: 'Soften it with Don Allah. Bargaining is friendly: smile, and expect to meet in the middle.', review: 'source-checked' },
  { id: 'ha-kadan', text: 'kaɗan', gloss: 'a little', pos: 'adverb', sayItLike: 'kah-DAN', review: 'source-checked' },
  { id: 'ha-dadi', text: 'daɗi', gloss: 'tastiness, pleasure', pos: 'noun', sayItLike: 'DAH-dee', note: 'Yana da daɗi = it’s tasty (it has tastiness). The same daɗi as in Na ji daɗin saninka.', review: 'source-checked' },
  { id: 'ha-tuwo', text: 'tuwo', gloss: 'stiff porridge (tuwo)', pos: 'noun', sayItLike: 'TOO-woh', note: 'Tuwo, usually of rice, maize or millet, is eaten with a soup; masculine, so tuwo yana da daɗi.', review: 'source-checked' },
  { id: 'ha-miya', text: 'miya', gloss: 'soup, stew', pos: 'noun', sayItLike: 'MEE-yah', note: 'Feminine, so miya tana da daɗi.', review: 'source-checked' },
]

export const sentences: LangSentence[] = [
  // Day 1
  { id: 'ha-s-shinkafa-da-wake', tokens: ['Shinkafa', 'da', 'wake.'], gloss: 'Rice and beans.', glossTokens: ['Rice', 'and', 'beans.'], itemIds: ['ha-shinkafa', 'ha-wake'], review: 'draft' },
  { id: 'ha-s-ruwa-don-allah', tokens: ['Ruwa,', 'don', 'Allah.'], gloss: 'Water, please.', glossTokens: ['Water,', 'please.'], itemIds: ['ha-ruwa', 'ha-don-allah'], review: 'draft' },
  { id: 'ha-s-kifi-ne-a-a-kaza-ce', tokens: ['Kifi', 'ne?', "A'a,", 'kaza', 'ce.'], gloss: "Is it fish? No, it's chicken.", glossTokens: ['Is', 'it', 'fish?', 'No,', "it's", 'chicken.'], itemIds: ['ha-kifi', 'ha-ne', 'ha-a-a', 'ha-kaza', 'ha-ce'], review: 'draft' },
  { id: 'ha-s-ina-da-kwai-uku', tokens: ['Ina', 'da', 'ƙwai', 'uku.'], gloss: 'I have three eggs.', glossTokens: ['I', 'have', 'three', 'eggs.'], itemIds: ['ha-ina-da', 'ha-kwai', 'ha-uku'], review: 'draft' },
  { id: 'ha-s-ba-ni-da-nama', tokens: ['Ba', 'ni', 'da', 'nama.'], gloss: "I don't have any meat.", glossTokens: ['I', "don't", 'have', 'any', 'meat.'], itemIds: ['ha-ba-ni-da', 'ha-nama'], review: 'draft' },
  // Day 2
  { id: 'ha-s-ina-son-shayi-da-sukari', tokens: ['Ina', 'son', 'shayi', 'da', 'sukari.'], gloss: 'I want tea with sugar.', glossTokens: ['I', 'want', 'tea', 'with', 'sugar.'], itemIds: ['ha-ina-so', 'ha-shayi', 'ha-sukari'], review: 'draft' },
  { id: 'ha-s-ba-na-son-madara', tokens: ['Ba', 'na', 'son', 'madara.'], gloss: "I don't want milk.", glossTokens: ['I', "don't", 'want', 'milk.'], itemIds: ['ha-ba-na-so', 'ha-madara'], review: 'draft' },
  { id: 'ha-s-ba-ni-ruwa-don-allah', tokens: ['Ba', 'ni', 'ruwa,', 'don', 'Allah.'], gloss: 'Give me water, please.', glossTokens: ['Give', 'me', 'water,', 'please.'], itemIds: ['ha-ba-ni', 'ha-ruwa', 'ha-don-allah'], review: 'draft' },
  { id: 'ha-s-ina-son-burodi-da-kwai', tokens: ['Ina', 'son', 'burodi', 'da', 'ƙwai.'], gloss: 'I want bread and eggs.', glossTokens: ['I', 'want', 'bread', 'and', 'eggs.'], itemIds: ['ha-ina-so', 'ha-burodi', 'ha-kwai'], review: 'draft' },
  { id: 'ha-s-a-a-ba-na-so-na-gode', tokens: ["A'a,", 'ba', 'na', 'so,', 'na', 'gode.'], gloss: "No, I don't want it, thank you.", glossTokens: ['No,', 'I', "don't", 'want', 'it,', 'thank', 'you.'], itemIds: ['ha-a-a', 'ha-ba-na-so', 'ha-na-gode'], review: 'draft' },
  { id: 'ha-s-ba-ni-lemo-don-allah', tokens: ['Ba', 'ni', 'lemo,', 'don', 'Allah.'], gloss: 'Give me a soft drink, please.', glossTokens: ['Give', 'me', 'a', 'soft', 'drink,', 'please.'], itemIds: ['ha-ba-ni', 'ha-lemo', 'ha-don-allah'], review: 'draft' },
  // Day 3
  { id: 'ha-s-akwai-tumatir', tokens: ['Akwai', 'tumatir?'], gloss: 'Are there any tomatoes?', glossTokens: ['Are', 'there', 'any', 'tomatoes?'], itemIds: ['ha-akwai', 'ha-tumatir'], review: 'draft' },
  { id: 'ha-s-a-a-babu-albasa', tokens: ["A'a,", 'babu', 'albasa.'], gloss: 'No, there are no onions.', glossTokens: ['No,', 'there', 'are', 'no', 'onions.'], itemIds: ['ha-a-a', 'ha-babu', 'ha-albasa'], review: 'draft' },
  { id: 'ha-s-akwai-mai-da-gishiri', tokens: ['Akwai', 'mai', 'da', 'gishiri.'], gloss: "There's oil and salt.", glossTokens: ["There's", 'oil', 'and', 'salt.'], itemIds: ['ha-akwai', 'ha-mai', 'ha-gishiri'], review: 'draft' },
  { id: 'ha-s-sannu-malama-akwai-barkono', tokens: ['Sannu,', 'Malama.', 'Akwai', 'barkono?'], gloss: 'Hello, madam. Is there any pepper?', glossTokens: ['Hello,', 'madam.', 'Is', 'there', 'any', 'pepper?'], itemIds: ['ha-sannu', 'ha-malama', 'ha-akwai', 'ha-barkono'], review: 'draft' },
  { id: 'ha-s-babu-damuwa-akwai-shinkafa', tokens: ['Babu', 'damuwa.', 'Akwai', 'shinkafa.'], gloss: "No problem. There's rice.", glossTokens: ['No', 'problem.', "There's", 'rice.'], itemIds: ['ha-babu-damuwa', 'ha-akwai', 'ha-shinkafa'], review: 'draft' },
  // Day 4
  { id: 'ha-s-kifi-nawa-ne', tokens: ['Kifi', 'nawa', 'ne?'], gloss: 'How much is the fish?', glossTokens: ['How', 'much', 'is', 'the', 'fish?'], itemIds: ['ha-kifi', 'ha-nawa-ne'], review: 'draft' },
  { id: 'ha-s-naira-dubu-biyu', tokens: ['Naira', 'dubu', 'biyu.'], gloss: 'Two thousand naira.', glossTokens: ['Two', 'thousand', 'naira.'], itemIds: ['ha-naira', 'ha-dubu', 'ha-biyu'], review: 'draft' },
  { id: 'ha-s-doya-uku-naira-dubu-shida', tokens: ['Doya', 'uku,', 'naira', 'dubu', 'shida.'], gloss: 'Three yams, six thousand naira.', glossTokens: ['Three', 'yams,', 'six', 'thousand', 'naira.'], itemIds: ['ha-doya', 'ha-uku', 'ha-naira', 'ha-dubu', 'ha-shida'], review: 'draft' },
  { id: 'ha-s-ina-son-ayaba-da-yawa', tokens: ['Ina', 'son', 'ayaba', 'da', 'yawa.'], gloss: 'I want a lot of bananas.', glossTokens: ['I', 'want', 'a', 'lot', 'of', 'bananas.'], itemIds: ['ha-ina-so', 'ha-ayaba', 'ha-da-yawa'], review: 'draft' },
  { id: 'ha-s-ba-ni-da-kudi-da-yawa', tokens: ['Ba', 'ni', 'da', 'kuɗi', 'da', 'yawa.'], gloss: "I don't have much money.", glossTokens: ['I', "don't", 'have', 'much', 'money.'], itemIds: ['ha-ba-ni-da', 'ha-kudi', 'ha-da-yawa'], review: 'draft' },
  { id: 'ha-s-to-na-saya', tokens: ['To,', 'na', 'saya.'], gloss: "Okay, I'll take it.", glossTokens: ['Okay,', "I'll", 'take', 'it.'], itemIds: ['ha-to', 'ha-saya'], review: 'draft' },
  // Day 5
  { id: 'ha-s-ya-yi-tsada-malama', tokens: ['Ya', 'yi', 'tsada,', 'Malama.'], gloss: "It's too expensive, madam.", glossTokens: ["It's", 'too', 'expensive,', 'madam.'], itemIds: ['ha-ya-yi-tsada', 'ha-tsada', 'ha-malama'], review: 'draft' },
  { id: 'ha-s-don-allah-rage-mini', tokens: ['Don', 'Allah,', 'rage', 'mini.'], gloss: 'Please lower the price for me.', glossTokens: ['Please', 'lower', 'the', 'price', 'for', 'me.'], itemIds: ['ha-don-allah', 'ha-rage-mini'], review: 'draft' },
  { id: 'ha-s-shinkafa-tana-da-araha', tokens: ['Shinkafa', 'tana', 'da', 'araha.'], gloss: 'Rice is cheap.', glossTokens: ['Rice', 'is', 'cheap.'], itemIds: ['ha-shinkafa', 'ha-araha'], review: 'draft' },
  { id: 'ha-s-miya-tana-da-dadi', tokens: ['Miya', 'tana', 'da', 'daɗi.'], gloss: 'The soup is tasty.', glossTokens: ['The', 'soup', 'is', 'tasty.'], itemIds: ['ha-miya', 'ha-dadi'], review: 'draft' },
  { id: 'ha-s-ba-ni-kadan-don-allah', tokens: ['Ba', 'ni', 'kaɗan,', 'don', 'Allah.'], gloss: 'Give me a little, please.', glossTokens: ['Give', 'me', 'a', 'little,', 'please.'], itemIds: ['ha-ba-ni', 'ha-kadan', 'ha-don-allah'], review: 'draft' },
  { id: 'ha-s-ina-son-tuwo-da-miya', tokens: ['Ina', 'son', 'tuwo', 'da', 'miya.'], gloss: 'I want tuwo and soup.', glossTokens: ['I', 'want', 'tuwo', 'and', 'soup.'], itemIds: ['ha-ina-so', 'ha-tuwo', 'ha-miya'], review: 'draft' },
  // Day 5 dialogue
  { id: 'ha-s-akwai-shinkafa-da-wake', tokens: ['Akwai', 'shinkafa', 'da', 'wake.'], gloss: "There's rice and beans.", glossTokens: ["There's", 'rice', 'and', 'beans.'], itemIds: ['ha-akwai', 'ha-shinkafa', 'ha-wake'], review: 'draft' },
  { id: 'ha-s-ruwa-fa', tokens: ['Ruwa', 'fa?'], gloss: 'And water?', glossTokens: ['And', 'water?'], itemIds: ['ha-ruwa'], review: 'draft' },
  { id: 'ha-s-yana-da-dadi', tokens: ['Yana', 'da', 'daɗi?'], gloss: 'Is it tasty?', glossTokens: ['Is', 'it', 'tasty?'], itemIds: ['ha-dadi'], review: 'draft' },
  { id: 'ha-s-i-yana-da-dadi-na-gode-kwarai', tokens: ['I,', 'yana', 'da', 'daɗi.', 'Na', 'gode', 'ƙwarai.'], gloss: "Yes, it's tasty. Thank you very much.", glossTokens: ['Yes,', "it's", 'tasty.', 'Thank', 'you', 'very', 'much.'], itemIds: ['ha-i', 'ha-dadi', 'ha-na-gode-kwarai'], review: 'draft' },
  // Day 7 (conversation)
  { id: 'ha-s-nawa-ne-malama', tokens: ['Nawa', 'ne,', 'Malama?'], gloss: 'How much is it, madam?', glossTokens: ['How', 'much', 'is', 'it,', 'madam?'], itemIds: ['ha-nawa-ne', 'ha-malama'], review: 'draft' },
  { id: 'ha-s-naira-dubu-goma', tokens: ['Naira', 'dubu', 'goma.'], gloss: 'Ten thousand naira.', glossTokens: ['Ten', 'thousand', 'naira.'], itemIds: ['ha-naira', 'ha-dubu', 'ha-goma'], review: 'draft' },
  { id: 'ha-s-to-naira-dubu-takwas', tokens: ['To,', 'naira', 'dubu', 'takwas.'], gloss: 'Okay, eight thousand naira.', glossTokens: ['Okay,', 'eight', 'thousand', 'naira.'], itemIds: ['ha-to', 'ha-naira', 'ha-dubu', 'ha-takwas'], review: 'draft' },
  { id: 'ha-s-akwai-kifi-akwai-nama', tokens: ['Akwai', 'kifi,', 'akwai', 'nama.'], gloss: "There's fish, there's meat.", glossTokens: ["There's", 'fish,', "there's", 'meat.'], itemIds: ['ha-akwai', 'ha-kifi', 'ha-nama'], review: 'draft' },
  { id: 'ha-s-ba-na-son-nama-ina-son-kifi', tokens: ['Ba', 'na', 'son', 'nama.', 'Ina', 'son', 'kifi.'], gloss: "I don't want meat. I want fish.", glossTokens: ['I', "don't", 'want', 'meat.', 'I', 'want', 'fish.'], itemIds: ['ha-ba-na-so', 'ha-nama', 'ha-ina-so', 'ha-kifi'], review: 'draft' },
  { id: 'ha-s-kifi-nawa', tokens: ['Kifi', 'nawa?'], gloss: 'How many fish?', glossTokens: ['How', 'many', 'fish?'], itemIds: ['ha-kifi', 'ha-nawa'], review: 'draft' },
  { id: 'ha-s-kifi-uku-don-allah', tokens: ['Kifi', 'uku,', 'don', 'Allah.'], gloss: 'Three fish, please.', glossTokens: ['Three', 'fish,', 'please.'], itemIds: ['ha-kifi', 'ha-uku', 'ha-don-allah'], review: 'draft' },
  { id: 'ha-s-naira-dubu-shida', tokens: ['Naira', 'dubu', 'shida.'], gloss: 'Six thousand naira.', glossTokens: ['Six', 'thousand', 'naira.'], itemIds: ['ha-naira', 'ha-dubu', 'ha-shida'], review: 'draft' },
  { id: 'ha-s-to-ina-son-shinkafa', tokens: ['To,', 'ina', 'son', 'shinkafa.'], gloss: 'Okay, I want rice.', glossTokens: ['Okay,', 'I', 'want', 'rice.'], itemIds: ['ha-to', 'ha-ina-so', 'ha-shinkafa'], review: 'draft' },
]

export const dialogues: Dialogue[] = [
  {
    id: 'ha-d-lunch-at-aishas-shop',
    scene: 'It is lunchtime at Aisha’s shop in Kano. She has brought food from home and offers you some.',
    lines: [
      { speaker: 'aisha', textId: 'ha-s-akwai-shinkafa-da-wake' },
      { speaker: 'learner', textId: 'ha-ina-so', distractorIds: ['ha-s-ya-yi-tsada-malama', 'ha-s-kifi-nawa-ne'] },
      { speaker: 'aisha', textId: 'ha-s-ruwa-fa' },
      { speaker: 'learner', textId: 'ha-s-ba-ni-ruwa-don-allah', distractorIds: ['ha-s-a-a-babu-albasa', 'ha-s-naira-dubu-biyu'] },
      { speaker: 'aisha', textId: 'ha-s-yana-da-dadi' },
      { speaker: 'learner', textId: 'ha-s-i-yana-da-dadi-na-gode-kwarai', distractorIds: ['ha-s-don-allah-rage-mini', 'ha-s-ba-ni-da-nama'] },
    ],
    review: 'draft',
  },
  {
    id: 'ha-d-cloth-at-kurmi',
    scene: 'Aisha also sells printed cloth at her shop, by the length, for customers to have sewn. You point at a bright roll.',
    lines: [
      { speaker: 'aisha', textId: 'ha-s-sannu-barka-da-zuwa' },
      { speaker: 'learner', textId: 'ha-s-nawa-ne-malama', distractorIds: ['ha-s-kifi-nawa', 'ha-s-ba-ni-lemo-don-allah'] },
      { speaker: 'aisha', textId: 'ha-s-naira-dubu-goma' },
      { speaker: 'learner', textId: 'ha-s-ya-yi-tsada-malama', distractorIds: ['ha-s-miya-tana-da-dadi', 'ha-s-akwai-tumatir'] },
      { speaker: 'aisha', textId: 'ha-s-to-naira-dubu-takwas' },
      { speaker: 'learner', textId: 'ha-s-don-allah-rage-mini', distractorIds: ['ha-s-ba-na-son-madara', 'ha-s-ina-da-kwai-uku'] },
      { speaker: 'aisha', textId: 'ha-s-naira-dubu-shida' },
      { speaker: 'learner', textId: 'ha-s-to-na-saya', distractorIds: ['ha-s-a-a-babu-albasa', 'ha-s-ruwa-fa'] },
    ],
    review: 'draft',
  },
  {
    id: 'ha-d-fish-for-supper',
    scene: 'Aisha takes you to the fish sellers at Kurmi Market for supper and passes on their prices to you.',
    lines: [
      { speaker: 'aisha', textId: 'ha-s-akwai-kifi-akwai-nama' },
      { speaker: 'learner', textId: 'ha-s-ba-na-son-nama-ina-son-kifi', distractorIds: ['ha-s-ba-ni-da-nama', 'ha-s-a-a-babu-albasa'] },
      { speaker: 'aisha', textId: 'ha-s-kifi-nawa' },
      { speaker: 'learner', textId: 'ha-s-kifi-uku-don-allah', distractorIds: ['ha-s-naira-dubu-biyu', 'ha-s-ina-da-kwai-uku'] },
      { speaker: 'aisha', textId: 'ha-s-naira-dubu-shida' },
      { speaker: 'learner', textId: 'ha-s-ba-ni-da-kudi-da-yawa', distractorIds: ['ha-s-shinkafa-tana-da-araha', 'ha-s-kifi-ne-a-a-kaza-ce'] },
      { speaker: 'aisha', textId: 'ha-s-babu-damuwa-akwai-shinkafa' },
      { speaker: 'learner', textId: 'ha-s-to-ina-son-shinkafa', distractorIds: ['ha-s-ba-na-son-madara', 'ha-s-kifi-nawa-ne'] },
    ],
    review: 'draft',
  },
]

export const week: TrackWeek = {
  number: 3,
  title: 'Food and the market',
  outcome: 'By the end of this week you can ask for food and drink, say what you want and don’t want, ask the price and bargain politely.',
  canSay: [
    { text: 'Ina son shinkafa da wake', gloss: 'I want rice and beans' },
    { text: 'Ba na so, na gode', gloss: "I don't want it, thank you" },
    { text: 'Ba ni ruwa, don Allah', gloss: 'give me water, please' },
    { text: 'Akwai tumatir?', gloss: 'are there any tomatoes?' },
    { text: 'Nawa ne?', gloss: 'how much is it?' },
    { text: 'Ya yi tsada', gloss: "it's too expensive" },
    { text: 'Don Allah, rage mini', gloss: 'please lower the price for me' },
    { text: 'To, na saya', gloss: "okay, I'll take it" },
    { text: 'Yana da daɗi', gloss: "it's tasty" },
  ],
  status: 'ready',
  days: [
    {
      id: `${T}-w3-d1`, day: 1, title: 'Rice, beans and water', outcome: 'Name everyday foods and drinks, and ask for water politely.', minutes: 12, kind: 'learn',
      newItemIds: ['ha-abinci', 'ha-ruwa', 'ha-shinkafa', 'ha-wake', 'ha-nama', 'ha-kifi', 'ha-kaza', 'ha-kwai'],
      sentenceIds: ['ha-s-shinkafa-da-wake', 'ha-s-ruwa-don-allah', 'ha-s-kifi-ne-a-a-kaza-ce', 'ha-s-ina-da-kwai-uku', 'ha-s-ba-ni-da-nama'],
      dialogueIds: [],
    },
    {
      id: `${T}-w3-d2`, day: 2, title: 'I want tea, not milk', outcome: 'Say what you want and don’t want for breakfast, and ask someone to give you something.', minutes: 12, kind: 'learn',
      newItemIds: ['ha-ina-so', 'ha-ba-na-so', 'ha-ba-ni', 'ha-burodi', 'ha-shayi', 'ha-madara', 'ha-sukari', 'ha-lemo'],
      sentenceIds: ['ha-s-ina-son-shayi-da-sukari', 'ha-s-ba-na-son-madara', 'ha-s-ba-ni-ruwa-don-allah', 'ha-s-ina-son-burodi-da-kwai', 'ha-s-a-a-ba-na-so-na-gode', 'ha-s-ba-ni-lemo-don-allah'],
      dialogueIds: [],
    },
    {
      id: `${T}-w3-d3`, day: 3, title: 'Is there any pepper?', outcome: 'Ask a trader whether they have tomatoes, onions, pepper, oil or salt, and understand yes or no.', minutes: 13, kind: 'learn',
      newItemIds: ['ha-kasuwa', 'ha-shago', 'ha-akwai', 'ha-babu', 'ha-tumatir', 'ha-albasa', 'ha-barkono', 'ha-mai', 'ha-gishiri'],
      sentenceIds: ['ha-s-akwai-tumatir', 'ha-s-a-a-babu-albasa', 'ha-s-akwai-mai-da-gishiri', 'ha-s-sannu-malama-akwai-barkono', 'ha-s-babu-damuwa-akwai-shinkafa'],
      dialogueIds: [],
    },
    {
      id: `${T}-w3-d4`, day: 4, title: 'How much is it?', outcome: 'Ask a price, understand an answer in thousands of naira and agree to buy.', minutes: 13, kind: 'learn',
      newItemIds: ['ha-nawa-ne', 'ha-kudi', 'ha-naira', 'ha-dubu', 'ha-saya', 'ha-doya', 'ha-ayaba', 'ha-da-yawa'],
      sentenceIds: ['ha-s-kifi-nawa-ne', 'ha-s-naira-dubu-biyu', 'ha-s-doya-uku-naira-dubu-shida', 'ha-s-ina-son-ayaba-da-yawa', 'ha-s-ba-ni-da-kudi-da-yawa', 'ha-s-to-na-saya'],
      dialogueIds: [],
    },
    {
      id: `${T}-w3-d5`, day: 5, title: 'Too dear! And so tasty', outcome: 'Say a price is too high, ask kindly for a better one, and say food is tasty.', minutes: 14, kind: 'learn',
      newItemIds: ['ha-tsada', 'ha-araha', 'ha-ya-yi-tsada', 'ha-rage-mini', 'ha-kadan', 'ha-dadi', 'ha-tuwo', 'ha-miya'],
      sentenceIds: ['ha-s-ya-yi-tsada-malama', 'ha-s-don-allah-rage-mini', 'ha-s-shinkafa-tana-da-araha', 'ha-s-miya-tana-da-dadi', 'ha-s-ba-ni-kadan-don-allah', 'ha-s-ina-son-tuwo-da-miya'],
      dialogueIds: ['ha-d-lunch-at-aishas-shop'],
    },
    {
      id: `${T}-w3-d6`, day: 6, title: 'Review: ƙwai, kuɗi, daɗi and ts', outcome: 'Spell ƙwai, kuɗi, kaɗan and daɗi with their hooked letters, say the sharp ts of tsada, and pick ne or ce after a food.', minutes: 12, kind: 'review',
      newItemIds: [],
      sentenceIds: ['ha-s-kifi-ne-a-a-kaza-ce', 'ha-s-ina-da-kwai-uku', 'ha-s-ina-son-burodi-da-kwai', 'ha-s-akwai-mai-da-gishiri', 'ha-s-kifi-nawa-ne', 'ha-s-ba-ni-da-kudi-da-yawa', 'ha-s-ya-yi-tsada-malama', 'ha-s-miya-tana-da-dadi', 'ha-s-ba-ni-kadan-don-allah', 'ha-s-to-na-saya'],
      dialogueIds: [],
    },
    {
      id: `${T}-w3-d7`, day: 7, title: 'Conversation: cloth and fish', outcome: 'Bargain with Aisha for cloth, then choose fish for supper at Kurmi Market and settle on a price.', minutes: 14, kind: 'conversation',
      newItemIds: [],
      sentenceIds: ['ha-s-nawa-ne-malama', 'ha-s-naira-dubu-goma', 'ha-s-to-naira-dubu-takwas', 'ha-s-akwai-kifi-akwai-nama', 'ha-s-ba-na-son-nama-ina-son-kifi', 'ha-s-kifi-nawa', 'ha-s-kifi-uku-don-allah', 'ha-s-naira-dubu-shida', 'ha-s-to-ina-son-shinkafa'],
      dialogueIds: ['ha-d-cloth-at-kurmi', 'ha-d-fish-for-supper'],
    },
  ],
}
