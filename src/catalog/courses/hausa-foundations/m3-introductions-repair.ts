import { moduleLessons } from '../../author.js'

const sourceRefs = ['peace-corps-niger-hausa', 'peace-corps-niger-hausa-audio']

// Authoring notes: prose uses ’ for apostrophes; Hausa forms are quoted exactly as printed in the Peace Corps/Niger source; inline code uses single backticks.
export default moduleLessons('hausa-introductions-repair', [
  {
    id: 'hausa-saying-your-name', sourceRefs, title: 'Your name, to a man or a woman', duration: 8, practice: 'choose-the-addressee',
    explanation: '`Sunana Mani.` means “My name is Mani.” Mani is the example name, so replace it with yours: `Sunana` followed by your name.\n\nTo ask someone’s name, there are two forms. `Mi sunanka?` is for a male, and `Mi sunanki?` is for a female. Both are glossed “What is your name?” They differ only in their last letter: `-ka` in the male form and `-ki` in the female form. This is your first male/female addressee contrast, and the course keeps it visible from here on. Before you ask, decide who you are speaking to.\n\nRehearse: say `Sunana …` with your own name, then alternate the two questions, picturing a man and then a woman.',
    example: '`Sunana Mani.` — My name is Mani.\n`Mi sunanka?` — What is your name? (to a male)\n`Mi sunanki?` — What is your name? (to a female)\n\nYour version: `Sunana` + your name.',
    question: 'You are asking a woman her name. Which form do you choose?',
    options: ['`Mi sunanki?`', '`Mi sunanka?`', '`Sunana Mani.`', '`Ina gida?`'], correctAnswer: 0,
    answerExplanation: '`Mi sunanki?` is the form for a female addressee. `Mi sunanka?` is for a male. `Sunana Mani.` is a statement of your own name, and `Ina gida?` asks about home.',
    hint: 'Look at the ending: -ki for a woman, -ka for a man.',
  },
  {
    id: 'hausa-where-from', sourceRefs, title: 'Where are you from?', duration: 7, practice: 'male-or-female-form',
    explanation: 'To ask where someone is from, say `Daga ina kake?` to a male and `Daga ina kike?` to a female. Both mean “Where are you from?” Again the addressee changes only a small part: `kake` for a man, `kike` for a woman. Compare with `sunanka` and `sunanki`. In both pairs the man’s form has an a and the woman’s form has an i, which helps you remember them together.\n\nThis course gives no model answer to this question. Use the lesson to recognise and ask the question, and ask a teacher or speaker how to reply with your own place.',
    example: '`Daga ina kake?` — Where are you from? (to a male)\n`Daga ina kike?` — Where are you from? (to a female)\n\nPattern: man → `kake`, woman → `kike`; man → `sunanka`, woman → `sunanki`.',
    question: 'You have just met a man and want to ask where he is from. Which question do you use?',
    options: ['`Daga ina kike?`', '`Daga ina kake?`', '`Mi sunanki?`', '`Ina za ka?`'], correctAnswer: 1,
    answerExplanation: '`kake` is the form for a male addressee. `kike` is for a female. `Mi sunanki?` asks a woman’s name, and `Ina za ka?` is glossed “Where are you going?”.',
    hint: 'a for a man, i for a woman.',
  },
  {
    id: 'hausa-repair-phrases', sourceRefs, title: 'When you do not understand', duration: 8, practice: 'pick-the-repair-phrase',
    explanation: 'Beginners need repair phrases early. Here are five: `Ina jin Hausa kadan kadan.` (I understand a little Hausa), `Ban gane ba.` (I do not understand), `Ban sani ba.` (I do not know), `Fadi sannu sannu.` (Speak slowly) and `Na gode!` (thanks).\n\nTwo things to notice. First, a word is repeated in several phrases: `kadan kadan`, `sannu sannu`, and later `nawa nawa`. `sannu` also appears in the greeting `Sannu!`, so learn each whole phrase rather than translating word by word. Second, `Ban gane ba.` and `Ban sani ba.` both end in `ba`; the grammar module shows other `ba` shapes.\n\nPractise them as a set: say you know a little, say you do not understand, ask for slower speech, then thank the speaker.',
    example: '`Ina jin Hausa kadan kadan.` — I understand a little Hausa.\n`Ban gane ba.` — I do not understand.\n`Ban sani ba.` — I do not know.\n`Fadi sannu sannu.` — Speak slowly.\n`Na gode!` — Thanks.',
    question: 'A speaker talks too fast and you want them to slow down. Which phrase do you use?',
    options: ['`Ban sani ba.`', '`Ina gida?`', '`Fadi sannu sannu.`', '`Sai gobe.`'], correctAnswer: 2,
    answerExplanation: '`Fadi sannu sannu.` means “Speak slowly.” `Ban sani ba.` says you do not know, `Ina gida?` asks about home and `Sai gobe.` is a parting.',
    hint: 'Look for the phrase that means “Speak slowly”.',
  },
  {
    id: 'hausa-introductions-checkpoint', sourceRefs, title: 'Checkpoint: meeting someone new', kind: 'checkpoint', duration: 9, practice: 'rewrite-for-addressee',
    explanation: 'Treat this as role cards, not a script. The asker has `Sannu!`, a name question and an origin question, in the male or the female form. The other person has `Sunana …` with a name. If the asker is not understood, repair cards are available: `Ban gane ba.` and `Fadi sannu sannu.` This course gives no model answer to the origin question and does not cover what people say after `Sannu!`, so for those, listen or ask a teacher.\n\nSelf-check rubric. You are ready to continue if you can: (1) say your name with `Sunana …`; (2) ask a name and an origin in the male and the female form; (3) use one repair phrase when you lose the thread. Say the asker cards to a man, then again to a woman.',
    example: 'Asker cards (to a man): `Sannu!` · `Mi sunanka?` · `Daga ina kake?`\nAsker cards (to a woman): `Sannu!` · `Mi sunanki?` · `Daga ina kike?`\nOther person: `Sunana Mani.` (use your own name)\nRepair cards: `Ban gane ba.` · `Fadi sannu sannu.`\nGaps: what is said back to `Sannu!`, and the answer about origin → listen / ask',
    question: 'The asker is now talking to a woman. Which two cards must change from the male version?',
    options: ['`Sannu!` becomes `Ban gane ba.`, and `Fadi sannu sannu.` becomes `Sannu!`', 'Only `Mi sunanka?` changes; `Daga ina kake?` stays', '`Sunana Mani.` becomes `Mi sunanki?`, and `Ban gane ba.` becomes `Ban sani ba.`', '`Mi sunanka?` becomes `Mi sunanki?`, and `Daga ina kake?` becomes `Daga ina kike?`'], correctAnswer: 3,
    answerExplanation: 'The two addressee-marked questions change: `sunanka` to `sunanki`, and `kake` to `kike`. The opener, the self-introduction and the repair cards stay the same.',
    hint: 'Only the questions aimed at the other person carry the male/female ending.',
  },
])
