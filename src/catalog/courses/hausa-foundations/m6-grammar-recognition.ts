import { moduleLessons } from '../../author.js'

const sourceRefs = ['peace-corps-niger-hausa', 'peace-corps-niger-hausa-audio']

// Authoring notes: prose uses ’ for apostrophes; Hausa forms are quoted exactly as printed in the Peace Corps/Niger source; frame-built forms are labelled; inline code uses single backticks.
export default moduleLessons('hausa-grammar-recognition', [
  {
    id: 'hausa-identity-and-negation', sourceRefs, title: 'Identity sentences: ne, ce and ba … ba', duration: 9, practice: 'choose-the-frame',
    explanation: 'Identity and classification sentences use a linking word, `ne` or `ce`. `ce` goes with feminine nouns, while `ne` goes with masculine and plural nouns. You have seen `ce` in `Yau litinin ce.` (Today is Monday). You have also seen `ne` in the whole price question `Nawa ne?` (How much is it?).\n\nTwo negative orders are `Su ba Amerikawa ba ne.` and `Su ba Amerikawa ne ba.` Both mean “They are not Americans.” The two `ba` words frame the part being denied, while `ne` remains the linker. Practise recognising both forms before trying to build a new one.\n\nOther negative sentences have different shapes: `Ban gane ba.` (I do not understand), `Ban sani ba.` (I do not know) and `A’a. Ba ni son kafe.` (No, I do not like coffee). Learn each complete shape rather than assuming one rule fits every negative.',
    example: '`Yau litinin ce.` — Today is Monday. (`ce`)\n`Nawa ne?` — How much is it? (a whole phrase containing `ne`)\n`Su ba Amerikawa ba ne.` — They are not Americans.\n`Su ba Amerikawa ne ba.` — They are not Americans (the other order).\nOther negatives: `Ban gane ba.` · `Ban sani ba.` · `Ba ni son kafe.`',
    question: 'Which pair means “They are not Americans”?',
    options: ['`Su ba Amerikawa ba ne.` / `Su ba Amerikawa ne ba.`', '`Yau litinin ce.` / `Nawa ne?`', '`Ban gane ba.` / `Ban sani ba.`', '`Ina gida.` / `Suna kasuwa.`'], correctAnswer: 0,
    answerExplanation: 'Both `Su ba Amerikawa ba ne.` and `Su ba Amerikawa ne ba.` mean “They are not Americans.” The other pairs are positive linkers, repair negatives, or location sentences.',
    hint: 'Look for the pair with `Amerikawa` and two instances of `ba`.',
  },
  {
    id: 'hausa-future-past-recognition', sourceRefs, title: 'Recognising future and completed forms', duration: 9, practice: 'recognise-the-tense',
    explanation: 'This lesson trains recognition. In the future frame, `za` comes before the pronoun. `Ina za ka?` (Where are you going?) contains `za ka`, which matches that pattern. A future negative uses `ba … ba`; listen to lesson audio 22 for the complete forms before building your own.\n\nCompleted actions use the pronoun forms `na`, `mun`, `kin`, `kun`, `ka`, `ta`, `sun` and `ya`. These short forms can look like pieces of other phrases. For example, `Na gode!` begins with the same letters, but the thank-you phrase does not by itself show completed tense.\n\nListen to lesson audios 22, 23 and 24. Write the first word of each sentence and sort it: starts with `za`, starts with a listed completed pronoun, or starts with something else.',
    example: 'Future frame: `za` + pronoun → `Ina za ka?` (the `za ka` part matches)\nCompleted pronoun forms to recognise: `na` · `mun` · `kin` · `kun` · `ka` · `ta` · `sun` · `ya`\nCaution: identical-looking letters do not prove the same grammar in every phrase.\n\nSorting task: use lesson audios 22–24 and sort the sentence openings.',
    question: 'In `Ina za ka?`, which part matches the future frame with `za` before the pronoun?',
    options: ['`ina`, placed at the start', '`za`, placed before the pronoun `ka`', '`na`, the completed pronoun', '`ba … ba`, the future negative'], correctAnswer: 1,
    answerExplanation: 'The future frame puts `za` before the pronoun, so `za ka` matches it. `ba … ba` belongs to the future negative, and `na` belongs to the completed pronoun set.',
    hint: 'Find the small word that comes right before the pronoun.',
  },
  {
    id: 'hausa-grammar-checkpoint', sourceRefs, title: 'Checkpoint: ne/ce, negation, -na and tense', kind: 'checkpoint', duration: 9, practice: 'mixed-recall',
    explanation: 'Retrieve the grammar shapes you can recognise: the linkers `ne` and `ce`, the two orders for `ba … ba`, the -na forms and the `za` future. Recognition is the goal here; practise free composition later with a broader reference and feedback.\n\nYou are ready to continue if you can: (1) say which linker goes with which kind of noun; (2) point to both `ba` words in a negative identity sentence; (3) give two uses of the -na forms; (4) spot `za` before a pronoun and name three completed pronoun forms. Reread the earlier lesson for any point you cannot say aloud.',
    example: '`Yau litinin ce.` · `Nawa ne?` (linkers)\n`Su ba Amerikawa ba ne.` · `Su ba Amerikawa ne ba.` (negative orders)\n`Ina gida.` · `Suna kasuwa.` · `Tana da kudi.` (-na forms)\n`Ina za ka?` (`za` before `ka`)\nCompleted forms to recognise: `na` · `mun` · `kin` · `kun` · `ka` · `ta` · `sun` · `ya`',
    question: 'Which summary correctly matches each grammar shape to its job?',
    options: ['`ne` goes with feminine nouns, `ba … ba` ends every sentence, and `za` follows the verb', '`ce` marks the past, `za` marks a question, and `ba … ba` marks a plural', '`ce` goes with feminine nouns, `ba … ba` surrounds the negated material in a negated ne/ce sentence, and `za` comes before the pronoun in the future', 'All three work the same way in every sentence, so one rule is enough'], correctAnswer: 2,
    answerExplanation: '`ce` goes with feminine nouns, `ba … ba` surrounds the negated material in identity sentences, and `za` comes before the pronoun in the future. The other choices swap those roles or claim one rule covers everything.',
    hint: 'Match each small word to the job the lessons gave it.',
  },
])
