// Igbo Week 2: Family and numbers. Standard Igbo (Igbo Izugbe), Ọnwụ orthography, tones not written.
// Sources:
//   research/bloom-curriculum-2026-11-26/SCOPE-ig.md (Week 2 outcomes, grammar and vocabulary)
//   https://elias.unix.fas.harvard.edu/languages/igbo/beginning/8/igbo-family-system (read 2026-11-26: Nne, Nna, Nwa,
//     Ụmụ, Nwa nwoke, Nwanne nwoke, Di, Nwunye, Nne nne, Nna nna, Okenye; the page spells nwanyị with one a)
//   https://elias.unix.fas.harvard.edu/languages/igbo/beginning/5/numbers (read 2026-11-26: otu, abụọ, atọ, anọ, ise,
//     isii, asaa, asatọ, iri, Ole; nine is spelled itolu there)
//   https://elias.unix.fas.harvard.edu/languages/igbo/beginning/9/telling-time (Nwa akwụkwọ, student)
//   English Wiktionary Igbo entries (read 2026-11-26): nwa, ụmụ, nwoke, anyị, otu … iri (itoolu), onye, nwata
//   Igbo API dictionary data (tools/data/ig.json, Onitsha-based, cross-check only): nke a, ezinụlọ, nne na nna,
//     nwanne nwaanyị, onye nkuzi, gị, ya, ha, okenye
// Review: 'source-checked' only where the exact spelling with dotted letters was seen in one of the sources above with
// the same meaning. Every sentence and dialogue is composed for Bloom and stays 'draft' until an Igbo speaker reads it.

import type { Dialogue, LangItem, LangSentence, TrackWeek } from '../types.js'

const T = 'igbo'

/** A composed sentence: tokens and gloss tiles are the text split on single spaces. */
function s(id: string, text: string, gloss: string, itemIds: string[]): LangSentence {
  return { id, tokens: text.split(' '), gloss, glossTokens: gloss.split(' '), itemIds, review: 'draft' }
}

