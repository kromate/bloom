// Swahili (Kiswahili) — Week 2: Family, numbers and "I am".
// Sources (read 2026-11-26; an item is 'source-checked' only when its exact spelling appeared in the source):
// - English Wiktionary Swahili entries via the kaikki.org extract (research/bloom-curriculum-2026-11-26/tools/data/sw.json, CC BY-SA),
//   looked up headword by headword: ni, si, wewe, yeye, sisi, ninyi, wao, mwanafunzi, mwalimu, daktari, baba, kaka, dada, mtoto,
//   watoto (plural of mtoto), bibi, babu, mume, mke, rafiki, familia, nina, sina, una, ana, na, moja, mbili, tatu, nne, tano, sita,
//   saba, nane, tisa, kumi, wangapi (wa-class form of -ngapi), wawili (wa-class form of -wili), huyu, yangu, yako, wangu.
// - Grammar facts (ni/si never change; possessive after the noun; numbers after the noun, agreeing with people):
//   SCOPE-sw.md Week 2, from the University of Kansas Kiswahili lessons and Almasi, Fallon and Wared (see SOURCES.md).
// Respellings, notes and all sentences/dialogues were written for this course and are 'draft' until a speaker reviews them.
import type { Dialogue, LangItem, LangSentence, TrackWeek } from '../types.js'

