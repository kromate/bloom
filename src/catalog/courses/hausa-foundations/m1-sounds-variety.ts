import { moduleLessons } from '../../author.js'

const sourceRefs = ['peace-corps-niger-hausa', 'peace-corps-niger-hausa-audio']

// Authoring notes: prose uses ’ for apostrophes; Hausa forms are quoted exactly as printed in the Peace Corps/Niger source (apostrophe-like marks kept); inline code uses single backticks.
export default moduleLessons('hausa-sounds-variety', [
  {
    id: 'hausa-variety-and-limits', sourceRefs, title: 'Which Hausa this course teaches', duration: 7, practice: 'read-then-answer',
    explanation: 'The Hausa in this course is Niger Hausa. The phrases, grammar frames and audio come from a Peace Corps packet written for Niger, and it flags regional differences in pronunciation, around Zinder and farther west. So you will meet Niger forms.\n\nIf you later speak with Hausa speakers from other places, expect some differences in how they say things and in some words. That is normal for a language with regional variation. Treat these lessons as a first map, and check any form with the person you are speaking to.\n\nHow to use the course. Each lesson gives you phrases with their meanings. Say them aloud, and use the linked audio, 24 tracks in all, to hear how they sound. The written spelling helps you recognise a phrase, but it cannot tell you the sound, so listen, repeat, and ask a teacher or speaker when you are unsure.',
    example: 'Niger Hausa → the forms in this course\nOther regions → some words and sounds may differ; ask the speaker\nHabit: listen first, repeat, then check with a teacher or speaker\nYour first task: open the audio directory and find the pronunciation track.',
    question: 'A Hausa speaker from another region says a phrase a little differently from the Niger audio. What is the sensible conclusion?',
    options: ['Regional variation is normal; keep the course form and ask the speaker how they say it', 'The audio must be a mistake', 'The speaker must be wrong', 'Hausa has no regional variation, so you misheard'], correctAnswer: 0,
    answerExplanation: 'Hausa varies by region, and this course teaches Niger forms. A difference is a reason to ask the speaker how they say it, not evidence that either version is a mistake.',
    hint: 'Neither version is wrong; think about what regional variation means.',
  },
  {
    id: 'hausa-vowels-special-sounds', sourceRefs, title: 'Vowels and the special-sound spellings', duration: 8, practice: 'spot-the-printed-form',
    explanation: 'Hausa has five vowels. Spend your first listening on them: play the pronunciation track and repeat each one.\n\nHausa also has special consonants. This course writes them with apostrophe-like marks: `b’`, `d’`, `k’` and `’y`, and it lists `ts` alongside them. Other Hausa materials may write these sounds with hooked letters instead, so you may see a different spelling elsewhere. Here, copy the spelling as shown.\n\nA written spelling is not a pronunciation guide in the way an English respelling is. Listening and imitation are necessary. Use the page to recognise a word, and use the audio or a teacher for how it sounds. In later lessons you will meet phrases that contain these sounds; listen for them rather than guessing from the spelling.',
    example: 'Special sounds as written here\n`b’` → special consonant; listen to the pronunciation track\n`d’` → special consonant; listen\n`k’` → special consonant; listen\n`ts` → listed with the special sounds; listen\n`’y` → special consonant; listen\nThen say each aloud after the track and ask a teacher or speaker to confirm.',
    question: 'You see `k’` in this course. What is the best way to treat it?',
    options: ['As a spelling that shows exactly how to pronounce the sound, so no listening is needed', 'As an English apostrophe that can be ignored', 'As a special consonant to copy exactly and learn by listening to the audio or a speaker', 'As a silent letter'], correctAnswer: 2,
    answerExplanation: '`k’` is written for a special consonant. Copy it as shown, and learn the sound from the audio or a speaker. It is not an ignorable apostrophe, a silent letter, or a complete guide to pronunciation.',
    hint: 'The mark is part of the spelling, but the sound comes from listening.',
  },
  {
    id: 'hausa-regional-variation', sourceRefs, title: 'Listening and comparing', duration: 8, practice: 'compare-and-decide',
    explanation: 'Regional variation shows up first in pronunciation, so build a listening habit from the first week. Open the pronunciation track and play a few seconds at a time. Say the sounds back and, if you wish, record yourself.\n\nThen compare only what you can honestly judge: did you keep the same number of syllables, a similar rhythm and the same vowels? Leave the finer sounds, such as the special consonants, to a teacher or to a speaker of the variety you want to learn.\n\nIf you notice that a speaker you know says something differently from the track, that is useful information. Note the word, ask where they are from, and decide which form you want to use with them.',
    example: 'Listening loop\n1. Play a few seconds of a track.\n2. Say it back; record if you like.\n3. Compare syllables, rhythm and vowels.\n4. Write down one sound to ask a teacher about.\nIf a speaker says a word differently: note the word, ask where they are from, then choose.',
    question: 'You compare your recording with a track. Which comparison can you judge reliably yourself?',
    options: ['Whether your special consonants are exactly right', 'Whether you kept the same number of syllables, rhythm and vowels', 'Whether a Hausa speaker would take you for a native speaker', 'Which region your accent matches'], correctAnswer: 1,
    answerExplanation: 'You can listen for syllable count, rhythm and vowels yourself. The fine detail of special consonants, how natural you sound and which region your accent matches are judgements for a teacher or speaker.',
    hint: 'Pick the broad features you can hear without expert help.',
  },
  {
    id: 'hausa-sounds-checkpoint', sourceRefs, title: 'Checkpoint: variety, spelling and listening', kind: 'checkpoint', duration: 7, practice: 'mixed-recall',
    explanation: 'Retrieve what this module set up: the Hausa in this course is Niger Hausa; special sounds are written with apostrophe-like marks; and written spelling helps you recognise words but you learn the sound by listening.\n\nSelf-check. You are ready to continue if you can: (1) say which Hausa the course uses and what to do when a speaker says something differently; (2) name the five special-sound spellings; (3) name one real source of feedback you will use, such as a teacher, a tutor or a Hausa-speaking friend. Return to the earlier lessons for any point you could not say from memory.',
    example: 'Say it aloud, from memory\n1. “This course uses Niger Hausa.”\n2. “`k’` is written for a special consonant.”\n3. “Written spelling helps me recognise a word; I learn the sound by listening.”\n4. “If a speaker says it differently, I ask them.”',
    question: 'Which set contains only the five special-sound spellings used in this course?',
    options: ['`b’` · `d` · `k` · `s` · `y`', '`b` · `d’` · `k` · `ts` · `y`', '`b’` · `d’` · `k’` · `s` · `’y`', '`b’` · `d’` · `k’` · `ts` · `’y`'], correctAnswer: 3,
    answerExplanation: 'The five are `b’`, `d’`, `k’`, `ts` and `’y`. Keep every mark as shown, and use the pronunciation audio to hear how the sounds differ.',
    hint: 'Check both the apostrophe-like marks and the two-letter sound.',
  },
])