export const items: LangItem[] = [
  // Day 1: this is my mother
  { id: 'ig-nke-a', text: 'Nke a', gloss: 'this one', pos: 'phrase', sayItLike: 'n-keh AH', note: 'Point and say Nke a bụ … for "This is …".', example: { text: 'Nke a bụ nne m.', gloss: 'This is my mother.' }, review: 'source-checked' },
  { id: 'ig-nne-m', text: 'nne m', gloss: 'my mother', pos: 'noun', literal: 'mother my', sayItLike: 'n-NEH m', review: 'draft' },
  { id: 'ig-nna-m', text: 'nna m', gloss: 'my father', pos: 'noun', literal: 'father my', sayItLike: 'n-NAH m', review: 'draft' },
  { id: 'ig-nne-na-nna', text: 'nne na nna', gloss: 'parents', pos: 'noun', literal: 'mother and father', sayItLike: 'n-neh nah n-nah', review: 'source-checked' },
  { id: 'ig-ezinulo', text: 'ezinụlọ', accept: ['ezi na ụlọ'], gloss: 'family', pos: 'noun', literal: 'compound and house', sayItLike: 'eh-zee-noo-LAW', review: 'source-checked' },
  { id: 'ig-m', text: 'm', gloss: 'I, me, my', pos: 'pronoun', sayItLike: 'm (a short hum)', note: 'The owner comes after the thing owned: nne m "my mother", nna gị "your father", aha ya "her name".', review: 'source-checked' },
  { id: 'ig-gi', text: 'gị', gloss: 'you, your', pos: 'pronoun', sayItLike: 'gih', note: 'For one person. For a group, use unu.', review: 'source-checked' },
  { id: 'ig-ya', text: 'ya', gloss: 'he, she; his, her', pos: 'pronoun', sayItLike: 'yah', note: 'One word for he and she, and for his and her: aha ya is "his name" or "her name".', review: 'source-checked' },

  // Day 2: brothers and sisters
  { id: 'ig-nwanne-nwoke', text: 'nwanne nwoke', gloss: 'brother', pos: 'noun', literal: 'sibling male', sayItLike: 'nwah-n-neh NWOH-keh', review: 'source-checked' },
  { id: 'ig-nwanne-nwaanyi', text: 'nwanne nwaanyị', accept: ['nwanne nwanyị'], gloss: 'sister', pos: 'noun', literal: 'sibling female', sayItLike: 'nwah-n-neh NWAH-ah-nyih', review: 'source-checked' },
  { id: 'ig-nwa-nwoke', text: 'nwa nwoke', gloss: 'son, boy', pos: 'noun', literal: 'child male', sayItLike: 'nwah NWOH-keh', review: 'source-checked' },
  { id: 'ig-nwa-nwaanyi', text: 'nwa nwaanyị', accept: ['nwa nwanyị'], gloss: 'daughter, girl', pos: 'noun', literal: 'child female', sayItLike: 'nwah NWAH-ah-nyih', review: 'draft' },
  { id: 'ig-enwere-m', text: 'Enwere m', gloss: 'I have', pos: 'phrase', sayItLike: 'eh-NWEH-reh m', note: 'What you have comes after it: Enwere m nwanne nwoke.', example: { text: 'Enwere m nwanne nwoke.', gloss: 'I have a brother.' }, review: 'draft' },
  { id: 'ig-enweghi-m', text: 'Enweghị m', gloss: "I don't have", pos: 'phrase', sayItLike: 'eh-NWEH-ghih m', note: 'Adding -ghị to the verb makes it "not": enwere m "I have", enweghị m "I don\'t have".', review: 'draft' },
  { id: 'ig-i-nwere', text: 'I nwere', gloss: 'do you have?', pos: 'question', sayItLike: 'ee NWEH-reh', note: 'Here I is Igbo for "you". The question is written like the statement; your voice makes it a question.', review: 'draft' },
  { id: 'ig-nwa', text: 'nwa', gloss: 'child', pos: 'noun', sayItLike: 'nwah', note: 'Nwa starts many words: nwa nwoke, nwa akwụkwọ.', review: 'source-checked' },
  { id: 'ig-anyi', text: 'anyị', gloss: 'we, us, our', pos: 'pronoun', sayItLike: 'AH-nyih', review: 'source-checked' },

  // Day 3: one to five
  { id: 'ig-otu', text: 'otu', gloss: 'one', pos: 'number', sayItLike: 'OH-too', note: 'Otu comes before the noun (otu nwa, one child); every other number comes after it (ụmụ abụọ, two children).', review: 'source-checked' },
  { id: 'ig-abuo', text: 'abụọ', gloss: 'two', pos: 'number', sayItLike: 'ah-BOO-aw', review: 'source-checked' },
  { id: 'ig-ato', text: 'atọ', gloss: 'three', pos: 'number', sayItLike: 'ah-TAW', review: 'source-checked' },
  { id: 'ig-ano', text: 'anọ', gloss: 'four', pos: 'number', sayItLike: 'ah-NAW', review: 'source-checked' },
  { id: 'ig-ise', text: 'ise', gloss: 'five', pos: 'number', sayItLike: 'EE-seh', review: 'source-checked' },
  { id: 'ig-ole', text: 'ole', gloss: 'how many?', pos: 'question', sayItLike: 'OH-leh', note: 'Goes after the noun, like a number: ụmụ ole? "how many children?"', review: 'source-checked' },
  { id: 'ig-umu', text: 'ụmụ', gloss: 'children', pos: 'noun', sayItLike: 'oo-MOO', note: 'The plural of nwa.', review: 'source-checked' },

  // Day 4: six to ten
  { id: 'ig-isii', text: 'isii', gloss: 'six', pos: 'number', sayItLike: 'ee-SEE-ee', review: 'source-checked' },
  { id: 'ig-asaa', text: 'asaa', gloss: 'seven', pos: 'number', sayItLike: 'ah-SAH-ah', review: 'source-checked' },
  { id: 'ig-asato', text: 'asatọ', gloss: 'eight', pos: 'number', sayItLike: 'ah-sah-TAW', review: 'source-checked' },
  { id: 'ig-itoolu', text: 'itoolu', accept: ['itolu'], gloss: 'nine', pos: 'number', sayItLike: 'ee-TOH-oh-loo', review: 'source-checked' },
  { id: 'ig-iri', text: 'iri', gloss: 'ten', pos: 'number', sayItLike: 'EE-ree', review: 'source-checked' },
  { id: 'ig-nne-nne', text: 'nne nne', gloss: 'grandmother', pos: 'noun', literal: "mother's mother", sayItLike: 'n-neh n-neh', note: 'Strictly your mother\'s mother; your father\'s mother is nne nna.', review: 'source-checked' },
  { id: 'ig-nna-nna', text: 'nna nna', gloss: 'grandfather', pos: 'noun', literal: "father's father", sayItLike: 'n-nah n-nah', note: 'Strictly your father\'s father; your mother\'s father is nna nne.', review: 'source-checked' },
  { id: 'ig-unu', text: 'unu', gloss: 'you (plural)', pos: 'pronoun', sayItLike: 'OO-noo', review: 'draft' },
  { id: 'ig-ha', text: 'ha', gloss: 'they, them, their', pos: 'pronoun', sayItLike: 'hah', review: 'source-checked' },

  // Day 5: who's who
  { id: 'ig-di-husband', text: 'di', gloss: 'husband', pos: 'noun', sayItLike: 'dee', review: 'source-checked' },
  { id: 'ig-nwunye', text: 'nwunye', gloss: 'wife', pos: 'noun', sayItLike: 'NWOO-nyeh', review: 'source-checked' },
  { id: 'ig-onye', text: 'onye', gloss: 'person; who?', pos: 'noun', sayItLike: 'OH-nyeh', note: 'On its own at the start of a question it means "who?": Onye bụ nke a?', review: 'source-checked' },
  { id: 'ig-okenye', text: 'okenye', gloss: 'elder', pos: 'noun', sayItLike: 'oh-KEH-nyeh', note: 'Elders are greeted first and served first in an Igbo home.', review: 'source-checked' },
  { id: 'ig-nwata', text: 'nwata', gloss: 'young one', pos: 'noun', sayItLike: 'NWAH-tah', review: 'source-checked' },
  { id: 'ig-okpara', text: 'ọkpara', gloss: 'first son', pos: 'noun', sayItLike: 'aw-KPAH-rah', note: 'The first son, ọkpara, and the first daughter, ada, have special duties in the family.', review: 'draft' },
  { id: 'ig-ada-first-daughter', text: 'ada', gloss: 'first daughter', pos: 'noun', sayItLike: 'AH-dah', note: 'Also a name: many first daughters are called Ada.', review: 'draft' },
  { id: 'ig-nwa-akwukwo', text: 'nwa akwụkwọ', gloss: 'student', pos: 'noun', literal: 'child of books', sayItLike: 'nwah ah-KWOO-kwaw', review: 'source-checked' },
  { id: 'ig-onye-nkuzi', text: 'onye nkuzi', gloss: 'teacher', pos: 'noun', literal: 'person of teaching', sayItLike: 'OH-nyeh n-KOO-zee', review: 'source-checked' },
]

