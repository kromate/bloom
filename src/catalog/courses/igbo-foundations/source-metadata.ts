// Standalone provenance sidecar for the Igbo Foundations course. It is not imported by the course, loader or validator.
// Evidence base: the Harvard ELIAS pages and the public UNN course page were read in the root extraction pass (research checkpoint 2026-10-22); this authoring pass fetched nothing and relies on that evidence record. Lesson prose, questions and sequencing are Bloom-original; only short forms and language facts retain page-level provenance here.
// publicationReady is derived by derivePublicationReady(), never entered by hand.

const ACCESSED_ON = '2026-10-22'

const SOURCES: Record<string, string> = {
  'harvard-elias-igbo-greetings': 'https://elias.fas.harvard.edu/languages/igbo/beginning/3/greetings-and-responses',
  'harvard-elias-igbo-introductions': 'https://elias.fas.harvard.edu/languages/igbo/beginning/3/introducing-self-and-others',
  'harvard-elias-igbo-time': 'https://elias.fas.harvard.edu/languages/igbo/beginning/9/telling-time',
  'harvard-elias-igbo-routine': 'https://elias.fas.harvard.edu/languages/igbo/beginning/12/daily-routine',
  'unn-igbo-course': 'https://elearning.unn.edu.ng/course.php?id=44',
  'peace-corps-igbo-guide': 'https://yojik.eu/languages/PeaceCorps/Igbo/ED233567.pdf',
}
const G = 'harvard-elias-igbo-greetings'
const I = 'harvard-elias-igbo-introductions'
const T = 'harvard-elias-igbo-time'
const R = 'harvard-elias-igbo-routine'
const U = 'unn-igbo-course'
const P = 'peace-corps-igbo-guide'
const SOURCE_ORDER = [G, I, T, R, U, P]
const ELIAS_IDS = [G, I, T, R]

const deepFreeze = <T>(value: T): T => {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) { Object.freeze(value); Object.values(value).forEach(deepFreeze) }
  return value
}

const dialectDeclared = {
  variety: 'Igbo-Izugbe as declared on the public UNN course page (based on Owerri and Umuahia). The Harvard ELIAS pages are used for short forms; the evidence record does not state that their variety is identical, so no such equivalence is claimed.',
  dialectWarning: 'UNN warns that Igbo dialects are not all mutually intelligible. The Peace Corps/ERIC guide calls its own variety “Compromise Igbo”, says dialect forms can differ substantially and warns against a universally ideal standard; it is a pointer only.',
  alternativesNote: 'ELIAS marks several dialect alternatives; these paired forms are shown together and Bloom does not know which region uses which. The pairs shown are evening (uhuruchi / mgbede), night (abalị / anyasị) and the clock question (Kedụ ihe na-akụ? / Gini na-akụ?); the evidence record does not say which of these pairs the page itself marks as dialect alternatives. Bloom does not rank them.',
  standardNote: 'No claim of a universal or single standard Igbo is made.',
  orthographyPolicy: 'Dot-below letters (ị, ọ, ụ) are preserved exactly and every string is kept in Unicode NFC. Source print variation is kept as printed and is never normalised across sources or within one: gi / gị, Anyi / anyị, Kedunu / Kedụnụ, Gini (ELIAS) / Gịnị (UNN), and i / ị. Matching letters across forms are never treated as the same word.',
  tonePolicy: 'No tone marks are added. The strings are printed without them; they are a recognition aid, not a pronunciation guide. Learners rely on a speaker or teacher for sound and tone.',
}

const sourceStatus: Record<string, { state: string; basis: string }> = {
  [G]: { state: 'copyright-link-only', basis: 'Harvard ELIAS beginning Igbo, copyright 2018. Short factual forms and language facts only; no lesson prose, exercises, dialogues, sequencing or audio is copied or hosted.' },
  [I]: { state: 'copyright-link-only', basis: 'Same ELIAS boundary. Includes the pronoun table and its subject/object warning as language facts.' },
  [T]: { state: 'copyright-link-only', basis: 'Same ELIAS boundary. Paired forms are recorded as shown together, with region unrecorded and no ranking.' },
  [R]: { state: 'copyright-link-only', basis: 'Same ELIAS boundary. Roots are recognition items, not conjugation.' },
  [U]: { state: 'public-page-six-forms-only', basis: 'Public UNN course page. No reuse licence was found. Only the six public short forms and the variety and dialect statements are used; the paid course and its audio are not copied or reconstructed.' },
  [P]: { state: 'pointer-only', basis: 'Continuation and provenance pointer. Its text extraction corrupts Igbo characters, so no Igbo string is taken from it.' },
}

