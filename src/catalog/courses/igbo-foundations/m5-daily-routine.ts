import { moduleLessons } from '../../author.js'

const sourceRefs = ['harvard-elias-igbo-routine']

// Authoring notes: prose uses ’ for apostrophes; Igbo forms are quoted exactly as printed in the cited ELIAS page (dot-below letters kept, NFC, no tone marks added); inline code uses single backticks. Roots are dictionary/recognition items only: no conjugated, prefixed or suffixed form is generated.
export default moduleLessons('igbo-daily-routine', [
  {
    id: 'igbo-source-roots', sourceRefs: ['harvard-elias-igbo-introductions', ...sourceRefs], title: 'Nine everyday verb roots', duration: 8, practice: 'match-by-gloss',
    explanation: 'Nine short verb roots for everyday actions: `bi` (live), `de` (write), `gụ` (read), `je` (go), `me` (do), `mụ` (learn), `nwe` (have/own), `sa` (wash) and `za` (answer/sweep). `nwe` and `za` each have two meanings.\n\nLearn these as root words, not as finished verbs. This course shows no endings, prefixes or tenses for them, so use them for recognition. Do not make up new roots by pairing letters: not every consonant-plus-vowel combination is a valid root.\n\nYou have already seen one root at work: `bi` in `Ị bi na Bostin?` and `Mba, m bi na Chikago`.\n\nMind the dots: `gụ` and `mụ` look alike but are different roots with different meanings.\n\nPractice: cover the English, read each root aloud, say what it means, then check. Record yourself if you like and listen for whether you said the short roots clearly.',
    example: '`bi` — live · `de` — write · `gụ` — read\n`je` — go · `me` — do · `mụ` — learn\n`nwe` — have/own · `sa` — wash · `za` — answer/sweep\n\nSeen in use: `bi` in `Ị bi na Bostin?` and `Mba, m bi na Chikago`.',
    question: 'Which root means “read”?',
    options: ['`mụ`', '`de`', '`sa`', '`gụ`'], correctAnswer: 3,
    answerExplanation: '`gụ` means “read”. `mụ` is “learn”, `de` is “write” and `sa` is “wash”.',
    hint: 'Two roots end in ụ; only one means read.',
  },
  {
    id: 'igbo-routine-words-and-questions', sourceRefs: ['harvard-elias-igbo-introductions', 'harvard-elias-igbo-time', ...sourceRefs], title: 'Ordering words and the day question', duration: 8, practice: 'choose-by-gloss',
    explanation: 'Four whole units for talking about a day. `ịteta ụra` means “wake from sleep”. `Tupu` means “before”. `Mgbe m mechara nke a` means “when I finish doing this”. And `Kedụ ka ụbọchị gị na-adị?` asks “What is your day like?”.\n\nLearn each as a whole unit. `Tupu` and `Mgbe m mechara nke a` are the words for putting things in order, but this course does not show how to join them with `ịteta ụra` or with the roots to make routine sentences. The day question is one to recognise. No reply to it is given, so ask a speaker how they would answer.\n\nYou now have several questions that begin with `Kedụ`: `Kedụ aha gi?` (name), `Kedụ ọrụ ị na-arụ?` (work), `Kedụ ihe na-akụ?` (time) and `Kedụ ka ụbọchị gị na-adị?` (your day). The rest of each question tells you which one you are hearing.\n\nPractice: cover the English, read each unit aloud and recall its meaning. Record yourself if you like.',
    example: '`ịteta ụra` — wake from sleep\n`Tupu` — before\n`Mgbe m mechara nke a` — when I finish doing this\n`Kedụ ka ụbọchị gị na-adị?` — What is your day like?\n\nSame first word, different questions: `Kedụ aha gi?` · `Kedụ ọrụ ị na-arụ?` · `Kedụ ihe na-akụ?` · `Kedụ ka ụbọchị gị na-adị?`',
    question: 'Which question asks “What is your day like?”',
    options: ['`Kedụ ka ụbọchị gị na-adị?`', '`Kedụ ihe na-akụ?`', '`Kedụ ọrụ ị na-arụ?`', '`Kedụ aha gi?`'], correctAnswer: 0,
    answerExplanation: '`Kedụ ka ụbọchị gị na-adị?` is the day question. `Kedụ ọrụ ị na-arụ?` asks about work, `Kedụ ihe na-akụ?` asks the time, and `Kedụ aha gi?` asks a name.',
    hint: 'All four begin with Kedụ; look for the word that carries day.',
  },
  {
    id: 'igbo-routine-checkpoint', sourceRefs, title: 'Checkpoint: roots and routine units', kind: 'checkpoint', duration: 8, practice: 'self-check',
    explanation: 'Retrieve the routine set as cards. You are recognising words here, not building verbs or routine sentences.\n\nSelf-check. You are ready to continue if you can: (1) give the meaning of all nine roots, including the two with double meanings; (2) tell `gụ` from `mụ` and write both with the right dots; (3) give the meanings of `ịteta ụra`, `Tupu` and `Mgbe m mechara nke a`; (4) say which question means “What is your day like?”; (5) remember that not every consonant-plus-vowel combination is a valid root. Say your answers aloud once, record them if you wish, and compare only recall.',
    example: 'Roots: `bi` · `de` · `gụ` · `je` · `me` · `mụ` · `nwe` · `sa` · `za`\nUnits: `ịteta ụra` · `Tupu` · `Mgbe m mechara nke a` · `Kedụ ka ụbọchị gị na-adị?`\n\nTip: the dots in `gụ` and `mụ` and the first letters keep them apart.',
    question: 'Which line gives the right meaning for all three roots?',
    options: ['`gụ` — learn; `mụ` — read; `je` — go', '`de` — write; `me` — wash; `za` — answer/sweep', '`gụ` — read; `sa` — wash; `je` — go', '`bi` — live; `je` — do; `nwe` — have/own'], correctAnswer: 2,
    answerExplanation: '`gụ` is “read”, `sa` is “wash” and `je` is “go”. In the other lines `gụ` and `mụ` are swapped, `me` is “do” not “wash”, and `je` is “go” not “do”.',
    hint: 'Check each root against its meaning; look hardest at gụ and mụ.',
  },
])
