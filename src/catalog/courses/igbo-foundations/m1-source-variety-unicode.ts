import { moduleLessons } from '../../author.js'

// Authoring notes: prose uses ’ for apostrophes; Igbo forms are quoted exactly as printed in the cited source (dot-below letters kept, NFC, no tone marks added); inline code uses single backticks.
export default moduleLessons('igbo-source-variety-unicode', [
  {
    id: 'igbo-source-and-variety', sourceRefs: ['harvard-elias-igbo-greetings', 'unn-igbo-course'], title: 'Three phrases to start', duration: 8, practice: 'meet-the-phrases',
    explanation: 'Start with three short phrases you will use again and again. `Kedụ?` asks “How are you?”. `Ndo!` says “Sorry” or “Accept my sympathy”. `Daalụ` means “Thank you”.\n\nSay each one aloud, then cover the English and recall it. Notice the dots under some of the letters. They are part of the spelling, and the next lesson shows why they matter.\n\nTwo things to know before you go further. First, Igbo has many dialects and they are not all mutually intelligible. The phrases in this course follow Igbo-Izugbe, the variety (based on Owerri and Umuahia) named by the University of Nigeria, Nsukka. A speaker from another area may greet or answer differently, so use these phrases as a starting set and listen for local differences.\n\nSecond, Igbo is a tonal language, but the forms here are printed without tone marks. The spelling shows you the letters, not the melody. Ask a speaker how a phrase sounds and copy it.',
    example: '`Kedụ?` — How are you?\n`Ndo!` — Sorry / accept my sympathy\n`Daalụ` — Thank you\n\nDrill: say a phrase, cover the English, recall the meaning, then check.',
    question: 'Which phrase means “Thank you”?',
    options: ['`Daalụ`', '`Kedụ?`', '`Ndo!`', '`Ahụ adịghị m`'], correctAnswer: 0,
    answerExplanation: '`Daalụ` means “Thank you”. `Ndo!` is “Sorry / accept my sympathy”, `Kedụ?` asks “How are you?” and `Ahụ adịghị m` means “I am not feeling well”.',
    hint: 'Look for the word with two a’s at the start and a dot under the last letter.',
  },
  {
    id: 'igbo-dotted-letters', sourceRefs: ['harvard-elias-igbo-greetings', 'harvard-elias-igbo-introductions', 'harvard-elias-igbo-time', 'unn-igbo-course'], title: 'Dotted letters ị, ọ and ụ', duration: 7, practice: 'spot-the-spelling',
    explanation: 'Many Igbo words use letters with a dot below: `ị`, `ọ` and `ụ`. Treat them as letters in their own right, not decoration. Leave the dot off and you have written a different spelling, so copy the dot every time.\n\nYou will meet all three in phrases you already know or will learn soon: `ị` in `Ị bi na Bostin?`, `ọ` in `Ọ dị mma`, and `ụ` in `Daalụ`.\n\nThis is not a full alphabet lesson. It only trains your eye to spot the dots in the phrases you will use.\n\nOne habit to build: the same-looking word can be printed with or without a dot in different places. For example `Kedụ aha gi?` has no dot on `gi`, while `Ahụ ọ dikwa gị?` has one on `gị`. Learn each phrase exactly as it is given in this course, and do not “correct” one phrase to match another.',
    example: '`ị` — `Ị bi na Bostin?` · `Ahụ ọ dikwa gị?`\n`ọ` — `Ọ dị mma` · `ọrụ` (work)\n`ụ` — `Daalụ` · `ụtụtụ` (morning)\n\nCopy each phrase by hand once, dots included.',
    question: 'Which is the correct spelling of the Igbo phrase for “Thank you”?',
    options: ['`Daalu`', '`Daalụ`', '`Daalọ`', '`Daalị`'], correctAnswer: 1,
    answerExplanation: '`Daalụ` has the dot below the final `u`. `Daalu` drops the dot, and the other two put the dot under the wrong letter.',
    hint: 'Look for the dot under the final letter.',
  },
  {
    id: 'igbo-source-checkpoint', sourceRefs: ['harvard-elias-igbo-greetings', 'unn-igbo-course'], title: 'Checkpoint: first phrases and exact spelling', kind: 'checkpoint', duration: 8, practice: 'self-check',
    explanation: 'Before the first conversations, check that you can do four things from memory. (1) Give the meaning of `Kedụ?`, `Ndo!` and `Daalụ`. (2) Copy `Ahụ ọ dikwa gị?` (“Are you well at all?”) with all three dots in place. (3) Say why a missing dot changes a spelling. (4) Say why a phrase on the page still needs a speaker to teach you its sound.\n\nFor a spoken check, say your answers aloud once and record them. You are only checking that you can recall them. Listen back and notice whether you kept each phrase whole.',
    example: 'Meanings: `Kedụ?` — How are you? · `Ndo!` — Sorry / accept my sympathy · `Daalụ` — Thank you\nSpelling to copy: `Ahụ ọ dikwa gị?` — Are you well at all?\nDots to find: `ụ` in `Ahụ` · `ọ` · `ị` in `gị`\nReminder: no tone marks are printed; ask a speaker for the sound.',
    question: 'Which line gives “Are you well at all?” with every dot in place?',
    options: ['`Ahu o dikwa gi?`', '`Ahụ o dikwa gị?`', '`Ahụ ọ dikwa gi?`', '`Ahụ ọ dikwa gị?`'], correctAnswer: 3,
    answerExplanation: '`Ahụ ọ dikwa gị?` has all three dotted letters: the `ụ` in `Ahụ`, the `ọ`, and the `ị` in `gị`. Each other spelling drops at least one dot.',
    hint: 'Count the dots: under the u in Ahụ, under the o, and under the i in gị.',
  },
])
