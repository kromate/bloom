import { moduleLessons } from '../../author.js'

const DICT = 'uyo-bielefeld-ibibio-dictionary'

// Authoring notes: prose uses ’ for apostrophes; the action words are dictionary headwords only. No sentence, subject, tense, command form or word order is taught, and none is implied.
export default moduleLessons('ibibio-actions', [
  {
    id: 'ibibio-bo-kop-tie', sourceRefs: [DICT], title: 'Action words: bo, kop, tie', duration: 7, practice: 'recall-cards',
    explanation: 'Three action words, learned as single words.\n\n`bo` means speak, say or tell, code `H`. `kop` means hear, understand or listen to, code `L`. `tie` means sit or stay, code `LH`.\n\nEach English meaning covers a range, so keep the whole range on your card. The codes are short: `bo` is one `H`, `kop` is one `L`, and `tie` has three letters but a two-label code, `LH`. The code labels the tone pattern; it does not count letters.\n\nThese words are shown on their own. This course does not show how they change in a sentence, so do not add pronouns or endings to them.\n\nPractice: cover the English and recall each range of meaning, then write each word from its meaning.',
    example: '`bo` · speak/say/tell · `H`\n`kop` · hear/understand/listen to · `L`\n`tie` · sit/stay · `LH`',
    question: 'Which word means “hear, understand or listen to”?',
    options: ['`bo`', '`kop`', '`tie`', '`udua`'], correctAnswer: 1,
    answerExplanation: '`kop` means “hear, understand or listen to” (`L`). `bo` is “speak, say or tell”, `tie` is “sit or stay”, and `udua` is the word for “market”.',
    hint: 'One of the three action words is the listening one.',
  },
  {
    id: 'ibibio-da-and-daa', sourceRefs: [DICT], title: 'A close pair: da and daa', duration: 6, practice: 'compare-and-decide',
    explanation: '`da` means stand, code `H`. `daa` means sleep, code `HH`.\n\nThe spellings differ by one letter and the codes differ by one label, yet the words mean different things. That is a good reason never to merge two words just because they look alike. Learn them as two separate words.\n\nTo keep them apart, anchor on the code as well as the spelling: `da` has a single `H`, and `daa` has `HH`. A teacher or speaker can show you how the two sound different.\n\nPractice: write both words with their meanings and codes, then cover them and test yourself with the meanings.',
    example: '`da` · stand · `H`\n`daa` · sleep · `HH`\nTwo different words, one letter apart',
    question: 'Which line gives the right meanings for `da` and `daa`?',
    options: ['`da` — stand; `daa` — sleep', '`da` — sleep; `daa` — stand', '`da` — sit; `daa` — sleep', '`da` — stand; `daa` — stand'], correctAnswer: 0,
    answerExplanation: '`da` means “stand” and `daa` means “sleep”. The other lines swap the meanings, use “sit” (which is `tie`), or give both words the same meaning.',
    hint: 'The longer spelling is the sleeping word.',
  },
  {
    id: 'ibibio-actions-checkpoint', sourceRefs: [DICT], title: 'Checkpoint: action words', kind: 'checkpoint', duration: 6, practice: 'mixed-recall',
    explanation: 'Retrieve the five action words: `bo`, `kop`, `tie`, `da` and `daa`.\n\nSelf-check. (1) Give the meaning and the code of each. (2) Say which two have the single code `H`, and which has `HH`. (3) Write each word from its meaning, including the spelling difference between `da` and `daa`. If you are tempted to put these words into a sentence, stop: here you only recognise and recall the words themselves.',
    example: '`bo` · speak/say/tell · `H`\n`kop` · hear/understand/listen to · `L`\n`tie` · sit/stay · `LH`\n`da` · stand · `H`\n`daa` · sleep · `HH`',
    question: 'Two of these words have the single code `H`. Which pair?',
    options: ['`kop` and `da`', '`bo` and `daa`', '`tie` and `da`', '`bo` and `da`'], correctAnswer: 3,
    answerExplanation: '`bo` (speak, say, tell) and `da` (stand) each have a lone `H`. `kop` is `L`, `tie` is `LH`, and `daa` is `HH`.',
    hint: 'A lone `H` has no other label beside it.',
  },
])
