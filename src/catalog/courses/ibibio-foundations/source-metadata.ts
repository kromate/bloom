// Standalone provenance sidecar for the Ibibio Sound and Word Foundations course. It is not imported by the course, loader or validator.
// Evidence base: 26 basic-Latin headword prints and 28 entries page-checked in the Uyo–Bielefeld Ibibio Dictionary by the repository research pass (docs/reviews/claude-language-extraction-evidence.md, 2026-10-22). This authoring pass did not re-open the PDF or any web page. Lesson prose is original; short forms and labels keep page-level provenance here.
// publicationReady is derived by derivePublicationReady(), never entered by hand.

const EVIDENCE_CHECKED_ON = '2026-10-22'
const AUTHORED_ON = '2026-10-23'
const DICT_URL = 'https://wwwhomes.uni-bielefeld.de/gibbon/Dafydd_Gibbon_Publication_PDFs/2004_Gibbon_Urua_Ekpenyong_Ibibio_Dictionary01.pdf'
const LMU_URL = 'https://www.phonetik.uni-muenchen.de/studium/skripten/languagedemos/Demos/ibibio.html'
const UCLA_URL = 'https://archive.phonetics.ucla.edu/Language/IBB/ibb.html'
const RAW_PDF_SHA256 = 'f72b4bb1344e0f2bd5b7c95a7fea591442307f4296fdf71b4143a538976d1565'

const deepFreeze = <T>(value: T): T => {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) { Object.freeze(value); Object.values(value).forEach(deepFreeze) }
  return value
}

const dialectDeclared = {
  variety: 'Word-level forms in Essien standard Ibibio orthography as printed in the Uyo–Bielefeld Ibibio Dictionary (Urua, Ekpenyong, Gibbon, 2004; preprint draft V01 dated 13 June 2004), produced under a University of Uyo and Universität Bielefeld project',
  scopeNote: 'The dictionary establishes an orthographic system and word-level forms. It does not establish conversational register, a universal spoken variety, greetings, introductions, sentence grammar or any situation of use. Efik, Ibani, Izon and generic Akwa Ibom data are not substituted.',
  orthographyPolicy: 'Only 26 basic-Latin headword prints that were stable in both the displayed page and the extracted text are used. The PDF text layer corrupts some special orthographic characters; none is reconstructed, repaired or guessed. eka and dep each have a second reading, giving 28 entries. No other headword appears in learner text.',
  tonePolicy: 'Tone strings are the dictionary’s own Urua labels (H high, D downstepped high, L low, R rising, F falling), recorded exactly as printed. They are recognition facts, not pronunciation instructions. No respelling, added tone mark or pronunciation score is given, and one code is not assumed per letter or syllable.',
}

const sourceStatus = {
  state: 'no-reuse-licence-found',
  basis: 'No reuse licence appears in the dictionary PDF. Bloom cites it, links it and teaches short factual entries with independently written explanation and practice. It does not reproduce dictionary definitions, entry sequence or a substantial slice.',
  checkedOn: EVIDENCE_CHECKED_ON,
}

const audioLinked = {
  url: LMU_URL,
  checkedOn: EVIDENCE_CHECKED_ON,
  note: 'LMU Munich Ibibio tone demo, found readable by the repository research pass. Six audio files are linked by name only: highhigh.wav, lowhigh.wav, highfalling.wav, lowfalling.wav, highlow.wav, lowlow.wav.',
}

const audioLicensed = {
  state: 'link-only',
  licence: 'No reuse licence was found for the LMU audio. Bloom links to the page and does not bundle, host, edit or redistribute any audio.',
  grantDocument: null,
}

const continuationLinks = [
  {
    id: 'ucla-ibibio-archive',
    url: UCLA_URL,
    status: 'link-only-unverified',
    checkedOn: null,
    note: 'Link-only continuation and listening route. A prior root observation found audio rows and wordlists, but this pass has no exact row data. No count, word or form from the page appears in any learner text, and the page is not an audioLinked source for any lesson.',
  },
]