const audioLicensed = {
  state: 'link-only',
  licence: 'No audio is bundled, hosted, edited or redistributed. Source pages are linked only.',
  grantDocument: null,
}

const nativeReviewed = {
  state: 'not-reviewed',
  reviewerRole: null,
  variety: null,
  scope: [],
  reviewedOn: null,
}

const rawBytesCheck = {
  state: 'recorded-in-extraction-pass',
  hash: null,
  note: 'Exact UTF-8 forms come from the root extraction record. No byte hash was supplied to this authoring pass; the derivation checks NFC and absence of tone marks instead.',
}

// Verified short forms, defined once so each lesson record cites identical text. Glosses are null where the evidence record gives none.
interface IgboForm { text: string; gloss: string | null; sourceId: string; location: string; note: string }
interface IgboClaim { id: string; summary: string; sourceId: string; location: string }
interface IgboLessonParts { forms?: string[]; claims?: IgboClaim[]; cards?: boolean; listening?: string[]; notes?: string }
interface IgboPublicationRecord { sourceVerified?: { state?: string }; forms: IgboForm[]; builtForms?: unknown[]; audioLicensed?: { state?: string }; bloomComposed?: boolean; nativeReviewed?: { state?: string }; audioLinked?: { urls?: string[]; playbackVerified?: boolean }; rawBytesCheck?: { hash?: string | null } }
const form = (text: string, gloss: string | null, sourceId: string, note = ''): IgboForm => ({ text, gloss, sourceId, location: `${SOURCES[sourceId] || ''} (page-level)`, note })