export const items: LangItem[] = [
  // Day 1 — who you are and what you do
  { id: 'sw-ni', text: 'ni', gloss: 'am, is, are', pos: 'particle', sayItLike: 'nee', note: 'Ni never changes: mimi ni, wewe ni, yeye ni. Swahili has no words for “a” or “the”.', review: 'source-checked' },
  { id: 'sw-si', text: 'si', gloss: 'am not, is not, are not', pos: 'particle', sayItLike: 'see', note: 'The opposite of ni, and it never changes either: Mimi si daktari.', review: 'source-checked' },
  { id: 'sw-wewe', text: 'wewe', gloss: 'you (one person)', pos: 'pronoun', sayItLike: 'WEH-weh', review: 'source-checked' },
  { id: 'sw-yeye', text: 'yeye', gloss: 'he, she', pos: 'pronoun', sayItLike: 'YEH-yeh', note: 'One word for both he and she.', review: 'source-checked' },
  { id: 'sw-sisi', text: 'sisi', gloss: 'we, us', pos: 'pronoun', sayItLike: 'SEE-see', review: 'source-checked' },
  { id: 'sw-mwanafunzi', text: 'mwanafunzi', gloss: 'student', pos: 'noun', sayItLike: 'mwah-nah-FOON-zee', note: 'Many students: wanafunzi.', review: 'source-checked' },
  { id: 'sw-mwalimu', text: 'mwalimu', gloss: 'teacher', pos: 'noun', sayItLike: 'mwah-LEE-moo', note: 'Also used on its own to address a teacher, like “Sir” or “Miss”.', review: 'source-checked' },
  { id: 'sw-daktari', text: 'daktari', gloss: 'doctor', pos: 'noun', sayItLike: 'dahk-TAH-ree', review: 'source-checked' },

  // Day 2 — my family
  { id: 'sw-baba', text: 'baba', gloss: 'father', pos: 'noun', sayItLike: 'BAH-bah', note: 'Also a respectful way to address an older man.', register: 'respectful', review: 'source-checked' },
  { id: 'sw-kaka', text: 'kaka', gloss: 'brother', pos: 'noun', sayItLike: 'KAH-kah', review: 'source-checked' },
  { id: 'sw-dada', text: 'dada', gloss: 'sister', pos: 'noun', sayItLike: 'DAH-dah', review: 'source-checked' },
  { id: 'sw-bibi', text: 'bibi', gloss: 'grandmother', pos: 'noun', sayItLike: 'BEE-bee', note: 'Bibi can also mean lady or Mrs.', review: 'source-checked' },
  { id: 'sw-babu', text: 'babu', gloss: 'grandfather', pos: 'noun', sayItLike: 'BAH-boo', review: 'source-checked' },
  { id: 'sw-familia', text: 'familia', gloss: 'family', pos: 'noun', sayItLike: 'fah-mee-LEE-ah', review: 'source-checked' },
  { id: 'sw-yangu', text: 'yangu', gloss: 'my', pos: 'adjective', sayItLike: 'YAHN-goo', note: 'My comes after the noun: mama yangu, my mother. Mtoto, mume and mke take wangu instead.', review: 'source-checked' },
  { id: 'sw-yako', text: 'yako', gloss: 'your (to one person)', pos: 'adjective', sayItLike: 'YAH-koh', note: 'Also after the noun: baba yako, your father.', review: 'source-checked' },
  { id: 'sw-na', text: 'na', gloss: 'and; with', pos: 'particle', sayItLike: 'nah', note: 'Joins words (baba na mama) and also means with.', review: 'source-checked' },

  // Day 3 — I have
  { id: 'sw-nina', text: 'nina', gloss: 'I have', pos: 'verb', literal: 'I am with', sayItLike: 'NEE-nah', note: 'Nina is ni + na, “I am with”. In the same way una is you have and ana is he or she has.', review: 'source-checked' },
  { id: 'sw-sina', text: 'sina', gloss: 'I don’t have', pos: 'verb', sayItLike: 'SEE-nah', review: 'source-checked' },
  { id: 'sw-una', text: 'una', gloss: 'you have', pos: 'verb', sayItLike: 'OO-nah', note: 'Say it with a rising voice to ask: Una watoto? Do you have children?', review: 'source-checked' },
  { id: 'sw-ana', text: 'ana', gloss: 'he or she has', pos: 'verb', sayItLike: 'AH-nah', review: 'source-checked' },
  { id: 'sw-mtoto', text: 'mtoto', gloss: 'child', pos: 'noun', sayItLike: 'm-TOH-toh', note: 'People words often start with m- for one and wa- for many: mtoto, watoto.', review: 'source-checked' },
  { id: 'sw-watoto', text: 'watoto', gloss: 'children', pos: 'noun', sayItLike: 'wah-TOH-toh', review: 'source-checked' },
  { id: 'sw-mume', text: 'mume', gloss: 'husband', pos: 'noun', sayItLike: 'MOO-meh', review: 'source-checked' },
  { id: 'sw-mke', text: 'mke', gloss: 'wife', pos: 'noun', sayItLike: 'M-keh', note: 'Two beats: a hummed m, then keh.', review: 'source-checked' },

  // Day 4 — one to eight
  { id: 'sw-moja', text: 'moja', gloss: 'one', pos: 'number', sayItLike: 'MOH-jah', note: 'Numbers come after the noun, like possessives.', review: 'source-checked' },
  { id: 'sw-mbili', text: 'mbili', gloss: 'two', pos: 'number', sayItLike: 'm-BEE-lee', note: 'This is the counting form; with people, two is wawili.', review: 'source-checked' },
  { id: 'sw-tatu', text: 'tatu', gloss: 'three', pos: 'number', sayItLike: 'TAH-too', review: 'source-checked' },
  { id: 'sw-nne', text: 'nne', gloss: 'four', pos: 'number', sayItLike: 'N-neh', note: 'Two n sounds: hum the first, then say neh.', review: 'source-checked' },
  { id: 'sw-tano', text: 'tano', gloss: 'five', pos: 'number', sayItLike: 'TAH-noh', review: 'source-checked' },
  { id: 'sw-sita', text: 'sita', gloss: 'six', pos: 'number', sayItLike: 'SEE-tah', review: 'source-checked' },
  { id: 'sw-saba', text: 'saba', gloss: 'seven', pos: 'number', sayItLike: 'SAH-bah', review: 'source-checked' },
  { id: 'sw-nane', text: 'nane', gloss: 'eight', pos: 'number', sayItLike: 'NAH-neh', review: 'source-checked' },

  // Day 5 — nine, ten, how many, and who is this
  { id: 'sw-tisa', text: 'tisa', gloss: 'nine', pos: 'number', sayItLike: 'TEE-sah', review: 'source-checked' },
  { id: 'sw-kumi', text: 'kumi', gloss: 'ten', pos: 'number', sayItLike: 'KOO-mee', review: 'source-checked' },
  { id: 'sw-wangapi', text: 'wangapi?', gloss: 'how many (people)?', pos: 'question', sayItLike: 'wahn-GAH-pee', note: 'With people, ngapi takes wa-: watoto wangapi? With things it stays ngapi.', review: 'source-checked' },
  { id: 'sw-wawili', text: 'wawili', gloss: 'two (people)', pos: 'number', sayItLike: 'wah-WEE-lee', note: 'With people, one to five and eight change their start: watoto wawili, two children.', review: 'source-checked' },
  { id: 'sw-huyu', text: 'huyu', gloss: 'this (person)', pos: 'pronoun', sayItLike: 'HOO-yoo', note: 'Use it to introduce someone: Huyu ni mama yangu.', review: 'source-checked' },
  { id: 'sw-wangu', text: 'wangu', gloss: 'my (with mtoto, mume, mke)', pos: 'adjective', sayItLike: 'WAHN-goo', note: 'My for people words in the m-/wa- group: mtoto wangu, watoto wangu, mume wangu.', review: 'source-checked' },
  { id: 'sw-rafiki', text: 'rafiki', gloss: 'friend', pos: 'noun', sayItLike: 'rah-FEE-kee', note: 'The same word for one friend or several.', review: 'source-checked' },
  { id: 'sw-ninyi', text: 'ninyi', gloss: 'you (more than one)', pos: 'pronoun', sayItLike: 'NEE-nyee', note: 'The ny is one sound, as in “canyon”.', review: 'source-checked' },
  { id: 'sw-wao', text: 'wao', gloss: 'they, them', pos: 'pronoun', sayItLike: 'WAH-oh', review: 'source-checked' },
]

