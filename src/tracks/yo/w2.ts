// Yorùbá Week 2: Family and numbers.
// Sources:
//   research/bloom-curriculum-2026-11-26/SCOPE-yo.md (Week 2 outcomes, grammar and vocabulary)
//   English Wiktionary Yorùbá entries via kaikki.org (tools/data/yo.json): exact tone-marked headwords checked with
//     a scratch lookup on 2026-11-26. Items marked 'source-checked' matched a headword exactly.
//   Yorùbá Wikipedia word counts (tools/data/wiki-yo.json.gz) as a weaker second check only (ọmọkùnrin 471, ọmọbìnrin 967).
// Review: sentences and dialogues are composed for Bloom and stay 'draft' until a Yorùbá speaker reads them.

import type { Dialogue, LangItem, LangSentence, TrackWeek } from '../types.js'

const T = 'yoruba'

export const items: LangItem[] = [
  // Day 1: close family
  { id: 'yo-iya', text: 'ìyá', gloss: 'mother', pos: 'noun', sayItLike: 'ee-YAH', note: 'Also a respectful word for any older woman.', review: 'source-checked' },
  { id: 'yo-baba', text: 'bàbá', gloss: 'father', pos: 'noun', sayItLike: 'bah-BAH', note: 'Also how you address an older man: Ẹ káàárọ̀, Bàbá.', review: 'source-checked' },
  { id: 'yo-obi', text: 'òbí', gloss: 'parent', pos: 'noun', sayItLike: 'oh-BEE', review: 'source-checked' },
  { id: 'yo-omo', text: 'ọmọ', gloss: 'child', pos: 'noun', sayItLike: 'aw-maw', review: 'source-checked' },
  { id: 'yo-ebi', text: 'ẹbí', gloss: 'family', pos: 'noun', sayItLike: 'eh-BEE', review: 'source-checked' },
  { id: 'yo-ore', text: 'ọ̀rẹ́', gloss: 'friend', pos: 'noun', sayItLike: 'aw-REH', review: 'source-checked' },
  { id: 'yo-mi', text: 'mi', gloss: 'my', pos: 'pronoun', sayItLike: 'mee', note: 'Possessives come after the noun: ìyá mi, my mother.', example: { text: 'Ìyá mi ni.', gloss: "It's my mother." }, review: 'source-checked' },
  { id: 'yo-re-your', text: 'rẹ', gloss: 'your', pos: 'pronoun', sayItLike: 'reh', register: 'casual', note: 'Rẹ with no mark is "your" to a friend. To an elder say yín, as in orúkọ yín.', review: 'source-checked' },

  // Day 2: older and younger
  { id: 'yo-egbon', text: 'ẹ̀gbọ́n', gloss: 'older sibling', pos: 'noun', sayItLike: 'eh-GBAWN', note: 'Yorùbá names brothers and sisters by age, not by sex: ẹ̀gbọ́n is any older brother or sister.', review: 'source-checked' },
  { id: 'yo-aburo', text: 'àbúrò', gloss: 'younger sibling', pos: 'noun', sayItLike: 'ah-BOO-roh', note: 'Any younger brother or sister.', review: 'source-checked' },
  { id: 'yo-omokunrin', text: 'ọmọkùnrin', gloss: 'boy, son', pos: 'noun', literal: 'child male', sayItLike: 'aw-maw-koon-rin', review: 'draft' },
  { id: 'yo-omobinrin', text: 'ọmọbìnrin', gloss: 'girl, daughter', pos: 'noun', literal: 'child female', sayItLike: 'aw-maw-bin-rin', review: 'draft' },
  { id: 'yo-iya-agba', text: 'ìyá àgbà', gloss: 'grandmother', pos: 'noun', literal: 'elder mother', sayItLike: 'ee-YAH ah-gbah', review: 'draft' },
  { id: 'yo-baba-agba', text: 'bàbá àgbà', gloss: 'grandfather', pos: 'noun', literal: 'elder father', sayItLike: 'bah-BAH ah-gbah', review: 'draft' },
  { id: 'yo-oko-husband', text: 'ọkọ', gloss: 'husband', pos: 'noun', sayItLike: 'aw-kaw', note: 'Both vowels are mid. With other tones the same letters mean hoe (ọkọ́) or vehicle (ọkọ̀).', review: 'source-checked' },
  { id: 'yo-iyawo', text: 'ìyàwó', gloss: 'wife', pos: 'noun', sayItLike: 'ee-yah-WOH', note: 'Also "bride". The whole family may call a new wife ìyàwó.', review: 'source-checked' },
  { id: 'yo-re-his', text: 'rẹ̀', gloss: 'his, her', pos: 'pronoun', sayItLike: 'reh (lower pitch)', note: 'Rẹ̀ with a low mark is "his" or "her"; rẹ with no mark is "your". One word covers he and she.', review: 'source-checked' },

  // Day 3: I have, one to three
  { id: 'yo-mo-i', text: 'mo', gloss: 'I', pos: 'pronoun', sayItLike: 'moh', note: 'The "I" that starts a sentence: Mo ní, I have.', review: 'source-checked' },
  { id: 'yo-o-you', text: 'o', gloss: 'you (to a friend)', pos: 'pronoun', sayItLike: 'oh', register: 'casual', note: 'O with no mark is "you"; ó with a high mark is "he" or "she". Listen for the pitch.', review: 'source-checked' },
  { id: 'yo-ni-have', text: 'ní', gloss: 'to have', pos: 'verb', sayItLike: 'NEE', note: 'Mo ní … means "I have …". Verbs never change their form.', example: { text: 'Mo ní ọmọ méjì.', gloss: 'I have two children.' }, review: 'source-checked' },
  { id: 'yo-okan', text: 'ọ̀kan', gloss: 'one', pos: 'number', sayItLike: 'aw-kahn', note: 'The number name, used when counting. After a noun you say kan instead.', review: 'source-checked' },
  { id: 'yo-eji', text: 'èjì', gloss: 'two', pos: 'number', sayItLike: 'ay-jee', review: 'source-checked' },
  { id: 'yo-eta', text: 'ẹ̀ta', gloss: 'three', pos: 'number', sayItLike: 'eh-tah', review: 'source-checked' },
  { id: 'yo-kan', text: 'kan', gloss: 'one, a (after a noun)', pos: 'number', sayItLike: 'kahn', note: 'Numbers change after a noun: àbúrò kan, one younger sibling.', review: 'source-checked' },
  { id: 'yo-meji', text: 'méjì', gloss: 'two (after a noun)', pos: 'number', sayItLike: 'MAY-jee', note: 'Èjì when counting, méjì after a noun: ọmọ méjì.', review: 'source-checked' },
  { id: 'yo-meta', text: 'mẹ́ta', gloss: 'three (after a noun)', pos: 'number', sayItLike: 'MEH-tah', note: 'Ẹ̀ta when counting, mẹ́ta after a noun: ọmọ mẹ́ta.', review: 'source-checked' },

  // Day 4: four to ten, how many
  { id: 'yo-erin', text: 'ẹ̀rin', gloss: 'four', pos: 'number', sayItLike: 'eh-rin', note: 'Keep both vowels low: ẹ̀rín with a high end means laughter.', review: 'source-checked' },
  { id: 'yo-arun', text: 'àrún', gloss: 'five', pos: 'number', sayItLike: 'ah-ROON', review: 'source-checked' },
  { id: 'yo-efa', text: 'ẹ̀fà', gloss: 'six', pos: 'number', sayItLike: 'eh-fah', review: 'source-checked' },
  { id: 'yo-eje', text: 'èje', gloss: 'seven', pos: 'number', sayItLike: 'ay-jay', review: 'source-checked' },
  { id: 'yo-ejo', text: 'ẹ̀jọ', gloss: 'eight', pos: 'number', sayItLike: 'eh-jaw', review: 'source-checked' },
  { id: 'yo-esan', text: 'ẹ̀sán', gloss: 'nine', pos: 'number', sayItLike: 'eh-SAHN', review: 'source-checked' },
  { id: 'yo-ewa-ten', text: 'ẹ̀wá', gloss: 'ten', pos: 'number', sayItLike: 'eh-WAH', note: 'After a noun, four to ten change form too. You will meet those later; for now use them to count.', review: 'source-checked' },
  { id: 'yo-meloo', text: 'mélòó', gloss: 'how many?', pos: 'question', sayItLike: 'MAY-loh-OH', note: 'Put it after the thing you are counting: Ọmọ mélòó ni o ní?', review: 'source-checked' },
  { id: 'yo-e-you', text: 'ẹ', gloss: 'you (to an elder, or to several)', pos: 'pronoun', sayItLike: 'eh', register: 'respectful', note: 'The same Ẹ that starts Ẹ káàárọ̀. Use it for one elder or for a group.', review: 'source-checked' },

  // Day 5: I am, we and they
  { id: 'yo-je-be', text: 'jẹ́', gloss: 'to be (something)', pos: 'verb', sayItLike: 'JEH', note: 'Says what someone is: Mo jẹ́ akẹ́kọ̀ọ́, I am a student.', review: 'source-checked' },
  { id: 'yo-akekoo', text: 'akẹ́kọ̀ọ́', gloss: 'student', pos: 'noun', literal: 'one who learns', sayItLike: 'ah-KEH-kaw-AW', review: 'source-checked' },
  { id: 'yo-oluko', text: 'olùkọ́', gloss: 'teacher', pos: 'noun', literal: 'one who teaches', sayItLike: 'oh-loo-KAW', review: 'source-checked' },
  { id: 'yo-o-he', text: 'ó', gloss: 'he, she, it', pos: 'pronoun', sayItLike: 'OH', note: 'High tone. Ó jẹ́ olùkọ́ can mean he or she is a teacher.', review: 'source-checked' },
  { id: 'yo-a-we', text: 'a', gloss: 'we', pos: 'pronoun', sayItLike: 'ah', review: 'source-checked' },
  { id: 'yo-won-they', text: 'wọ́n', gloss: 'they', pos: 'pronoun', sayItLike: 'WAWN', note: 'High tone for "they"; wọn with no mark is "their".', review: 'source-checked' },
  { id: 'yo-wa-our', text: 'wa', gloss: 'our', pos: 'pronoun', sayItLike: 'wah', example: { text: 'Ẹbí wa ni yìí.', gloss: 'This is our family.' }, review: 'source-checked' },
  { id: 'yo-won-their', text: 'wọn', gloss: 'their', pos: 'pronoun', sayItLike: 'wawn', review: 'source-checked' },
]

