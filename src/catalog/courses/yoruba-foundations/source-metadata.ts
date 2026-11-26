// Standalone provenance sidecar for the Yorùbá Foundations course. It is not imported by the course, loader or validator.
// Evidence base: the raw Language Profiles HTML-table extraction at /private/tmp/bloom-yoruba-primary-phrases.json, also recorded in docs/research/YORUBA-SOURCE-BANK.md. Learner-facing forms use source-cell characters normalized to NFC only.
// Authoring boundary: root/source research fetched the page; the course author did not play any recording. Forms, glosses and WAV links below preserve the raw table cells; nothing here is a runtime, audio-playback or native-speaker verification.
// publicationReady is derived by derivePublicationReady(), never entered by hand.

const BANK_READ_ON = '2026-10-23'
const BANK_READ_NOTE = 'The primary Language Profiles HTML table was freshly retrieved by root/source research on 2026-10-23. The course author used that extraction; no recording playback or native-speaker review is claimed.'
const LP_URL = 'https://languageprofiles.ca/home/yoruba/'
const FSI_URL = 'https://fsi-languages.yojik.eu/languages/FSI/Yoruba/Basic/FSI%20-%20Yoruba%20Basic%20Course%20-%20Student%20Text.pdf'
const COERLL_URL = 'https://coerll.utexas.edu/yemi/'
const LP_NAME_RECORDING_URL = 'https://languageprofiles.ca/wp-content/uploads/2023/05/Yoruba_lg-name-recording.wav'

const deepFreeze = <T>(value: T): T => {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) { Object.freeze(value); Object.values(value).forEach(deepFreeze) }
  return value
}

const WAV = 'https://languageprofiles.ca/wp-content/uploads/2023/05/'
interface PhraseDetails { teachable?: boolean; note?: string }
interface Phrase { id: string; rawForm: string; form: string; gloss: string; wavUrl: string; audioState: string; teachable: boolean; note: string }
interface YorubaClaim { id: string; summary: string }
interface YorubaLessonParts { sources: string[]; lp?: string[]; fsi?: string[]; listening?: boolean; practisedByGlossOnly?: string[]; claims?: YorubaClaim[]; statedPairing?: typeof STATED_PAIRING; notes?: string }
interface YorubaPublicationRecord { sourceIds?: string[]; sourceTrace?: { state?: string }; unattestedAdjacencies?: unknown[]; nfcStable?: boolean }
const phrase = (id: string, rawForm: string, gloss: string, file: string, details: PhraseDetails = {}): Phrase => ({ id, rawForm, form: rawForm.normalize('NFC'), gloss, wavUrl: `${WAV}${file}`, audioState: 'linked-from-primary-table-not-played-by-author', teachable: details.teachable !== false, note: details.note || '' })

