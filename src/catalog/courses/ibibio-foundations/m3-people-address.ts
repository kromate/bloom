import { moduleLessons } from '../../author.js'

const DICT = 'uyo-bielefeld-ibibio-dictionary'

// Authoring notes: prose uses ’ for apostrophes; headwords are quoted exactly as printed. The respectful address uses are dictionary notes only; no greeting, vocative frame or social rule is taught.
export default moduleLessons('ibibio-people-address', [
  {
    id: 'ibibio-eka-and-ete', sourceRefs: [DICT], title: 'Family words: eka and ete', duration: 7, practice: 'recall-cards',
    explanation: 'Two family words.\n\n`eka` means mother, code `LL`. `ete` means father, code `LH`. The entry for `ete` adds that the word is also used as a respectful way to address or refer to a man.\n\nThat extra use is worth knowing, because it shows these words are used beyond the family. It does not tell you who may say it to whom, so learn it as part of the word’s meaning and ask a speaker before using it with a person.\n\nRemember the second `eka`: with the code `HF` it means palm or sole, so the spelling plus the code identifies the word. `mma`, in the next lesson, is also listed as mother.\n\nPractice: cover the English and recall the meaning of `eka` (both codes) and `ete`, then write them from their meanings.',
    example: '`eka` · mother · `LL`\n`eka` · palm/sole · `HF`\n`ete` · father; also a respectful way to address or refer to a man · `LH`',
    question: 'Which word is listed as father?',
    options: ['`ete`', '`eka`', '`mma`', '`adeen`'], correctAnswer: 0,
    answerExplanation: '`ete` means “father” (`LH`). `eka` is “mother” at `LL`, `mma` is also “mother”, and `adeen` is “man” or “male”.',
    hint: 'Only one of the four is the word for father.',
  },
  {
    id: 'ibibio-adeen-and-mma', sourceRefs: [DICT], title: 'Man and woman: adeen and mma', duration: 8, practice: 'read-choose',
    explanation: '`adeen` means man or male, code `HHL`. `mma` means mother, code `LH`, and it is also listed as a respectful way to address or refer to a woman. It pairs with `ete`, which has the same idea for a man.\n\nSo `ete` and `mma` are family words that also carry a respectful use for a man and a woman. As with `ete`, ask a speaker before using either word with a person.\n\nFor recognition, `adeen` is the one that starts `ade` and ends in `n`; later you will tell it apart from a food word that starts the same way. `mma` is the short one, and it begins with a double letter, so copy it exactly.\n\nPractice: cover the English and recall the meaning and the code of `adeen` and `mma`, then write both from their meanings.',
    example: '`adeen` · man/male · `HHL`\n`mma` · mother; also a respectful way to address or refer to a woman · `LH`\n`ete` · father; also a respectful way to address or refer to a man · `LH`',
    question: 'Which meaning is listed for `mma`?',
    options: ['A greeting used with any woman', 'Mother, and a respectful way to address or refer to a woman', 'The word for “she”', 'The word for “man”'], correctAnswer: 1,
    answerExplanation: '`mma` is listed as “mother” and as a respectful way to address or refer to a woman. It is not a greeting or a pronoun, and `adeen` is the word for “man” or “male”.',
    hint: 'It is a family word with one extra respectful use.',
  },
  {
    id: 'ibibio-people-checkpoint', sourceRefs: [DICT], title: 'Checkpoint: people words', kind: 'checkpoint', duration: 6, practice: 'mixed-recall',
    explanation: 'Retrieve the four people words from memory: `eka`, `ete`, `adeen` and `mma`.\n\nSelf-check. (1) Give the meaning and the code of each. (2) Say which word has a second meaning with the same spelling, and what that second meaning is. (3) Say which two words also have a respectful use, and for whom each applies. (4) Write all four words from their meanings with every letter correct. If any part is shaky, return to the lesson that introduced the word.',
    example: '`eka` · mother · `LL` (second word: palm/sole · `HF`)\n`ete` · father; respectful use for a man · `LH`\n`adeen` · man/male · `HHL`\n`mma` · mother; respectful use for a woman · `LH`',
    question: 'Two of these words share the code `LH` and are also used respectfully for a man or a woman. Which pair?',
    options: ['`eka` and `adeen`', '`ete` and `mma`', '`ete` and `adeen`', '`eka` and `mma`'], correctAnswer: 1,
    answerExplanation: '`ete` (for a man) and `mma` (for a woman) both have `LH` and a respectful use. `eka` is `LL`, and `adeen` is `HHL`.',
    hint: 'Check both the code and the respectful use.',
  },
])