const nativeReviewed = {
  state: 'not-reviewed',
  reviewerRole: null,
  variety: null,
  scope: [],
  reviewedOn: null,
}

interface IbibioEntry { text: string; gloss: string; tone: string; pdfPages: string; note: string }
interface IbibioClaim { id: string; summary: string; pdfPages: string }
interface IbibioLessonParts { kind?: string; listening?: boolean; forms?: IbibioEntry[]; claims?: IbibioClaim[]; notes?: string }
interface IbibioPublicationRecord { sourceVerified?: { state?: string }; rawBytesHash?: string; audioLinked?: { url?: string | null; checkedOn?: string | null }; bloomComposed?: boolean; nativeReviewed?: { state?: string } }

const entry = (text: string, gloss: string, tone: string, pdfPages: string, note = ''): IbibioEntry => ({ text, gloss, tone, pdfPages, note })

// Twenty-six headword prints plus the two tone-dependent second readings, giving 28 page-checked entries.
const E = {
  keet: entry('keet', 'one', 'LL', '64'),
  iba: entry('iba', 'two', 'LL', '54'),
  ita: entry('ita', 'three', 'LH', '61'),
  ition: entry('ition', 'five', 'LHL', '61'),
  itiokeet: entry('itiokeet', 'six', 'LHLLL', '61'),
  itiaba: entry('itiaba', 'seven', 'LHLL', '61'),
  itiaita: entry('itiaita', 'eight', 'LHLH', '61'),
  duop: entry('duop', 'ten', 'LL', '41'),
  eka: entry('eka', 'mother', 'LL', '44'),
  ekaPalm: entry('eka', 'palm/sole', 'HF', '44', 'Same print as eka (mother) at a different tone string; second reading.'),
  ete: entry('ete', 'father; respectful address/reference to a man', 'LH', '47'),
  adeen: entry('adeen', 'man/male', 'HHL', '11'),
  mma: entry('mma', 'mother; respectful address/reference to a woman', 'LH', '82'),
  abio: entry('abio', 'town/village', 'HHL', '9'),
  udua: entry('udua', 'market; price/value/purchase', 'HF', '106'),
  usen: entry('usen', 'day (24 hours)', 'HF', '109'),
  akon: entry('akon (ayio)', 'night', 'LF LLL', '16', 'Printed with a bracketed second form and a two-part tone string. The course does not state which part belongs to which form.'),
  ini: entry('ini', 'time', 'LL', '60'),
  adeesi: entry('adeesi', 'rice', 'LHLL', '11'),
  afere: entry('afere', 'stew/soup', 'HHH', '14'),
  bo: entry('bo', 'speak/say/tell', 'H', '31'),
  kop: entry('kop', 'hear/understand/listen to', 'L', '67'),
  tie: entry('tie', 'sit/stay', 'LH', '121'),
  dep: entry('dep', 'buy', 'H', '35'),
  depDrops: entry('dep', 'fall in drops/rain', 'L', '35', 'Same print as dep (buy) at a different tone string; second reading.'),
  nyam: entry('nyam', 'sell', 'L', '97'),
  da: entry('da', 'stand', 'H', '33'),
  daa: entry('daa', 'sleep', 'HH', '34'),
}

const BANK = Object.values(E)

// LMU phonetic demonstration forms, recorded from the repository evidence note. They are audio-linked demonstrations, not confirmed as practical orthography and not course vocabulary. Code points were copied from that note, not re-fetched from the live page; NFC is computed below.
const lmuDemonstrations = [
  { text: 'ák͡pá', audio: 'highhigh.wav', sourceGloss: 'expanse of ocean' },
  { text: 'àk͡pá', audio: 'lowhigh.wav', sourceGloss: 'first' },
  { text: 'ák͡pân', audio: 'highfalling.wav', sourceGloss: 'square woven basket' },
  { text: 'àk͡pɔ̂', audio: 'lowfalling.wav', sourceGloss: 'rubber tree' },
  { text: 'ákù', audio: 'highlow.wav', sourceGloss: 'priest' },
  { text: 'àk͡pà', audio: 'lowlow.wav', sourceGloss: 'small ant' },
].map(item => ({ ...item, textNfc: item.text.normalize('NFC'), nfcStable: item.text === item.text.normalize('NFC'), usedInLearnerText: false, role: 'phonetic demonstration only' }))