const F: Record<string, IgboForm> = {
  kedu: form('Kedụ?', 'How are you? (the “How are you?” use of Kedụ)', G, 'Listed with the reply Ọ dị mma.'),
  oDiMma: form('Ọ dị mma', null, G, 'Reply listed with Kedụ?. No gloss in the evidence record.'),
  keduKaIMere: form('Kedụ ka i mere?', 'shares the “How are you?” use of Kedụ', G, 'Source note; no reply is recorded for this question.'),
  kedunu: form('Kedunu?', null, G, 'Listed with the reply Anyi dị mma. No gloss in the evidence record.'),
  anyiDiMma: form('Anyi dị mma', null, G, 'Reply listed with Kedunu?. No gloss in the evidence record.'),
  nnaAnyi: form('Nna anyi, ndewo', null, G, 'Greeting form; no gloss or usage context recorded.'),
  keduNu: form('Kedụnụ ụmụ m', null, G, 'Greeting form; no gloss or usage context recorded.'),
  ndiBeAnyi: form('Ndi be anyị, ndewonu!', null, G, 'Greeting form; no gloss or usage context recorded.'),
  daaluNuO: form('daalụ nụ o', null, G, 'Greeting-page form containing daalụ; own gloss not recorded.'),
  nnoo: form('nnọọ', null, G, 'Greeting-page form; no gloss recorded.'),

  aha: form('Aha', 'name', I),
  bi: form('Bi', 'live', I),
  bu: form('Bụ', 'is/are', I),
  enyi: form('enyi', 'friend', I, 'Word only; no sentence recorded.'),
  mBu: form('M bụ', 'I am', I),
  nwaAkwukwo: form('Nwa akwụkwọ', 'student', I),
  oru: form('ọrụ', 'work', I),
  si: form('Si', 'from', I, 'Word only; no question or reply using it is recorded.'),
  keduAhaGi: form('Kedụ aha gi?', null, I, 'Name question; listed with Aha m bụ Ada. Printed gi without dot, kept.'),
  ahaMBuAda: form('Aha m bụ Ada', null, I, 'Listed reply; Ada is the page’s example name and is never substituted.'),
  iBiNaBostin: form('Ị bi na Bostin?', null, I, 'Listed with Mba, m bi na Chikago; place names are the page’s examples.'),
  mbaMBiChikago: form('Mba, m bi na Chikago', null, I, 'Listed reply. Mba and na are not glossed in the evidence record.'),
  keduOruIna: form('Kedụ ọrụ ị na-arụ?', null, I, 'Work question; listed with M bụ nwa akwụkwọ.'),
  mBuNwa: form('M bụ nwa akwụkwọ', null, I, 'Listed reply; the only work reply recorded.'),
  anyiGaAhu: form('Anyi ga-ahụ ọzọ', null, I, 'Two further forms listed on the introductions page; function/gloss not recorded. No reply recorded.'),
  kaEmesia: form('Ka emesia', null, I, 'Two further forms listed on the introductions page; function/gloss not recorded. No reply recorded.'),

  pI: form('M, mu', 'I', I, 'Pronoun list.'),
  pWe: form('anyị', 'we/us', I, 'Pronoun list.'),
  pYou: form('i, ị, gi', 'you', I, 'Pronoun list; i and ị are subject forms per the source warning.'),
  pYouPl: form('unu', 'you all', I, 'Pronoun list.'),
  pHe: form('o, ọ, ya', 'he/she/it', I, 'Pronoun list; o and ọ are subject forms per the source warning.'),
  pThey: form('ha', 'they', I, 'Pronoun list.'),
  pGi: form('gị', 'you (can also be an object)', I, 'Printed in the source warning, distinct from the gi in the pronoun list.'),

  ututu: form('ụtụtụ', 'morning', T),
  ehihie: form('ehihie', 'afternoon', T),
  uhuruchi: form('uhuruchi', 'evening', T, 'Shown together with mgbede; region not recorded.'),
  mgbede: form('mgbede', 'evening', T, 'Shown together with uhuruchi; region not recorded.'),
  abali: form('abalị', 'night', T, 'Shown together with anyasị; region not recorded.'),
  anyasi: form('anyasị', 'night', T, 'Shown together with abalị; region not recorded.'),
  keduIhe: form('Kedụ ihe na-akụ?', 'What time is it?', T, 'Shown together with Gini na-akụ?; region not recorded.'),
  giniNaAku: form('Gini na-akụ?', 'What time is it?', T, 'Shown together with Kedụ ihe na-akụ?; region not recorded. Printed Gini without dot; UNN prints Gịnị. Both kept as printed and not equated.'),
  okara: form('ọkara', 'half', T),
  gafee: form('gafee', 'minutes past', T),
  naAga: form('na-aga', 'minutes to', T),

  iteta: form('ịteta ụra', 'wake from sleep', R),
  tupu: form('Tupu', 'before', R),
  mgbeMMechara: form('Mgbe m mechara nke a', 'when I finish doing this', R),
  keduKaUbochi: form('Kedụ ka ụbọchị gị na-adị?', 'What is your day like?', R, 'No reply is recorded.'),
  rBi: form('bi', 'live', R, 'Root.'),
  rDe: form('de', 'write', R, 'Root.'),
  rGu: form('gụ', 'read', R, 'Root.'),
  rJe: form('je', 'go', R, 'Root.'),
  rMe: form('me', 'do', R, 'Root.'),
  rMu: form('mụ', 'learn', R, 'Root.'),
  rNwe: form('nwe', 'have/own', R, 'Root.'),
  rSa: form('sa', 'wash', R, 'Root.'),
  rZa: form('za', 'answer/sweep', R, 'Root.'),

  uAhuOdikwa: form('Ahụ ọ dikwa gị?', 'Are you well at all?', U, 'source gloss recorded in extraction evidence'),
  uAhuAdighi: form('Ahụ adịghị m', 'I am not feeling well', U, 'source gloss recorded in extraction evidence'),
  uGinii: form('Gịnị na eme gị?', 'What’s wrong with you?', U, 'source gloss recorded in extraction evidence; printed Gịnị with dots, unlike ELIAS Gini na-akụ?; not equated'),
  uEnwere: form('Enwere m ahụ okụ', 'I have fever', U, 'source gloss recorded in extraction evidence'),
  uNdo: form('Ndo!', 'Sorry / accept my sympathy', U, 'source gloss recorded in extraction evidence'),
  uDaalu: form('Daalụ', 'Thank you', U, 'source gloss recorded in extraction evidence'),
}

const pick = (...keys: string[]): IgboForm[] => keys.map(key => {
  if (!F[key]) throw new Error(`Unknown Igbo form key: ${key}`)
  return F[key]
})