export const sentences: LangSentence[] = [
  // Day 1
  s('ig-s-nke-a-bu-nne-m', 'Nke a bụ nne m.', 'This is my mother.', ['ig-nke-a', 'ig-bu', 'ig-nne-m']),
  s('ig-s-nke-a-bu-nna-m', 'Nke a bụ nna m.', 'This is my father.', ['ig-nke-a', 'ig-bu', 'ig-nna-m']),
  s('ig-s-aha-ya-bu-ada', 'Aha ya bụ Ada.', 'Her name is Ada.', ['ig-aha', 'ig-ya', 'ig-bu', 'ig-ada']),
  s('ig-s-kedu-aha-nne-gi', 'Kedụ aha nne gị?', "What is your mother's name?", ['ig-kedu', 'ig-aha', 'ig-nne', 'ig-gi']),
  s('ig-s-nke-a-bu-ezinulo-m', 'Nke a bụ ezinụlọ m.', 'This is my family.', ['ig-nke-a', 'ig-bu', 'ig-ezinulo', 'ig-m']),
  // Day 2
  s('ig-s-enwere-m-nwanne-nwoke', 'Enwere m nwanne nwoke.', 'I have a brother.', ['ig-enwere-m', 'ig-nwanne-nwoke']),
  s('ig-s-mba-enweghi-m-nwanne-nwaanyi', 'Mba, enweghị m nwanne nwaanyị.', "No, I don't have a sister.", ['ig-mba', 'ig-enweghi-m', 'ig-nwanne-nwaanyi']),
  s('ig-s-i-nwere-nwanne-nwoke', 'I nwere nwanne nwoke?', 'Do you have a brother?', ['ig-i-nwere', 'ig-nwanne-nwoke']),
  s('ig-s-enwere-m-nwa-nwoke-na-nwa-nwaanyi', 'Enwere m nwa nwoke na nwa nwaanyị.', 'I have a son and a daughter.', ['ig-enwere-m', 'ig-nwa-nwoke', 'ig-nwa-nwaanyi']),
  s('ig-s-nke-a-bu-ezinulo-anyi', 'Nke a bụ ezinụlọ anyị.', 'This is our family.', ['ig-nke-a', 'ig-bu', 'ig-ezinulo', 'ig-anyi']),
  // Day 3
  s('ig-s-enwere-m-otu-nwa', 'Enwere m otu nwa.', 'I have one child.', ['ig-enwere-m', 'ig-otu', 'ig-nwa']),
  s('ig-s-enwere-m-umu-abuo', 'Enwere m ụmụ abụọ.', 'I have two children.', ['ig-enwere-m', 'ig-umu', 'ig-abuo']),
  s('ig-s-i-nwere-umu-ole', 'I nwere ụmụ ole?', 'How many children do you have?', ['ig-i-nwere', 'ig-umu', 'ig-ole']),
  s('ig-s-nne-m-nwere-umu-ise', 'Nne m nwere ụmụ ise.', 'My mother has five children.', ['ig-nne-m', 'ig-umu', 'ig-ise']),
  s('ig-s-otu-abuo-ato-ano-ise', 'Otu, abụọ, atọ, anọ, ise.', 'One, two, three, four, five.', ['ig-otu', 'ig-abuo', 'ig-ato', 'ig-ano', 'ig-ise']),
  // Day 4
  s('ig-s-isii-asaa-asato-itoolu-iri', 'Isii, asaa, asatọ, itoolu, iri.', 'Six, seven, eight, nine, ten.', ['ig-isii', 'ig-asaa', 'ig-asato', 'ig-itoolu', 'ig-iri']),
  s('ig-s-unu-di-ole', 'Unu dị ole?', 'How many of you are there?', ['ig-unu', 'ig-ole']),
  s('ig-s-anyi-di-asaa', 'Anyị dị asaa.', 'There are seven of us.', ['ig-anyi', 'ig-asaa']),
  s('ig-s-nne-nne-m-nwere-umu-iri', 'Nne nne m nwere ụmụ iri.', 'My grandmother has ten children.', ['ig-nne-nne', 'ig-m', 'ig-umu', 'ig-iri']),
  s('ig-s-nke-a-bu-nna-nna-m', 'Nke a bụ nna nna m.', 'This is my grandfather.', ['ig-nke-a', 'ig-bu', 'ig-nna-nna', 'ig-m']),
  s('ig-s-nne-na-nna-m-nwere-umu-isii', 'Nne na nna m nwere ụmụ isii.', 'My parents have six children.', ['ig-nne-na-nna', 'ig-m', 'ig-umu', 'ig-isii']),
  // Day 5
  s('ig-s-m-bu-nwa-akwukwo', 'M bụ nwa akwụkwọ.', 'I am a student.', ['ig-m-bu', 'ig-nwa-akwukwo']),
  s('ig-s-onye-bu-nke-a', 'Onye bụ nke a?', 'Who is this?', ['ig-onye', 'ig-bu', 'ig-nke-a']),
  s('ig-s-ha-bu-di-na-nwunye', 'Ha bụ di na nwunye.', 'They are husband and wife.', ['ig-ha', 'ig-bu', 'ig-di-husband', 'ig-nwunye']),
  s('ig-s-kedu-aha-ya', 'Kedụ aha ya?', 'What is her name?', ['ig-kedu', 'ig-aha', 'ig-ya']),
  s('ig-s-aha-ya-bu-ngozi-o-bu-onye-nkuzi', 'Aha ya bụ Ngozi. Ọ bụ onye nkuzi.', 'Her name is Ngozi. She is a teacher.', ['ig-aha', 'ig-ya', 'ig-bu', 'ig-onye-nkuzi']),
  s('ig-s-ee-chidi-bu-okpara', 'Ee. Chidi bụ ọkpara.', 'Yes. Chidi is the first son.', ['ig-ee', 'ig-chidi', 'ig-bu', 'ig-okpara']),
  // Day 7 (conversation)
  s('ig-s-ndewo-nke-a-bu-ezinulo-anyi', 'Ndewo! Nke a bụ ezinụlọ anyị.', 'Hello! This is our family.', ['ig-ndewo', 'ig-nke-a', 'ig-bu', 'ig-ezinulo', 'ig-anyi']),
  s('ig-s-o-di-mma-unu-di-ole', 'Ọ dị mma. Unu dị ole?', "That's nice. How many of you are there?", ['ig-o-di-mma', 'ig-unu', 'ig-ole']),
  s('ig-s-anyi-di-isii', 'Anyị dị isii.', 'There are six of us.', ['ig-anyi', 'ig-isii']),
  s('ig-s-o-bu-nna-nna-m-o-bu-okenye', 'Ọ bụ nna nna m. Ọ bụ okenye.', 'He is my grandfather. He is an elder.', ['ig-bu', 'ig-nna-nna', 'ig-m', 'ig-okenye']),
  s('ig-s-i-nwere-nwanne-nwaanyi', 'I nwere nwanne nwaanyị?', 'Do you have a sister?', ['ig-i-nwere', 'ig-nwanne-nwaanyi']),
  s('ig-s-i-bu-ada', 'Ị bụ ada!', "You're the first daughter!", ['ig-bu', 'ig-ada-first-daughter']),
  s('ig-s-gi-kwanu-i-nwere-nwanne-nwoke', 'Gị kwanụ? I nwere nwanne nwoke?', 'And you? Do you have a brother?', ['ig-gi-kwanu', 'ig-i-nwere', 'ig-nwanne-nwoke']),
  s('ig-s-ee-enwere-m-nwanne-nwoke', 'Ee, enwere m nwanne nwoke.', 'Yes, I have a brother.', ['ig-ee', 'ig-enwere-m', 'ig-nwanne-nwoke']),
  s('ig-s-nwanne-gi-bu-nwata', 'Nwanne gị bụ nwata?', 'Is your brother young?', ['ig-gi', 'ig-bu', 'ig-nwata']),
  s('ig-s-ee-o-bu-nwata-o-bu-nwa-akwukwo', 'Ee, ọ bụ nwata. Ọ bụ nwa akwụkwọ.', "Yes, he's young. He's a student.", ['ig-ee', 'ig-bu', 'ig-nwata', 'ig-nwa-akwukwo']),
  s('ig-s-nne-gi-bu-onye-nkuzi', 'Nne gị bụ onye nkuzi?', 'Is your mother a teacher?', ['ig-nne', 'ig-gi', 'ig-bu', 'ig-onye-nkuzi']),
  s('ig-s-mba-nna-m-bu-onye-nkuzi', 'Mba. Nna m bụ onye nkuzi.', 'No. My father is a teacher.', ['ig-mba', 'ig-nna-m', 'ig-bu', 'ig-onye-nkuzi']),
  s('ig-s-o-di-mma-ka-emesia', 'Ọ dị mma. Ka emesịa.', 'Good. See you later.', ['ig-o-di-mma', 'ig-ka-emesia']),
  s('ig-s-ka-o-di-ada', 'Ka ọ dị, Ada.', 'Goodbye, Ada.', ['ig-ka-o-di', 'ig-ada']),
]