const claim = (id: string, summary: string, pdfPages: string): IbibioClaim => ({ id, summary, pdfPages })

const lesson = (lessonNumber: number, lessonId: string, moduleId: string, parts: IbibioLessonParts) => {
  const forms = parts.forms || []
  const claims = parts.claims || []
  const pages = forms.map(item => item.pdfPages).filter(Boolean)
  const claimLocations = [...new Set(claims.map(item => item.pdfPages).filter(Boolean))]
  return {
    assetId: `ibibio-foundations:${lessonId}`,
    kind: parts.kind || 'lesson',
    lessonNumber,
    lessonId,
    moduleId,
    forms,
    grammarClaims: [],
    sourceClaims: claims,
    bloomComposed: false,
    linkLedListening: Boolean(parts.listening),
    textNfc: forms.map(item => item.text.normalize('NFC')),
    unicode: { nfcStable: forms.every(item => item.text === item.text.normalize('NFC')), basicLatinOnly: forms.every(item => /^[A-Za-z() ]+$/.test(item.text)) },
    rawBytesHash: RAW_PDF_SHA256,
    sourceVerified: { state: 'primary', url: DICT_URL, location: [pages.length ? `PDF pages ${[...new Set(pages)].join('; ')}` : '', ...claimLocations].filter(Boolean).join(' | ') || 'No target-language form; course-level source statements', checkedOn: EVIDENCE_CHECKED_ON },
    nativeReviewed,
    audioLinked: parts.listening ? audioLinked : { url: null, checkedOn: null },
    audioLicensed,
    dialectDeclared,
    notes: parts.notes || '',
  }
}