// Raw phrase-cell characters and gloss meaning from the live Language Profiles table. `form` is derived by NFC normalization only; spacing, case, accents and parentheses are otherwise unchanged.
const PHRASES = [
  phrase('LP-YOR-01', 'ẹ ǹlẹ́', 'hello', 'Hello_yoruba.wav'),
  phrase('LP-YOR-02', 'Ó dábọ̀', 'goodbye', 'good_bye_yoruba.wav'),
  phrase('LP-YOR-03', 'Ó dàárọ̀', 'till tomorrow (good night)', 'good_night__till_tomorrow_yoruba.wav'),
  phrase('LP-YOR-04', 'Mó dúpẹ́', 'I thank you', 'I_thank_you__I_am_grateful_yoruba.wav'),
  phrase('LP-YOR-05', 'A dúpẹ́', 'we thank you', 'We_thank_you__w_are_grateful_yoruba.wav'),
  phrase('LP-YOR-06', 'Bẹ́ẹ̀ni', 'yes', 'Yes_yoruba.wav'),
  phrase('LP-YOR-07', 'Bẹ́ẹ̀kọ́', 'no', 'no_yoruba.wav'),
  phrase('LP-YOR-08', 'Kílorúkọ̀ o rẹ', 'What’s your name?', 'what_is_your_name_yoruba.wav'),
  phrase('LP-YOR-09', 'Orúkọ̀ o mi ní Mọ́remí', 'My name is Mọ́remí', 'My_name_is_Moremi_yoruba.wav'),
  phrase('LP-YOR-10', 'báwó ni', 'How are you?', 'How_are_you_yoruba.wav'),
  phrase('LP-YOR-11', 'Dáadáa ni', 'it is good (common response to “How are you?”)', 'I_we_are_good_yoruba.wav'),
  phrase('LP-YOR-12', 'Ẹ káàbọ̀ (ẹ kú àbọ̀)', 'welcome', 'welcome_yoruba.wav'),
  phrase('LP-YOR-13', 'E kúulé (ẹ kú ilé)', 'hope you had a great time at home (only said by something arriving from home)', 'Had_a_great_time_at_home_yoruba.wav', { teachable: false, note: 'Excluded from teaching because the source’s English direction/subject note is ambiguous; no recipient direction is inferred.' }),
  phrase('LP-YOR-14', 'Ẹ káàrọ́ọ̀ (ẹ kú àárọ̀)', 'good morning', 'Good_morning_yoruba.wav'),
  phrase('LP-YOR-15', 'Ẹ káàsán (ẹ kú ọ̀sán)', 'good afternoon', 'Good_afternoon_yoruba.wav'),
  phrase('LP-YOR-16', 'Ẹ káàlẹ́ (ẹ kú alẹ́)', 'good evening (lit: good night)', 'Good_evening_yoruba.wav'),
]
const TAUGHT_IDS = PHRASES.filter(item => item.teachable).map(item => item.id)
const byId = (id: string): Phrase => { const found = PHRASES.find(item => item.id === id); if (!found) throw new Error(`Unknown Yorùbá phrase ${id}.`); return found }

// The catalog validator requires NFC. Every source-cell form is normalized with String.normalize('NFC') and receives no other editorial rewrite.
const BANK_NORMALIZATIONS = Object.fromEntries(PHRASES.filter(item => item.rawForm !== item.form).map(item => [item.id, 'Raw primary-table cell normalized to NFC only; characters, spacing, case and parentheses otherwise preserved.']))

// FSI page cues are scope guidance for original Bloom lessons only. No FSI string, dialogue, drill, prose or recording is used. Learner prose cites them only in lesson 1 (opening notice) and lesson 20 (continuation).
const FSI_CUES: Record<string, { pdfPages: string; printedPages?: string; summary: string }> = {
  'fsi-toc-tone-first': { pdfPages: '23–38', summary: 'Table of contents: tone drills first, then Units 1–20 with short dialogues, Units 21–49 with longer dialogues, then a phrase-book supplement.' },
  'fsi-greetings-time-of-day': { pdfPages: '122', printedPages: '84', summary: 'Time-of-day greetings and component words (scope cue only).' },
  'fsi-leave-taking': { pdfPages: '123', printedPages: '85', summary: 'Leave-taking and related short dialogue (scope cue only; no FSI form displayed).' },
  'fsi-identity-origin': { pdfPages: '223–225', printedPages: '185–187', summary: 'Arrival, origin, name and identity (forward pointer only).' },
  'fsi-student-identity-calling': { pdfPages: '226–228', printedPages: '188–190', summary: 'Student identity, calling and answering, object pronouns (forward pointer only).' },
  'fsi-repair-study': { pdfPages: '308–310', printedPages: '270–272', summary: 'Repeat and speak-slowly repair, language-study statements (forward pointer only).' },
  'fsi-classroom-numbers': { pdfPages: '311–314', printedPages: '273–276', summary: 'Duration and number vocabulary, classroom instructions (forward pointer only).' },
}