export const dialogues: Dialogue[] = [
  {
    id: 'ig-d-adas-photos',
    scene: 'Ada is showing you family photos on her phone at Chidi’s shop.',
    lines: [
      { speaker: 'ada', textId: 'ig-s-nke-a-bu-nne-m' },
      { speaker: 'learner', textId: 'ig-s-kedu-aha-ya', distractorIds: ['ig-s-mba-enweghi-m-nwanne-nwaanyi', 'ig-ka-chi-foo'] },
      { speaker: 'ada', textId: 'ig-s-aha-ya-bu-ngozi-o-bu-onye-nkuzi' },
      { speaker: 'learner', textId: 'ig-s-i-nwere-nwanne-nwoke', distractorIds: ['ig-s-m-bu-nwa-akwukwo', 'ig-s-unu-di-ole'] },
      { speaker: 'ada', textId: 'ig-s-ee-chidi-bu-okpara' },
      { speaker: 'learner', textId: 'ig-s-enwere-m-nwanne-nwoke', distractorIds: ['ig-s-onye-bu-nke-a', 'ig-s-ha-bu-di-na-nwunye'] },
    ],
    review: 'draft',
  },
  {
    id: 'ig-d-adas-family',
    scene: 'At home in Enugu, Ada brings out the family photo album.',
    lines: [
      { speaker: 'ada', textId: 'ig-s-ndewo-nke-a-bu-ezinulo-anyi' },
      { speaker: 'learner', textId: 'ig-s-o-di-mma-unu-di-ole', distractorIds: ['ig-s-enwere-m-otu-nwa', 'ig-nnoo'] },
      { speaker: 'ada', textId: 'ig-s-anyi-di-isii' },
      { speaker: 'learner', textId: 'ig-s-onye-bu-nke-a', distractorIds: ['ig-s-anyi-di-asaa', 'ig-s-daalu-nne'] },
      { speaker: 'ada', textId: 'ig-s-o-bu-nna-nna-m-o-bu-okenye' },
      { speaker: 'learner', textId: 'ig-s-i-nwere-nwanne-nwaanyi', distractorIds: ['ig-s-ha-bu-di-na-nwunye', 'ig-s-m-bu-nwa-akwukwo'] },
      { speaker: 'ada', textId: 'ig-s-mba-enweghi-m-nwanne-nwaanyi' },
      { speaker: 'learner', textId: 'ig-s-i-bu-ada', distractorIds: ['ig-s-i-nwere-umu-ole', 'ig-s-nke-a-bu-nna-m'] },
    ],
    review: 'draft',
  },
  {
    id: 'ig-d-your-family',
    scene: 'Before you leave, Ada wants to hear about your family.',
    lines: [
      { speaker: 'ada', textId: 'ig-s-gi-kwanu-i-nwere-nwanne-nwoke' },
      { speaker: 'learner', textId: 'ig-s-ee-enwere-m-nwanne-nwoke', distractorIds: ['ig-s-anyi-di-isii', 'ig-s-kedu-aha-ya'] },
      { speaker: 'ada', textId: 'ig-s-nwanne-gi-bu-nwata' },
      { speaker: 'learner', textId: 'ig-s-ee-o-bu-nwata-o-bu-nwa-akwukwo', distractorIds: ['ig-s-enwere-m-umu-abuo', 'ig-s-nke-a-bu-nna-m'] },
      { speaker: 'ada', textId: 'ig-s-nne-gi-bu-onye-nkuzi' },
      { speaker: 'learner', textId: 'ig-s-mba-nna-m-bu-onye-nkuzi', distractorIds: ['ig-s-ha-bu-di-na-nwunye', 'ig-s-otu-abuo-ato-ano-ise'] },
      { speaker: 'ada', textId: 'ig-s-o-di-mma-ka-emesia' },
      { speaker: 'learner', textId: 'ig-s-ka-o-di-ada', distractorIds: ['ig-ututu-oma', 'ig-nnoo'] },
    ],
    review: 'draft',
  },
]