export const sentences: LangSentence[] = [
  // Day 1
  { id: 'yo-s-ta-ni-yii-iya-mi', tokens: ['Ta', 'ni', 'yìí?', 'Ìyá', 'mi', 'ni.'], gloss: "Who is this? It's my mother.", glossTokens: ['Who', 'is', 'this?', "It's", 'my', 'mother.'], itemIds: ['yo-ta-ni-yii', 'yo-iya', 'yo-mi'], review: 'draft' },
  { id: 'yo-s-baba-mi-ni-yii', tokens: ['Bàbá', 'mi', 'ni', 'yìí.'], gloss: 'This is my father.', glossTokens: ['This', 'is', 'my', 'father.'], itemIds: ['yo-baba', 'yo-mi'], review: 'draft' },
  { id: 'yo-s-ore-mi-ni-tunde', tokens: ['Ọ̀rẹ́', 'mi', 'ni', 'Túndé.'], gloss: 'Tunde is my friend.', glossTokens: ['Tunde', 'is', 'my', 'friend.'], itemIds: ['yo-ore', 'yo-mi', 'yo-tunde'], review: 'draft' },
  { id: 'yo-s-kini-oruko-iya-re', tokens: ['Kí', 'ni', 'orúkọ', 'ìyá', 'rẹ?'], gloss: "What is your mother's name?", glossTokens: ['What', 'is', 'your', "mother's", 'name?'], itemIds: ['yo-oruko', 'yo-iya', 'yo-re-your'], review: 'draft' },
  { id: 'yo-s-se-omo-re-ni-yii', tokens: ['Ṣé', 'ọmọ', 'rẹ', 'ni', 'yìí?'], gloss: 'Is this your child?', glossTokens: ['Is', 'this', 'your', 'child?'], itemIds: ['yo-omo', 'yo-re-your'], review: 'draft' },
  // Day 2
  { id: 'yo-s-egbon-mi-ni-yii', tokens: ['Ẹ̀gbọ́n', 'mi', 'ni', 'yìí.'], gloss: 'This is my older sibling.', glossTokens: ['This', 'is', 'my', 'older', 'sibling.'], itemIds: ['yo-egbon', 'yo-mi'], review: 'draft' },
  { id: 'yo-s-iya-agba-mi-ni-yii', tokens: ['Ìyá', 'àgbà', 'mi', 'ni', 'yìí.'], gloss: 'This is my grandmother.', glossTokens: ['This', 'is', 'my', 'grandmother.'], itemIds: ['yo-iya-agba', 'yo-mi'], review: 'draft' },
  { id: 'yo-s-oko-re-ni-yii', tokens: ['Ọkọ', 'rẹ̀', 'ni', 'yìí.'], gloss: 'This is her husband.', glossTokens: ['This', 'is', 'her', 'husband.'], itemIds: ['yo-oko-husband', 'yo-re-his'], review: 'draft' },
  { id: 'yo-s-se-aburo-re-ni', tokens: ['Ṣé', 'àbúrò', 'rẹ', 'ni?'], gloss: 'Is that your younger sibling?', glossTokens: ['Is', 'that', 'your', 'younger', 'sibling?'], itemIds: ['yo-aburo', 'yo-re-your'], review: 'draft' },
  { id: 'yo-s-beeni-omobinrin-re-ni', tokens: ['Bẹ́ẹ̀', 'ni,', 'ọmọbìnrin', 'rẹ̀', 'ni.'], gloss: "Yes, she's his daughter.", glossTokens: ['Yes,', "she's", 'his', 'daughter.'], itemIds: ['yo-beeni', 'yo-omobinrin', 'yo-re-his'], review: 'draft' },
  // Day 3
  { id: 'yo-s-mo-ni-aburo-kan', tokens: ['Mo', 'ní', 'àbúrò', 'kan.'], gloss: 'I have one younger sibling.', glossTokens: ['I', 'have', 'one', 'younger', 'sibling.'], itemIds: ['yo-mo-i', 'yo-ni-have', 'yo-aburo', 'yo-kan'], review: 'draft' },
  { id: 'yo-s-mo-ni-egbon-meji', tokens: ['Mo', 'ní', 'ẹ̀gbọ́n', 'méjì.'], gloss: 'I have two older siblings.', glossTokens: ['I', 'have', 'two', 'older', 'siblings.'], itemIds: ['yo-mo-i', 'yo-ni-have', 'yo-egbon', 'yo-meji'], review: 'draft' },
  { id: 'yo-s-iya-mi-ni-omo-meta', tokens: ['Ìyá', 'mi', 'ní', 'ọmọ', 'mẹ́ta.'], gloss: 'My mother has three children.', glossTokens: ['My', 'mother', 'has', 'three', 'children.'], itemIds: ['yo-iya', 'yo-mi', 'yo-ni-have', 'yo-omo', 'yo-meta'], review: 'draft' },
  { id: 'yo-s-se-o-ni-aburo', tokens: ['Ṣé', 'o', 'ní', 'àbúrò?'], gloss: 'Do you have a younger sibling?', glossTokens: ['Do', 'you', 'have', 'a', 'younger', 'sibling?'], itemIds: ['yo-o-you', 'yo-ni-have', 'yo-aburo'], review: 'draft' },
  { id: 'yo-s-okan-eji-eta', tokens: ['Ọ̀kan,', 'èjì,', 'ẹ̀ta!'], gloss: 'One, two, three!', glossTokens: ['One,', 'two,', 'three!'], itemIds: ['yo-okan', 'yo-eji', 'yo-eta'], review: 'draft' },
  // Day 4
  { id: 'yo-s-erin-arun-efa-eje', tokens: ['Ẹ̀rin,', 'àrún,', 'ẹ̀fà,', 'èje.'], gloss: 'Four, five, six, seven.', glossTokens: ['Four,', 'five,', 'six,', 'seven.'], itemIds: ['yo-erin', 'yo-arun', 'yo-efa', 'yo-eje'], review: 'draft' },
  { id: 'yo-s-ejo-esan-ewa', tokens: ['Ẹ̀jọ,', 'ẹ̀sán,', 'ẹ̀wá.'], gloss: 'Eight, nine, ten.', glossTokens: ['Eight,', 'nine,', 'ten.'], itemIds: ['yo-ejo', 'yo-esan', 'yo-ewa-ten'], review: 'draft' },
  { id: 'yo-s-omo-meloo-ni-e-ni', tokens: ['Ọmọ', 'mélòó', 'ni', 'ẹ', 'ní?'], gloss: 'How many children do you have?', glossTokens: ['How', 'many', 'children', 'do', 'you', 'have?'], itemIds: ['yo-omo', 'yo-meloo', 'yo-e-you', 'yo-ni-have'], review: 'draft' },
  { id: 'yo-s-aburo-meloo-ni-o-ni', tokens: ['Àbúrò', 'mélòó', 'ni', 'o', 'ní?'], gloss: 'How many younger siblings do you have?', glossTokens: ['How', 'many', 'younger', 'siblings', 'do', 'you', 'have?'], itemIds: ['yo-aburo', 'yo-meloo', 'yo-o-you', 'yo-ni-have'], review: 'draft' },
  { id: 'yo-s-mo-ni-omo-meta', tokens: ['Mo', 'ní', 'ọmọ', 'mẹ́ta.'], gloss: 'I have three children.', glossTokens: ['I', 'have', 'three', 'children.'], itemIds: ['yo-mo-i', 'yo-ni-have', 'yo-omo', 'yo-meta'], review: 'draft' },
  // Day 5
  { id: 'yo-s-mo-je-akekoo', tokens: ['Mo', 'jẹ́', 'akẹ́kọ̀ọ́.'], gloss: 'I am a student.', glossTokens: ['I', 'am', 'a', 'student.'], itemIds: ['yo-mo-i', 'yo-je-be', 'yo-akekoo'], review: 'draft' },
  { id: 'yo-s-o-je-oluko', tokens: ['Ó', 'jẹ́', 'olùkọ́.'], gloss: 'She is a teacher.', glossTokens: ['She', 'is', 'a', 'teacher.'], itemIds: ['yo-o-he', 'yo-je-be', 'yo-oluko'], review: 'draft' },
  { id: 'yo-s-a-ni-omo-meji', tokens: ['A', 'ní', 'ọmọ', 'méjì.'], gloss: 'We have two children.', glossTokens: ['We', 'have', 'two', 'children.'], itemIds: ['yo-a-we', 'yo-ni-have', 'yo-omo', 'yo-meji'], review: 'draft' },
  { id: 'yo-s-ebi-wa-ni-yii', tokens: ['Ẹbí', 'wa', 'ni', 'yìí.'], gloss: 'This is our family.', glossTokens: ['This', 'is', 'our', 'family.'], itemIds: ['yo-ebi', 'yo-wa-our'], review: 'draft' },
  { id: 'yo-s-iya-re-nko', tokens: ['Ìyá', 'rẹ', 'ńkọ́?'], gloss: 'And your mother?', glossTokens: ['And', 'your', 'mother?'], itemIds: ['yo-iya', 'yo-re-your'], review: 'draft' },
  // Day 7
  { id: 'yo-s-iya-mi-ni-yii-omo-meta', tokens: ['Ìyá', 'mi', 'ni', 'yìí.', 'Ó', 'ní', 'ọmọ', 'mẹ́ta.'], gloss: 'This is my mother. She has three children.', glossTokens: ['This', 'is', 'my', 'mother.', 'She', 'has', 'three', 'children.'], itemIds: ['yo-iya', 'yo-mi', 'yo-o-he', 'yo-ni-have', 'yo-omo', 'yo-meta'], review: 'draft' },
  { id: 'yo-s-mo-ni-aburo-meji', tokens: ['Mo', 'ní', 'àbúrò', 'méjì.'], gloss: 'I have two younger siblings.', glossTokens: ['I', 'have', 'two', 'younger', 'siblings.'], itemIds: ['yo-mo-i', 'yo-ni-have', 'yo-aburo', 'yo-meji'], review: 'draft' },
  { id: 'yo-s-se-won-je-akekoo', tokens: ['Ṣé', 'wọ́n', 'jẹ́', 'akẹ́kọ̀ọ́?'], gloss: 'Are they students?', glossTokens: ['Are', 'they', 'students?'], itemIds: ['yo-won-they', 'yo-je-be', 'yo-akekoo'], review: 'draft' },
  { id: 'yo-s-beeni-won-je-akekoo', tokens: ['Bẹ́ẹ̀', 'ni.', 'Wọ́n', 'jẹ́', 'akẹ́kọ̀ọ́.'], gloss: 'Yes. They are students.', glossTokens: ['Yes.', 'They', 'are', 'students.'], itemIds: ['yo-beeni', 'yo-won-they', 'yo-je-be', 'yo-akekoo'], review: 'draft' },
  { id: 'yo-s-bawo-ni-ebi-re', tokens: ['Báwo', 'ni', 'ẹbí', 'rẹ?'], gloss: 'How is your family?', glossTokens: ['How', 'is', 'your', 'family?'], itemIds: ['yo-ebi', 'yo-re-your'], review: 'draft' },
]

