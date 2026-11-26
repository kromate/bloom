import { moduleLessons } from '../../author.js'

const sourceRefs = ['peace-corps-niger-hausa', 'peace-corps-niger-hausa-audio']

// Authoring notes: prose uses ’ for apostrophes; Hausa forms are quoted exactly as printed in the Peace Corps/Niger source; inline code uses single backticks.
export default moduleLessons('hausa-days-numbers-food', [
  {
    id: 'hausa-days-and-today', sourceRefs, title: 'Today, yesterday, tomorrow', duration: 8, practice: 'question-and-answer',
    explanation: 'Ask the day with `Wace rana ce yau?` (What day is it?) and answer `Yau litinin ce.` (Today is Monday). Three time words carry most of the work: `Yau` (today), `Jiya` (yesterday) and `Gobe` (tomorrow). You already met `gobe` in `Sai gobe.`\n\nThe small word `ce` appears in both sentences: in the middle of the question and at the end of the answer. Learn these sentences as complete expressions for now; you will study `ce` in the grammar module.\n\nFor more day names, listen to the weekdays-and-months track (audio 8), write the sequence you hear, and ask a teacher to check it.',
    example: '`Wace rana ce yau?` — What day is it?\n`Yau litinin ce.` — Today is Monday.\n`Yau` — today\n`Jiya` — yesterday\n`Gobe` — tomorrow\n\nYour task: listen to the weekdays track and list the day names you hear.',
    question: 'Which sentence tells someone that today is Monday?',
    options: ['`Yau litinin ce.`', '`Wace rana ce yau?`', '`Sai gobe.`', '`Nawa ne?`'], correctAnswer: 0,
    answerExplanation: '`Yau litinin ce.` is the statement. `Wace rana ce yau?` is the question that asks the day, `Sai gobe.` is a parting and `Nawa ne?` asks a price.',
    hint: 'Find the sentence that contains both `Yau` and `litinin`.',
  },
  {
    id: 'hausa-numbers-one-to-five', sourceRefs, title: 'Numbers one to five, and the teens frame', duration: 9, practice: 'count-and-build',
    explanation: 'The first five numbers are `daya` (1), `biyu` (2), `ukku` (3), `hudu` (4) and `biyar` (5). Say them in order, then count real objects around you.\n\nFor 11 to 19, use `goma sha` followed by the unit: `goma sha daya` for 11, `goma sha biyu` for 12 and `goma sha biyar` for 15. After twenty, `da` joins tens and ones. Use the numbers tracks (10 and 11) to learn the tens words and their order.\n\nA good routine: count aloud from one to five each day, then say one teen number with the frame and check it against the audio.',
    example: '`daya` 1 · `biyu` 2 · `ukku` 3 · `hudu` 4 · `biyar` 5\n\nFrame: `goma sha` + unit\n`goma sha daya` → 11\n`goma sha biyu` → 12\n`goma sha biyar` → 15\n\nAfter 20: `da` joins tens and ones; learn the tens words and order from the linked audio.',
    question: 'Using the `goma sha` frame for 11–19, which form means 14?',
    options: ['`goma sha biyu`', '`goma sha hudu`', '`goma sha biyar`', '`daya da hudu`'], correctAnswer: 1,
    answerExplanation: '`hudu` is 4, so `goma sha hudu` gives 14. `goma sha biyu` is 12 and `goma sha biyar` is 15. `daya da hudu` uses `da`, which joins tens and ones after twenty rather than forming the teens.',
    hint: 'Keep `goma sha` and swap in the unit for 4.',
  },
  {
    id: 'hausa-food-and-liking', sourceRefs, title: 'Food, liking and refusing coffee', duration: 8, practice: 'accept-or-decline',
    explanation: '`Ina son abinci.` means “I want food.” `Kina son kafe?` asks “Do you like coffee?” A negative reply is `A’a. Ba ni son kafe.` (No, I do not like coffee). Here `A’a` means no. Learn each sentence as a whole because `son` appears in both a want sentence and a liking question.\n\nThe lesson material does not identify the addressee of `Kina son kafe?`, so ask a teacher which person this form suits before using it in conversation.\n\nThe food track (13) has more vocabulary. Listen and write down only the words you can recognise.',
    example: '`Ina son abinci.` — I want food.\n`Kina son kafe?` — Do you like coffee? (addressee not stated)\n`A’a. Ba ni son kafe.` — No, I do not like coffee.\n\nDo not swap in other words until a teacher confirms the frame works with them.',
    question: 'Someone asks `Kina son kafe?` and you do not want coffee. Which reply fits?',
    options: ['`Ina son abinci.`', '`Sai anjima.`', '`A’a. Ba ni son kafe.`', '`Fadi sannu sannu.`'], correctAnswer: 2,
    answerExplanation: '`A’a. Ba ni son kafe.` says no and negates the liking. `Ina son abinci.` says you want food, which does not answer the coffee question, and the other two are a parting and a request to speak slowly.',
    hint: 'You need the no word and the `Ba ni son` frame.',
  },
  {
    id: 'hausa-days-numbers-food-checkpoint', sourceRefs, title: 'Checkpoint: days, numbers and food', kind: 'checkpoint', duration: 8, practice: 'mixed-recall',
    explanation: 'Pull the module together. You should be able to ask and answer the day, name today, yesterday and tomorrow, count one to five and form a teen with the frame, and recognise the coffee question and its negative reply.\n\nYou are ready to continue if you can: (1) say `Wace rana ce yau?` and `Yau litinin ce.`; (2) give `daya` to `biyar` without looking; (3) build `goma sha` plus a unit and say what number it makes; (4) answer the coffee question negatively. Then play the numbers track once and check whether you recognise the first five.',
    example: 'Mixed drill\n`Wace rana ce yau?` → `Yau litinin ce.`\n`Jiya` · `Yau` · `Gobe`\n`daya` … `biyar`\n`goma sha biyu` (frame, 12)\n`Kina son kafe?` → `A’a. Ba ni son kafe.`',
    question: 'Which statement correctly matches a time word and a number built with the 11–19 frame?',
    options: ['`Gobe` means yesterday, and `goma sha biyu` is twelve', '`Jiya` means yesterday, and `goma sha biyu` is two', '`Yau` means tomorrow, and `goma sha biyu` is twelve', '`Jiya` means yesterday, and `goma sha biyu` fits the 11–19 frame as twelve'], correctAnswer: 3,
    answerExplanation: '`Jiya` is yesterday and `Gobe` is tomorrow, while `Yau` is today. `goma sha` plus `biyu` (2) builds 12; it does not mean 2.',
    hint: 'Check both halves of each option.',
  },
])
