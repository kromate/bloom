import { moduleLessons } from '../../author.js'

const DICT = 'uyo-bielefeld-ibibio-dictionary'

// Authoring notes: prose uses ’ for apostrophes; headwords are quoted exactly as printed, including the bracketed second form in the night entry; no sentence, time expression or food frame is taught.
export default moduleLessons('ibibio-place-time-food', [
  {
    id: 'ibibio-place-and-time-words', sourceRefs: [DICT], title: 'Place and time words', duration: 9, practice: 'sort-and-recall',
    explanation: 'Five words, in two groups.\n\nPlace: `abio` means town or village, code `HHL`. `udua` means market, code `HF`; the same entry also lists price, value or purchase.\n\nTime: `usen` means day (the full 24 hours), code `HF`. `akon (ayio)` means night, code `LF LLL`. `ini` means time, code `LL`.\n\nThe night word is written with a second form in brackets and a two-part code, exactly as shown. Learn the whole printed unit, `akon (ayio)`, rather than splitting it.\n\nLook out for pairs that blur. `udua` and `usen` both have the code `HF` and both begin with `u`, so recall the meaning from the spelling. `ini` has `LL`, the same code as `keet` and `iba` from the numbers. Grouping helps memory: sort the five into place and time before you test yourself.\n\nPractice: cover the English and recall each meaning, then write each word from its meaning.',
    example: 'Place: `abio` town/village `HHL` · `udua` market `HF`\nTime: `usen` day (24 hours) `HF` · `akon (ayio)` night `LF LLL` · `ini` time `LL`\nBlur risk: `udua` and `usen` share `HF`',
    question: 'Which word is listed with the meaning “day”?',
    options: ['`abio`', '`ini`', '`udua`', '`usen`'], correctAnswer: 3,
    answerExplanation: '`usen` means “day”. `ini` is “time”, `abio` is “town or village”, and `udua` is “market”. `udua` shares the code `HF` with `usen`, so the meaning has to be recalled from the spelling.',
    hint: 'Two words share the code `HF`; one of them is the day word.',
  },
  {
    id: 'ibibio-food-words', sourceRefs: [DICT], title: 'Food words: adeesi and afere', duration: 6, practice: 'spot-the-printed-form',
    explanation: '`adeesi` means rice, code `LHLL`. `afere` means stew or soup, code `HHH`.\n\nTwo points help you keep these straight. `adeesi` begins the same way as `adeen`, the word for man or male, so the ending decides it: `adeesi` is food and `adeen` is a person. And `afere` is the only word in this course whose code is three `H` labels in a row, which gives you a code to anchor it.\n\nPractice: write `adeesi` and `adeen` side by side with their meanings, then do the same for `afere`.',
    example: '`adeesi` · rice · `LHLL`\n`afere` · stew/soup · `HHH`\nLook-alike pair: `adeesi` (rice) vs `adeen` (man/male)',
    question: '`adeesi` and `adeen` begin the same way. Which one means “rice”?',
    options: ['`adeen`', '`afere`', '`adeesi`', 'Both of them'], correctAnswer: 2,
    answerExplanation: '`adeesi` means “rice” (`LHLL`). `adeen` means “man” or “male” (`HHL`), and `afere` means “stew or soup”. The endings and the codes separate the look-alike pair.',
    hint: 'Compare the ends of the two similar spellings.',
  },
  {
    id: 'ibibio-place-time-food-checkpoint', sourceRefs: [DICT], title: 'Checkpoint: place, time and food', kind: 'checkpoint', duration: 6, practice: 'mixed-recall',
    explanation: 'Retrieve the seven words from memory: `abio`, `udua`, `usen`, `akon (ayio)`, `ini`, `adeesi` and `afere`.\n\nSelf-check. (1) Cover the English and recall each meaning from the spelling. (2) Cover the spellings and write each word from its meaning. (3) Say which two words share `HF`, and which word has a bracketed second form. (4) Say which food word looks like a person word, and how the endings differ. Redo any card you cannot recall in a few seconds.',
    example: '`abio` · town/village · `HHL`\n`udua` · market · `HF`\n`usen` · day (24 hours) · `HF`\n`akon (ayio)` · night · `LF LLL`\n`ini` · time · `LL`\n`adeesi` · rice · `LHLL`\n`afere` · stew/soup · `HHH`',
    question: 'Which line gives the right meaning for every word?',
    options: ['`usen` — night; `akon (ayio)` — day; `adeesi` — rice', '`abio` — town/village; `ini` — time; `afere` — stew/soup', '`udua` — town/village; `ini` — time; `adeesi` — rice', '`abio` — town/village; `usen` — day; `afere` — rice'], correctAnswer: 1,
    answerExplanation: '`abio` means “town or village”, `ini` means “time” and `afere` means “stew or soup”. In the other lines `usen` and `akon (ayio)` are swapped, `udua` is given as “town or village” though it means “market”, and `afere` is given as “rice”.',
    hint: 'Every wrong line swaps one meaning with another word’s meaning.',
  },
])