export const sentences: LangSentence[] = [
  // Day 1
  { id: 'sw-s-mimi-ni-mwanafunzi', tokens: ['Mimi', 'ni', 'mwanafunzi.'], gloss: 'I am a student.', glossTokens: ['I', 'am', 'a', 'student.'], itemIds: ['sw-mimi', 'sw-ni', 'sw-mwanafunzi'], review: 'draft' },
  { id: 'sw-s-wewe-ni-mwalimu', tokens: ['Wewe', 'ni', 'mwalimu?'], gloss: 'Are you a teacher?', glossTokens: ['Are', 'you', 'a', 'teacher?'], itemIds: ['sw-wewe', 'sw-ni', 'sw-mwalimu'], review: 'draft' },
  { id: 'sw-s-hapana-mimi-si-mwalimu', tokens: ['Hapana,', 'mimi', 'si', 'mwalimu.'], gloss: 'No, I am not a teacher.', glossTokens: ['No,', 'I', 'am', 'not', 'a', 'teacher.'], itemIds: ['sw-hapana', 'sw-mimi', 'sw-si', 'sw-mwalimu'], review: 'draft' },
  { id: 'sw-s-yeye-ni-daktari', tokens: ['Yeye', 'ni', 'daktari.'], gloss: 'She is a doctor.', glossTokens: ['She', 'is', 'a', 'doctor.'], itemIds: ['sw-yeye', 'sw-ni', 'sw-daktari'], review: 'draft' },
  { id: 'sw-s-habari-za-asubuhi-mwalimu', tokens: ['Habari', 'za', 'asubuhi,', 'mwalimu!'], gloss: 'Good morning, teacher!', glossTokens: ['Good', 'morning,', 'teacher!'], itemIds: ['sw-habari-za-asubuhi', 'sw-mwalimu'], review: 'draft' },
  // Day 2
  { id: 'sw-s-mama-yangu-ni-mwalimu', tokens: ['Mama', 'yangu', 'ni', 'mwalimu.'], gloss: 'My mother is a teacher.', glossTokens: ['My', 'mother', 'is', 'a', 'teacher.'], itemIds: ['sw-mama', 'sw-yangu', 'sw-ni', 'sw-mwalimu'], review: 'draft' },
  { id: 'sw-s-baba-yako-ni-daktari', tokens: ['Baba', 'yako', 'ni', 'daktari?'], gloss: 'Is your father a doctor?', glossTokens: ['Is', 'your', 'father', 'a', 'doctor?'], itemIds: ['sw-baba', 'sw-yako', 'sw-ni', 'sw-daktari'], review: 'draft' },
  { id: 'sw-s-habari-za-familia-yako', tokens: ['Habari', 'za', 'familia', 'yako?'], gloss: 'How is your family?', glossTokens: ['How', 'is', 'your', 'family?'], itemIds: ['sw-familia', 'sw-yako'], review: 'draft' },
  { id: 'sw-s-dada-mwanafunzi-kaka-daktari', tokens: ['Dada', 'yangu', 'ni', 'mwanafunzi', 'na', 'kaka', 'yangu', 'ni', 'daktari.'], gloss: 'My sister is a student and my brother is a doctor.', glossTokens: ['My', 'sister', 'is', 'a', 'student', 'and', 'my', 'brother', 'is', 'a', 'doctor.'], itemIds: ['sw-dada', 'sw-yangu', 'sw-ni', 'sw-mwanafunzi', 'sw-na', 'sw-kaka', 'sw-daktari'], review: 'draft' },
  { id: 'sw-s-shikamoo-babu', tokens: ['Shikamoo,', 'babu.'], gloss: 'My respects, grandfather.', glossTokens: ['My', 'respects,', 'grandfather.'], itemIds: ['sw-shikamoo', 'sw-babu'], review: 'draft' },
  // Day 3
  { id: 'sw-s-nina-kaka-na-dada', tokens: ['Nina', 'kaka', 'na', 'dada.'], gloss: 'I have a brother and a sister.', glossTokens: ['I', 'have', 'a', 'brother', 'and', 'a', 'sister.'], itemIds: ['sw-nina', 'sw-kaka', 'sw-na', 'sw-dada'], review: 'draft' },
  { id: 'sw-s-una-watoto', tokens: ['Una', 'watoto?'], gloss: 'Do you have children?', glossTokens: ['Do', 'you', 'have', 'children?'], itemIds: ['sw-una', 'sw-watoto'], review: 'draft' },
  { id: 'sw-s-hapana-sina-watoto', tokens: ['Hapana,', 'sina', 'watoto.'], gloss: 'No, I don’t have children.', glossTokens: ['No,', 'I', 'don’t', 'have', 'children.'], itemIds: ['sw-hapana', 'sw-sina', 'sw-watoto'], review: 'draft' },
  { id: 'sw-s-dada-yangu-ana-mtoto', tokens: ['Dada', 'yangu', 'ana', 'mtoto.'], gloss: 'My sister has a child.', glossTokens: ['My', 'sister', 'has', 'a', 'child.'], itemIds: ['sw-dada', 'sw-yangu', 'sw-ana', 'sw-mtoto'], review: 'draft' },
  { id: 'sw-s-nina-mke-na-watoto', tokens: ['Nina', 'mke', 'na', 'watoto.'], gloss: 'I have a wife and children.', glossTokens: ['I', 'have', 'a', 'wife', 'and', 'children.'], itemIds: ['sw-nina', 'sw-mke', 'sw-na', 'sw-watoto'], review: 'draft' },
  // Day 4
  { id: 'sw-s-moja-mbili-tatu-nne-tano', tokens: ['Moja,', 'mbili,', 'tatu,', 'nne,', 'tano.'], gloss: 'One, two, three, four, five.', glossTokens: ['One,', 'two,', 'three,', 'four,', 'five.'], itemIds: ['sw-moja', 'sw-mbili', 'sw-tatu', 'sw-nne', 'sw-tano'], review: 'draft' },
  { id: 'sw-s-tatu-na-tatu-ni-sita', tokens: ['Tatu', 'na', 'tatu', 'ni', 'sita.'], gloss: 'Three and three is six.', glossTokens: ['Three', 'and', 'three', 'is', 'six.'], itemIds: ['sw-tatu', 'sw-na', 'sw-ni', 'sw-sita'], review: 'draft' },
  { id: 'sw-s-nne-na-nne-ni-nane', tokens: ['Nne', 'na', 'nne', 'ni', 'nane.'], gloss: 'Four and four is eight.', glossTokens: ['Four', 'and', 'four', 'is', 'eight.'], itemIds: ['sw-nne', 'sw-na', 'sw-ni', 'sw-nane'], review: 'draft' },
  { id: 'sw-s-tano-na-mbili-ni-saba', tokens: ['Tano', 'na', 'mbili', 'ni', 'saba.'], gloss: 'Five and two is seven.', glossTokens: ['Five', 'and', 'two', 'is', 'seven.'], itemIds: ['sw-tano', 'sw-na', 'sw-mbili', 'sw-ni', 'sw-saba'], review: 'draft' },
  { id: 'sw-s-hapana-moja-na-moja-si-tatu', tokens: ['Hapana!', 'Moja', 'na', 'moja', 'si', 'tatu!'], gloss: 'No! One and one is not three!', glossTokens: ['No!', 'One', 'and', 'one', 'is', 'not', 'three!'], itemIds: ['sw-hapana', 'sw-moja', 'sw-na', 'sw-si', 'sw-tatu'], review: 'draft' },
  // Day 5
  { id: 'sw-s-sita-na-tatu-ni-tisa', tokens: ['Sita', 'na', 'tatu', 'ni', 'tisa,', 'tano', 'na', 'tano', 'ni', 'kumi.'], gloss: 'Six and three is nine, five and five is ten.', glossTokens: ['Six', 'and', 'three', 'is', 'nine,', 'five', 'and', 'five', 'is', 'ten.'], itemIds: ['sw-sita', 'sw-na', 'sw-tatu', 'sw-ni', 'sw-tisa', 'sw-tano', 'sw-kumi'], review: 'draft' },
  { id: 'sw-s-una-watoto-wangapi', tokens: ['Una', 'watoto', 'wangapi?'], gloss: 'How many children do you have?', glossTokens: ['How', 'many', 'children', 'do', 'you', 'have?'], itemIds: ['sw-una', 'sw-watoto', 'sw-wangapi'], review: 'draft' },
  { id: 'sw-s-nina-watoto-wawili', tokens: ['Nina', 'watoto', 'wawili.'], gloss: 'I have two children.', glossTokens: ['I', 'have', 'two', 'children.'], itemIds: ['sw-nina', 'sw-watoto', 'sw-wawili'], review: 'draft' },
  { id: 'sw-s-huyu-ni-rafiki-yangu', tokens: ['Huyu', 'ni', 'rafiki', 'yangu.'], gloss: 'This is my friend.', glossTokens: ['This', 'is', 'my', 'friend.'], itemIds: ['sw-huyu', 'sw-ni', 'sw-rafiki', 'sw-yangu'], review: 'draft' },
  { id: 'sw-s-wao-ni-watoto-wangu', tokens: ['Wao', 'ni', 'watoto', 'wangu.'], gloss: 'They are my children.', glossTokens: ['They', 'are', 'my', 'children.'], itemIds: ['sw-wao', 'sw-ni', 'sw-watoto', 'sw-wangu'], review: 'draft' },
  // Day 6 and Day 7
  { id: 'sw-s-huyu-ni-bibi-yangu', tokens: ['Huyu', 'ni', 'bibi', 'yangu.'], gloss: 'This is my grandmother.', glossTokens: ['This', 'is', 'my', 'grandmother.'], itemIds: ['sw-huyu', 'sw-ni', 'sw-bibi', 'sw-yangu'], review: 'draft' },
  { id: 'sw-s-sisi-ni-rafiki', tokens: ['Sisi', 'ni', 'rafiki.'], gloss: 'We are friends.', glossTokens: ['We', 'are', 'friends.'], itemIds: ['sw-sisi', 'sw-ni', 'sw-rafiki'], review: 'draft' },
  { id: 'sw-s-hatujambo-na-ninyi-je', tokens: ['Hatujambo.', 'Na', 'ninyi', 'je?'], gloss: 'We are fine. And you all?', glossTokens: ['We', 'are', 'fine.', 'And', 'you', 'all?'], itemIds: ['sw-hatujambo', 'sw-na', 'sw-ninyi'], review: 'draft' },

  // Dialogue lines
  { id: 'sw-s-dl-huyu-ni-mume-wangu', tokens: ['Huyu', 'ni', 'mume', 'wangu.'], gloss: 'This is my husband.', glossTokens: ['This', 'is', 'my', 'husband.'], itemIds: ['sw-huyu', 'sw-ni', 'sw-mume', 'sw-wangu'], review: 'draft' },
  { id: 'sw-s-dl-yeye-ni-mwalimu', tokens: ['Yeye', 'ni', 'mwalimu?'], gloss: 'Is he a teacher?', glossTokens: ['Is', 'he', 'a', 'teacher?'], itemIds: ['sw-yeye', 'sw-ni', 'sw-mwalimu'], review: 'draft' },
  { id: 'sw-s-dl-hapana-yeye-ni-daktari', tokens: ['Hapana,', 'yeye', 'ni', 'daktari.'], gloss: 'No, he is a doctor.', glossTokens: ['No,', 'he', 'is', 'a', 'doctor.'], itemIds: ['sw-hapana', 'sw-yeye', 'sw-ni', 'sw-daktari'], review: 'draft' },
  { id: 'sw-s-dl-watoto-wawili-zawadi', tokens: ['Nina', 'watoto', 'wawili.', 'Huyu', 'ni', 'Zawadi.'], gloss: 'I have two children. This is Zawadi.', glossTokens: ['I', 'have', 'two', 'children.', 'This', 'is', 'Zawadi.'], itemIds: ['sw-nina', 'sw-watoto', 'sw-wawili', 'sw-huyu', 'sw-ni'], review: 'draft' },
  { id: 'sw-s-dl-asante-nina-kaka-na-dada', tokens: ['Asante,', 'mama.', 'Mimi', 'nina', 'kaka', 'na', 'dada.'], gloss: 'Thank you, madam. I have a brother and a sister.', glossTokens: ['Thank', 'you,', 'madam.', 'I', 'have', 'a', 'brother', 'and', 'a', 'sister.'], itemIds: ['sw-asante', 'sw-mama', 'sw-mimi', 'sw-nina', 'sw-kaka', 'sw-na', 'sw-dada'], review: 'draft' },
  { id: 'sw-s-dl-marahaba-habari-za-familia', tokens: ['Marahaba.', 'Habari', 'za', 'familia', 'yako?'], gloss: 'I accept your respects. How is your family?', glossTokens: ['I', 'accept', 'your', 'respects.', 'How', 'is', 'your', 'family?'], itemIds: ['sw-marahaba', 'sw-familia', 'sw-yako'], review: 'draft' },
  { id: 'sw-s-dl-salama-una-watoto-mama', tokens: ['Salama,', 'asante.', 'Una', 'watoto,', 'mama?'], gloss: 'All is well, thank you. Do you have children, madam?', glossTokens: ['All', 'is', 'well,', 'thank', 'you.', 'Do', 'you', 'have', 'children,', 'madam?'], itemIds: ['sw-salama', 'sw-asante', 'sw-una', 'sw-watoto', 'sw-mama'], review: 'draft' },
  { id: 'sw-s-dl-ndiyo-watoto-wawili-na-wewe', tokens: ['Ndiyo,', 'nina', 'watoto', 'wawili.', 'Na', 'wewe', 'je?'], gloss: 'Yes, I have two children. And you?', glossTokens: ['Yes,', 'I', 'have', 'two', 'children.', 'And', 'you?'], itemIds: ['sw-ndiyo', 'sw-nina', 'sw-watoto', 'sw-wawili', 'sw-na-wewe-je'], review: 'draft' },
  { id: 'sw-s-dl-sina-watoto-mimi-mwanafunzi', tokens: ['Hapana,', 'sina', 'watoto.', 'Mimi', 'ni', 'mwanafunzi.'], gloss: 'No, I don’t have children. I am a student.', glossTokens: ['No,', 'I', 'don’t', 'have', 'children.', 'I', 'am', 'a', 'student.'], itemIds: ['sw-hapana', 'sw-sina', 'sw-watoto', 'sw-mimi', 'sw-ni', 'sw-mwanafunzi'], review: 'draft' },
  { id: 'sw-s-dl-hapana-baba-yangu-mwalimu', tokens: ['Hapana,', 'baba', 'yangu', 'ni', 'mwalimu.'], gloss: 'No, my father is a teacher.', glossTokens: ['No,', 'my', 'father', 'is', 'a', 'teacher.'], itemIds: ['sw-hapana', 'sw-baba', 'sw-yangu', 'sw-ni', 'sw-mwalimu'], review: 'draft' },
  { id: 'sw-s-dl-poa-na-wewe-je', tokens: ['Poa.', 'Na', 'wewe', 'je?'], gloss: 'Cool. And you?', glossTokens: ['Cool.', 'And', 'you?'], itemIds: ['sw-poa', 'sw-na-wewe-je'], review: 'draft' },
  { id: 'sw-s-dl-poa-una-kaka-na-dada', tokens: ['Poa.', 'Una', 'kaka', 'na', 'dada?'], gloss: 'Cool. Do you have brothers and sisters?', glossTokens: ['Cool.', 'Do', 'you', 'have', 'brothers', 'and', 'sisters?'], itemIds: ['sw-poa', 'sw-una', 'sw-kaka', 'sw-na', 'sw-dada'], review: 'draft' },
  { id: 'sw-s-dl-kaka-yako-ni-mwanafunzi', tokens: ['Kaka', 'yako', 'ni', 'mwanafunzi?'], gloss: 'Is your brother a student?', glossTokens: ['Is', 'your', 'brother', 'a', 'student?'], itemIds: ['sw-kaka', 'sw-yako', 'sw-ni', 'sw-mwanafunzi'], review: 'draft' },
]

