// Hausa Week 2: Family and numbers.
// Standard (Kano-based) Hausa in Boko spelling with ɓ ɗ ƙ and the apostrophe 'y; tone and vowel length are not written.
// Sources:
//   research/bloom-curriculum-2026-11-26/SCOPE-ha.md (Week 2 scope: can-do, grammar, vocabulary)
//   https://kaikki.org/dictionary/Hausa/ (English Wiktionary Hausa extract, tools/data/ha.json): headword matches for
//     uwa, uba, ɗa, 'ya, yaro, yarinya, kaka, miji, mata, aboki, ƙawa, iyali, ni, shi, ita, mu, su, ɗalibi, malami, ɗaya … goma
//   https://dumps.wikimedia.org/hawiki/latest/ (Hausa Wikipedia word counts, tools/data/wiki-ha.json.gz; a form counts as
//     attested at 5+ occurrences with the same hooked letters): iyaye, yara, ƙane, ƙanwa, ne, ce, ɗaliba, nawa, ina, da, ba
// Review: 'source-checked' only where the exact spelling matched one of the lists above; sentences and dialogues are 'draft'.

import type { Dialogue, LangItem, LangSentence, TrackWeek } from '../types.js'

const T = 'hausa'

export const items: LangItem[] = [
  // Day 1 — mother, father, children
  { id: 'ha-uwa', text: 'uwa', gloss: 'mother', pos: 'noun', sayItLike: 'OO-wah', note: 'Add -ta for "my" to a feminine word (uwata, my mother) and -na to a masculine one (ubana, my father).', review: 'source-checked' },
  { id: 'ha-uba', text: 'uba', gloss: 'father', pos: 'noun', sayItLike: 'OO-bah', note: 'Masculine, so "my father" is ubana. At home you will also hear baba.', review: 'source-checked' },
  { id: 'ha-iyaye', text: 'iyaye', gloss: 'parents', pos: 'noun', sayItLike: 'ee-YAH-yeh', note: 'Asking after someone’s parents (Ina iyaye?) is part of a warm greeting.', review: 'source-checked' },
  { id: 'ha-da-son', text: 'ɗa', gloss: 'son', pos: 'noun', sayItLike: 'dah (with a small inward pop on the d)', note: 'ɗ, not d. "My son" is ɗana.', review: 'source-checked' },
  { id: 'ha-ya-daughter', text: "'ya", gloss: 'daughter', pos: 'noun', sayItLike: 'yah (with a catch before the y)', accept: ['ʼya', '’ya', 'ƴa'], note: "The apostrophe marks a catch in the throat before y; in Niger it is written ƴ. \"My daughter\" is 'yata.", review: 'source-checked' },
  { id: 'ha-ne', text: 'ne', gloss: 'is (masculine)', pos: 'particle', sayItLike: 'neh', note: 'Ne comes at the end and means "is" after a masculine or plural word: Ubana ne (it’s my father).', review: 'source-checked' },
  { id: 'ha-ce', text: 'ce', gloss: 'is (feminine)', pos: 'particle', sayItLike: 'cheh', note: 'Use ce after a feminine word: Uwata ce (it’s my mother). Most nouns ending in -a are feminine.', review: 'source-checked' },

  // Day 2 — older and younger, he and she
  { id: 'ha-ni', text: 'ni', gloss: 'I, me', pos: 'pronoun', sayItLike: 'nee', note: 'The stand-alone pronouns are ni (I), kai / ke (you, m / f), shi (he), ita (she), mu (we), ku (you all) and su (they).', review: 'source-checked' },
  { id: 'ha-shi', text: 'shi', gloss: 'he, him', pos: 'pronoun', sayItLike: 'shee', review: 'source-checked' },
  { id: 'ha-ita', text: 'ita', gloss: 'she, her', pos: 'pronoun', sayItLike: 'EE-tah', review: 'source-checked' },
  { id: 'ha-wa', text: 'wa', gloss: 'elder brother', pos: 'noun', sayItLike: 'wah', note: 'Hausa names brothers and sisters by age: wa is older, ƙane is younger. "My elder brother" is wana.', review: 'draft' },
  { id: 'ha-yaya', text: 'yaya', gloss: 'elder sister', pos: 'noun', sayItLike: 'YAH-yah', note: 'Also shortened to ya. "My elder sister" is yayata.', review: 'draft' },
  { id: 'ha-kane', text: 'ƙane', gloss: 'younger brother', pos: 'noun', sayItLike: 'K’AH-neh', note: 'ƙ is a k with a sharp pop from the throat.', review: 'source-checked' },
  { id: 'ha-kanwa', text: 'ƙanwa', gloss: 'younger sister', pos: 'noun', sayItLike: 'K’AN-wah', review: 'source-checked' },
  { id: 'ha-kaka', text: 'kaka', gloss: 'grandparent', pos: 'noun', sayItLike: 'KAH-kah', note: 'One word for both grandparents; "my" shows which: kakana (my grandfather), kakata (my grandmother).', review: 'source-checked' },

  // Day 3 — children and counting to three
  { id: 'ha-yaro', text: 'yaro', gloss: 'boy', pos: 'noun', sayItLike: 'YAH-roh', review: 'source-checked' },
  { id: 'ha-yarinya', text: 'yarinya', gloss: 'girl', pos: 'noun', sayItLike: 'yah-RIN-yah', review: 'source-checked' },
  { id: 'ha-yara', text: 'yara', gloss: 'children', pos: 'noun', sayItLike: 'YAH-rah', note: 'The plural of yaro: boys, or children in general. Plural words take ne.', review: 'source-checked' },
  { id: 'ha-mu', text: 'mu', gloss: 'we, us', pos: 'pronoun', sayItLike: 'moo', note: 'Mu uku ne means "there are three of us".', review: 'source-checked' },
  { id: 'ha-su', text: 'su', gloss: 'they, them', pos: 'pronoun', sayItLike: 'soo', review: 'source-checked' },
  { id: 'ha-iyali', text: 'iyali', gloss: 'family', pos: 'noun', sayItLike: 'ee-YAH-lee', note: 'Your household: the people you live with and care for.', review: 'source-checked' },
  { id: 'ha-daya', text: 'ɗaya', gloss: 'one', pos: 'number', sayItLike: 'DAH-yah', note: 'Numbers come after the noun: yaro ɗaya (one boy).', review: 'source-checked' },
  { id: 'ha-biyu', text: 'biyu', gloss: 'two', pos: 'number', sayItLike: 'BEE-yoo', review: 'source-checked' },
  { id: 'ha-uku', text: 'uku', gloss: 'three', pos: 'number', sayItLike: 'OO-koo', review: 'source-checked' },

  // Day 4 — four to ten, how many?
  { id: 'ha-hudu', text: 'huɗu', gloss: 'four', pos: 'number', sayItLike: 'HOO-doo (inward-popped d)', review: 'source-checked' },
  { id: 'ha-biyar', text: 'biyar', gloss: 'five', pos: 'number', sayItLike: 'bee-YAR', review: 'source-checked' },
  { id: 'ha-shida', text: 'shida', gloss: 'six', pos: 'number', sayItLike: 'SHEE-dah', review: 'source-checked' },
  { id: 'ha-bakwai', text: 'bakwai', gloss: 'seven', pos: 'number', sayItLike: 'bah-KWAI', review: 'source-checked' },
  { id: 'ha-takwas', text: 'takwas', gloss: 'eight', pos: 'number', sayItLike: 'tah-KWAS', review: 'source-checked' },
  { id: 'ha-tara', text: 'tara', gloss: 'nine', pos: 'number', sayItLike: 'TAH-rah', review: 'source-checked' },
  { id: 'ha-goma', text: 'goma', gloss: 'ten', pos: 'number', sayItLike: 'GOH-mah', review: 'source-checked' },
  { id: 'ha-nawa', text: 'nawa?', gloss: 'how many? how much?', pos: 'question', sayItLike: 'NAH-wah', accept: ['nawa'], note: 'Put it after the noun: Yara nawa? (how many children?).', review: 'source-checked' },

  // Day 5 — husband, wife, friends, I am, I have
  { id: 'ha-miji', text: 'miji', gloss: 'husband', pos: 'noun', sayItLike: 'MEE-jee', note: '"My husband" is mijina.', review: 'source-checked' },
  { id: 'ha-mata', text: 'mata', gloss: 'wife; women', pos: 'noun', sayItLike: 'MAH-tah', note: '"My wife" is matata. The same word is the plural of mace (woman).', review: 'source-checked' },
  { id: 'ha-aboki', text: 'aboki', gloss: 'friend (male)', pos: 'noun', sayItLike: 'ah-BOH-kee', note: '"My friend" is abokina.', review: 'source-checked' },
  { id: 'ha-kawa', text: 'ƙawa', gloss: 'friend (of a woman)', pos: 'noun', sayItLike: 'K’AH-wah', note: 'A woman’s female friend; a woman calls her friend ƙawata.', review: 'source-checked' },
  { id: 'ha-dalibi', text: 'ɗalibi', gloss: 'student (man)', pos: 'noun', sayItLike: 'DAH-lee-bee', note: 'A man says Ni ɗalibi ne; a woman says Ni ɗaliba ce.', review: 'source-checked' },
  { id: 'ha-daliba', text: 'ɗaliba', gloss: 'student (woman)', pos: 'noun', sayItLike: 'DAH-lee-bah', review: 'source-checked' },
  { id: 'ha-malami', text: 'malami', gloss: 'teacher (man)', pos: 'noun', sayItLike: 'mah-LAH-mee', note: 'A woman teacher is malama, the same word as the title you met in Week 1.', review: 'source-checked' },
  { id: 'ha-ina-da', text: 'Ina da', gloss: 'I have', pos: 'phrase', literal: 'I am with', sayItLike: 'ee-nah dah', note: 'Ina da means "I have"; to say you don’t, use Ba ni da: Ina da ƙanwa, ba ni da wa.', review: 'source-checked' },
  { id: 'ha-ba-ni-da', text: 'Ba ni da', gloss: "I don't have", pos: 'phrase', literal: 'not I with', sayItLike: 'bah nee dah', review: 'source-checked' },
]