export const week: TrackWeek = {
  number: 2,
  title: 'Family and numbers',
  outcome: 'By the end of this week you can talk about your family, count to ten and say who you are and what you have.',
  canSay: [
    { text: 'Nke a bụ nne m', gloss: 'this is my mother' },
    { text: 'Enwere m nwanne nwoke', gloss: 'I have a brother' },
    { text: 'Enweghị m nwanne nwaanyị', gloss: "I don't have a sister" },
    { text: 'I nwere ụmụ ole?', gloss: 'how many children do you have?' },
    { text: 'Otu, abụọ, atọ, anọ, ise', gloss: 'one, two, three, four, five' },
    { text: 'Anyị dị isii', gloss: 'there are six of us' },
    { text: 'Onye bụ nke a?', gloss: 'who is this?' },
    { text: 'M bụ nwa akwụkwọ', gloss: 'I am a student' },
  ],
  status: 'ready',
  days: [
    {
      id: `${T}-w2-d1`, day: 1, title: 'This is my mother', outcome: 'Point to family members and say whose they are: my mother, your father, her name.', minutes: 15, kind: 'learn',
      newItemIds: ['ig-nke-a', 'ig-nne-m', 'ig-nna-m', 'ig-nne-na-nna', 'ig-ezinulo', 'ig-m', 'ig-gi', 'ig-ya'],
      sentenceIds: ['ig-s-nke-a-bu-nne-m', 'ig-s-nke-a-bu-nna-m', 'ig-s-aha-ya-bu-ada', 'ig-s-kedu-aha-nne-gi', 'ig-s-nke-a-bu-ezinulo-m'],
      dialogueIds: [],
    },
    {
      id: `${T}-w2-d2`, day: 2, title: 'Brothers and sisters', outcome: 'Say whether you have a brother, sister, son or daughter, and ask someone else.', minutes: 15, kind: 'learn',
      newItemIds: ['ig-nwanne-nwoke', 'ig-nwanne-nwaanyi', 'ig-nwa-nwoke', 'ig-nwa-nwaanyi', 'ig-enwere-m', 'ig-enweghi-m', 'ig-i-nwere', 'ig-nwa', 'ig-anyi'],
      sentenceIds: ['ig-s-enwere-m-nwanne-nwoke', 'ig-s-mba-enweghi-m-nwanne-nwaanyi', 'ig-s-i-nwere-nwanne-nwoke', 'ig-s-enwere-m-nwa-nwoke-na-nwa-nwaanyi', 'ig-s-nke-a-bu-ezinulo-anyi'],
      dialogueIds: [],
    },
    {
      id: `${T}-w2-d3`, day: 3, title: 'One to five', outcome: 'Count from one to five and ask how many children someone has.', minutes: 15, kind: 'learn',
      newItemIds: ['ig-otu', 'ig-abuo', 'ig-ato', 'ig-ano', 'ig-ise', 'ig-ole', 'ig-umu'],
      sentenceIds: ['ig-s-enwere-m-otu-nwa', 'ig-s-enwere-m-umu-abuo', 'ig-s-i-nwere-umu-ole', 'ig-s-nne-m-nwere-umu-ise', 'ig-s-otu-abuo-ato-ano-ise'],
      dialogueIds: [],
    },
    {
      id: `${T}-w2-d4`, day: 4, title: 'Six to ten', outcome: 'Count to ten and say how many people there are in a family.', minutes: 15, kind: 'learn',
      newItemIds: ['ig-isii', 'ig-asaa', 'ig-asato', 'ig-itoolu', 'ig-iri', 'ig-nne-nne', 'ig-nna-nna', 'ig-unu', 'ig-ha'],
      sentenceIds: ['ig-s-isii-asaa-asato-itoolu-iri', 'ig-s-unu-di-ole', 'ig-s-anyi-di-asaa', 'ig-s-nne-nne-m-nwere-umu-iri', 'ig-s-nke-a-bu-nna-nna-m', 'ig-s-nne-na-nna-m-nwere-umu-isii'],
      dialogueIds: [],
    },
    {
      id: `${T}-w2-d5`, day: 5, title: 'Who’s who', outcome: 'Say who people are: husband and wife, the first son, a student or a teacher.', minutes: 15, kind: 'learn',
      newItemIds: ['ig-di-husband', 'ig-nwunye', 'ig-onye', 'ig-okenye', 'ig-nwata', 'ig-okpara', 'ig-ada-first-daughter', 'ig-nwa-akwukwo', 'ig-onye-nkuzi'],
      sentenceIds: ['ig-s-m-bu-nwa-akwukwo', 'ig-s-onye-bu-nke-a', 'ig-s-ha-bu-di-na-nwunye', 'ig-s-kedu-aha-ya', 'ig-s-aha-ya-bu-ngozi-o-bu-onye-nkuzi', 'ig-s-ee-chidi-bu-okpara'],
      dialogueIds: ['ig-d-adas-photos'],
    },
    {
      id: `${T}-w2-d6`, day: 6, title: 'Review: dotted vowels in family words', outcome: 'Spell the week’s family words and numbers with the right dotted vowels, as in ụmụ, abụọ, anọ and ọkpara.', minutes: 12, kind: 'review',
      newItemIds: [],
      sentenceIds: ['ig-s-nke-a-bu-nne-m', 'ig-s-kedu-aha-nne-gi', 'ig-s-enwere-m-nwanne-nwoke', 'ig-s-mba-enweghi-m-nwanne-nwaanyi', 'ig-s-enwere-m-umu-abuo', 'ig-s-i-nwere-umu-ole', 'ig-s-anyi-di-asaa', 'ig-s-nne-nne-m-nwere-umu-iri', 'ig-s-m-bu-nwa-akwukwo', 'ig-s-ha-bu-di-na-nwunye'],
      dialogueIds: [],
    },
    {
      id: `${T}-w2-d7`, day: 7, title: 'Conversation: Ada’s family', outcome: 'Ask Ada about her family and tell her about yours.', minutes: 12, kind: 'conversation',
      newItemIds: [],
      sentenceIds: ['ig-s-ndewo-nke-a-bu-ezinulo-anyi', 'ig-s-o-di-mma-unu-di-ole', 'ig-s-anyi-di-isii', 'ig-s-o-bu-nna-nna-m-o-bu-okenye', 'ig-s-i-nwere-nwanne-nwaanyi', 'ig-s-i-bu-ada', 'ig-s-gi-kwanu-i-nwere-nwanne-nwoke', 'ig-s-ee-enwere-m-nwanne-nwoke', 'ig-s-nwanne-gi-bu-nwata', 'ig-s-ee-o-bu-nwata-o-bu-nwa-akwukwo', 'ig-s-nne-gi-bu-onye-nkuzi', 'ig-s-mba-nna-m-bu-onye-nkuzi', 'ig-s-o-di-mma-ka-emesia', 'ig-s-ka-o-di-ada'],
      dialogueIds: ['ig-d-adas-family', 'ig-d-your-family'],
    },
  ],
}
