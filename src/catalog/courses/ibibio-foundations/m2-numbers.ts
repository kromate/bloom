import { moduleLessons } from '../../author.js'

const DICT = 'uyo-bielefeld-ibibio-dictionary'

// Authoring notes: prose uses ’ for apostrophes; headwords are quoted exactly as printed with the dictionary’s tone codes; no counting rule or number-building pattern is claimed.
export default moduleLessons('ibibio-numbers', [
  {
    id: 'ibibio-one-two-three-five', sourceRefs: [DICT], title: 'Number words: one, two, three, five', duration: 7, practice: 'recall-cards',
    explanation: 'Four number words, each with its tone code.\n\n`keet` means one, code `LL`. `iba` means two, `LL`. `ita` means three, `LH`. `ition` means five, `LHL`.\n\nThree things to notice. `keet` and `iba` carry the same code, `LL`, so the code alone cannot tell them apart; you need the spelling. `ita` and `ition` both start with `it` and with `LH`, so they are the pair most likely to blur. And four is not covered in this course, so do not guess it from the pattern.\n\nPractice: cover the English and recall the meaning from the spelling, then cover the spelling and write the word from its meaning. Say each word aloud if you like, but remember that the code is a label for the tone pattern, not instructions for how to say it.',
    example: '`keet` · one · `LL`\n`iba` · two · `LL`\n`ita` · three · `LH`\n`ition` · five · `LHL`\n\nBlur risk: `ita` / `ition`',
    question: 'Which word means “three”?',
    options: ['`keet`', '`iba`', '`ita`', '`ition`'], correctAnswer: 2,
    answerExplanation: '`ita` means “three” (`LH`). `ition` starts the same way but means “five” and has the longer code `LHL`. `keet` is “one” and `iba` is “two”.',
    hint: 'Three and five begin alike; the code is the quickest way to separate them.',
  },
  {
    id: 'ibibio-six-seven-eight-ten', sourceRefs: [DICT], title: 'Number words: six, seven, eight, ten', duration: 7, practice: 'recall-cards',
    explanation: 'Four more number words.\n\n`itiokeet` means six, code `LHLLL`. `itiaba` means seven, `LHLL`. `itiaita` means eight, `LHLH`. `duop` means ten, `LL`.\n\nThe first three are a long, look-alike set. They share the opening `iti` and they all begin with `LH`, so they differ only further along: `itiokeet` ends in `okeet`, `itiaba` in `aba` and `itiaita` in `aita`. Use the ending and the code as recognition aids to tell them apart. Do not treat them as a rule for building numbers; this course makes no claim about how they are formed.\n\n`duop` is the short one. It shares `LL` with `keet` and `iba`. Nine is not covered here.\n\nPractice: write the four words from their meanings, then check each spelling letter by letter.',
    example: '`itiokeet` · six · `LHLLL`\n`itiaba` · seven · `LHLL`\n`itiaita` · eight · `LHLH`\n`duop` · ten · `LL`\n\nLook-alikes: `itiokeet` / `itiaba` / `itiaita`',
    question: '`itiaba` is the word for which number?',
    options: ['Six', 'Seven', 'Eight', 'Ten'], correctAnswer: 1,
    answerExplanation: '`itiaba` means “seven” (`LHLL`). Six is `itiokeet`, eight is `itiaita`, and ten is the short word `duop`.',
    hint: 'Check the ending of the word and the length of the code.',
  },
  {
    id: 'ibibio-numbers-checkpoint', sourceRefs: [DICT], title: 'Checkpoint: the eight number words', kind: 'checkpoint', duration: 6, practice: 'mixed-recall',
    explanation: 'Retrieve the whole set from memory: `keet`, `iba`, `ita`, `ition`, `itiokeet`, `itiaba`, `itiaita` and `duop`.\n\nSelf-check, with this page closed. (1) Give the meaning of each of the eight words. (2) Write each word from its meaning, with every letter correct. (3) Say which three have exactly the code `LL`, and which five begin with `it`. (4) Say which two numbers between one and ten are not in this set: four and nine. If one is shaky, go back to the lesson that introduced it.',
    example: 'Cover the right-hand side and recall\n`keet` → one · `iba` → two · `ita` → three · `ition` → five\n`itiokeet` → six · `itiaba` → seven · `itiaita` → eight · `duop` → ten\nExactly `LL`: `keet`, `iba`, `duop`\nBegin with `it`: `ita`, `ition`, `itiokeet`, `itiaba`, `itiaita`',
    question: 'Which line gives the right number for each word?',
    options: ['`iba` — three; `ita` — two; `duop` — ten', '`keet` — one; `ita` — five; `itiaba` — seven', '`iba` — two; `ition` — five; `duop` — ten', '`itiokeet` — eight; `itiaita` — six; `keet` — one'], correctAnswer: 2,
    answerExplanation: '`iba` means “two”, `ition` means “five” and `duop` means “ten”. In the other lines `iba` and `ita` are swapped, `ita` is given as five, and six and eight are swapped.',
    hint: 'Check every pair in a line; each wrong line has at least one mismatch.',
  },
])