const claim = (id: string, summary: string, sourceId: string): IgboClaim => ({ id, summary, sourceId, location: `${SOURCES[sourceId] || ''} (page-level)` })

const GREETING_PAIRS = ['kedu', 'oDiMma', 'kedunu', 'anyiDiMma']
const GREETING_OTHERS = ['keduKaIMere', 'nnaAnyi', 'keduNu', 'ndiBeAnyi', 'daaluNuO', 'nnoo']
const INTRO_PAIRS = ['keduAhaGi', 'ahaMBuAda', 'iBiNaBostin', 'mbaMBiChikago', 'keduOruIna', 'mBuNwa']
const PRONOUNS = ['pI', 'pWe', 'pYou', 'pYouPl', 'pHe', 'pThey', 'pGi']
const TIME = ['ututu', 'ehihie', 'uhuruchi', 'mgbede', 'abali', 'anyasi', 'keduIhe', 'giniNaAku', 'okara', 'gafee', 'naAga']
const ROOTS = ['rBi', 'rDe', 'rGu', 'rJe', 'rMe', 'rMu', 'rNwe', 'rSa', 'rZa']
const ROUTINE_UNITS = ['iteta', 'tupu', 'mgbeMMechara', 'keduKaUbochi']
const UNN_SIX = ['uAhuOdikwa', 'uAhuAdighi', 'uGinii', 'uEnwere', 'uNdo', 'uDaalu']

const lesson = (lessonNumber: number, lessonId: string, moduleId: string, kind: string, parts: IgboLessonParts) => {
  const forms = parts.forms ? pick(...parts.forms) : []
  const claims = parts.claims || []
  const present = new Set([...forms, ...claims].map(item => item.sourceId))
  const sourceIds = SOURCE_ORDER.filter(id => present.has(id))
  return {
    assetId: `igbo-foundations:${lessonId}`,
    kind,
    lessonNumber,
    lessonId,
    moduleId,
    forms,
    builtForms: [],
    grammarClaims: claims,
    bloomComposed: false,
    bloomOrderedCards: Boolean(parts.cards),
    linkLedListening: Boolean(parts.listening),
    textNfc: forms.map(item => item.text.normalize('NFC')),
    rawBytesCheck,
    sourceVerified: { state: forms.length ? 'primary' : 'course-level-statement', sourceIds, urls: sourceIds.map(id => SOURCES[id]), checkedOn: ACCESSED_ON, basis: 'root extraction evidence record' },
    nativeReviewed,
    audioLinked: parts.listening ? { urls: parts.listening, playbackVerified: false, note: 'Pages are linked for the learner to check. This pass did not confirm that any page plays a recording, and no audio is hosted.' } : { urls: [], playbackVerified: false },
    audioLicensed,
    dialectDeclared,
    notes: parts.notes || '',
  }
}

const ELIAS_AND_UNN_LINKS = [SOURCES[G], SOURCES[I], SOURCES[T], SOURCES[R], SOURCES[U]].filter((url): url is string => typeof url === 'string')

// Course-level role statements: lessons 1 and 3 name each ELIAS page's role without quoting a form from it.
const eliasRoleClaims = ELIAS_IDS.map(id => claim(`elias-role-${id}`, 'Named as a source of short forms only (Harvard ELIAS beginning Igbo, copyright 2018): link/reference, short factual forms and independent expression.', id))
// Lesson 18 links each ELIAS page for listening and continuation.
const eliasLinkClaims = [I, T, R].map(id => claim(`elias-link-${id}`, 'Linked for listening and continuation; no form is added from it in this lesson.', id))