const LP = ['language-profiles-yoruba']
const LP_FSI = ['language-profiles-yoruba', 'fsi-yoruba-basic']
const LP_FSI_UT = ['language-profiles-yoruba', 'fsi-yoruba-basic', 'ut-yoruba-yemi']
const STATED_PAIRING = { question: 'LP-YOR-10', response: 'LP-YOR-11', basis: 'Language Profiles gloss: common response to “how are you?”' }

const claim = (id: string, summary: string): YorubaClaim => ({ id, summary })

const lesson = (lessonNumber: number, lessonId: string, moduleId: string, kind: string, parts: YorubaLessonParts) => {
  const lpPhraseIds = parts.lp || []
  return {
    assetId: `yoruba-foundations:${lessonId}`,
    lessonNumber,
    lessonId,
    moduleId,
    kind,
    sourceIds: parts.sources,
    lpPhraseIds,
    forms: lpPhraseIds.map(id => ({ id, form: byId(id).form, gloss: byId(id).gloss })),
    practisedByGlossOnly: parts.practisedByGlossOnly || [],
    fsiPageCues: (parts.fsi || []).map(key => ({ key, ...FSI_CUES[key] })),
    // link-led means the lesson sends the learner to the linked Language Profiles recordings (text covered or partner-chosen where noted); the author did not play them and Bloom neither hosts nor grades them.
    linkLedListening: Boolean(parts.listening),
    audioState: parts.listening ? 'link-led-not-played-by-author' : 'none',
    claims: parts.claims || [],
    // The only spoken pairing asserted anywhere in the course is LP-YOR-10 → LP-YOR-11, which the source states. Role-card and name-card order elsewhere is learner-designed role-play chosen by gloss.
    statedPairing: parts.statedPairing || null,
    unattestedAdjacencies: [],
    nfcStable: lpPhraseIds.every(id => byId(id).form === byId(id).form.normalize('NFC')),
    bankNormalizations: lpPhraseIds.filter(id => BANK_NORMALIZATIONS[id]).map(id => ({ id, change: BANK_NORMALIZATIONS[id] })),
    sourceTrace: { state: 'source-bank', url: LP_URL, bankReadOn: BANK_READ_ON },
    nativeReviewed: { state: 'not-reviewed', reviewerRole: null, variety: null, scope: [], reviewedOn: null },
    notes: parts.notes || '',
  }
}

