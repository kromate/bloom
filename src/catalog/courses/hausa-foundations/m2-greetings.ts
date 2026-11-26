import { moduleLessons } from '../../author.js'

const sourceRefs = ['peace-corps-niger-hausa', 'peace-corps-niger-hausa-audio']

// Authoring notes: prose uses ’ for apostrophes; Hausa forms are quoted exactly as printed in the Peace Corps/Niger source; inline code uses single backticks.
export default moduleLessons('hausa-greetings', [
  {
    id: 'hausa-first-greeting', sourceRefs, title: 'Sannu, Ina kwana, Lahiya lau', duration: 8, practice: 'greet-and-reply',
    explanation: 'Several Hausa greetings are short questions about wellbeing. Start with `Sannu!` (hello / hi), `Ina kwana?` (good morning, or “did you sleep well?”) and `Lahiya lau.` (in health, health is good).\n\nTreat `Lahiya lau.` as the matching reply to the wellbeing questions in this drill and say it as a whole phrase. `lahiya` is the spelling used here; other Hausa materials may print it differently. Learn `Ina kwana?` as “good morning” here. Listen to the greeting-vocabulary and greetings tracks (2, 3 and 4), then repeat the three phrases at a steady pace.',
    example: '`Sannu!` — Hello / hi\n`Ina kwana?` — Good morning / did you sleep well?\n`Lahiya lau.` — In health / health is good\n\nShort drill: say `Sannu!` and `Ina kwana?`, then give the listed reply `Lahiya lau.`',
    question: 'Someone greets you with `Ina kwana?`. Which reply fits?',
    options: ['`Lahiya lau.`', '`Sai gobe.`', '`Ban gane ba.`', '`Mi sunanka?`'], correctAnswer: 0,
    answerExplanation: '`Lahiya lau.` (in health) is the reply that goes with the wellbeing question. `Sai gobe.` is a parting, `Ban gane ba.` means “I do not understand”, and `Mi sunanka?` asks a man his name.',
    hint: 'Choose the reply about health, not a parting or a question about names.',
  },
  {
    id: 'hausa-home-and-work-greetings', sourceRefs, title: 'Asking after home and work', duration: 8, practice: 'match-question-reply',
    explanation: 'Greetings also ask after the things around you. `Ina gida?` (how is the house or family?) goes with `Gida lahiya lau.` (the family is in health), and `Ina aiki?` (how is the work?) goes with `Aiki da godiya.` (grateful for the work, no problem). Learn these two pairs as they are; other topics and replies are not covered here.\n\nNote that `Ina gida?` here asks after the family. In lesson 19 you will meet `Ina gida.`, which means “I am at home.” Learn each whole phrase.\n\nAdd `Na gode!` (I am grateful, thanks) to your phrases too.',
    example: '`Ina gida?` — How is the house / family?\n`Gida lahiya lau.` — The family is in health.\n`Ina aiki?` — How is the work?\n`Aiki da godiya.` — Grateful for the work / no problem.\n`Na gode!` — I am grateful / thanks.',
    question: 'Which reply goes with `Ina aiki?`',
    options: ['`Gida lahiya lau.`', '`Aiki da godiya.`', '`Sai anjima.`', '`Daga ina kake?`'], correctAnswer: 1,
    answerExplanation: 'The question is about work (`aiki`), and `Aiki da godiya.` is the reply that goes with it. `Gida lahiya lau.` goes with the question about home. The other two are a parting and a question about where someone is from.',
    hint: 'Pick the reply about work.',
  },
  {
    id: 'hausa-leave-taking', sourceRefs, title: 'Saying goodbye', duration: 7, practice: 'choose-by-gloss',
    explanation: 'Leaving also has set phrases. Here are `Sai anjima.` (see you later), `Sai gobe.` (see you tomorrow) and `Mu kwana lahiya.` (good night, may we sleep in health). The first two share the opening word `Sai` followed by a time word. `Mu kwana lahiya.` shares the printed words `kwana` with `Ina kwana?` and `lahiya` with `Lahiya lau.`; this course does not explain how.\n\nChoose by meaning: `Sai anjima.` is “see you later”, `Sai gobe.` “see you tomorrow”, and `Mu kwana lahiya.` “good night”. Treat these three as a starter set, not the whole range of Hausa partings. Listen to the leave-taking track (5) to hear how they are said.',
    example: '`Sai anjima.` — See you later.\n`Sai gobe.` — See you tomorrow.\n`Mu kwana lahiya.` — Good night / may we sleep in health.\n\nMatch the gloss: “see you later” → first; “see you tomorrow” → second; “good night” → third.',
    question: 'It is the middle of the day and you will see a neighbour again tomorrow. Which parting means “see you tomorrow”?',
    options: ['`Sai anjima.`', '`Mu kwana lahiya.`', '`Sai gobe.`', '`Na gode!`'], correctAnswer: 2,
    answerExplanation: '`gobe` is tomorrow, so `Sai gobe.` fits. `Sai anjima.` is glossed “see you later”, `Mu kwana lahiya.` “good night”, and `Na gode!` is thanks.',
    hint: 'Look for the phrase that contains the word for tomorrow.',
  },
  {
    id: 'hausa-greetings-checkpoint', sourceRefs, title: 'Checkpoint: greeting cards', kind: 'checkpoint', duration: 8, practice: 'match-the-cards',
    explanation: 'Retrieve the greeting set as cards. Match each question to its listed reply, then pick a parting by its meaning. Use the greeting-dialogue track (6) or a teacher to hear how a longer visit continues after `Sannu!`.\n\nYou are ready to continue if you can: (1) say each phrase and its meaning without looking; (2) match each question to its listed reply; (3) choose the parting for “later”, “tomorrow” and “good night”. Say the cards aloud once, record them if you like, and listen back for steady pace.',
    example: 'Question cards → listed replies\n`Ina kwana?` → `Lahiya lau.`\n`Ina gida?` → `Gida lahiya lau.`\n`Ina aiki?` → `Aiki da godiya.`\nOpener: `Sannu!` — what is said back: listen / ask\nPartings: `Sai anjima.` (later) · `Sai gobe.` (tomorrow) · `Mu kwana lahiya.` (good night)',
    question: 'Which pairing matches each question with its reply?',
    options: ['`Ina kwana?` with `Aiki da godiya.`, and `Ina gida?` with `Sai gobe.`', '`Ina aiki?` with `Lahiya lau.`, and `Ina gida?` with `Aiki da godiya.`', '`Sannu!` with `Mu kwana lahiya.`, and `Ina kwana?` with `Sai anjima.`', '`Ina kwana?` with `Lahiya lau.`, and `Ina gida?` with `Gida lahiya lau.`'], correctAnswer: 3,
    answerExplanation: '`Ina kwana?` with `Lahiya lau.`, and `Ina gida?` with `Gida lahiya lau.`, are the two correct pairings. The other choices cross questions with replies for another topic, or with partings.',
    hint: 'Match each question with the reply about the same topic.',
  },
])