export const dialogues: Dialogue[] = [
  {
    id: 'yo-d-photo-on-your-phone',
    scene: 'Between lectures, Tunde leans over to look at a family photo on your phone.',
    lines: [
      { speaker: 'tunde', textId: 'yo-ta-ni-yii' },
      { speaker: 'learner', textId: 'yo-s-ebi-wa-ni-yii', distractorIds: ['yo-s-okan-eji-eta', 'yo-s-a-ni-omo-meji'] },
      { speaker: 'tunde', textId: 'yo-s-se-o-ni-aburo' },
      { speaker: 'learner', textId: 'yo-s-mo-ni-aburo-kan', distractorIds: ['yo-s-mo-je-akekoo', 'yo-s-erin-arun-efa-eje'] },
      { speaker: 'tunde', textId: 'yo-s-iya-re-nko' },
      { speaker: 'learner', textId: 'yo-s-o-je-oluko', distractorIds: ['yo-s-mo-je-akekoo', 'yo-s-a-ni-omo-meji'] },
    ],
    review: 'draft',
  },
  {
    id: 'yo-d-tundes-family-photos',
    scene: 'Tunde scrolls through photos of his family in Lagos and tells you who everyone is.',
    lines: [
      { speaker: 'tunde', textId: 'yo-s-ebi-wa-ni-yii' },
      { speaker: 'learner', textId: 'yo-ta-ni-yii', distractorIds: ['yo-s-okan-eji-eta', 'yo-ko-tope'] },
      { speaker: 'tunde', textId: 'yo-s-baba-mi-ni-yii' },
      { speaker: 'learner', textId: 'yo-s-iya-re-nko', distractorIds: ['yo-s-mo-ni-omo-meta', 'yo-s-ore-mi-ni-tunde'] },
      { speaker: 'tunde', textId: 'yo-s-iya-mi-ni-yii-omo-meta' },
      { speaker: 'learner', textId: 'yo-s-aburo-meloo-ni-o-ni', distractorIds: ['yo-s-omo-meloo-ni-e-ni', 'yo-s-ejo-esan-ewa'] },
      { speaker: 'tunde', textId: 'yo-s-mo-ni-aburo-meji' },
      { speaker: 'learner', textId: 'yo-s-se-won-je-akekoo', distractorIds: ['yo-s-se-o-ni-aburo', 'yo-s-mo-je-akekoo'] },
      { speaker: 'tunde', textId: 'yo-s-beeni-won-je-akekoo' },
    ],
    review: 'draft',
  },
  {
    id: 'yo-d-mama-tola-asks-about-family',
    scene: 'It is a quiet afternoon at Mama Tola’s fabric stall in Ibadan, and she asks about your family.',
    lines: [
      { speaker: 'learner', textId: 'yo-s-e-kaasan-mama', distractorIds: ['yo-s-o-daaro-mama', 'yo-s-o-se-tunde'] },
      { speaker: 'tola', textId: 'yo-s-bawo-ni-ebi-re' },
      { speaker: 'learner', textId: 'yo-alaafia-ni', distractorIds: ['yo-s-erin-arun-efa-eje', 'yo-ma-binu'] },
      { speaker: 'tola', textId: 'yo-s-aburo-meloo-ni-o-ni' },
      { speaker: 'learner', textId: 'yo-s-mo-ni-aburo-kan', distractorIds: ['yo-s-omo-meloo-ni-e-ni', 'yo-s-a-ni-omo-meji'] },
      { speaker: 'tola', textId: 'yo-o-daa' },
      { speaker: 'learner', textId: 'yo-s-omo-meloo-ni-e-ni', distractorIds: ['yo-s-aburo-meloo-ni-o-ni', 'yo-s-o-je-oluko'] },
      { speaker: 'tola', textId: 'yo-s-mo-ni-omo-meta' },
    ],
    review: 'draft',
  },
]

