// Standalone provenance sidecar for the Hausa Foundations course. It is not imported by the course, loader or validator.
// Evidence base: the Peace Corps/Niger PDF was retrieved and its cited pages were read on 2026-10-22. The lesson prose is original; short forms and grammar facts retain page-level provenance here.
// Copyright boundary: PDF p3 says the packet's history prose was adapted from Teach Yourself Hausa (1994). The course does not use that history section.
// publicationReady is derived by derivePublicationReady(), never entered by hand.

const ACCESSED_ON = '2026-10-22'
const PDF_URL = 'https://fsi-languages.yojik.eu/languages/PeaceCorps/Hausa/NE_Hausa_Language_Lessons.pdf'
const AUDIO_DIRECTORY_URL = 'https://fsi-languages.yojik.eu/languages/PeaceCorps/Hausa/'
const FSI_URL = 'https://fsi-languages.yojik.eu/languages/FSI/fsi-hausa.html'
const UPSTREAM_PDF_URL = 'https://files.peacecorps.gov/multimedia/audio/languagelessons/niger/NE_Hausa_Language_Lessons.pdf'
const RAW_PDF_SHA256 = '6b6c0cf2ed58647d2b30291a04ac74971ce7507258e467e2432aedc93ae5a79b'

const deepFreeze = <T>(value: T): T => {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) { Object.freeze(value); Object.values(value).forEach(deepFreeze) }
  return value
}

const dialectDeclared = {
  variety: 'Niger Hausa as printed in Peace Corps/Niger, An Introduction to the Hausa Language (April 2006), written for volunteers in Niger',
  standardNote: 'The course makes no claim about which Hausa is standard, sole or universal. It teaches no statement from the packet’s history section.',
  regionalNote: 'The packet flags regional variation around Zinder and farther west in Niger (p5) and shows west/east alternatives shina/yana (p17). Bloom has no gloss for shina or yana in its evidence, so neither is taught as usable.',
  orthographyPolicy: 'Source print is preserved. Apostrophe-like spellings b’, d’, k’, ’y and the pair ts are kept as printed. No conversion to hooked letters without another checked orthography source.',
  tonePolicy: 'No tone or length marks are added. The page spelling is a recognition aid, not a pronunciation guide. Learners follow linked audio and teacher feedback.',
}

// Records the excluded section so no later pass reintroduces it.
const copyrightBoundary = {
  excludedSection: 'History prose',
  pdfPage: '3',
  note: 'PDF p3 says the history prose was adapted from Teach Yourself Hausa (1994). Bloom does not reproduce, paraphrase or teach from that section, including its statement about a standard dialect. Only short phrase forms, frames and drill facts are used.',
}

const sourceStatus = {
  state: 'public-domain-basis-stated-by-mirror',
  basis: 'The FSI/Yojik page says it treats its FSI/DLI/Peace Corps content as public domain. This is the mirror’s statement and has not been independently confirmed against the Peace Corps original.',
  checkedOn: ACCESSED_ON,
}

const audioLinked = {
  url: AUDIO_DIRECTORY_URL,
  checkedOn: ACCESSED_ON,
  note: 'The public directory listing shows all 24 lesson MP3 file names (root-verified). Only tracks 1 and 24 were individually fetched and returned HTTP 200; the other tracks are directory-listed, not individually checked.',
}

const audioLicensed = {
  state: 'link-only',
  licence: 'Public-domain basis stated by the FSI/Yojik mirror and not independently confirmed. Bloom links to the tracks and does not bundle, host, edit or redistribute them.',
  grantDocument: null,
}

const nativeReviewed = {
  state: 'not-reviewed',
  reviewerRole: null,
  variety: null,
  scope: [],
  reviewedOn: null,
}

interface HausaForm { text: string; gloss: string; pdfPages: string }
interface HausaBuiltForm extends HausaForm { frame: string }
interface HausaClaim { id: string; summary: string; pdfPages: string }
interface HausaLessonParts { forms?: HausaForm[]; builtForms?: HausaBuiltForm[]; claims?: HausaClaim[]; roleTask?: boolean; unattestedAdjacencies?: string[]; listening?: boolean; notes?: string }
interface HausaPublicationRecord { sourceVerified?: { state?: string }; rawBytesHash?: string; audioLinked?: { url?: string | null; checkedOn?: string | null }; roleTask?: boolean; unattestedAdjacencies?: unknown[] }