export const dialogues: Dialogue[] = [
  {
    id: 'sw-d-neema-photos',
    scene: 'Neema shows you family photos on her phone at the café in Dar es Salaam.',
    lines: [
      { speaker: 'neema', textId: 'sw-s-dl-huyu-ni-mume-wangu' },
      { speaker: 'learner', textId: 'sw-s-dl-yeye-ni-mwalimu', distractorIds: ['sw-s-hapana-sina-watoto', 'sw-s-tatu-na-tatu-ni-sita'] },
      { speaker: 'neema', textId: 'sw-s-dl-hapana-yeye-ni-daktari' },
      { speaker: 'learner', textId: 'sw-s-una-watoto-wangapi', distractorIds: ['sw-s-mimi-ni-mwanafunzi', 'sw-s-shikamoo-babu'] },
      { speaker: 'neema', textId: 'sw-s-dl-watoto-wawili-zawadi' },
      { speaker: 'learner', textId: 'sw-s-dl-asante-nina-kaka-na-dada', distractorIds: ['sw-s-baba-yako-ni-daktari', 'sw-s-wao-ni-watoto-wangu'] },
    ],
    review: 'draft',
  },
  {
    id: 'sw-d-neema-family',
    scene: 'Neema, who is older than you, sits down with you at her café one afternoon and asks about your family.',
    lines: [
      { speaker: 'neema', textId: 'sw-habari-za-mchana' },
      { speaker: 'learner', textId: 'sw-s-dl-nzuri-shikamoo-mama', distractorIds: ['sw-s-mambo-neema', 'sw-s-una-watoto'] },
      { speaker: 'neema', textId: 'sw-s-dl-marahaba-habari-za-familia' },
      { speaker: 'learner', textId: 'sw-s-dl-salama-una-watoto-mama', distractorIds: ['sw-s-yeye-ni-daktari', 'sw-s-dl-huyu-ni-mume-wangu'] },
      { speaker: 'neema', textId: 'sw-s-dl-ndiyo-watoto-wawili-na-wewe' },
      { speaker: 'learner', textId: 'sw-s-dl-sina-watoto-mimi-mwanafunzi', distractorIds: ['sw-s-huyu-ni-rafiki-yangu', 'sw-s-tano-na-mbili-ni-saba'] },
      { speaker: 'neema', textId: 'sw-s-baba-yako-ni-daktari' },
      { speaker: 'learner', textId: 'sw-s-dl-hapana-baba-yangu-mwalimu', distractorIds: ['sw-s-mama-yangu-ni-mwalimu', 'sw-s-dl-hapana-yeye-ni-daktari'] },
    ],
    review: 'draft',
  },
  {
    id: 'sw-d-baraka-family',
    scene: 'Baraka, your guide and now a friend, chats with you on the beach road in Mombasa.',
    lines: [
      { speaker: 'baraka', textId: 'sw-mambo' },
      { speaker: 'learner', textId: 'sw-s-dl-poa-na-wewe-je', distractorIds: ['sw-s-dl-nzuri-shikamoo-mama', 'sw-marahaba'] },
      { speaker: 'baraka', textId: 'sw-s-dl-poa-una-kaka-na-dada' },
      { speaker: 'learner', textId: 'sw-s-nina-kaka-na-dada', distractorIds: ['sw-s-hapana-sina-watoto', 'sw-s-una-watoto-wangapi'] },
      { speaker: 'baraka', textId: 'sw-s-dl-kaka-yako-ni-mwanafunzi' },
      { speaker: 'learner', textId: 'sw-s-dl-hapana-yeye-ni-daktari', distractorIds: ['sw-s-mama-yangu-ni-mwalimu', 'sw-s-dl-yeye-ni-mwalimu'] },
      { speaker: 'baraka', textId: 'sw-s-huyu-ni-rafiki-yangu' },
      { speaker: 'learner', textId: 'sw-nimefurahi-kukufahamu', distractorIds: ['sw-s-shikamoo-babu', 'sw-lala-salama'] },
    ],
    review: 'draft',
  },
]