export const sentences: LangSentence[] = [
  // Day 1
  { id: 'ha-s-uwata-ce', tokens: ['Uwata', 'ce.'], gloss: "It's my mother.", glossTokens: ["It's", 'my', 'mother.'], itemIds: ['ha-uwa', 'ha-ce'], review: 'draft' },
  { id: 'ha-s-ubana-ne', tokens: ['Ubana', 'ne.'], gloss: "It's my father.", glossTokens: ["It's", 'my', 'father.'], itemIds: ['ha-uba', 'ha-ne'], review: 'draft' },
  { id: 'ha-s-musa-dana-ne', tokens: ['Musa', 'ɗana', 'ne.'], gloss: 'Musa is my son.', glossTokens: ['Musa', 'is', 'my', 'son.'], itemIds: ['ha-musa', 'ha-da-son', 'ha-ne'], review: 'draft' },
  { id: 'ha-s-aisha-yata-ce', tokens: ['Aisha', "'yata", 'ce.'], gloss: 'Aisha is my daughter.', glossTokens: ['Aisha', 'is', 'my', 'daughter.'], itemIds: ['ha-aisha', 'ha-ya-daughter', 'ha-ce'], review: 'draft' },
  { id: 'ha-s-ina-iyaye', tokens: ['Ina', 'iyaye?'], gloss: 'How are your parents?', glossTokens: ['How', 'are', 'your', 'parents?'], itemIds: ['ha-iyaye'], review: 'draft' },
  // Day 2
  { id: 'ha-s-shi-wana-ne', tokens: ['Shi', 'wana', 'ne.'], gloss: 'He is my elder brother.', glossTokens: ['He', 'is', 'my', 'elder', 'brother.'], itemIds: ['ha-shi', 'ha-wa', 'ha-ne'], review: 'draft' },
  { id: 'ha-s-ita-yayata-ce', tokens: ['Ita', 'yayata', 'ce.'], gloss: 'She is my elder sister.', glossTokens: ['She', 'is', 'my', 'elder', 'sister.'], itemIds: ['ha-ita', 'ha-yaya', 'ha-ce'], review: 'draft' },
  { id: 'ha-s-malam-musa-kakana-ne', tokens: ['Malam', 'Musa', 'kakana', 'ne.'], gloss: 'Malam Musa is my grandfather.', glossTokens: ['Malam', 'Musa', 'is', 'my', 'grandfather.'], itemIds: ['ha-malam', 'ha-musa', 'ha-kaka', 'ha-ne'], review: 'draft' },
  { id: 'ha-s-ni-ne-musa', tokens: ['Ni', 'ne,', 'Musa.'], gloss: "It's me, Musa.", glossTokens: ["It's", 'me,', 'Musa.'], itemIds: ['ha-ni', 'ha-ne', 'ha-musa'], review: 'draft' },
  { id: 'ha-s-ni-ce-aisha', tokens: ['Ni', 'ce,', 'Aisha.'], gloss: "It's me, Aisha.", glossTokens: ["It's", 'me,', 'Aisha.'], itemIds: ['ha-ni', 'ha-ce', 'ha-aisha'], review: 'draft' },
  // Day 3
  { id: 'ha-s-shi-yaro-ne-ita-yarinya-ce', tokens: ['Shi', 'yaro', 'ne,', 'ita', 'yarinya', 'ce.'], gloss: 'He is a boy, she is a girl.', glossTokens: ['He', 'is', 'a', 'boy,', 'she', 'is', 'a', 'girl.'], itemIds: ['ha-shi', 'ha-yaro', 'ha-ne', 'ha-ita', 'ha-yarinya', 'ha-ce'], review: 'draft' },
  { id: 'ha-s-sannu-yara', tokens: ['Sannu,', 'yara!'], gloss: 'Hello, children!', glossTokens: ['Hello,', 'children!'], itemIds: ['ha-sannu', 'ha-yara'], review: 'draft' },
  { id: 'ha-s-mu-uku-ne', tokens: ['Mu', 'uku', 'ne.'], gloss: 'There are three of us.', glossTokens: ['There', 'are', 'three', 'of', 'us.'], itemIds: ['ha-mu', 'ha-uku', 'ha-ne'], review: 'draft' },
  { id: 'ha-s-su-biyu-ne', tokens: ['Su', 'biyu', 'ne.'], gloss: 'There are two of them.', glossTokens: ['There', 'are', 'two', 'of', 'them.'], itemIds: ['ha-su', 'ha-biyu', 'ha-ne'], review: 'draft' },
  { id: 'ha-s-mu-iyali-daya-ne', tokens: ['Mu', 'iyali', 'ɗaya', 'ne.'], gloss: 'We are one family.', glossTokens: ['We', 'are', 'one', 'family.'], itemIds: ['ha-mu', 'ha-iyali', 'ha-daya', 'ha-ne'], review: 'draft' },
  // Day 4
  { id: 'ha-s-daya-zuwa-biyar', tokens: ['Ɗaya,', 'biyu,', 'uku,', 'huɗu,', 'biyar.'], gloss: 'One, two, three, four, five.', glossTokens: ['One,', 'two,', 'three,', 'four,', 'five.'], itemIds: ['ha-daya', 'ha-biyu', 'ha-uku', 'ha-hudu', 'ha-biyar'], review: 'draft' },
  { id: 'ha-s-shida-zuwa-goma', tokens: ['Shida,', 'bakwai,', 'takwas,', 'tara,', 'goma.'], gloss: 'Six, seven, eight, nine, ten.', glossTokens: ['Six,', 'seven,', 'eight,', 'nine,', 'ten.'], itemIds: ['ha-shida', 'ha-bakwai', 'ha-takwas', 'ha-tara', 'ha-goma'], review: 'draft' },
  { id: 'ha-s-yara-nawa', tokens: ['Yara', 'nawa?'], gloss: 'How many children?', glossTokens: ['How', 'many', 'children?'], itemIds: ['ha-yara', 'ha-nawa'], review: 'draft' },
  { id: 'ha-s-su-nawa-ne', tokens: ['Su', 'nawa', 'ne?'], gloss: 'How many of them are there?', glossTokens: ['How', 'many', 'of', 'them', 'are', 'there?'], itemIds: ['ha-su', 'ha-nawa', 'ha-ne'], review: 'draft' },
  { id: 'ha-s-to-mu-takwas-ne', tokens: ['To,', 'mu', 'takwas', 'ne.'], gloss: 'Okay, there are eight of us.', glossTokens: ['Okay,', 'there', 'are', 'eight', 'of', 'us.'], itemIds: ['ha-to', 'ha-mu', 'ha-takwas', 'ha-ne'], review: 'draft' },
  // Day 5
  { id: 'ha-s-ni-dalibi-ne', tokens: ['Ni', 'ɗalibi', 'ne.'], gloss: "I'm a student.", glossTokens: ["I'm", 'a', 'student.'], itemIds: ['ha-ni', 'ha-dalibi', 'ha-ne'], review: 'draft' },
  { id: 'ha-s-ita-daliba-ce', tokens: ['Ita', 'ɗaliba', 'ce.'], gloss: 'She is a student.', glossTokens: ['She', 'is', 'a', 'student.'], itemIds: ['ha-ita', 'ha-daliba', 'ha-ce'], review: 'draft' },
  { id: 'ha-s-mijina-malami-ne', tokens: ['Mijina', 'malami', 'ne.'], gloss: 'My husband is a teacher.', glossTokens: ['My', 'husband', 'is', 'a', 'teacher.'], itemIds: ['ha-miji', 'ha-malami', 'ha-ne'], review: 'draft' },
  { id: 'ha-s-ina-da-kanwa-daya', tokens: ['Ina', 'da', 'ƙanwa', 'ɗaya.'], gloss: 'I have one younger sister.', glossTokens: ['I', 'have', 'one', 'younger', 'sister.'], itemIds: ['ha-ina-da', 'ha-kanwa', 'ha-daya'], review: 'draft' },
  { id: 'ha-s-ba-ni-da-yara', tokens: ['Ba', 'ni', 'da', 'yara.'], gloss: "I don't have children.", glossTokens: ['I', "don't", 'have', 'children.'], itemIds: ['ha-ba-ni-da', 'ha-yara'], review: 'draft' },
  { id: 'ha-s-abokina-dalibi-ne', tokens: ['Abokina', 'ɗalibi', 'ne.'], gloss: 'My friend is a student.', glossTokens: ['My', 'friend', 'is', 'a', 'student.'], itemIds: ['ha-aboki', 'ha-dalibi', 'ha-ne'], review: 'draft' },
  { id: 'ha-s-ina-da-yara-uku', tokens: ['Ina', 'da', 'yara', 'uku.'], gloss: 'I have three children.', glossTokens: ['I', 'have', 'three', 'children.'], itemIds: ['ha-ina-da', 'ha-yara', 'ha-uku'], review: 'draft' },
  // Day 7 (conversation)
  { id: 'ha-s-lafiya-lau-ina-da-yara-uku', tokens: ['Lafiya', 'lau.', 'Ina', 'da', 'yara', 'uku.'], gloss: "I'm fine. I have three children.", glossTokens: ["I'm", 'fine.', 'I', 'have', 'three', 'children.'], itemIds: ['ha-lafiya-lau', 'ha-ina-da', 'ha-yara', 'ha-uku'], review: 'draft' },
  { id: 'ha-s-mu-shida-ne', tokens: ['Mu', 'shida', 'ne.'], gloss: 'There are six of us.', glossTokens: ['There', 'are', 'six', 'of', 'us.'], itemIds: ['ha-mu', 'ha-shida', 'ha-ne'], review: 'draft' },
  { id: 'ha-s-kawata-ce', tokens: ['Ƙawata', 'ce.'], gloss: "She's my friend.", glossTokens: ["She's", 'my', 'friend.'], itemIds: ['ha-kawa', 'ha-ce'], review: 'draft' },
  { id: 'ha-s-ina-da-yara-goma', tokens: ['Ina', 'da', 'yara', 'goma!'], gloss: 'I have ten children!', glossTokens: ['I', 'have', 'ten', 'children!'], itemIds: ['ha-ina-da', 'ha-yara', 'ha-goma'], review: 'draft' },
  { id: 'ha-s-ni-malami-ne', tokens: ['Ni', 'malami', 'ne.'], gloss: "I'm a teacher.", glossTokens: ["I'm", 'a', 'teacher.'], itemIds: ['ha-ni', 'ha-malami', 'ha-ne'], review: 'draft' },
]