const form = (text: string, gloss: string, pdfPages: string): HausaForm => ({ text, gloss, pdfPages })
// Frame-built forms are transparent substitutions into a source-described frame, not source-printed sentences.
const built = (text: string, gloss: string, frame: string, pdfPages: string): HausaBuiltForm => ({ text, gloss, frame, pdfPages })

const lesson = (lessonNumber: number, lessonId: string, moduleId: string, parts: HausaLessonParts) => {
  const forms = parts.forms || []
  const builtForms = parts.builtForms || []
  const claims = parts.claims || []
  const pages = [...forms, ...builtForms, ...claims].map(item => item.pdfPages).filter(Boolean)
  return {
    assetId: `hausa-foundations:${lessonId}`,
    kind: 'lesson',
    lessonNumber,
    lessonId,
    moduleId,
    forms,
    builtForms,
    grammarClaims: claims,
    // roleTask marks a source-phrase retrieval/role-card task; unattestedAdjacencies lists any spoken pairing it asserts without source support (none for the four tasks below).
    roleTask: Boolean(parts.roleTask),
    unattestedAdjacencies: parts.unattestedAdjacencies || [],
    linkLedListening: Boolean(parts.listening),
    textNfc: [...forms, ...builtForms].map(item => item.text.normalize('NFC')),
    rawBytesHash: RAW_PDF_SHA256,
    sourceVerified: { state: 'primary', url: PDF_URL, location: pages.length ? `PDF pages ${[...new Set(pages)].join('; ')}` : 'No target-language form; course-level source statements', checkedOn: ACCESSED_ON },
    nativeReviewed,
    audioLinked: parts.listening ? audioLinked : { url: null, checkedOn: null },
    audioLicensed,
    dialectDeclared,
    notes: parts.notes || '',
  }
}

const claim = (id: string, summary: string, pdfPages: string): HausaClaim => ({ id, summary, pdfPages })