export const week: TrackWeek = {
  number: 2,
  title: 'Family and numbers',
  outcome: 'By the end of this week you can talk about your family, say who is older or younger, count to ten and say what you are and what you have.',
  canSay: [
    { text: 'Bàbá mi ni yìí', gloss: 'this is my father' },
    { text: 'Ẹbí wa ni yìí', gloss: 'this is our family' },
    { text: 'Ẹ̀gbọ́n mi', gloss: 'my older sibling' },
    { text: 'Mo ní àbúrò kan', gloss: 'I have one younger sibling' },
    { text: 'Àbúrò mélòó ni o ní?', gloss: 'how many younger siblings do you have?' },
    { text: 'Ọ̀kan, èjì, ẹ̀ta', gloss: 'one, two, three' },
    { text: 'Mo jẹ́ akẹ́kọ̀ọ́', gloss: 'I am a student' },
    { text: 'Ìyá rẹ ńkọ́?', gloss: 'and your mother?' },
  ],
  status: 'ready',
  days: [
    {
      id: `${T}-w2-d1`, day: 1, title: 'Mum, Dad and me', outcome: 'Name the people in your close family and say "my" and "your".', minutes: 12, kind: 'learn',
      newItemIds: ['yo-iya', 'yo-baba', 'yo-obi', 'yo-omo', 'yo-ebi', 'yo-ore', 'yo-mi', 'yo-re-your'],
      sentenceIds: ['yo-s-ta-ni-yii-iya-mi', 'yo-s-baba-mi-ni-yii', 'yo-s-ore-mi-ni-tunde', 'yo-s-kini-oruko-iya-re', 'yo-s-se-omo-re-ni-yii'],
      dialogueIds: [],
    },
    {
      id: `${T}-w2-d2`, day: 2, title: 'Older and younger', outcome: 'Point out brothers, sisters, grandparents and in-laws in a photo, and say whose they are.', minutes: 12, kind: 'learn',
      newItemIds: ['yo-egbon', 'yo-aburo', 'yo-omokunrin', 'yo-omobinrin', 'yo-iya-agba', 'yo-baba-agba', 'yo-oko-husband', 'yo-iyawo', 'yo-re-his'],
      sentenceIds: ['yo-s-egbon-mi-ni-yii', 'yo-s-iya-agba-mi-ni-yii', 'yo-s-oko-re-ni-yii', 'yo-s-se-aburo-re-ni', 'yo-s-beeni-omobinrin-re-ni'],
      dialogueIds: [],
    },
    {
      id: `${T}-w2-d3`, day: 3, title: 'One, two, three: I have…', outcome: 'Count to three and say how many brothers and sisters you have.', minutes: 12, kind: 'learn',
      newItemIds: ['yo-mo-i', 'yo-o-you', 'yo-ni-have', 'yo-okan', 'yo-eji', 'yo-eta', 'yo-kan', 'yo-meji', 'yo-meta'],
      sentenceIds: ['yo-s-mo-ni-aburo-kan', 'yo-s-mo-ni-egbon-meji', 'yo-s-iya-mi-ni-omo-meta', 'yo-s-se-o-ni-aburo', 'yo-s-okan-eji-eta'],
      dialogueIds: [],
    },
    {
      id: `${T}-w2-d4`, day: 4, title: 'Counting to ten', outcome: 'Count to ten and ask a friend or an elder how many children or siblings they have.', minutes: 12, kind: 'learn',
      newItemIds: ['yo-erin', 'yo-arun', 'yo-efa', 'yo-eje', 'yo-ejo', 'yo-esan', 'yo-ewa-ten', 'yo-meloo', 'yo-e-you'],
      sentenceIds: ['yo-s-erin-arun-efa-eje', 'yo-s-ejo-esan-ewa', 'yo-s-omo-meloo-ni-e-ni', 'yo-s-aburo-meloo-ni-o-ni', 'yo-s-mo-ni-omo-meta'],
      dialogueIds: [],
    },
    {
      id: `${T}-w2-d5`, day: 5, title: 'I am a student', outcome: 'Say what you and others are, and talk about "we" and "they".', minutes: 13, kind: 'learn',
      newItemIds: ['yo-je-be', 'yo-akekoo', 'yo-oluko', 'yo-o-he', 'yo-a-we', 'yo-won-they', 'yo-wa-our', 'yo-won-their'],
      sentenceIds: ['yo-s-mo-je-akekoo', 'yo-s-o-je-oluko', 'yo-s-a-ni-omo-meji', 'yo-s-ebi-wa-ni-yii', 'yo-s-iya-re-nko'],
      dialogueIds: ['yo-d-photo-on-your-phone'],
    },
    {
      id: `${T}-w2-d6`, day: 6, title: 'Review: number tones, o and ó, rẹ and rẹ̀', outcome: 'Spell the numbers with their tone marks and hear the difference between o and ó, rẹ and rẹ̀.', minutes: 12, kind: 'review',
      newItemIds: [],
      sentenceIds: ['yo-s-okan-eji-eta', 'yo-s-erin-arun-efa-eje', 'yo-s-ejo-esan-ewa', 'yo-s-se-o-ni-aburo', 'yo-s-o-je-oluko', 'yo-s-oko-re-ni-yii', 'yo-s-kini-oruko-iya-re', 'yo-s-mo-ni-egbon-meji', 'yo-s-omo-meloo-ni-e-ni'],
      dialogueIds: [],
    },
    {
      id: `${T}-w2-d7`, day: 7, title: 'Conversation: Tunde’s family photos', outcome: 'Talk through a family photo with Tunde, then tell Mama Tola about your family.', minutes: 14, kind: 'conversation',
      newItemIds: [],
      sentenceIds: ['yo-s-iya-mi-ni-yii-omo-meta', 'yo-s-mo-ni-aburo-meji', 'yo-s-se-won-je-akekoo', 'yo-s-beeni-won-je-akekoo', 'yo-s-bawo-ni-ebi-re'],
      dialogueIds: ['yo-d-tundes-family-photos', 'yo-d-mama-tola-asks-about-family'],
    },
  ],
}