const lessons = [
  lesson(1, 'yoruba-scope-and-sources', 'yoruba-source-writing', 'lesson', { sources: LP_FSI, fsi: ['fsi-toc-tone-first'], listening: true, lp: [], claims: [claim('opening-notice', 'The single opening source and scope notice: phrases and recordings from Language Profiles, FSI scan used for scope only, learner checks speaking against recordings and a teacher or speaker.'), claim('map-by-gloss', 'Four-job phrase map (greetings by gloss, names and wellbeing, thanks and answers, leave-taking by gloss) given as meanings only; the first task has the learner play two recordings.')], notes: 'Displays no Yorùbá form; the map is in English meanings.' }),
  lesson(2, 'yoruba-three-tones-marks', 'yoruba-source-writing', 'lesson', { sources: LP, listening: true, lp: ['LP-YOR-02', 'LP-YOR-04', 'LP-YOR-08', 'LP-YOR-10', 'LP-YOR-11'], claims: [claim('three-tones', 'Source page statement only: three-tone language; high and low marked with accents; mid unmarked.'), claim('acute-grave-distinct', 'Acute and grave are taught as distinct marks on whole phrases. No mapping from mark to tone and no per-syllable analysis is asserted.'), claim('dot-below-kept', 'Dot-below letters and accents are kept together as exact writing; no complete orthography lesson.')] }),
  lesson(3, 'yoruba-writing-checkpoint', 'yoruba-source-writing', 'checkpoint', { sources: LP, listening: true, lp: ['LP-YOR-04', 'LP-YOR-05'], claims: [claim('exact-copy', 'Copy drill with a play-say-write-tick loop and a listen-then-write step; lost marks are described in words, not displayed as forms.')] }),
  lesson(4, 'yoruba-listen-chunk-compare', 'yoruba-sounds-tones', 'lesson', { sources: LP, listening: true, lp: ['LP-YOR-02', 'LP-YOR-04', 'LP-YOR-10'], claims: [claim('listening-loop', 'Five-step play, say, cover-and-write, compare loop on whole phrases; no syllable splits or count tasks.')] }),
  lesson(5, 'yoruba-near-neighbours', 'yoruba-sounds-tones', 'lesson', { sources: LP, listening: true, lp: ['LP-YOR-02', 'LP-YOR-03', 'LP-YOR-04', 'LP-YOR-05', 'LP-YOR-06', 'LP-YOR-07', 'LP-YOR-08', 'LP-YOR-10', 'LP-YOR-14', 'LP-YOR-15', 'LP-YOR-16'], claims: [claim('written-contrast', 'Contrast types (first word, second word, last word, end of the word) are read off the displayed whole phrases; no word-by-word meaning is claimed.')] }),
  lesson(6, 'yoruba-sounds-checkpoint', 'yoruba-sounds-tones', 'checkpoint', { sources: LP, listening: true, lp: ['LP-YOR-02', 'LP-YOR-03', 'LP-YOR-04', 'LP-YOR-05', 'LP-YOR-06', 'LP-YOR-07', 'LP-YOR-14', 'LP-YOR-15', 'LP-YOR-16'], claims: [claim('yes-no-pair-drill', 'Back-to-back listening and saying drill for the look-alike pairs. Only LP-YOR-06 and LP-YOR-07 begin with Bẹ́ẹ̀.')] }),
  lesson(7, 'yoruba-hello-welcome-arrival', 'yoruba-greetings-names', 'lesson', { sources: LP, listening: true, lp: ['LP-YOR-01', 'LP-YOR-02', 'LP-YOR-03', 'LP-YOR-12'], claims: [claim('hello-welcome-retrieval', 'Hello and welcome are retrieved from their source glosses; the complete welcome entry retains its parenthesised alternative. LP-YOR-13 is excluded because its English direction note is ambiguous.')] }),
  lesson(8, 'yoruba-times-of-day', 'yoruba-greetings-names', 'lesson', { sources: LP, listening: true, lp: ['LP-YOR-14', 'LP-YOR-15', 'LP-YOR-16'], claims: [claim('parenthesised-entries', 'Each complete source entry is displayed with its parenthesised alternative and one source gloss. Listening is a cover-or-partner comparison with the intact entry and meaning.')] }),
  lesson(9, 'yoruba-names-and-wellbeing', 'yoruba-greetings-names', 'lesson', { sources: LP, listening: true, lp: ['LP-YOR-04', 'LP-YOR-06', 'LP-YOR-08', 'LP-YOR-09', 'LP-YOR-10', 'LP-YOR-11'], statedPairing: STATED_PAIRING, claims: [claim('name-card-roleplay', 'LP-YOR-09 is the source name card used as a role-play line spoken as Mọ́remí; one optional note says a teacher or speaker should confirm a learner’s own sentence. No frame is extracted.'), claim('name-pair-learner-designed', 'Asking LP-YOR-08 and answering with LP-YOR-09 is learner-designed role-play chosen by gloss, not a source-attested exchange.')] }),
  lesson(10, 'yoruba-greetings-checkpoint', 'yoruba-greetings-names', 'checkpoint', { sources: LP, listening: true, lp: ['LP-YOR-01', 'LP-YOR-08', 'LP-YOR-09', 'LP-YOR-10', 'LP-YOR-11', 'LP-YOR-12', 'LP-YOR-14', 'LP-YOR-15', 'LP-YOR-16'], statedPairing: STATED_PAIRING, claims: [claim('nine-entry-recall', 'All nine module entries are recalled meaning-to-form; Round 2 is a covered or partner-ordered audio-match of five recordings; role-card order is learner-designed.')] }),
  lesson(11, 'yoruba-thanks-yes-no', 'yoruba-listening-meaning', 'lesson', { sources: LP, listening: true, lp: ['LP-YOR-04', 'LP-YOR-05', 'LP-YOR-06', 'LP-YOR-07'], claims: [claim('hidden-text-round', 'Hidden-text listening uses a cover or a partner choosing the order; results are practice, self-marked.'), claim('english-prompts', 'Yes/no and thanks practice uses learner-written English prompts; no Yorùbá question is supplied.')] }),
  lesson(12, 'yoruba-leave-taking', 'yoruba-listening-meaning', 'lesson', { sources: LP, listening: true, lp: ['LP-YOR-02', 'LP-YOR-03', 'LP-YOR-12', 'LP-YOR-16'], practisedByGlossOnly: ['LP-YOR-01', 'LP-YOR-14', 'LP-YOR-15'], claims: [claim('two-glosses', 'LP-YOR-03 is stated exactly as “till tomorrow (good night)”; no function beyond the gloss is inferred.'), claim('gloss-groups', 'Cards are sorted into “greetings (by gloss)” and “leave-taking (by gloss)”; no usage rule is asserted.')] }),
  lesson(13, 'yoruba-listening-checkpoint', 'yoruba-listening-meaning', 'checkpoint', { sources: LP, listening: true, lp: ['LP-YOR-06', 'LP-YOR-07'], practisedByGlossOnly: TAUGHT_IDS.filter(id => !['LP-YOR-06', 'LP-YOR-07'].includes(id)), claims: [claim('listening-log', 'Learner-kept listening log with text covered or partner-ordered; right/wrong/unsure is self-marked, not graded by Bloom.')] }),
  lesson(14, 'yoruba-role-card-sort', 'yoruba-practice-retrieval', 'lesson', { sources: LP, lp: TAUGHT_IDS, statedPairing: STATED_PAIRING, claims: [claim('five-jobs', 'Five job groups (greetings by gloss, names and wellbeing, thanks, answers, leave-taking by gloss) cover all 15 taught entries; grouping is Bloom pedagogy.')] }),
  lesson(15, 'yoruba-rebuild-from-meaning', 'yoruba-practice-retrieval', 'lesson', { sources: LP, listening: true, lp: TAUGHT_IDS, claims: [claim('mark-audit', 'Retrieval ladder and mark audit; the check key lists all 15 taught entries in source-printed NFC forms.'), claim('whole-entry-check', 'The question tests retrieval of the complete source-printed name statement; no invented lost-mark form or extracted fragment is displayed.')] }),
  lesson(16, 'yoruba-practice-checkpoint', 'yoruba-practice-retrieval', 'checkpoint', { sources: LP, listening: true, lp: ['LP-YOR-02', 'LP-YOR-03', 'LP-YOR-05', 'LP-YOR-06'], practisedByGlossOnly: TAUGHT_IDS.filter(id => !['LP-YOR-02', 'LP-YOR-03', 'LP-YOR-05', 'LP-YOR-06'].includes(id)), claims: [claim('full-recall-round', 'Learner tallies a no-look round of all 15 taught entries by meaning; the troubleshooting ladder includes listen-and-compare. The question checks a look-alike form-and-meaning pair.')] }),
  lesson(17, 'yoruba-project-brief-cards', 'yoruba-review-continuation', 'project', { sources: LP, lp: ['LP-YOR-02', 'LP-YOR-04', 'LP-YOR-05', 'LP-YOR-08', 'LP-YOR-09', 'LP-YOR-10', 'LP-YOR-11', 'LP-YOR-12', 'LP-YOR-14'], statedPairing: STATED_PAIRING, claims: [claim('card-sheet-deliverable', 'Deliverable: a six-to-eight card sheet in the learner’s own Notes with job/form/meaning columns and a teacher-questions line; every Yorùbá line is copied from the 15 taught source entries and the name card is a role-play line.')] }),
  lesson(18, 'yoruba-project-listen-rehearse', 'yoruba-review-continuation', 'project', { sources: LP, listening: true, lp: ['LP-YOR-10', 'LP-YOR-11'], statedPairing: STATED_PAIRING, claims: [claim('three-pass-rehearsal', 'Three-pass listen, rehearse (after recording, with text, from memory) and cover-and-recall log, with the seven-card sample as a fallback sheet.'), claim('self-recording', 'Optional self-recording on the learner’s own device compared with the linked recording; Bloom does not receive or assess it.')] }),
  lesson(19, 'yoruba-project-self-review', 'yoruba-review-continuation', 'project', { sources: LP, lp: ['LP-YOR-09', 'LP-YOR-10', 'LP-YOR-11'], statedPairing: STATED_PAIRING, claims: [claim('rubric', 'Five-point self-review rubric. Exact is Yes or No only and any lost mark makes it No; the repair rule is any No or two Partly marks. Lost marks are described in words only.')] }),
  lesson(20, 'yoruba-next-study-route', 'yoruba-review-continuation', 'project', { sources: LP_FSI_UT, fsi: Object.keys(FSI_CUES), claims: [claim('continuation', 'The single final continuation boundary: Language Profiles recordings for review, COERLL Yé Mi as a separate link-only course, FSI scan as a topic map with a spelling-confirmation caution, and a teacher or speaker; plus a day-3 tally planning item.'), claim('coerll-link-only', 'COERLL Yé Mi is named and linked; none of its wording, sequence, exercises, dialogues or audio is used, and no licence is stated in learner text.')] }),
]