export const week: TrackWeek = {
  number: 2,
  title: 'Family, numbers and “I am”',
  outcome: 'By the end of this week you can say who you are and what you do, name your family, say what you have and count to ten.',
  canSay: [
    { text: 'Mimi ni mwanafunzi.', gloss: 'I am a student' },
    { text: 'Mimi si daktari.', gloss: 'I am not a doctor' },
    { text: 'Huyu ni mama yangu.', gloss: 'this is my mother' },
    { text: 'Nina kaka na dada.', gloss: 'I have a brother and a sister' },
    { text: 'Sina watoto.', gloss: 'I don’t have children' },
    { text: 'Una watoto wangapi?', gloss: 'how many children do you have?' },
    { text: 'Nina watoto wawili.', gloss: 'I have two children' },
    { text: 'Habari za familia yako?', gloss: 'how is your family?' },
    { text: 'moja, mbili, tatu … kumi', gloss: 'one, two, three … ten' },
  ],
  status: 'ready',
  days: [
    {
      id: 'swahili-w2-d1', day: 1, title: 'Mimi ni …', outcome: 'Say who you are and what you do with ni and si', minutes: 12, kind: 'learn',
      newItemIds: ['sw-ni', 'sw-si', 'sw-wewe', 'sw-yeye', 'sw-sisi', 'sw-mwanafunzi', 'sw-mwalimu', 'sw-daktari'],
      sentenceIds: ['sw-s-mimi-ni-mwanafunzi', 'sw-s-wewe-ni-mwalimu', 'sw-s-hapana-mimi-si-mwalimu', 'sw-s-yeye-ni-daktari', 'sw-s-habari-za-asubuhi-mwalimu'],
      dialogueIds: [],
    },
    {
      id: 'swahili-w2-d2', day: 2, title: 'My family', outcome: 'Name your parents, grandparents, brothers and sisters, and say my and your', minutes: 13, kind: 'learn',
      newItemIds: ['sw-baba', 'sw-kaka', 'sw-dada', 'sw-bibi', 'sw-babu', 'sw-familia', 'sw-yangu', 'sw-yako', 'sw-na'],
      sentenceIds: ['sw-s-mama-yangu-ni-mwalimu', 'sw-s-baba-yako-ni-daktari', 'sw-s-habari-za-familia-yako', 'sw-s-dada-mwanafunzi-kaka-daktari', 'sw-s-shikamoo-babu'],
      dialogueIds: [],
    },
    {
      id: 'swahili-w2-d3', day: 3, title: 'Nina, I have', outcome: 'Say who you have and don’t have with nina and sina, and ask with una', minutes: 13, kind: 'learn',
      newItemIds: ['sw-nina', 'sw-sina', 'sw-una', 'sw-ana', 'sw-mtoto', 'sw-watoto', 'sw-mume', 'sw-mke'],
      sentenceIds: ['sw-s-nina-kaka-na-dada', 'sw-s-una-watoto', 'sw-s-hapana-sina-watoto', 'sw-s-dada-yangu-ana-mtoto', 'sw-s-nina-mke-na-watoto'],
      dialogueIds: [],
    },
    {
      id: 'swahili-w2-d4', day: 4, title: 'Counting one to eight', outcome: 'Count from one to eight and do simple sums out loud', minutes: 12, kind: 'learn',
      newItemIds: ['sw-moja', 'sw-mbili', 'sw-tatu', 'sw-nne', 'sw-tano', 'sw-sita', 'sw-saba', 'sw-nane'],
      sentenceIds: ['sw-s-moja-mbili-tatu-nne-tano', 'sw-s-tatu-na-tatu-ni-sita', 'sw-s-nne-na-nne-ni-nane', 'sw-s-tano-na-mbili-ni-saba', 'sw-s-hapana-moja-na-moja-si-tatu'],
      dialogueIds: [],
    },
    {
      id: 'swahili-w2-d5', day: 5, title: 'How many? This is my …', outcome: 'Count to ten, ask how many children someone has and introduce your family', minutes: 15, kind: 'learn',
      newItemIds: ['sw-tisa', 'sw-kumi', 'sw-wangapi', 'sw-wawili', 'sw-huyu', 'sw-wangu', 'sw-rafiki', 'sw-ninyi', 'sw-wao'],
      sentenceIds: ['sw-s-sita-na-tatu-ni-tisa', 'sw-s-una-watoto-wangapi', 'sw-s-nina-watoto-wawili', 'sw-s-huyu-ni-rafiki-yangu', 'sw-s-wao-ni-watoto-wangu'],
      dialogueIds: ['sw-d-neema-photos'],
    },
    {
      id: 'swahili-w2-d6', day: 6, title: 'Review: family and numbers by ear', outcome: 'Spell the week’s family words and numbers from sound, including the double n in nne, the mw in mwalimu and the hummed m in mtoto', minutes: 12, kind: 'review',
      newItemIds: [],
      sentenceIds: ['sw-s-mimi-ni-mwanafunzi', 'sw-s-hapana-mimi-si-mwalimu', 'sw-s-mama-yangu-ni-mwalimu', 'sw-s-nina-kaka-na-dada', 'sw-s-hapana-sina-watoto', 'sw-s-tatu-na-tatu-ni-sita', 'sw-s-nina-watoto-wawili', 'sw-s-huyu-ni-bibi-yangu'],
      dialogueIds: [],
    },
    {
      id: 'swahili-w2-d7', day: 7, title: 'Conversation: Neema’s family and yours', outcome: 'Chat with Neema and Baraka about who is in your family, how many children and what each person does', minutes: 14, kind: 'conversation',
      newItemIds: [],
      sentenceIds: ['sw-s-sisi-ni-rafiki', 'sw-s-hatujambo-na-ninyi-je'],
      dialogueIds: ['sw-d-neema-family', 'sw-d-baraka-family'],
    },
  ],
}