const lessons = [
  lesson(1, 'hausa-variety-and-limits', 'hausa-sounds-variety', { claims: [claim('variety-niger', 'Packet is Peace Corps/Niger, written for volunteers in Niger, and its pronunciation section flags regional variation. The history section (adapted from Teach Yourself Hausa per PDF p3) is excluded, including its statement about a standard dialect.', '3; 5')], notes: 'Course-level variety declaration. No target-language form. The Niger/volunteer designation comes from the packet’s title and introduction; its page is not separately recorded.' }),
  lesson(2, 'hausa-vowels-special-sounds', 'hausa-sounds-variety', { listening: true, claims: [claim('vowels-special-sounds', 'Five vowels with letter-to-sound examples; special sounds printed as b’, d’, k’, ts, ’y; warning that listening and imitation are necessary.', '5')], forms: [form('b’', 'special sound as printed', '5'), form('d’', 'special sound as printed', '5'), form('k’', 'special sound as printed', '5'), form('ts', 'listed with special sounds', '5'), form('’y', 'special sound as printed', '5')], notes: 'No vowel quality or length claim is made; learners listen to the track. The lessons do not say which words contain special sounds.' }),
  lesson(3, 'hausa-regional-variation', 'hausa-sounds-variety', { listening: true, claims: [claim('regional-variation', 'Pronunciation section flags regional variation around Zinder and farther west in Niger; page 17 assigns shina to the west and yana to the east.', '5; 17')], forms: [], notes: 'shina and yana (west/east alternatives, p17) have no meaning gloss in the evidence and are no longer named in learner text. The lesson teaches a listening-and-comparing habit and notes that regional differences are normal.' }),
  lesson(4, 'hausa-sounds-checkpoint', 'hausa-sounds-variety', { listening: true, forms: [form('k’', 'special sound as printed', '5')] }),
  lesson(5, 'hausa-first-greeting', 'hausa-greetings', { listening: true, forms: [form('Sannu!', 'Hello / hi', '6–7'), form('Ina kwana?', 'Good morning / did you sleep well?', '6, 8'), form('Lahiya lau.', 'In health / health is good', '6, 8')], notes: 'Lahiya lau is taught as the reply listed beside the wellbeing questions (pp6, 8), by co-location. lahiya is the packet’s print.' }),
  lesson(6, 'hausa-home-and-work-greetings', 'hausa-greetings', { listening: true, forms: [form('Ina gida?', 'How is the house/family?', '6, 8'), form('Gida lahiya lau.', 'The family is in health', '8'), form('Ina aiki?', 'How is the work?', '6, 8'), form('Aiki da godiya.', 'Grateful for the work / no problem', '6, 8'), form('Na gode!', 'I am grateful / thanks', '8')], notes: 'Question-reply pairings are by listing on the same pages. No use of Na gode inside a greeting is claimed.' }),
  lesson(7, 'hausa-leave-taking', 'hausa-greetings', { listening: true, forms: [form('Sai anjima.', 'See you later', '6, 8'), form('Sai gobe.', 'See you tomorrow', '8'), form('Mu kwana lahiya.', 'Good night / may we sleep in health', '8'), form('Gobe', 'tomorrow', '9–10')], notes: 'Partings are chosen by their packet gloss only; no time-of-day scenes are asserted.' }),
  lesson(8, 'hausa-greetings-checkpoint', 'hausa-greetings', { listening: true, roleTask: true, forms: [form('Sannu!', 'Hello / hi', '6–7'), form('Ina kwana?', 'Good morning / did you sleep well?', '6, 8'), form('Lahiya lau.', 'In health / health is good', '6, 8'), form('Ina gida?', 'How is the house/family?', '6, 8'), form('Gida lahiya lau.', 'The family is in health', '8'), form('Ina aiki?', 'How is the work?', '6, 8'), form('Aiki da godiya.', 'Grateful for the work / no problem', '6, 8'), form('Sai anjima.', 'See you later', '6, 8'), form('Sai gobe.', 'See you tomorrow', '8'), form('Mu kwana lahiya.', 'Good night / may we sleep in health', '8')], notes: 'Greeting cards: question-to-listed-reply matching and parting-by-gloss. What is said back to Sannu! is a listen/ask gap. Not native-reviewed; no native review is claimed.' }),
  lesson(9, 'hausa-saying-your-name', 'hausa-introductions-repair', { listening: true, forms: [form('Sunana Mani.', 'My name is Mani', '6'), form('Mi sunanka?', 'What is your name? (to a male)', '6'), form('Mi sunanki?', 'What is your name? (to a female)', '6')], builtForms: [built('Sunana + learner name', 'My name is …', 'Sunana Mani.', '6')], notes: 'The -ka/-ki difference is described only as a difference in the last printed letter.' }),
  lesson(10, 'hausa-where-from', 'hausa-introductions-repair', { listening: true, forms: [form('Daga ina kake?', 'Where are you from? (to a male)', '8'), form('Daga ina kike?', 'Where are you from? (to a female)', '8'), form('Mi sunanka?', 'What is your name? (to a male)', '6'), form('Mi sunanki?', 'What is your name? (to a female)', '6')], notes: 'No model answer is in the evidence packet and none is supplied; the lesson sends learners to a teacher or speaker, and names no track as holding answers.' }),
  lesson(11, 'hausa-repair-phrases', 'hausa-introductions-repair', { listening: true, forms: [form('Ina jin Hausa kadan kadan.', 'I understand/hear a little Hausa', '8'), form('Ban gane ba.', 'I do not understand', '8'), form('Ban sani ba.', 'I do not know', '8'), form('Fadi sannu sannu.', 'Speak slowly', '8'), form('Na gode!', 'I am grateful / thanks', '8'), form('Sannu!', 'Hello / hi', '6–7'), form('Nawa nawa ne?', 'How much is each?', '13')] }),
  lesson(12, 'hausa-introductions-checkpoint', 'hausa-introductions-repair', { listening: true, roleTask: true, forms: [form('Sannu!', 'Hello / hi', '6–7'), form('Mi sunanka?', 'What is your name? (to a male)', '6'), form('Mi sunanki?', 'What is your name? (to a female)', '6'), form('Sunana Mani.', 'My name is Mani', '6'), form('Daga ina kake?', 'Where are you from? (to a male)', '8'), form('Daga ina kike?', 'Where are you from? (to a female)', '8'), form('Ban gane ba.', 'I do not understand', '8'), form('Fadi sannu sannu.', 'Speak slowly', '8')], notes: 'Role cards (asker, other person, repair). No dialogue order is asserted; what is said back to Sannu! and the answer about origin are listen/ask gaps. Not native-reviewed; no native review is claimed.' }),
  lesson(13, 'hausa-days-and-today', 'hausa-days-numbers-food', { listening: true, forms: [form('Wace rana ce yau?', 'What day is it?', '9'), form('Yau litinin ce.', 'Today is Monday', '9'), form('Yau', 'today', '9–10'), form('Jiya', 'yesterday', '9–10'), form('Gobe', 'tomorrow', '9–10'), form('Sai gobe.', 'See you tomorrow', '8')], claims: [claim('ce-feminine', 'ce is explained with feminine nouns.', '15–17')], notes: 'Only litinin is evidenced; other weekdays and months are link-led (weekdays/months track, audio 8). Whether litinin is feminine is not shown in the evidence and is not claimed.' }),
  lesson(14, 'hausa-numbers-one-to-five', 'hausa-days-numbers-food', { listening: true, forms: [form('daya', 'one', '10'), form('biyu', 'two', '10'), form('ukku', 'three', '10'), form('hudu', 'four', '10'), form('biyar', 'five', '10')], builtForms: [built('goma sha daya', '11', 'goma sha + unit', '10'), built('goma sha biyu', '12', 'goma sha + unit', '10'), built('goma sha hudu', '14', 'goma sha + unit', '10'), built('goma sha biyar', '15', 'goma sha + unit', '10')], claims: [claim('teens-frame', '11–19 are formed with goma sha …; after twenty, da joins tens and ones.', '10')], notes: 'The word goma and the tens words are not glossed in the packet; only the frame is taught. Tens words and their order are link-led; no order is asserted.' }),
  lesson(15, 'hausa-food-and-liking', 'hausa-days-numbers-food', { listening: true, forms: [form('Ina son abinci.', 'I want food', '14'), form('Kina son kafe?', 'Do you like coffee?', '14'), form('A’a. Ba ni son kafe.', 'No, I do not like coffee', '14')], notes: 'The addressee of Kina son kafe? is not stated and its male counterpart is not in the packet; none is supplied and no addressee is inferred. Only the coffee refusal is attested; no food refusal is supplied.' }),
  lesson(16, 'hausa-days-numbers-food-checkpoint', 'hausa-days-numbers-food', { listening: true, forms: [form('Wace rana ce yau?', 'What day is it?', '9'), form('Yau litinin ce.', 'Today is Monday', '9'), form('Jiya', 'yesterday', '9–10'), form('Yau', 'today', '9–10'), form('Gobe', 'tomorrow', '9–10'), form('daya', 'one', '10'), form('biyar', 'five', '10'), form('Kina son kafe?', 'Do you like coffee?', '14'), form('A’a. Ba ni son kafe.', 'No, I do not like coffee', '14')], builtForms: [built('goma sha biyu', '12', 'goma sha + unit', '10')], notes: 'goma sha biyu is a built form and is described as such in the question.' }),
  lesson(17, 'hausa-how-much', 'hausa-market-places', { listening: true, forms: [form('Nawa ne?', 'How much is it?', '13'), form('Nawa nawa ne?', 'How much is each?', '13'), form('Na gode!', 'I am grateful / thanks', '8')], notes: 'No price answers or CFA amounts are used. Money, measurements, price-question and bargaining tracks are link-led.' }),
  lesson(18, 'hausa-needs-and-wants', 'hausa-market-places', { listening: true, forms: [form('Mi kake so?', 'What do you want? (to a male)', '14'), form('Mi kike bukata?', 'What do you need? (to a female)', '14'), form('Muna so mu tahi kasuwa.', 'We want to go to the market', '14'), form('Ina son abinci.', 'I want food', '14'), form('Babu komi.', 'It is nothing', '14'), form('Daga ina kake?', 'Where are you from? (to a male)', '8'), form('Daga ina kike?', 'Where are you from? (to a female)', '8')], notes: 'Muna so mu tahi kasuwa is taught as a whole glossed phrase; no word-by-word breakdown is given. tahi is printed as in the source and may be spelled differently elsewhere. Babu komi is glossed It is nothing; when it is said is not shown, and no reply-to-thanks use is claimed.' }),
  lesson(19, 'hausa-places-weather-na-forms', 'hausa-market-places', { listening: true, forms: [form('Ina gida.', 'I am at home', '17'), form('Suna kasuwa.', 'They are at the market', '17'), form('Tana da kudi.', 'She has money', '17'), form('Ina da masassara.', 'I have fever', '17'), form('Ina jin Hausa kadan kadan.', 'I understand/hear a little Hausa', '8'), form('Muna so mu tahi kasuwa.', 'We want to go to the market', '14'), form('Ina za ka?', 'Where are you going?', '14')], claims: [claim('na-forms', '-na forms can mark location, state, possession with da, and ongoing action.', '17–18')], notes: 'Weather vocabulary is not taught; it remains link-led through lesson audio 18, and no claim is made about the weather lesson’s forms. The glosses of Ina gida./Suna kasuwa./Tana da kudi./Ina da masassara. are the packet’s own and are not widened. ina is not glossed on its own. Grouping Ina jin Hausa kadan kadan as an ongoing/state -na form is Bloom’s grouping.' }),
  lesson(20, 'hausa-market-dialogue-checkpoint', 'hausa-market-places', { listening: true, roleTask: true, forms: [form('Sannu!', 'Hello / hi', '6–7'), form('Mi kake so?', 'What do you want? (to a male)', '14'), form('Mi kike bukata?', 'What do you need? (to a female)', '14'), form('Ina son abinci.', 'I want food', '14'), form('Nawa ne?', 'How much is it?', '13'), form('Na gode!', 'I am grateful / thanks', '8'), form('Babu komi.', 'It is nothing', '14')], notes: 'Stall role cards (seller, customer). No adjacency is asserted: the reply to Sannu!, the price and what follows thanks are listen/ask gaps. Babu komi is a standalone card with no stated context. Not native-reviewed; no native review is claimed.' }),
  lesson(21, 'hausa-identity-and-negation', 'hausa-grammar-recognition', { listening: true, forms: [form('Yau litinin ce.', 'Today is Monday', '9'), form('Nawa ne?', 'How much is it?', '13'), form('Su ba Amerikawa ba ne.', 'They are not Americans', '16'), form('Su ba Amerikawa ne ba.', 'They are not Americans', '16'), form('Ban gane ba.', 'I do not understand', '8'), form('Ban sani ba.', 'I do not know', '8'), form('A’a. Ba ni son kafe.', 'No, I do not like coffee', '14')], claims: [claim('ne-ce', 'ce with feminine nouns; ne with masculine and plural nouns.', '15–17'), claim('ba-ba', 'The source gives two ba … ba orders for negated ne/ce identity sentences.', '16')], notes: 'Nawa ne? is presented as a whole phrase containing ne, not analysed.' }),
  lesson(22, 'hausa-future-past-recognition', 'hausa-grammar-recognition', { listening: true, forms: [form('Ina za ka?', 'Where are you going?', '14'), form('na', 'completed pronoun form', '18 onward'), form('mun', 'completed pronoun form', '18 onward'), form('kin', 'completed pronoun form', '18 onward'), form('kun', 'completed pronoun form', '18 onward'), form('ka', 'completed pronoun form', '18 onward'), form('ta', 'completed pronoun form', '18 onward'), form('sun', 'completed pronoun form', '18 onward'), form('ya', 'completed pronoun form', '18 onward')], claims: [claim('future-za', 'Future forms use za before the pronoun; a future negative uses ba … ba.', '18'), claim('completed-pronouns', 'Completed meaning is carried by completed pronoun forms.', '18 onward')], notes: 'Recognition only. Na gode is explicitly not used as evidence for completed tense. Ina za ka? is matched to the za frame by its printed shape; the packet’s own analysis of that phrase is not claimed and its addressee is not stated.' }),
  lesson(23, 'hausa-grammar-checkpoint', 'hausa-grammar-recognition', { listening: true, forms: [form('Yau litinin ce.', 'Today is Monday', '9'), form('Nawa ne?', 'How much is it?', '13'), form('Su ba Amerikawa ba ne.', 'They are not Americans', '16'), form('Su ba Amerikawa ne ba.', 'They are not Americans', '16'), form('Ina gida.', 'I am at home', '17'), form('Suna kasuwa.', 'They are at the market', '17'), form('Ina za ka?', 'Where are you going?', '14')], claims: [claim('grammar-summary', 'ne/ce, sourced ba … ba orders, -na forms and za future as in lessons 21–22.', '15–18')] }),
  lesson(24, 'hausa-supported-exchange-project', 'hausa-review-continuation', { listening: true, roleTask: true, forms: [form('Sannu!', 'Hello / hi', '6–7'), form('Mi sunanki?', 'What is your name? (to a female)', '6'), form('Mi sunanka?', 'What is your name? (to a male)', '6'), form('Daga ina kake?', 'Where are you from? (to a male)', '8'), form('Daga ina kike?', 'Where are you from? (to a female)', '8'), form('Mi kike bukata?', 'What do you need? (to a female)', '14'), form('Mi kake so?', 'What do you want? (to a male)', '14'), form('Ina son abinci.', 'I want food', '14'), form('Nawa ne?', 'How much is it?', '13'), form('Na gode!', 'I am grateful / thanks', '8'), form('Sai gobe.', 'See you tomorrow', '8')], builtForms: [built('Sunana + learner name', 'My name is …', 'Sunana Mani.', '6')], notes: 'Learner-chosen role cards (asker, seller, customer) with a male/female consistency check. Replies, prices and origin answers are listen/ask gaps. Not native-reviewed; no native review is claimed.' }),
  lesson(25, 'hausa-listening-self-recording', 'hausa-review-continuation', { listening: true, notes: 'Link-led listening to the greeting-dialogue, repair-expressions and price-questions tracks (6, 7, 15). These tracks are directory-listed but were not individually fetched. No target-language form added; no pronunciation grading.' }),
  lesson(26, 'hausa-review-next-steps', 'hausa-review-continuation', { listening: true, claims: [claim('continuation', 'FSI Hausa Basic Course: 419 pages plus ten tape units on the FSI/Yojik page, which treats its content as public domain.', 'FSI/Yojik page')], notes: 'Continuation routes named: source PDF and tracks, the FSI Hausa Basic Course archive page, and a teacher or tutor. No other published course or programme is named because none is verified in the evidence. No target-language form added.' }),
]