export const dialogues: Dialogue[] = [
  {
    id: 'ha-d-aishas-family',
    scene: 'Aisha is hemming a gown at her shop in Kano and starts telling you about her family.',
    lines: [
      { speaker: 'aisha', textId: 'ha-s-mijina-malami-ne' },
      { speaker: 'learner', textId: 'ha-s-yara-nawa', distractorIds: ['ha-s-ni-ce-aisha', 'ha-s-to-sai-gobe'] },
      { speaker: 'aisha', textId: 'ha-s-ina-da-yara-uku' },
      { speaker: 'learner', textId: 'ha-s-ba-ni-da-yara', distractorIds: ['ha-s-uwata-ce', 'ha-s-sannu-yara'] },
      { speaker: 'aisha', textId: 'ha-s-ina-iyaye' },
      { speaker: 'learner', textId: 'ha-s-lafiya-kalau-na-gode', distractorIds: ['ha-s-yi-hakuri-malam', 'ha-s-su-biyu-ne'] },
    ],
    review: 'draft',
  },
  {
    id: 'ha-d-how-many-of-you',
    scene: 'Business is quiet at Aisha’s shop, so she puts down her needle and asks about your family.',
    lines: [
      { speaker: 'aisha', textId: 'ha-s-ina-iyaye' },
      { speaker: 'learner', textId: 'ha-s-lafiya-kalau-ke-fa', distractorIds: ['ha-s-lafiya-lau-kai-fa', 'ha-s-yara-nawa'] },
      { speaker: 'aisha', textId: 'ha-s-lafiya-lau-ina-da-yara-uku' },
      { speaker: 'learner', textId: 'ha-s-ina-da-kanwa-daya', distractorIds: ['ha-s-ina-da-yara-goma', 'ha-s-ita-daliba-ce'] },
      { speaker: 'aisha', textId: 'ha-s-su-nawa-ne' },
      { speaker: 'learner', textId: 'ha-s-mu-uku-ne', distractorIds: ['ha-s-ubana-ne', 'ha-s-sannu-yara'] },
      { speaker: 'aisha', textId: 'ha-s-mu-shida-ne' },
      { speaker: 'learner', textId: 'ha-s-mu-iyali-daya-ne', distractorIds: ['ha-s-ba-ni-da-yara', 'ha-s-ni-ce-aisha'] },
    ],
    review: 'draft',
  },
  {
    id: 'ha-d-malam-musas-grandchildren',
    scene: 'Malam Musa is sitting outside his house in Zaria one evening, with children playing all around him.',
    lines: [
      { speaker: 'musa', textId: 'ha-sannu' },
      { speaker: 'learner', textId: 'ha-s-barka-da-yamma-malam', distractorIds: ['ha-s-sai-da-safe-malam', 'ha-s-sannu-yara'] },
      { speaker: 'musa', textId: 'ha-s-ina-da-yara-goma' },
      { speaker: 'learner', textId: 'ha-s-ba-ni-da-yara', distractorIds: ['ha-s-mijina-malami-ne', 'ha-s-su-nawa-ne'] },
      { speaker: 'musa', textId: 'ha-s-ina-iyaye' },
      { speaker: 'learner', textId: 'ha-s-lafiya-lau-ranka-ya-dade', distractorIds: ['ha-s-lafiya-kalau-ke-fa', 'ha-s-ba-ni-da-yara'] },
      { speaker: 'musa', textId: 'ha-s-ni-malami-ne' },
      { speaker: 'learner', textId: 'ha-s-na-ji-dadin-saninka-malam-musa', distractorIds: ['ha-s-na-ji-dadin-saninki-aisha', 'ha-s-ita-daliba-ce'] },
    ],
    review: 'draft',
  },
]