const lessons = [
  lesson(1, 'igbo-source-and-variety', 'igbo-source-variety-unicode', 'lesson', { forms: ['kedu', 'uNdo', 'uDaalu', 'uAhuAdighi'], claims: [
    claim('variety-izugbe', 'UNN declares Igbo-Izugbe, based on Owerri and Umuahia.', U),
    claim('dialect-warning', 'UNN warns that Igbo dialects are not all mutually intelligible.', U),
  ], notes: 'First-phrases lesson with a short variety note. Ahụ adịghị m appears only as a wrong option. Source-role statements for ELIAS and the Peace Corps/ERIC pointer are kept in this sidecar and stated to the learner only in the final lesson.' }),
  lesson(2, 'igbo-dotted-letters', 'igbo-source-variety-unicode', 'lesson', { forms: ['uDaalu', 'uAhuOdikwa', 'oDiMma', 'iBiNaBostin', 'oru', 'ututu', 'keduAhaGi'], claims: [
    claim('dot-below-nfc', 'Dot-below letters ị, ọ, ụ are kept as single NFC characters; source print variation (gi / gị) is kept as printed.', I),
  ], notes: 'Recognition of dotted letters only; not a complete alphabet. No tone marks added. The undotted and wrongly dotted Daalụ options in the question are deliberate wrong spellings, not source forms.' }),
  lesson(3, 'igbo-source-checkpoint', 'igbo-source-variety-unicode', 'checkpoint', { forms: ['kedu', 'uNdo', 'uDaalu', 'uAhuOdikwa'], notes: 'The three wrong copies of Ahụ ọ dikwa gị? in the question are deliberate wrong spellings, not source forms.' }),

  lesson(4, 'igbo-how-are-you', 'igbo-greetings', 'lesson', { forms: ['kedu', 'oDiMma', 'keduKaIMere', 'keduAhaGi', 'keduOruIna', 'ahaMBuAda', 'mBuNwa', 'mbaMBiChikago'], notes: 'Kedụ?/Ọ dị mma is the only recorded “How are you?” reply; Kedụ ka i mere? has no recorded reply and is taught as a question to recognise. Forms from the introductions page appear only as contrast examples or wrong options.' }),
  lesson(5, 'igbo-plural-and-address-forms', 'igbo-greetings', 'lesson', { forms: ['kedunu', 'anyiDiMma', 'kedu', 'oDiMma', 'uDaalu', 'uNdo'], notes: 'Kedunu?/Anyi dị mma is taught only as a listed pair with no gloss and no number or address claim. The unglossed greeting-page forms (Nna anyi, ndewo; Kedụnụ ụmụ m; Ndi be anyị, ndewonu!; daalụ nụ o; nnọọ) are deliberately not taught. The lesson id keeps its original wording.' }),
  lesson(6, 'igbo-greetings-checkpoint', 'igbo-greetings', 'checkpoint', { forms: [...GREETING_PAIRS, 'keduKaIMere', 'uDaalu', 'uNdo'], notes: 'Cards only. No greeting routine is composed. Daalụ and Ndo! appear as meaning cards and wrong options.' }),

  lesson(7, 'igbo-name-and-friend', 'igbo-introductions-work', 'lesson', { forms: ['aha', 'bu', 'enyi', 'mBu', 'keduAhaGi', 'ahaMBuAda', 'mBuNwa', 'mbaMBiChikago', 'oDiMma', 'kedu'], notes: 'No name-substitution frame is taught; Ada stays the page’s example name. Other pairs appear only as wrong options.' }),
  lesson(8, 'igbo-live-work-student', 'igbo-introductions-work', 'lesson', { forms: ['bi', 'si', 'oru', 'nwaAkwukwo', 'mBu', 'iBiNaBostin', 'mbaMBiChikago', 'keduOruIna', 'mBuNwa', 'ahaMBuAda', 'oDiMma'], notes: 'Gap: no where-from question or reply is recorded for Si, so it is taught as a single word.' }),
  lesson(9, 'igbo-introductions-checkpoint', 'igbo-introductions-work', 'checkpoint', { forms: ['keduAhaGi', 'ahaMBuAda', 'iBiNaBostin', 'mbaMBiChikago', 'keduOruIna', 'mBuNwa', 'aha', 'bi', 'oru', 'nwaAkwukwo', 'enyi', 'si'], notes: 'Anyi ga-ahụ ọzọ and Ka emesia (function/gloss not recorded) are deliberately not taught. Three question and reply pairs and six glossed words only.' }),

  lesson(10, 'igbo-pronoun-recognition', 'igbo-pronouns-time', 'lesson', { forms: [...PRONOUNS, 'ahaMBuAda', 'mBuNwa', 'mBu'], claims: [
    claim('pronoun-subject-warning', 'i, ị, o and ọ are subject forms; gị can also be an object.', I),
  ], notes: 'Recognition only. The only link to earlier phrases is the page’s own gloss of M bụ as “I am”; no sentence is generated from the list.' }),
  lesson(11, 'igbo-time-of-day-and-clock-question', 'igbo-pronouns-time', 'lesson', { forms: TIME, claims: [
    claim('time-dialect-alternatives', 'ELIAS marks several dialect alternatives; these paired forms are shown together and Bloom does not know which region uses which. The evidence record does not say which pairs the page itself marks.', T),
  ], notes: 'No clock answer, number word or example time is recorded or supplied; the lesson says so in one sentence. Evening, night and the clock question are shown as two forms listed together with no region claimed.' }),
  lesson(12, 'igbo-pronouns-time-checkpoint', 'igbo-pronouns-time', 'checkpoint', { forms: [...PRONOUNS, ...TIME], claims: [
    claim('pronoun-subject-warning', 'i, ị, o and ọ are subject forms; gị can also be an object.', I),
  ], notes: 'Meaning-matching checkpoint over the pronoun and time sets; no clock answer is supplied.' }),

  lesson(13, 'igbo-source-roots', 'igbo-daily-routine', 'lesson', { forms: [...ROOTS, 'iBiNaBostin', 'mbaMBiChikago'], claims: [
    claim('root-validity-warning', 'Not every consonant-plus-vowel combination is a valid root.', R),
  ], notes: 'Dictionary/root recognition only. No endings, prefixes, tenses or frames are given.' }),
  lesson(14, 'igbo-routine-words-and-questions', 'igbo-daily-routine', 'lesson', { forms: [...ROUTINE_UNITS, 'keduOruIna', 'keduIhe', 'keduAhaGi'], notes: 'Whole units only. Bloom combines none of them into routine sentences; no reply to the day question is recorded.' }),
  lesson(15, 'igbo-routine-checkpoint', 'igbo-daily-routine', 'checkpoint', { forms: [...ROOTS, ...ROUTINE_UNITS], claims: [
    claim('root-validity-warning', 'Not every consonant-plus-vowel combination is a valid root.', R),
  ], notes: 'Recognition checkpoint; no conjugation is generated or assessed.' }),

  lesson(16, 'igbo-health-sympathy-thanks', 'igbo-health-review', 'lesson', { forms: UNN_SIX, notes: 'The UNN page lists the six phrases as separate items; no source adjacency or reply pairing is claimed and no separate gloss for ahụ is recorded. The lesson groups two questions and two statements by their glosses only.' }),
  lesson(17, 'igbo-supported-exchange-project', 'igbo-health-review', 'project', { cards: true, forms: [...GREETING_PAIRS, ...INTRO_PAIRS, ...UNN_SIX], claims: [
    claim('card-types', 'Pair cards keep the five listed question and reply pairs; the six UNN phrases are phrase-and-meaning cards with no partner; word cards come from lessons 10, 11, 13 and 14.', U),
  ], notes: 'Learner-ordered card deck. No scripted turn order, no asker/responder roles, no gloss-matched UNN pairs, no invented turns and no name or city substitution.' }),
  lesson(18, 'igbo-listening-and-continuation', 'igbo-health-review', 'checkpoint', { listening: ELIAS_AND_UNN_LINKS, claims: [
    claim('elias-scope', 'ELIAS navigation exposes 23 beginning units, including topics (numbers, family, weather, food, shopping, directions, permission) whose exact forms were not recovered for Bloom.', G),
    ...eliasLinkClaims,
    claim('unn-scope', 'UNN describes a fuller paid course that Bloom does not copy or reconstruct.', U),
    claim('eric-caution', 'Peace Corps/ERIC guide: 100 pages, 12 lessons, corrupted Igbo characters in its text layer, variety called “Compromise Igbo”.', P),
  ], notes: 'No target-language form added. Link-led listening only; no pronunciation grading; playback on the linked pages is unverified.' }),
]