const lessons = [
  lesson(1, 'ibibio-what-the-source-establishes', 'ibibio-source-tone', { forms: [E.keet, E.eka, E.usen, E.afere], claims: [claim('source-scope', 'Dictionary by Urua, Ekpenyong and Gibbon, preprint draft V01 (13 June 2004), under a University of Uyo and Universität Bielefeld project; fields are Essien standard orthography, IPA, SAMPA, Urua tone string, part of speech, definition and comments.', 'front matter')], notes: 'Learner lesson previews four words and names the dictionary spelling system once. Scope limits (no greetings, sentences, dialogue, variety or register; no reconstruction of garbled characters) are recorded here and stated to the learner only in the final lesson.' }),
  lesson(2, 'ibibio-reading-a-dictionary-entry', 'ibibio-source-tone', { forms: [E.keet, E.bo, E.eka, E.ekaPalm, E.dep, E.depDrops], claims: [claim('tone-labels', 'Tone labels H high, D downstepped high, L low, R rising, F falling.', 'front matter')], notes: 'Entry-anatomy lesson. Course cards show headword, short label, tone string as printed and page; IPA and SAMPA fields are not reproduced. Tone string length is not equated with letter count.' }),
  lesson(3, 'ibibio-tone-codes-listening-checkpoint', 'ibibio-source-tone', { kind: 'checkpoint', listening: true, forms: [E.usen], claims: [claim('lmu-tones', 'LMU demo describes high, low and falling tone, with falling tone appearing only finally in its demonstration forms, and offers six audio demonstrations.', 'LMU page')], notes: 'The lesson names H, L and F as the letters used in this course and mentions D and R as defined but unused; usen (HF) is the worked example. LMU forms are phonetic demonstrations, not confirmed as practical orthography; none is printed in learner text. No pronunciation grading.' }),
  lesson(4, 'ibibio-one-two-three-five', 'ibibio-numbers', { forms: [E.keet, E.iba, E.ita, E.ition], notes: 'Four and nine are not in the bank and are deliberately not supplied.' }),
  lesson(5, 'ibibio-six-seven-eight-ten', 'ibibio-numbers', { forms: [E.itiokeet, E.itiaba, E.itiaita, E.duop], notes: 'Shared opening iti and shared LH start are described as recognition aids only. No number-building structure is claimed.' }),
  lesson(6, 'ibibio-numbers-checkpoint', 'ibibio-numbers', { kind: 'checkpoint', forms: [E.keet, E.iba, E.ita, E.ition, E.itiokeet, E.itiaba, E.itiaita, E.duop] }),
  lesson(7, 'ibibio-eka-and-ete', 'ibibio-people-address', { forms: [E.eka, E.ekaPalm, E.ete, E.mma], notes: 'Respectful address/reference is a dictionary note only. No greeting, vocative frame or social rule is taught, and mma and eka are not ranked.' }),
  lesson(8, 'ibibio-adeen-and-mma', 'ibibio-people-address', { forms: [E.adeen, E.mma, E.ete], notes: 'The address label is stated as a recorded use, not a live situation.' }),
  lesson(9, 'ibibio-people-checkpoint', 'ibibio-people-address', { kind: 'checkpoint', forms: [E.eka, E.ekaPalm, E.ete, E.adeen, E.mma] }),
  lesson(10, 'ibibio-place-and-time-words', 'ibibio-place-time-food', { forms: [E.abio, E.udua, E.usen, E.akon, E.ini, E.keet, E.iba], notes: 'The bracketed second form and two-part string of akon (ayio) are preserved as printed; the relationship is not explained.' }),
  lesson(11, 'ibibio-food-words', 'ibibio-place-time-food', { forms: [E.adeesi, E.afere, E.adeen] }),
  lesson(12, 'ibibio-place-time-food-checkpoint', 'ibibio-place-time-food', { kind: 'checkpoint', forms: [E.abio, E.udua, E.usen, E.akon, E.ini, E.adeesi, E.afere] }),
  lesson(13, 'ibibio-bo-kop-tie', 'ibibio-actions', { forms: [E.bo, E.kop, E.tie, E.udua], notes: 'Dictionary headwords only. No sentence, subject, tense, command form or word order.' }),
  lesson(14, 'ibibio-da-and-daa', 'ibibio-actions', { forms: [E.da, E.daa, E.tie], notes: 'Separate entries; no claim about which difference carries the contrast and no plural relation.' }),
  lesson(15, 'ibibio-actions-checkpoint', 'ibibio-actions', { kind: 'checkpoint', forms: [E.bo, E.kop, E.tie, E.da, E.daa] }),
  lesson(16, 'ibibio-market-words-and-dep', 'ibibio-market-review', { listening: true, forms: [E.udua, E.dep, E.depDrops, E.nyam, E.eka, E.ekaPalm], claims: [claim('lmu-high-low-pair', 'LMU files highhigh.wav and lowhigh.wav are a high-versus-low demonstration pair; their forms are not these words.', 'LMU page')], notes: 'States plainly that the learner cannot conduct a market dialogue. No price phrase or number combination is taught.' }),
  lesson(17, 'ibibio-word-map-project', 'ibibio-market-review', { kind: 'project', listening: true, forms: BANK, notes: 'Learner-created word map and linked self-recording comparison. Learner notes are the learner’s own; no pronunciation grading. Look-alike row uses da/daa, adeen/adeesi, udua/usen, eka and dep.' }),
  lesson(18, 'ibibio-final-retrieval-and-continuation', 'ibibio-market-review', { kind: 'checkpoint', listening: true, forms: BANK, notes: 'Final cumulative retrieval. Continuation routes named: dictionary, LMU demo, UCLA page linked as continuation only (no content, count, word or audio claim taken), teacher or speaker.' }),
]