export const week: TrackWeek = {
  number: 2,
  title: 'Family and numbers',
  outcome: 'By the end of this week you can name your family, say who is older or younger, count to ten and say what you are and what you have, as a man or a woman.',
  canSay: [
    { text: 'Uwata ce', gloss: "it's my mother" },
    { text: 'Ubana ne', gloss: "it's my father" },
    { text: 'Ina da ƙanwa ɗaya', gloss: 'I have one younger sister' },
    { text: 'Ba ni da yara', gloss: "I don't have children" },
    { text: 'Ɗaya, biyu, uku', gloss: 'one, two, three' },
    { text: 'Yara nawa?', gloss: 'how many children?' },
    { text: 'Ni ɗalibi ne', gloss: "I'm a student (said by a man)" },
    { text: 'Ni ɗaliba ce', gloss: "I'm a student (said by a woman)" },
    { text: 'Ina iyaye?', gloss: 'how are your parents?' },
  ],
  status: 'ready',
  days: [
    {
      id: `${T}-w2-d1`, day: 1, title: 'Mum, Dad and the children', outcome: 'Point out your mother, father, son and daughter, using ne and ce.', minutes: 12, kind: 'learn',
      newItemIds: ['ha-uwa', 'ha-uba', 'ha-iyaye', 'ha-da-son', 'ha-ya-daughter', 'ha-ne', 'ha-ce'],
      sentenceIds: ['ha-s-uwata-ce', 'ha-s-ubana-ne', 'ha-s-musa-dana-ne', 'ha-s-aisha-yata-ce', 'ha-s-ina-iyaye'],
      dialogueIds: [],
    },
    {
      id: `${T}-w2-d2`, day: 2, title: 'Older, younger, he and she', outcome: 'Say who is your elder or younger brother or sister, and use shi and ita for he and she.', minutes: 12, kind: 'learn',
      newItemIds: ['ha-ni', 'ha-shi', 'ha-ita', 'ha-wa', 'ha-yaya', 'ha-kane', 'ha-kanwa', 'ha-kaka'],
      sentenceIds: ['ha-s-shi-wana-ne', 'ha-s-ita-yayata-ce', 'ha-s-malam-musa-kakana-ne', 'ha-s-ni-ne-musa', 'ha-s-ni-ce-aisha'],
      dialogueIds: [],
    },
    {
      id: `${T}-w2-d3`, day: 3, title: 'Boys, girls, one, two, three', outcome: 'Talk about children and count people from one to three.', minutes: 12, kind: 'learn',
      newItemIds: ['ha-yaro', 'ha-yarinya', 'ha-yara', 'ha-mu', 'ha-su', 'ha-iyali', 'ha-daya', 'ha-biyu', 'ha-uku'],
      sentenceIds: ['ha-s-shi-yaro-ne-ita-yarinya-ce', 'ha-s-sannu-yara', 'ha-s-mu-uku-ne', 'ha-s-su-biyu-ne', 'ha-s-mu-iyali-daya-ne'],
      dialogueIds: [],
    },
    {
      id: `${T}-w2-d4`, day: 4, title: 'Counting to ten', outcome: 'Count from one to ten and ask how many there are.', minutes: 12, kind: 'learn',
      newItemIds: ['ha-hudu', 'ha-biyar', 'ha-shida', 'ha-bakwai', 'ha-takwas', 'ha-tara', 'ha-goma', 'ha-nawa'],
      sentenceIds: ['ha-s-daya-zuwa-biyar', 'ha-s-shida-zuwa-goma', 'ha-s-yara-nawa', 'ha-s-su-nawa-ne', 'ha-s-to-mu-takwas-ne'],
      dialogueIds: [],
    },
    {
      id: `${T}-w2-d5`, day: 5, title: 'I am, I have', outcome: 'Say what you are and what you have, as a man or a woman, and talk about your husband, wife or friends.', minutes: 14, kind: 'learn',
      newItemIds: ['ha-miji', 'ha-mata', 'ha-aboki', 'ha-kawa', 'ha-dalibi', 'ha-daliba', 'ha-malami', 'ha-ina-da', 'ha-ba-ni-da'],
      sentenceIds: ['ha-s-ni-dalibi-ne', 'ha-s-ita-daliba-ce', 'ha-s-mijina-malami-ne', 'ha-s-ina-da-kanwa-daya', 'ha-s-ba-ni-da-yara', 'ha-s-abokina-dalibi-ne', 'ha-s-ina-da-yara-uku'],
      dialogueIds: ['ha-d-aishas-family'],
    },
    {
      id: `${T}-w2-d6`, day: 6, title: 'Review: ɗ and ƙ, ne and ce', outcome: 'Spell ɗa, ɗalibi, ƙane, ƙanwa and ƙawa with their hooked letters, and choose ne or ce for each word.', minutes: 12, kind: 'review',
      newItemIds: [],
      sentenceIds: ['ha-s-musa-dana-ne', 'ha-s-aisha-yata-ce', 'ha-s-ita-yayata-ce', 'ha-s-ni-ce-aisha', 'ha-s-shi-yaro-ne-ita-yarinya-ce', 'ha-s-mu-iyali-daya-ne', 'ha-s-to-mu-takwas-ne', 'ha-s-ita-daliba-ce', 'ha-s-ina-da-kanwa-daya', 'ha-s-abokina-dalibi-ne'],
      dialogueIds: [],
    },
    {
      id: `${T}-w2-d7`, day: 7, title: 'Conversation: families in Kano and Zaria', outcome: 'Ask Aisha about her family, tell her about yours, and greet Malam Musa among his grandchildren.', minutes: 14, kind: 'conversation',
      newItemIds: [],
      sentenceIds: ['ha-s-lafiya-lau-ina-da-yara-uku', 'ha-s-mu-shida-ne', 'ha-s-kawata-ce', 'ha-s-ina-da-yara-goma', 'ha-s-ni-malami-ne'],
      dialogueIds: ['ha-d-how-many-of-you', 'ha-d-malam-musas-grandchildren'],
    },
  ],
}
