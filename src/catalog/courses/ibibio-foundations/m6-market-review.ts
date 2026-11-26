import { moduleLessons } from '../../author.js'

const DICT = 'uyo-bielefeld-ibibio-dictionary'
const LMU = 'lmu-ibibio-tone-demo'
const UCLA = 'ucla-ibibio-archive'

// Authoring notes: prose uses ’ for apostrophes; headwords are quoted exactly as printed. No market exchange, price phrase or sentence is taught. The UCLA page is a link-only continuation and no row count or word from it appears.
export default moduleLessons('ibibio-market-review', [
  {
    id: 'ibibio-market-words-and-dep', sourceRefs: [DICT, LMU], title: 'Market words and a tone-dependent pair: udua, dep, nyam', duration: 9, practice: 'compare-and-decide',
    explanation: 'Three market words, plus one pair to separate.\n\n`udua` means market, and the same entry also lists price, value or purchase; its code is `HF`. `dep` means buy, code `H`. `nyam` means sell, code `L`.\n\nNow the tone-dependent pair. The spelling `dep` belongs to two words. With the code `H` it means buy. With the code `L` it is listed as fall in drops or rain. So the letters alone do not identify the word, and the code decides. It is the same situation you met with `eka`, which means mother at `LL` and palm or sole at `HF`. On the page you can tell each pair apart by reading the code.\n\nTo start hearing a high-versus-low contrast, play `highhigh.wav` and `lowhigh.wav` from the LMU tone demo and listen for where the pitch differs. Those recordings show the contrast in other Ibibio words, not in `dep`.\n\nPractice: write `dep` twice, with its two codes and two meanings, then cover them and recall which meaning goes with which code. Do the same for `eka`.',
    example: '`udua` · market; price/value/purchase · `HF`\n`dep` · buy · `H`\n`dep` · fall in drops/rain · `L` (same spelling, different word)\n`nyam` · sell · `L`\n`eka` · mother `LL` / palm or sole `HF` (the other spelling with two words)',
    question: 'Which meaning goes with `dep` when its code is `L`?',
    options: ['Buy', 'Sell', 'Fall in drops or rain', 'Market'], correctAnswer: 2,
    answerExplanation: '`dep` with `L` is listed as “fall in drops or rain”. `dep` with `H` means “buy”, `nyam` is the word for “sell”, and `udua` means “market”.',
    hint: 'Buy goes with `H`; this is the other `dep`.',
  },
  {
    id: 'ibibio-word-map-project', sourceRefs: [DICT, LMU], title: 'Project: build your own word map', kind: 'project', duration: 10, practice: 'build-and-check',
    explanation: 'Build a one-page word map of everything you have learned: 26 spellings, 28 words in all, because `eka` and `dep` each stand for two words. Make it by hand, in a notebook or a document, so the memory work is yours.\n\nSet five areas: numbers (8 words), people (4), place, time and food (7), actions (5), and market words (2 more, `dep` and `nyam`, since `udua` already sits under place). Add the second words for `eka` and `dep` to their cards. For every word write three things: the spelling exactly as given, the English meaning in your own words, and the tone code exactly as given. Do not add respellings, tone marks of your own or example sentences. If you want a pronunciation note, write only what you heard on an LMU file or from a teacher.\n\nThen add a look-alike row and write why each pair is easy to confuse: `da` and `daa`, `adeen` and `adeesi`, `udua` and `usen`, and the repeated spellings `eka` and `dep`.\n\nListening step. Choose one LMU pair, such as `highhigh.wav` and `lowhigh.wav`. Record yourself copying each file once, play your recording beside the original, and write one note on what differs. Keep this as your own listening log.\n\nCheck your map by covering the meanings and recalling them from the spellings, then covering the spellings and writing them from the meanings. Redo any card you miss.',
    example: 'Card: spelling · my meaning · tone code\nLook-alike row: `da`/`daa` · `adeen`/`adeesi` · `udua`/`usen` · `eka` (two words) · `dep` (two words)\nListening log: file name · what I heard · what my recording did differently',
    question: 'Which set of words belongs together under “place, time and food” on your map?',
    options: ['`abio`, `kop`, `afere`', '`ita`, `usen`, `afere`', '`abio`, `usen`, `afere`', '`abio`, `usen`, `dep`'], correctAnswer: 2,
    answerExplanation: '`abio` (town or village), `usen` (day) and `afere` (stew or soup) all belong under place, time and food. `kop` is an action word, `ita` is a number, and `dep` is a market word.',
    hint: 'One word each for place, time and food, and no numbers, actions or market words.',
  },
  {
    id: 'ibibio-final-retrieval-and-continuation', sourceRefs: [DICT, LMU, UCLA], title: 'Final retrieval and where to continue', kind: 'checkpoint', duration: 8, practice: 'review-and-plan',
    explanation: 'Retrieve across the whole course. Pick one word from each area and recall its meaning and tone code. Then name the three kinds of look-alike: the same spelling for two words (`eka`, `dep`), near spellings (`da`/`daa`, `adeen`/`adeesi`), and shared codes (`udua`/`usen`).\n\nWhat you can do now: recognise 26 Ibibio spellings and 28 words, read their `H`, `L` and `F` codes, and listen for high, low and falling pitch with the LMU recordings. This was a course in sounds and single words. It did not teach greetings, sentences or conversation, and it does not check your pronunciation.\n\nWhere to continue. Go back to the Uyo–Bielefeld dictionary for more words; some special characters are garbled in its machine-readable text, so check the printed page. Keep using the LMU demo to train your ear on high, low and falling patterns. The UCLA Ibibio archive page is linked as a further listening and word-list page, so open it and see what it offers. For phrases and real conversation, work with a teacher or a speaker and check each phrase with them before you use it.',
    example: 'Recognise: 26 spellings · 28 words · meaning · tone code\nSort: numbers · people · place/time/food · actions · market\nLook-alikes: `eka` ×2 · `dep` ×2 · `da`/`daa` · `adeen`/`adeesi` · `udua`/`usen`\nContinue: dictionary · LMU audio · UCLA page · a teacher or speaker',
    question: 'Which line gives the right meaning for every word?',
    options: ['`nyam` — buy; `daa` — sleep; `ition` — five', '`nyam` — sell; `daa` — stand; `ition` — five', '`nyam` — sell; `daa` — sleep; `ition` — six', '`nyam` — sell; `daa` — sleep; `ition` — five'], correctAnswer: 3,
    answerExplanation: '`nyam` means “sell”, `daa` means “sleep” and `ition` means “five”. The other lines give `nyam` as “buy”, `daa` as “stand” (that is `da`), or `ition` as “six” (that is `itiokeet`).',
    hint: 'Check each of the three words in a line before you choose.',
  },
])