const gaps = [
  'No exact forms for food, shopping, directions, permission, numbers, family or days/months were recovered, so none are taught.',
  'No glosses are recorded for Ọ dị mma, Kedunu?, Anyi dị mma, Nna anyi, ndewo, Kedụnụ ụmụ m, Ndi be anyị, ndewonu!, daalụ nụ o, nnọọ, Anyi ga-ahụ ọzọ, Ka emesia, Mba, or na; none are guessed.',
  'No reply is recorded for Kedụ ka i mere?, the day question, Anyi ga-ahụ ọzọ, Ka emesia or a clock question; no where-from pair is recorded for Si.',
  'No name or city substitution frame, clock answer, routine sentence or verb conjugation is taught.',
  'The UNN six phrases are not shown as a dialogue; no source adjacency, order or social context is claimed.',
  'Dialect region for ELIAS paired forms, which pairs the page itself marks as dialect alternatives, and whether ELIAS and UNN describe the same variety, are not established.',
  'The function of Anyi ga-ahụ ọzọ and Ka emesia on the introductions page is not recorded, and the unglossed greeting-page forms (Nna anyi, ndewo; Kedụnụ ụmụ m; Ndi be anyị, ndewonu!; daalụ nụ o; nnọọ) have no recorded context. None of these is taught in the learner lessons.',
  'No native-speaker review, pronunciation grading, tone coverage, audio playback verification or fluency claim.',
]