export const YORUBA_FOUNDATIONS_PROVENANCE = deepFreeze({
  courseId: 'yoruba-foundations',
  courseTitle: 'Yorùbá Foundations',
  bankReadOn: BANK_READ_ON,
  bankReadNote: BANK_READ_NOTE,
  manifestProposal: { catalogId: 'yoruba-foundations', pathName: 'Yorùbá', subject: 'Yorùbá language', color: 'lilac', lessonCount: 20, moduleCount: 6, level: 'beginner', sourceIds: ['language-profiles-yoruba', 'fsi-yoruba-basic', 'ut-yoruba-yemi'], availability: 'decided by root' },
  modules: [
    { id: 'yoruba-source-writing', lessons: 3 },
    { id: 'yoruba-sounds-tones', lessons: 3 },
    { id: 'yoruba-greetings-names', lessons: 4 },
    { id: 'yoruba-listening-meaning', lessons: 3 },
    { id: 'yoruba-practice-retrieval', lessons: 3 },
    { id: 'yoruba-review-continuation', lessons: 4 },
  ],
  sources: [
    {
      id: 'language-profiles-yoruba',
      title: 'Yoruba language profile and basic phrases',
      owner: 'Language Profiles Project',
      url: LP_URL,
      role: 'Only source of learner-facing forms: 15 unambiguous entries from LP-YOR-01 to LP-YOR-16 with linked recordings, plus the three-tone writing statement. LP-YOR-13 is recorded but excluded from teaching.',
      useBoundary: 'Short factual source-cell forms and glosses are used with source IDs. Lesson prose, questions and tasks are Bloom-original. Recordings are linked to the source and are not hosted, bundled, edited or redistributed.',
      languageNameRecordingUrl: LP_NAME_RECORDING_URL,
      languageNameRecordingUsed: false,
      bankReadOn: BANK_READ_ON,
      nativeReviewed: { state: 'not-reviewed', reviewerRole: null, variety: null, scope: [], reviewedOn: null },
    },
    {
      id: 'fsi-yoruba-basic',
      title: 'FSI Yoruba Basic Course: Student Text',
      owner: 'Foreign Service Institute via FSI/Yojik archive',
      url: FSI_URL,
      role: 'Scope cues only (tone-first, greetings, identity/origin, repair, classroom, numbers), plus a continuation pointer.',
      useBoundary: 'No FSI transcription, normalization, prose, dialogue order, drill, exercise or recording is displayed or adapted. Learner prose names the scan only in lesson 1 (opening notice) and lesson 20 (continuation). FSI strings are not a safe modern Unicode source.',
      pdfPages: 381,
      bankReadOn: BANK_READ_ON,
      nativeReviewed: { state: 'not-reviewed', reviewerRole: null, variety: null, scope: [], reviewedOn: null },
    },
    {
      id: 'ut-yoruba-yemi',
      title: 'Yorùbá Yé Mi',
      owner: 'University of Texas at Austin COERLL',
      url: COERLL_URL,
      role: 'Link-only next-study material, named in the final lesson only.',
      useBoundary: 'Link-only. No wording, sequence, exercise, dialogue or audio is used, adapted or paraphrased. Licence terms are not recorded in the source bank and are not restated in learner text; root manifest wording is the only licence note.',
      bankReadOn: BANK_READ_ON,
      nativeReviewed: { state: 'not-reviewed', reviewerRole: null, variety: null, scope: [], reviewedOn: null },
    },
  ],
  phrases: PHRASES,
  fsiPageCues: FSI_CUES,
  unicodeNormalization: BANK_NORMALIZATIONS,
  policies: {
    modernUnicode: 'The 15 taught forms are the live primary-table phrase cells normalized to NFC only. Letters, accents, spacing, case and parentheses are otherwise unchanged. LP-YOR-13 is recorded but excluded because its English direction note is ambiguous. No form is combined, shortened or modernized.',
    fsiTranscriptionExclusion: 'FSI scan strings are never displayed as current learner forms. Earlier normalization candidates and the excluded FSI entries (old entries 8 and 31) are not used.',
    coerllBoundary: 'Link-only. No adaptation of any kind.',
    wisconsinSource: 'Not used. Not an approved attached source for this course.',
    lostMarkExamples: 'Lesson 15 shows one labelled lost-mark copy of a supported form to teach exact copying. Lessons 3 and 19 describe lost marks in words only. None is offered as a form.',
    groupings: 'Phrases are grouped only as greetings (by gloss), names and wellbeing, thanks, answers and leave-taking (by gloss). No usage rule, such as when a greeting is or is not used, is asserted.',
    nativeReview: 'not-reviewed. No native review, audio grading, pronunciation scoring or variety coverage is claimed.',
    audio: 'WAV links are recorded in the source bank as linked. No claim is made that the author played any recording.',
    publication: 'Publication approval is outside this sidecar. derivePublicationReady checks source trace, stable NFC and unsupported adjacency only; it does not invent a blanket rights gate.',
  },
  derivedPublicationNotes: [
    'Lesson prose, questions, rubrics and role cards are Bloom-original.',
    'The only spoken pairing asserted is LP-YOR-10 followed by LP-YOR-11, which the source states. Other role-card and name-card order is learner-designed role-play chosen by gloss.',
    'The name card keeps Mọ́remí as a role-play line; no frame is extracted.',
    'No claim of fluency, current cultural coverage, native review or pronunciation mastery is made.',
  ],
  lessons,
})

// Derives content-record readiness only. Public release approval is handled elsewhere.
export function derivePublicationReady(record: YorubaPublicationRecord): { ready: boolean; blockers: string[] } {
  const blockers: string[] = []
  if (!record.sourceIds?.length) blockers.push('Lesson cites no source.')
  if (record.sourceTrace?.state !== 'source-bank') blockers.push('Lesson is not traced to the corrected source bank.')
  if (record.unattestedAdjacencies?.length) blockers.push('Lesson asserts spoken adjacencies the source does not attest.')
  if (!record.nfcStable) blockers.push('A displayed form is not in stable NFC.')
  return { ready: blockers.length === 0, blockers }
}