export const IBIBIO_FOUNDATIONS_PROVENANCE = deepFreeze({
  courseId: 'ibibio-foundations',
  courseTitle: 'Ibibio: Sounds & First Words',
  evidenceCheckedOn: EVIDENCE_CHECKED_ON,
  authoredOn: AUTHORED_ON,
  manifestProposal: { catalogId: 'ibibio-foundations', pathName: 'Ibibio', subject: 'Ibibio language', lessonCount: 18, moduleCount: 6, level: 'beginner', sourceIds: ['uyo-bielefeld-ibibio-dictionary', 'lmu-ibibio-tone-demo', 'ucla-ibibio-archive'], availability: 'decided by root' },
  sources: [
    {
      id: 'uyo-bielefeld-ibibio-dictionary',
      title: 'Uyo–Bielefeld Ibibio Dictionary (Urua, Ekpenyong, Gibbon, 2004)',
      url: DICT_URL,
      owner: 'University of Uyo and Universität Bielefeld',
      edition: 'Preprint draft V01, 13 June 2004',
      pdfPages: 132,
      variety: dialectDeclared.variety,
      sourceStatus,
      rawPdfSha256: RAW_PDF_SHA256,
      audio: { status: 'none' },
      nativeReviewed,
    },
    {
      id: 'lmu-ibibio-tone-demo',
      title: 'LMU Munich Ibibio tone demo',
      url: LMU_URL,
      owner: 'Ludwig-Maximilians-Universität München',
      variety: 'Phonetic demonstration forms, not confirmed as practical orthography; not course vocabulary',
      sourceStatus: { state: 'no-reuse-licence-found', basis: 'Cited and linked only; audio is not bundled.', checkedOn: EVIDENCE_CHECKED_ON },
      audio: { status: 'link-only', url: LMU_URL, checkedOn: EVIDENCE_CHECKED_ON, files: lmuDemonstrations.map(item => item.audio) },
      demonstrations: lmuDemonstrations,
      nativeReviewed,
    },
    {
      id: 'ucla-ibibio-archive',
      title: 'UCLA Phonetics Archive: Ibibio',
      url: UCLA_URL,
      owner: 'UCLA Phonetics Lab Archive',
      variety: 'Not assessed. Link-only continuation; no string in the course is taken from it.',
      sourceStatus: { state: 'unverified', basis: 'No row data in this authoring pass and no worker retrieval succeeded; no count is cited.', checkedOn: null },
      audio: { status: 'link-only-unverified', url: UCLA_URL, checkedOn: null },
      nativeReviewed,
    },
  ],
  dialectDeclared,
  continuationLinks,
  bank: BANK,
  derivedPublicationNotes: [
    'All target-language strings are short factual dictionary entries (basic Latin, NFC-stable) with page-level provenance; lesson prose, questions and practice are Bloom-original. No dictionary definitions are reproduced.',
    'No Bloom-composed exchange, sentence, greeting, introduction or dialogue exists in the course, so no pragmatic review is required for ordinary dictionary facts.',
    'Dictionary page numbers are PDF pages as recorded in the research evidence note.',
    'No claim of native review, pronunciation assessment, fluency, conversational readiness or audio redistribution is made.',
  ],
  lessons,
})

// Derives readiness from record fields. Ordinary source-verified dictionary facts do not require native review; Bloom-composed exchanges would.
export function derivePublicationReady(record: IbibioPublicationRecord): { ready: boolean; blockers: string[] } {
  const blockers: string[] = []
  if (record.sourceVerified?.state !== 'primary') blockers.push('Source text not yet read directly at the cited PDF page (state is not primary).')
  if (!record.rawBytesHash) blockers.push('No raw-byte hash recorded.')
  if (record.audioLinked?.url && !record.audioLinked.checkedOn) blockers.push('Linked audio URL has no recent check date.')
  if (record.bloomComposed && record.nativeReviewed?.state !== 'reviewed') blockers.push('Bloom-composed exchange has no native pragmatic review.')
  return { ready: blockers.length === 0, blockers }
}
