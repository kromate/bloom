import { moduleLessons } from '../../author.js'

const DICT = 'uyo-bielefeld-ibibio-dictionary'
const LMU = 'lmu-ibibio-tone-demo'

// Authoring notes: prose uses ’ for apostrophes; Ibibio forms are basic-Latin dictionary headwords quoted exactly as printed; tone codes are the dictionary’s own letters; inline code uses single backticks.
export default moduleLessons('ibibio-source-tone', [
  {
    id: 'ibibio-what-the-source-establishes', sourceRefs: [DICT], title: 'Your first Ibibio words', duration: 8, practice: 'read-then-answer',
    explanation: 'This course is about Ibibio sounds and words. You will learn 28 everyday words, sorted into numbers, family, place, time, food, actions and the market, and you will learn to read the tone code printed with each one.\n\nEvery word comes on a card with three parts: the word as it is spelled, its English meaning, and a tone code such as `LL`. Four words to start:\n\n`keet` means one. `eka` means mother. `usen` means day. `afere` means stew or soup.\n\nSpelling counts. The words are written in the standard Ibibio spelling used by the Uyo–Bielefeld Ibibio Dictionary, so copy each one letter for letter. Tone counts too: a few words are spelled exactly the same and differ only in their tone code, so you will learn to look at both.\n\nPractice: cover the English and recall each meaning from the spelling, then cover the spelling and write each word from its meaning.',
    example: '`keet` · one · `LL`\n`eka` · mother · `LL`\n`usen` · day · `HF`\n`afere` · stew/soup · `HHH`\n\nDrill: cover the English, recall the meaning, then check the spelling.',
    question: 'Which of these words means “day”?',
    options: ['`keet`', '`eka`', '`afere`', '`usen`'], correctAnswer: 3,
    answerExplanation: '`usen` means “day”. `keet` is “one”, `eka` is “mother” and `afere` is “stew or soup”.',
    hint: 'Only one of these four words is a time word.',
  },
  {
    id: 'ibibio-reading-a-dictionary-entry', sourceRefs: [DICT], title: 'Reading a word card and its tone code', duration: 8, practice: 'read-choose',
    explanation: 'The tone code on a card is a short string of capital letters: `H` for high, `L` for low and `F` for falling. Read it as a label for the word’s tone pattern. It is not a respelling, and it does not give one letter for each letter of the word. `keet` has four letters and the code `LL`, and `bo` has two letters and the code `H`. Copy the code exactly as it is printed.\n\nThe code also helps you tell words apart. Some spellings belong to two different words, and the tone code is what separates them. `eka` with `LL` means mother, while `eka` with `HF` means palm or sole of the foot. In the same way, `dep` with `H` and `dep` with `L` are two words; you will meet both later.\n\nSo when you learn a word, learn three things: the spelling, the meaning and the code. When a spelling has two cards, check the code before you choose a meaning.\n\nPractice: say the word, give its meaning, then read the code aloud letter by letter.',
    example: '`keet` · one · `LL`\n`bo` · speak/say/tell · `H`\n`eka` · mother · `LL`\n`eka` · palm/sole · `HF` (same spelling, different code, different word)\n\nCodes: `H` high · `L` low · `F` falling',
    question: 'The spelling `eka` appears with two codes. Which meaning goes with `eka` and `HF`?',
    options: ['Palm or sole', 'Father', 'Mother', 'Day'], correctAnswer: 0,
    answerExplanation: '`eka` with `HF` means “palm or sole”. `eka` with `LL` is the word for “mother”, `ete` is “father” and `usen` is “day”.',
    hint: 'The code `LL` goes with mother; this is the other code.',
  },
  {
    id: 'ibibio-tone-codes-listening-checkpoint', sourceRefs: [DICT, LMU], title: 'Checkpoint: tone codes and listening', kind: 'checkpoint', duration: 9, practice: 'listen-notes',
    explanation: 'Check the three tone letters you will use in this course: `H` high, `L` low and `F` falling. The dictionary also defines `D` (downstepped high) and `R` (rising), but you will not meet them in this course’s words. A word such as `usen`, code `HF`, shows a high and a falling label together.\n\nFor sound, use the LMU Munich Ibibio tone demo. It describes high, low and falling tone and offers six audio files: `highhigh.wav`, `lowhigh.wav`, `highfalling.wav`, `lowfalling.wav`, `highlow.wav` and `lowlow.wav`. Use them to hear the pitch patterns only. The written forms on that page are phonetic demonstrations, not words to learn here.\n\nListening task. Play `highhigh.wav` then `lowhigh.wav` and note where the pitch differs. Then play `lowhigh.wav` and `lowlow.wav`, and `highfalling.wav` and `lowfalling.wav`. Next, record yourself copying each file once, play your recording beside the original, and write one note per pair, such as “starts higher” or “ends lower”. Only a teacher or speaker can tell you whether your copy is right.\n\nSelf-check: name H, L and F with their meanings, and read the code of `usen` aloud.',
    example: 'Tone letters: `H` high · `L` low · `F` falling\nAlso defined: `D` downstepped high · `R` rising\n`usen` · day · `HF`\nAudio pairs to compare: highhigh / lowhigh · lowhigh / lowlow · highfalling / lowfalling\nYour log: file name · what I heard · what my recording did differently',
    question: 'Which tone letter stands for a falling tone?',
    options: ['`F`', '`L`', '`R`', '`H`'], correctAnswer: 0,
    answerExplanation: '`F` stands for falling. `H` is high, `L` is low and `R` is rising.',
    hint: 'Think of the first letter of the English word.',
  },
])
