import { examReferences } from './examEntries.js'
import type { CatalogReference, CourseSource } from '../domain.js'
// The only external links a library course may carry. They are metadata for "keep exploring"; no text from these pages is stored.
// Verified 2026-10-22. Keep this list in step with the validator: a course source must match one of these addresses exactly.
export const REFERENCES: Record<string, CatalogReference> = {
  'mdn-learn-web-development': { title: 'MDN Learn Web Development', owner: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development' },
  'mdn-javascript': { title: 'MDN JavaScript', owner: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
  'mdn-accessibility': { title: 'MDN Accessibility', owner: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility' },
  'w3c-wai-forms': { title: 'W3C WAI Forms Tutorial', owner: 'W3C Web Accessibility Initiative', url: 'https://www.w3.org/WAI/tutorials/forms/' },
  'nodejs-learn': { title: 'Node.js Learn', owner: 'Node.js', url: 'https://nodejs.org/learn' },
  'nodejs-introduction': { title: 'Introduction to Node.js', owner: 'Node.js', url: 'https://nodejs.org/learn/getting-started/introduction-to-nodejs' },
  'postgresql-tutorial': { title: 'PostgreSQL tutorial', owner: 'PostgreSQL Global Development Group', url: 'https://www.postgresql.org/docs/current/tutorial-start.html' },
  'postgresql-sql': { title: 'PostgreSQL SQL tutorial', owner: 'PostgreSQL Global Development Group', url: 'https://www.postgresql.org/docs/current/tutorial-sql.html' },
  'british-council-free-resources': { title: 'LearnEnglish free resources', owner: 'British Council', url: 'https://learnenglish.britishcouncil.org/free-resources' },
  'british-council-vocabulary': { title: 'LearnEnglish vocabulary', owner: 'British Council', url: 'https://learnenglish.britishcouncil.org/free-resources/vocabulary' },
  'british-council-a1-listening': { title: 'A1 listening', owner: 'British Council LearnEnglish', url: 'https://learnenglish.britishcouncil.org/free-resources/listening/a1' },
  'british-council-starting-out': { title: 'Starting Out video series', owner: 'British Council LearnEnglish', url: 'https://learnenglish.britishcouncil.org/free-resources/general/video-series/starting-out' },
  'british-council-meeting-team': { title: 'Meeting a new team member', owner: 'British Council LearnEnglish', url: 'https://learnenglish.britishcouncil.org/free-resources/listening/a1/meeting-new-team-member' },
  'british-council-ordering-cafe': { title: 'Ordering in a café', owner: 'British Council LearnEnglish', url: 'https://learnenglish.britishcouncil.org/free-resources/listening/a1/ordering-cafe' },
  'british-council-b1-listening': { title: 'B1 listening', owner: 'British Council LearnEnglish', url: 'https://learnenglish.britishcouncil.org/free-resources/listening/b1' },
  'british-council-phone-customer': { title: 'A phone call from a customer', owner: 'British Council LearnEnglish', url: 'https://learnenglish.britishcouncil.org/free-resources/listening/b1/phone-call-customer' },
  'british-council-team-diversity': { title: 'A team meeting about diversity', owner: 'British Council LearnEnglish', url: 'https://learnenglish.britishcouncil.org/free-resources/listening/b1/team-meeting-about-diversity' },
  'british-council-making-decision': { title: 'Making a decision', owner: 'British Council LearnEnglish', url: 'https://learnenglish.britishcouncil.org/free-resources/listening/b1/making-decision' },
  'peace-corps-niger-hausa': { title: 'An Introduction to the Hausa Language (Peace Corps/Niger, April 2006)', owner: 'Peace Corps/Niger via FSI/Yojik mirror', url: 'https://fsi-languages.yojik.eu/languages/PeaceCorps/Hausa/NE_Hausa_Language_Lessons.pdf' },
  'peace-corps-niger-hausa-audio': { title: 'Peace Corps/Niger Hausa lesson audio directory', owner: 'Peace Corps/Niger via FSI/Yojik mirror', url: 'https://fsi-languages.yojik.eu/languages/PeaceCorps/Hausa/' },
  'fsi-hausa-basic': { title: 'FSI Hausa Basic Course (archive page)', owner: 'FSI/Yojik archive', url: 'https://fsi-languages.yojik.eu/languages/FSI/fsi-hausa.html' },
  'language-profiles-yoruba': { title: 'Yoruba language profile and basic phrases', owner: 'Language Profiles Project', url: 'https://languageprofiles.ca/home/yoruba/' },
  'fsi-yoruba-basic': { title: 'FSI Yoruba Basic Course: Student Text', owner: 'Foreign Service Institute via FSI/Yojik archive', url: 'https://fsi-languages.yojik.eu/languages/FSI/Yoruba/Basic/FSI%20-%20Yoruba%20Basic%20Course%20-%20Student%20Text.pdf' },
  'ut-yoruba-yemi': { title: 'Yorùbá Yé Mi', owner: 'University of Texas at Austin COERLL', url: 'https://coerll.utexas.edu/yemi/' },
  'harvard-elias-igbo-greetings': { title: 'ELIAS beginning Igbo: greetings and responses', owner: 'Harvard University (ELIAS), copyright 2018', url: 'https://elias.fas.harvard.edu/languages/igbo/beginning/3/greetings-and-responses' },
  'harvard-elias-igbo-introductions': { title: 'ELIAS beginning Igbo: introducing self and others', owner: 'Harvard University (ELIAS), copyright 2018', url: 'https://elias.fas.harvard.edu/languages/igbo/beginning/3/introducing-self-and-others' },
  'harvard-elias-igbo-time': { title: 'ELIAS beginning Igbo: telling time', owner: 'Harvard University (ELIAS), copyright 2018', url: 'https://elias.fas.harvard.edu/languages/igbo/beginning/9/telling-time' },
  'harvard-elias-igbo-routine': { title: 'ELIAS beginning Igbo: daily routine', owner: 'Harvard University (ELIAS), copyright 2018', url: 'https://elias.fas.harvard.edu/languages/igbo/beginning/12/daily-routine' },
  'unn-igbo-course': { title: 'UNN Igbo course (public course page)', owner: 'University of Nigeria, Nsukka e-learning', url: 'https://elearning.unn.edu.ng/course.php?id=44' },
  'peace-corps-igbo-guide': { title: 'Peace Corps/ERIC Igbo guide (continuation pointer only)', owner: 'Peace Corps/ERIC via Yojik mirror', url: 'https://yojik.eu/languages/PeaceCorps/Igbo/ED233567.pdf' },
  'uyo-bielefeld-ibibio-dictionary': { title: 'Uyo–Bielefeld Ibibio dictionary', owner: 'Dafydd Gibbon, Eno-Abasi Urua and Etim Ekpenyong', url: 'https://wwwhomes.uni-bielefeld.de/gibbon/Dafydd_Gibbon_Publication_PDFs/2004_Gibbon_Urua_Ekpenyong_Ibibio_Dictionary01.pdf' },
  'lmu-ibibio-tone-demo': { title: 'Ibibio tone demonstration', owner: 'LMU Munich Institute of Phonetics', url: 'https://www.phonetik.uni-muenchen.de/studium/skripten/languagedemos/Demos/ibibio.html' },
  'ucla-ibibio-archive': { title: 'UCLA Ibibio language archive', owner: 'UCLA Phonetics Lab Archive', url: 'https://archive.phonetics.ucla.edu/Language/IBB/ibb.html' },
}

Object.assign(REFERENCES, Object.fromEntries(examReferences.map(({ id, ...reference }) => [id, reference])))

export const ALLOWED_REFERENCE_URLS = new Set(Object.values(REFERENCES).map(reference => reference.url))

// Turns reference keys into ordinary course sources. The id is the key, so it stays stable across revisions.
export function referenceSources(keys: string[]): CourseSource[] {
  return keys.map(key => {
    const reference = REFERENCES[key]
    if (!reference) throw new Error(`Unknown reference ${key}.`)
    return { id: key, title: reference.title, owner: reference.owner, url: reference.url, summary: '', kind: 'reference-link' }
  })
}
