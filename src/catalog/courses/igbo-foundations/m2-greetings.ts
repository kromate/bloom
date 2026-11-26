import { moduleLessons } from '../../author.js'

// Authoring notes: prose uses ’ for apostrophes; Igbo forms are quoted exactly as printed in the cited source (dot-below letters kept, NFC, no tone marks added); inline code uses single backticks. Forms with no recorded English gloss are taught only as part of a listed question and reply pair.
export default moduleLessons('igbo-greetings', [
  {
    id: 'igbo-how-are-you', sourceRefs: ['harvard-elias-igbo-greetings', 'harvard-elias-igbo-introductions'], title: 'Kedụ? and its reply', duration: 7, practice: 'greet-and-reply',
    explanation: 'The question `Kedụ?` asks “How are you?”. The reply that goes with it is `Ọ dị mma`. Learn them as a pair: hear the question, give the reply.\n\nThere is a longer way to ask the same thing, `Kedụ ka i mere?`. Learn it as a question you will recognise. Use `Ọ dị mma` as the reply to the short `Kedụ?`.\n\nWatch out: `Kedụ` also opens other questions you will meet soon, such as `Kedụ aha gi?` (a question about your name) and `Kedụ ọrụ ị na-arụ?` (a question about your work). The first word alone does not tell you which question you are hearing, so learn each question as a whole phrase and let the rest of it decide the reply.\n\nPractice: cover the reply, read `Kedụ?`, say the reply aloud, then check your spelling, dots included. Record yourself if you like and listen for whether you said the whole reply without stopping.',
    example: '`Kedụ?` — How are you?\n`Ọ dị mma` — the reply that goes with `Kedụ?`\n`Kedụ ka i mere?` — a longer way to ask “How are you?”\n\nSame first word, different questions: `Kedụ aha gi?` (name) · `Kedụ ọrụ ị na-arụ?` (work)\n\nDrill: read the question, say the reply, then check the dots.',
    question: 'Which reply goes with `Kedụ?`',
    options: ['`Aha m bụ Ada`', '`Ọ dị mma`', '`M bụ nwa akwụkwọ`', '`Mba, m bi na Chikago`'], correctAnswer: 1,
    answerExplanation: '`Ọ dị mma` is the reply that goes with `Kedụ?`. `Aha m bụ Ada` answers a name question, `M bụ nwa akwụkwọ` answers a work question, and `Mba, m bi na Chikago` answers a question about where someone lives.',
    hint: 'Pick the reply that goes with the single-word greeting question.',
  },
  {
    id: 'igbo-plural-and-address-forms', sourceRefs: ['harvard-elias-igbo-greetings', 'unn-igbo-course'], title: 'Kedunu?, thanks and sympathy', duration: 8, practice: 'match-question-reply',
    explanation: 'There is a second greeting question and reply pair: `Kedunu?` and `Anyi dị mma`. Learn it next to the first pair and keep the two apart: `Kedụ?` goes with `Ọ dị mma`, and `Kedunu?` goes with `Anyi dị mma`. Copy each exactly, including the dot in `dị` and the absence of one in `Anyi`.\n\nTwo courtesy phrases round out the greetings. `Daalụ` means “Thank you”. `Ndo!` means “Sorry” or “Accept my sympathy”. Learn each as a whole phrase.\n\nPractice: say `Kedunu?`, recall its reply, then do the same for `Kedụ?`. Finish by saying `Daalụ` and `Ndo!` and giving their meanings.',
    example: '`Kedụ?` — `Ọ dị mma`\n`Kedunu?` — `Anyi dị mma`\n`Daalụ` — Thank you\n`Ndo!` — Sorry / accept my sympathy\n\nDrill: say `Kedunu?`, then recall its reply; say `Daalụ`, then `Ndo!`, and give both meanings.',
    question: 'Which reply goes with `Kedunu?`',
    options: ['`Ọ dị mma`', '`Daalụ`', '`Anyi dị mma`', '`Ndo!`'], correctAnswer: 2,
    answerExplanation: '`Anyi dị mma` is the reply that goes with `Kedunu?`. `Ọ dị mma` goes with `Kedụ?`, `Daalụ` means “Thank you”, and `Ndo!` means “Sorry / accept my sympathy”.',
    hint: 'The reply begins with the word Anyi.',
  },
  {
    id: 'igbo-greetings-checkpoint', sourceRefs: ['harvard-elias-igbo-greetings', 'unn-igbo-course'], title: 'Checkpoint: greetings and replies', kind: 'checkpoint', duration: 8, practice: 'match-the-cards',
    explanation: 'Retrieve the greetings as cards. Match each question to its reply, then give the meaning of the two courtesy phrases.\n\nSelf-check. You are ready to continue if you can: (1) match `Kedụ?` and `Kedunu?` to their replies without looking; (2) say that `Kedụ ka i mere?` is another way to ask “How are you?”; (3) give the meanings of `Daalụ` and `Ndo!`; (4) copy `Ọ dị mma` and `Anyi dị mma` with the dots in the right places.\n\nThese cards are for recall, not a script. What people say after a greeting, and how a longer greeting runs, are things to ask a speaker. Say the cards aloud once and record them if you wish, then compare only what you remembered.',
    example: 'Question → reply\n`Kedụ?` → `Ọ dị mma`\n`Kedunu?` → `Anyi dị mma`\n\nAlso: `Kedụ ka i mere?` — another way to ask “How are you?”\n`Daalụ` — Thank you · `Ndo!` — Sorry / accept my sympathy',
    question: 'Which pairing gives each question its own reply?',
    options: ['`Kedụ?` with `Ọ dị mma`, and `Kedunu?` with `Anyi dị mma`', '`Kedụ?` with `Daalụ`, and `Kedunu?` with `Ndo!`', '`Kedụ?` with `Anyi dị mma`, and `Kedunu?` with `Ọ dị mma`', '`Kedụ ka i mere?` with `Anyi dị mma`, and `Kedunu?` with `Daalụ`'], correctAnswer: 0,
    answerExplanation: '`Kedụ?` with `Ọ dị mma`, and `Kedunu?` with `Anyi dị mma`, gives each question its own reply. The other choices swap the replies or answer a greeting with a thank-you or sympathy phrase.',
    hint: 'Each question has exactly one reply; the swapped version is a trap.',
  },
])
