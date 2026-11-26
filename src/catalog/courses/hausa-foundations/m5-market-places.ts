import { moduleLessons } from '../../author.js'

const sourceRefs = ['peace-corps-niger-hausa', 'peace-corps-niger-hausa-audio']

// Authoring notes: prose uses ’ for apostrophes; Hausa forms are quoted exactly as printed in the Peace Corps/Niger source; frame-built forms are labelled; inline code uses single backticks.
export default moduleLessons('hausa-market-places', [
  {
    id: 'hausa-how-much', sourceRefs, title: 'Asking the price', duration: 8, practice: 'pick-the-price-question',
    explanation: '`Nawa ne?` asks “How much is it?” and `Nawa nawa ne?` asks “How much is each?” Use the repeated form when you want the price of each item.\n\nPractise by holding up one item and asking `Nawa ne?`, then several identical items and asking `Nawa nawa ne?`. Finish with `Na gode!` (Thanks). The money, measurements, price-question and bargaining tracks (12, 14, 15 and 17) let you hear longer exchanges. Treat prices in these older recordings as listening practice rather than current costs.',
    example: '`Nawa ne?` — How much is it?\n`Nawa nawa ne?` — How much is each?\n`Na gode!` — Thanks.\n\nListening task: open the price-questions track and note which question you hear, and what the speaker says after it.',
    question: 'You are pricing a small pile of identical items one at a time. Which question means “How much is each?”',
    options: ['`Nawa nawa ne?`', '`Nawa ne?`', '`Mi kake so?`', '`Wace rana ce yau?`'], correctAnswer: 0,
    answerExplanation: '`Nawa nawa ne?` means “How much is each?” `Nawa ne?` asks about a single price, `Mi kake so?` asks what a man wants, and `Wace rana ce yau?` asks the day.',
    hint: 'The repeated word is glossed “each”.',
  },
  {
    id: 'hausa-needs-and-wants', sourceRefs, title: 'What do you want or need?', duration: 9, practice: 'ask-the-right-person',
    explanation: 'Ask a man `Mi kake so?` (What do you want?) and ask a woman `Mi kike bukata?` (What do you need?). Notice `kake` and `kike`; you met the same pair in `Daga ina kake?` and `Daga ina kike?`. Because the two questions also use different verbs, learn them as complete phrases.\n\n`Muna so mu tahi kasuwa.` means “We want to go to the market,” and `Ina son abinci.` means “I want food.” Learn both whole phrases before trying to take them apart. `tahi` is the regional spelling printed in this course’s Niger material; other Hausa materials may spell it differently. `Babu komi.` means “It is nothing,” but its conversational setting is outside this lesson.\n\nUse the needs track (16) to hear how the questions sound.',
    example: '`Mi kake so?` — What do you want? (to a male)\n`Mi kike bukata?` — What do you need? (to a female)\n`Muna so mu tahi kasuwa.` — We want to go to the market.\n`Ina son abinci.` — I want food.\n`Babu komi.` — It is nothing. (setting not taught here)',
    question: 'Someone is asking a woman what she needs. Which question fits?',
    options: ['`Mi kake so?`', '`Mi kike bukata?`', '`Muna so mu tahi kasuwa.`', '`Babu komi.`'], correctAnswer: 1,
    answerExplanation: '`Mi kike bukata?` is for a female addressee. `Mi kake so?` is the male form, `Muna so mu tahi kasuwa.` is a statement about “we”, and `Babu komi.` means “It is nothing”.',
    hint: 'Look for `kike`, the female-addressee form.',
  },
  {
    id: 'hausa-places-weather-na-forms', sourceRefs, title: 'Places and the -na forms', duration: 10, practice: 'spot-the-na-form',
    explanation: 'The `-na` forms appear in location, state, possession with `da`, and ongoing-action sentences. Compare `Ina gida.` (I am at home), `Suna kasuwa.` (They are at the market), `Tana da kudi.` (She has money) and `Ina da masassara.` (I have fever). You have also met `Ina jin Hausa kadan kadan.` and `Muna so mu tahi kasuwa.`\n\nThe same letters `Ina` start other phrases: `Ina gida?` in lesson 6 asks after the family, while `Ina gida.` here means “I am at home.” `Daga ina kake?` and `Ina za ka?` mean “Where are you from?” and “Where are you going?” Learn each complete phrase rather than translating `ina` word by word.\n\nUse lesson audio 18 to begin listening for weather expressions.',
    example: 'Location: `Ina gida.` — I am at home. · `Suna kasuwa.` — They are at the market.\nPossession with `da`: `Tana da kudi.` — She has money. · `Ina da masassara.` — I have fever.\nOngoing/state: `Ina jin Hausa kadan kadan.` — I understand a little Hausa.\n\nListening tasks: lesson audio 21 for the -na forms, audio 18 for weather.',
    question: 'Which sentence uses a -na form with hearing or understanding rather than a location?',
    options: ['`Babu komi.`', '`Sai gobe.`', '`Ina jin Hausa kadan kadan.`', '`Nawa ne?`'], correctAnswer: 2,
    answerExplanation: '`Ina jin Hausa kadan kadan.` pairs `Ina` with a verb of hearing or understanding. The other three do not start with a -na form: they are “It is nothing”, a parting and a price question.',
    hint: 'Pick the sentence that starts with a -na form and contains a verb.',
  },
  {
    id: 'hausa-market-dialogue-checkpoint', sourceRefs, title: 'Checkpoint: market role cards', kind: 'checkpoint', duration: 9, practice: 'sort-the-role-cards',
    explanation: 'Practise the stall language as role cards. Seller cards: `Sannu!`, then `Mi kake so?` to a man or `Mi kike bukata?` to a woman. Customer cards: `Ina son abinci.`, `Nawa ne?` and `Na gode!`. Rehearse each role separately. Use the greeting, price-question and bargaining tracks to hear how speakers answer the greeting, give a price and close an exchange.\n\nYou are ready to continue if you can: (1) say `Ina son abinci.` and its meaning; (2) ask a price with `Nawa ne?`; (3) choose the correct male or female seller question; (4) say `Na gode!`. Practise the customer cards first, then the seller cards.',
    example: 'Seller cards (to a man): `Sannu!` · `Mi kake so?`\nSeller cards (to a woman): `Sannu!` · `Mi kike bukata?`\nCustomer cards: `Ina son abinci.` · `Nawa ne?` · `Na gode!`\nListening gaps: the greeting reply · the price · the closing words\nSeparate card: `Babu komi.` — “It is nothing” (setting not taught here)',
    question: 'The customer is a woman. Which seller card replaces `Mi kake so?`',
    options: ['`Mi sunanka?`', '`Ina gida?`', '`Daga ina kake?`', '`Mi kike bukata?`'], correctAnswer: 3,
    answerExplanation: '`Mi kike bukata?` asks a female addressee about what she needs. The other options ask a man’s name, ask about home, or ask a man where he is from.',
    hint: 'Swap `kake` for the female form.',
  },
])
