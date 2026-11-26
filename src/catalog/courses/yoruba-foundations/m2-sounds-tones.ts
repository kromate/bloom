import { moduleLessons } from '../../author.js'

const sourceRefs = ['language-profiles-yoruba']

// Authoring notes: contrasts are read off whole written phrases and the word breaks the source displays; no syllable splits, fragments or chunk counts are taught or quizzed.
export default moduleLessons('yoruba-sounds-tones', [
  {
    id: 'yoruba-listen-chunk-compare', sourceRefs, title: 'Listening loop: play, say, write, compare', duration: 9, practice: 'listen-and-compare',
    explanation: 'Module target: use a phrase’s recording as a repeatable loop, then tell look-alike phrases apart by what you read and hear.\n\nThe five-step loop works for any of the 15 taught entries.\n1) Read the phrase and its meaning. Check the dots and accents.\n2) Play the recording two or three times with the text in view, following the written form with your finger as the voice goes along.\n3) Say it after the recording, twice, matching the speed and rhythm of the voice as closely as you can.\n4) Cover the text, play it once more, and write the phrase from memory.\n5) Uncover and compare mark by mark. Then write one thing you noticed about the sound, in your own words.\n\nRun the loop today on `báwó ni`, `Mó dúpẹ́` and `Ó dábọ̀`. If your copy lost a mark, re-copy it and repeat step 4. If something about the sound puzzles you, put it on a list of questions for a teacher or speaker.\n\nKeep the log short: one line per phrase is enough.',
    example: 'Loop card: `báwó ni` (how are you?)\nPlayed ×3 · said ×2 · wrote from memory: exact / lost a mark\nI noticed about the sound: ___ (your own words)\nQuestion for a teacher or speaker: ___\nNext time: repeat steps 3 and 4 with the text covered the whole time.',
    question: 'You have played the recording for `Ó dábọ̀` three times with the text in view. What comes next in the loop?',
    options: ['Move to the next phrase, because three plays is enough', 'Say it aloud after the recording, then cover the text and write it from memory', 'Edit the written form so that it matches what you think you heard', 'Compare your spoken attempt with the English meaning'], correctAnswer: 1,
    answerExplanation: 'After listening, the loop has you say `Ó dábọ̀` after the voice, then cover the text, write it from memory and check each mark. The written form stays as displayed; what you notice about the sound goes in your log, not into the spelling.',
    hint: 'Listen, then say, then cover and write.',
  },
  {
    id: 'yoruba-near-neighbours', sourceRefs, title: 'Near neighbours: phrases that differ in small ways', duration: 9, practice: 'contrast-pairs',
    explanation: 'Several of the 15 taught entries look alike. Sort the look-alikes by where they differ, then learn each one as a whole phrase with its meaning.\n\nFirst word only: `Mó dúpẹ́` (I thank you) and `A dúpẹ́` (we thank you).\n\nSecond word: `Ó dábọ̀` (goodbye) and `Ó dàárọ̀` (till tomorrow (good night)). They begin with the same first word, so compare the second words’ letters and accents.\n\nTime-of-day set: compare the complete entries `Ẹ káàrọ́ọ̀ (ẹ kú àárọ̀)` (good morning), `Ẹ káàsán (ẹ kú ọ̀sán)` (good afternoon) and `Ẹ káàlẹ́ (ẹ kú alẹ́)` (good evening). Keep each main form and parenthesised alternative together.\n\nEnd of the word: the answers `Bẹ́ẹ̀ni` (yes) and `Bẹ́ẹ̀kọ́` (no) start alike and part at the end, so wait for the end of the word before you decide.\n\nStrategy: when two phrases share a start, compare the written endings first, then play both recordings back to back and listen for where they part. Say each pair aloud and write both from memory.',
    example: 'Contrast sheet\n`Mó dúpẹ́` / `A dúpẹ́` → first word\n`Ó dábọ̀` / `Ó dàárọ̀` → second word\n`Ẹ káàrọ́ọ̀ (ẹ kú àárọ̀)` / `Ẹ káàsán (ẹ kú ọ̀sán)` / `Ẹ káàlẹ́ (ẹ kú alẹ́)` → last word\n`Bẹ́ẹ̀ni` / `Bẹ́ẹ̀kọ́` → end of the word\nListening task: play one pair back to back, say which part you hear changing, then check your answer against the written difference.',
    question: 'Which pair of phrases differs only in the first word?',
    options: ['`Bẹ́ẹ̀ni` and `Bẹ́ẹ̀kọ́`', '`Ó dábọ̀` and `Ó dàárọ̀`', '`Mó dúpẹ́` and `A dúpẹ́`', '`Kílorúkọ̀ o rẹ` and `báwó ni`'], correctAnswer: 2,
    answerExplanation: '`Mó dúpẹ́` (I thank you) and `A dúpẹ́` (we thank you) share their second word and differ only in the first. The yes and no answers are one word each and part at the end, `Ó dábọ̀` and `Ó dàárọ̀` share their first word instead, and the last pair differs throughout.',
    hint: 'Find the pair where everything after the first word is the same.',
  },
  {
    id: 'yoruba-sounds-checkpoint', sourceRefs, title: 'Checkpoint: hear it and tell it apart', kind: 'checkpoint', duration: 8, practice: 'mixed-recall',
    explanation: 'Self-check before module 3. For each pair or set below, do three things from memory: say what each phrase means, say where the phrases differ, and then play the recordings back to back and say each phrase after the voice.\n\n`Mó dúpẹ́` / `A dúpẹ́`\n`Ó dábọ̀` / `Ó dàárọ̀`\n`Bẹ́ẹ̀ni` / `Bẹ́ẹ̀kọ́`\n`Ẹ káàrọ́ọ̀ (ẹ kú àárọ̀)` / `Ẹ káàsán (ẹ kú ọ̀sán)` / `Ẹ káàlẹ́ (ẹ kú alẹ́)`\n\nFinish by writing one phrase from each line from memory and checking every dot and accent.\n\nIf you cannot say where a pair differs or what each phrase means, repeat the back-to-back listening for that pair only.',
    example: 'Pair sheet (cover the right-hand side first)\n`Mó dúpẹ́` / `A dúpẹ́` → differ in the first word · I thank you / we thank you\n`Ó dábọ̀` / `Ó dàárọ̀` → differ in the second word · goodbye / till tomorrow (good night)\n`Bẹ́ẹ̀ni` / `Bẹ́ẹ̀kọ́` → part at the end of the word · yes / no\n`Ẹ káàrọ́ọ̀ (ẹ kú àárọ̀)` / `Ẹ káàsán (ẹ kú ọ̀sán)` / `Ẹ káàlẹ́ (ẹ kú alẹ́)` → differ in the last word · good morning / good afternoon / good evening',
    question: 'You keep mixing up `Bẹ́ẹ̀ni` and `Bẹ́ẹ̀kọ́` in a listening round. Which drill targets the problem?',
    options: ['Play both back to back, listen for where they part, then say and write each', 'Memorise the English meanings only and skip the recordings', 'Treat them as one phrase, because they start alike', 'Practise only the greetings, which are easier to tell apart'], correctAnswer: 0,
    answerExplanation: '`Bẹ́ẹ̀ni` (yes) and `Bẹ́ẹ̀kọ́` (no) start alike and part at the end, so hearing them back to back and then saying and writing each with its meaning targets exactly that. Meanings alone give the ear nothing to compare, and merging or skipping the pair leaves the confusion in place.',
    hint: 'The two answers part at the end of the word.',
  },
])