export const IGBO_FOUNDATIONS_PROVENANCE = deepFreeze({
  courseId: 'igbo-foundations',
  courseTitle: 'Igbo Foundations',
  accessedOn: ACCESSED_ON,
  manifestProposal: { catalogId: 'igbo-foundations', pathName: 'Igbo', subject: 'Igbo language', lessonCount: 18, moduleCount: 6, level: 'beginner', sourceIds: Object.keys(SOURCES), availability: 'decided by root' },
  sources: Object.keys(SOURCES).map(id => ({ id, url: SOURCES[id], sourceStatus: sourceStatus[id], audio: { status: 'link-only', hosted: false }, nativeReviewed })),
  dialectDeclared,
  copyrightBoundary: 'Harvard ELIAS (2018) is link/reference only: short factual forms and independently written explanations, questions and sequencing. UNN: six public short forms only. Peace Corps/ERIC: pointer only. No audio is redistributed.',
  composedSentences: 0,
  gaps,
  derivedPublicationNotes: [
    'Every target-language string is a short form from the evidence record; lesson prose, questions and sequencing are Bloom-original.',
    'No Bloom-built sentence composition exists: builtForms is empty for every lesson and the project uses source pairs and separate role cards.',
    'Ordinary source-verified facts do not require native review. Native review is reported as not-reviewed and only gates Bloom-composed exchanges, of which there are none.',
    'No claim of native review, automatic pronunciation assessment, fluency, universal standard Igbo or audio redistribution is made.',
  ],
  lessons,
})

const TONE_MARKS = /[̀-̄̌]/

// Derives readiness from record fields. Ordinary source-verified facts do not require native review; Bloom-composed exchanges would.
export function derivePublicationReady(record: IgboPublicationRecord): { ready: boolean; blockers: string[]; advisories: string[] } {
  const blockers: string[] = []
  const advisories: string[] = []
  if (!['primary', 'course-level-statement'].includes(record.sourceVerified?.state || '')) blockers.push('Source text is not recorded as verified (state is not primary or course-level).')
  if (record.forms.some(item => item.sourceId === P)) blockers.push('A form is taken from the Peace Corps/ERIC guide, which is a pointer only.')
  if (record.forms.some(item => !SOURCES[item.sourceId])) blockers.push('A form cites an unknown source id.')
  if (record.forms.some(item => item.text !== item.text.normalize('NFC'))) blockers.push('A form is not in Unicode NFC.')
  if (record.forms.some(item => TONE_MARKS.test(item.text.normalize('NFD')))) blockers.push('A form carries a tone mark the sources do not show.')
  if (record.builtForms?.length) blockers.push('Bloom-built sentence composition is not supported by the evidence.')
  if (record.audioLicensed?.state !== 'link-only') blockers.push('Audio is not link-only.')
  if (record.bloomComposed && record.nativeReviewed?.state !== 'reviewed') blockers.push('Bloom-composed exchange has no native pragmatic review.')
  if (record.nativeReviewed?.state !== 'reviewed') advisories.push('Not native-reviewed; reported honestly and not a blocker for source-verified facts.')
  if (record.audioLinked?.urls?.length && !record.audioLinked.playbackVerified) advisories.push('Linked pages have not been confirmed to play recordings.')
  if (record.rawBytesCheck?.hash === null) advisories.push('No raw-byte hash recorded; NFC and tone-mark checks stand in.')
  return { ready: blockers.length === 0, blockers, advisories }
}