export const HAUSA_FOUNDATIONS_PROVENANCE = deepFreeze({
  courseId: 'hausa-foundations',
  courseTitle: 'Hausa Foundations',
  accessedOn: ACCESSED_ON,
  manifestProposal: { catalogId: 'hausa-foundations', pathName: 'Hausa', subject: 'Hausa language', lessonCount: 26, moduleCount: 7, level: 'beginner', sourceIds: ['peace-corps-niger-hausa', 'peace-corps-niger-hausa-audio', 'fsi-hausa-basic'], availability: 'decided by root' },
  sources: [
    {
      id: 'peace-corps-niger-hausa',
      title: 'An Introduction to the Hausa Language (Peace Corps/Niger, April 2006)',
      url: PDF_URL,
      upstreamUrl: UPSTREAM_PDF_URL,
      upstreamNote: 'Upstream Peace Corps address recorded from the research plan; not read in this pass.',
      pdfPages: 19,
      variety: dialectDeclared.variety,
      sourceStatus,
      copyrightBoundary,
      rawPdfSha256: RAW_PDF_SHA256,
      audio: { trackCount: 24, status: 'link-only', url: AUDIO_DIRECTORY_URL, checkedOn: ACCESSED_ON, individuallyChecked: [1, 24], trackMap: { 1: 'pronunciation', 2: 'greeting vocabulary', 3: 'typical greetings', 4: 'short greetings', 5: 'leave-taking', 6: 'greeting dialogue', 7: 'repair expressions', 8: 'weekdays and months', 9: 'time', 10: 'numbers 1–20', 11: 'numbers 21–1,000,000', 12: 'money', 13: 'food', 14: 'measurements', 15: 'price questions', 16: 'needs', 17: 'bargaining', 18: 'weather', 19: 'ne/ce', 20: 'negation', 21: '-na forms', 22: 'future', 23: 'past', 24: 'past negative' }, note: 'The PDF table of contents maps each numbered lesson to the same-numbered audio file. The public directory listing shows all 24 MP3 file names (root-verified). Only tracks 1 and 24 were individually fetched (HTTP 200); the other tracks are directory-listed, not individually checked.' },
      nativeReviewed,
    },
    {
      id: 'peace-corps-niger-hausa-audio',
      title: 'Peace Corps/Niger Hausa lesson audio directory',
      url: AUDIO_DIRECTORY_URL,
      sourceStatus,
      audio: { trackCount: 24, status: 'link-only', checkedOn: ACCESSED_ON, individuallyChecked: [1, 24], note: 'All 24 file names are listed in the directory; only tracks 1 and 24 returned HTTP 200 when fetched.' },
      nativeReviewed,
    },
    {
      id: 'fsi-hausa-basic',
      title: 'FSI Hausa Basic Course (archive page)',
      url: FSI_URL,
      pdfPages: null,
      variety: 'Not assessed. Referenced as a continuation route only; no string in the course is taken from it.',
      sourceStatus,
      audio: { status: 'link-only', note: 'Ten tape units are described on the page; none are used or bundled.' },
      nativeReviewed,
    },
  ],
  dialectDeclared,
  derivedPublicationNotes: [
    'All target-language strings are short factual phrases and frames from the evidence packet; lesson prose, questions and retrieval practice are Bloom-original.',
    'Frame-built forms are limited to transparent sourced patterns such as a learner name or the 11–19 number frame and remain marked in the sidecar.',
    'Lessons 8, 12, 20 and 24 are source-phrase retrieval and role-card tasks. They assert no spoken adjacency beyond pairings the packet lists together; other replies are marked listen/ask gaps. They are flagged roleTask, are not native-reviewed, and need no native-review gate.',
    'The packet’s history section (adapted from Teach Yourself Hausa per PDF p3) is excluded, including its statement about a standard dialect.',
    'The public-domain basis is the FSI/Yojik mirror’s statement and has not been independently confirmed.',
    'No claim of native review, automatic pronunciation assessment, fluency, universal dialect coverage or audio redistribution is made.',
  ],
  lessons,
})

// Derives readiness from record fields. Source-verified facts and role-card retrieval tasks need no native review (none is claimed); a role task is blocked only if it asserts a spoken adjacency the source does not attest.
export function derivePublicationReady(record: HausaPublicationRecord): { ready: boolean; blockers: string[] } {
  const blockers: string[] = []
  if (record.sourceVerified?.state !== 'primary') blockers.push('Source text not yet read directly at the cited PDF page (state is not primary).')
  if (!record.rawBytesHash) blockers.push('No raw-byte hash recorded.')
  if (record.audioLinked?.url && !record.audioLinked.checkedOn) blockers.push('Linked audio URL has no recent check date.')
  if (record.roleTask && record.unattestedAdjacencies?.length) blockers.push('Role-card task asserts spoken adjacencies the source does not attest.')
  return { ready: blockers.length === 0, blockers }
}
