# Bloom Nigerian-language curriculum plan

Research checkpoint: 22–23 October 2026. This plan covers Hausa, Igbo, Yorùbá and Ibibio. It records the source and authoring boundaries for three completed, audited units and the separate Yorùbá evidence pass. A completed unit is still subject to root-owned shared catalog integration.

The initial design target was a 26-lesson practical foundation for each language. Evidence density ultimately set the honest size: 26 Hausa lessons, 18 Igbo lessons and 18 Ibibio sound-and-word lessons. Bloom must not turn an English syllabus, a topic list, a search snippet or a remembered translation into a language course.

## Current decision

| Language | Safe state now | Reason |
|---|---|---|
| Hausa | Authored and audited: 26 source-led lessons | The Peace Corps/Niger PDF yielded a page-cited phrase and grammar bank plus 24 aligned public audio tracks. The course is explicitly labelled “Niger source,” preserves the packet's spellings, excludes the packet's history prose and does not claim native review, automatic pronunciation grading or any standard or universal variety. |
| Igbo | Authored and audited: 18 source-led lessons | UNN plus Harvard ELIAS support reliable UTF-8 greetings, introductions, pronouns, time and routine forms and six public health/courtesy phrases. The course preserves source print differences, uses attested pairs or explicitly labelled Bloom gloss matches, and does not pad the missing food, shopping, directions or permission topics. |
| Yorùbá | Separate extraction/authoring unit owns the current decision | This document retains the earlier Yé Mi link-only boundary. A later FSI visual-extraction pass is tracked separately and must preserve tone marks and dot-below characters without copying protected course expression. |
| Ibibio | Authored and audited: 18-lesson sound-and-word course; sentence course remains gated | The Uyo–Bielefeld dictionary supplies Essien standard orthography, IPA/SAMPA fields, five tone categories and a page-checked bank of 26 headword prints representing 28 entries. LMU adds linked tone audio. No source-backed greetings, introductions, sentence grammar or realistic dialogue is claimed. |

No course should promise fluency. A completed foundation means the learner can retrieve a declared set of words and frames, understand their limited scope, rehearse short supported exchanges, and follow a clear route to further study.

## Authoring labels

- **A — authorable:** Bloom may write original explanation and retrieval practice around source-supported facts or exact strings.
- **L — link-led:** Bloom may give an original listening/speaking task that sends the learner to the public source. The source media is not bundled, transcribed wholesale or adapted.
- **G — gated:** the lesson target is useful, but no target-language text ships until the named evidence gate is met.

Each lesson still needs Bloom's existing multiple-choice/self-check shape. Speaking tasks are honest rehearsal or self-recording prompts; Bloom does not grade pronunciation. A source link is not native review. Bloom-composed dialogue must be labelled as composition, supported at the component level and scoped to what its evidence and review status establish; ordinary source-verified facts do not require a blanket human-review gate.

## Default 26-lesson foundation spine

The four plans share a navigable seven-module spine. The status of each target differs by language.

| Lesson | Module | Teachable target |
|---:|---|---|
| 1 | Sounds and writing | Declare the variety, script and what the course can establish. |
| 2 | Sounds and writing | Recognise language-specific letters or marks without stripping Unicode distinctions. |
| 3 | Sounds and writing | Hear the sound or tone contrast supported by the selected audio source. |
| 4 | Sounds and writing | Retrieve the writing and listening distinctions in a checkpoint. |
| 5 | Greetings and introductions | Use one general greeting or wellbeing frame. |
| 6 | Greetings and introductions | Choose a time-of-day or situation-appropriate greeting. |
| 7 | Greetings and introductions | Exchange names or identities using a sourced frame. |
| 8 | Greetings and introductions | Rehearse a short greeting exchange and complete a retrieval checkpoint. |
| 9 | People, numbers and time | Refer to people or family with a small supported set. |
| 10 | People, numbers and time | Retrieve numbers used in an everyday task. |
| 11 | People, numbers and time | Interpret a supported time or date frame. |
| 12 | People, numbers and time | Complete a mixed people, number and time checkpoint. |
| 13 | Food and market | Name a small set of source-supported foods or quantities. |
| 14 | Food and market | Ask or recognise a price using a verified frame. |
| 15 | Food and market | Rehearse an original market interaction built only from verified parts. |
| 16 | Food and market | Complete a food and market retrieval checkpoint. |
| 17 | Daily life and places | Recognise or use a small set of routine verbs. |
| 18 | Daily life and places | Refer to supported places such as home, classroom, hotel or market. |
| 19 | Daily life and places | Ask for or follow a simple location/direction frame. |
| 20 | Daily life and places | Complete a routine and place checkpoint. |
| 21 | Questions, negation and repair | Recognise a verified question pattern. |
| 22 | Questions, negation and repair | Recognise a verified negative or inability pattern. |
| 23 | Questions, negation and repair | Use a supported repair, thanks or sympathy expression. |
| 24 | Review project | Rehearse a short source-supported exchange and answer a comprehension check. |
| 25 | Review and continuation | Complete a linked listening/self-recording task with an honest comparison rubric. |
| 26 | Review and continuation | Review the foundation set and choose the next named study route. |

## Igbo: authored 18-lesson source-led foundation

**Declared variety:** UNN declares Igbo-Izugbe, based on Owerri and Umuahia, and warns that Igbo dialects are not all mutually intelligible. Harvard ELIAS supplies additional short forms, but Bloom does not claim its pages describe the identical variety. The Peace Corps/ERIC “Compromise Igbo” guide is a continuation and variety-caution pointer only because its extracted text corrupts Igbo characters.

**Orthographic policy:** preserve dot-below letters such as `ị`, `ọ` and `ụ` exactly in Unicode NFC. Keep source print differences such as `gi`/`gị`, `Anyi`/`anyị`, `Kedunu?`/`Kedụnụ` and `Gini`/`Gịnị`; do not silently normalise or equate them. The sources print the course strings without tone marks, so Bloom adds none.

The implemented course has six modules and 18 lessons: source/variety/Unicode; greetings; introductions and work; pronouns and time; daily routine; and health/review. It uses ELIAS-listed question/reply pairs, standalone forms where function or reply is unrecorded, whole-form recognition, retrieval checkpoints and one card project. The project preserves the listed ELIAS pairs, leaves `Ndo!`, `Daalụ` and the two unglossed further forms unpaired, and labels two health pairings as “Bloom’s gloss match, not a source dialogue.” It does not claim the UNN items were presented in dialogue order.

The exact six UNN public forms and glosses, all ELIAS forms used, every cross-source contrast, source ID and evidence boundary are recorded in `docs/reviews/claude-language-igbo-source-ledger.md` and `src/catalog/courses/igbo-foundations/source-metadata.js`. No source lesson prose, exercise, dialogue or audio is copied or hosted. Food, shopping, directions, permission, clock answers, name/city substitution, generated sentences and verb conjugation remain explicit gaps.

## Hausa: authored 26-lesson Niger-source foundation

**Declared variety:** Niger Hausa as printed in Peace Corps/Niger, *An Introduction to the Hausa Language* (April 2006). The packet shows Niger regional variation (around Zinder and farther west, and `shina`/`yana` alternatives). PDF p3 says its history prose was adapted from *Teach Yourself Hausa* (1994), so Bloom excludes that section, including its statement about a standard dialect, and makes no claim about which Hausa is standard or universal. The FSI/Yojik mirror's public-domain statement is attributed to the mirror and not independently confirmed.

**Orthographic policy:** keep the source print exactly, including the apostrophe-like forms `b’`, `d’`, `k’`, `’y` and `ts`. Do not convert these to hooked letters or add tone/length marks without another checked orthographic source. Learners use the linked source recordings and human feedback for pronunciation; Bloom does not grade speech.

The implemented course has seven modules and 26 lessons: source/variety and sounds; greetings; introductions and repair; days, numbers and food; market and places; grammar recognition; and review/continuation. It contains retrieval checkpoints, role-card tasks (lessons 8, 12, 20 and 24) with explicit listen/ask gaps, link-led listening and a named next-study route (the FSI archive page and a teacher or tutor). Its exact lesson-to-page and lesson-to-track mapping is recorded in `docs/reviews/claude-language-hausa-source-ledger.md` and `src/catalog/courses/hausa-foundations/source-metadata.js`.

All Hausa forms are short language facts from cited source pages or transparent slots in a cited frame. Bloom's prose, questions and practice are original. Catalog `evidence` remains empty; lesson `sourceRefs` point to the PDF and audio records. The four role-card tasks assert no spoken adjacency beyond pairings the packet lists together, are not native-reviewed (no native review is claimed), and carry no human-review gate. Audio is link-only: the directory lists all 24 MP3 file names, and only tracks 1 and 24 were individually fetched (HTTP 200).

## Yorùbá: link-led but text-gated 26-lesson plan

**Declared variety:** standard Yorùbá, subject to confirmation against the reachable Yé Mi preface before implementation.

**Orthographic policy:** preserve tone marks and dot-below letters such as `ẹ`, `ọ` and `ṣ` exactly. Do not repair garbled web text or reconstruct a phrase from a search snippet.

| Lessons | Status | Yorùbá-specific target or missing evidence |
|---|:---:|---|
| 1 | A | Explain the source/licence boundary and foundation limits. |
| 2 | A | Explain why tone marks and subdots must survive storage and rendering; actual examples wait for raw source text. |
| 3–4 | L/G | Link to Yé Mi alphabet/introduction audio when reachable; Bloom-authored string discrimination needs cited page text. |
| 5–8 | L/G | Link-led greetings, honorific use, names and retrieval; no copied dialogue or exercise. |
| 9–12 | G | People, titles, numbers and time need exact page/entry citations. |
| 13–16 | G | Food, quantity, price and market interaction need exact citations. |
| 17–20 | G | Routines, places, requests and directions need exact citations. |
| 21–23 | G | Questions, negation and classroom repair need exact citations. |
| 24 | A | Keep an English review-project skeleton until supported target strings exist. |
| 25 | L | Send the learner through a named Yé Mi listening sequence; do not copy or redistribute the audio. |
| 26 | L | Continue through Yé Mi's public course and a Yorùbá teacher/tutor. |

Original dialogue designs remain English skeletons: greet an older person using the appropriate honorific and introduce yourself; ask a teacher to repeat and say that you do not understand. Every target-language line is gated.

## Ibibio: authored 18-lesson sound-and-word foundation; conversation remains gated

**Declared source scope:** Uyo–Bielefeld dictionary entries in Essien standard Ibibio orthography, authored by Eno-Abasi Urua, Moses Ekpenyong and Dafydd Gibbon under a University of Uyo and Universität Bielefeld project. This establishes the dictionary's orthographic system and word-level forms; it does not establish conversational register or a universal spoken variety. Do not substitute Efik, Ibani, Izon or generic “Akwa Ibom” language data.

**Representation warning:** the LMU forms use phonetic characters, including a tie bar and `ɔ`, and remain phonetic demonstrations. The dictionary text layer corrupts some standard-orthography characters, so only page-checked basic-Latin headwords may enter the first course. No character is reconstructed from an escape sequence.

The implemented course has six modules and 18 lessons: source/writing/tone codes; numbers; people/address; place/time/food; action headwords; and market/review. It teaches 26 distinct page-checked headword prints representing 28 dictionary entries because `eka` and `dep` each have a second reading. The lessons use the dictionary’s printed Urua tone strings as labels for recognition; they do not turn those codes into pronunciation scores or assume code length matches spelling length.

The linked LMU page supplies six phonetic tone demonstrations. Those forms are kept out of learner vocabulary because this pass did not confirm them as practical orthography. The course accurately notes that `F` occurs in the printed `HF` code and inside the two-part `LF LLL` night entry; it does not state that `F` is always the final code. UCLA is continuation-only and supplies no course word, count or audio claim.

All dictionary definitions are reduced to short factual labels inside original Bloom retrieval practice. No substantial slice of the dictionary, source exercise or audio is copied or hosted. Greetings, introductions, sentence grammar, tone production and realistic dialogue remain outside the course claim. The exact word bank, entry pages and limits are recorded in `docs/reviews/claude-language-extraction-evidence.md`, `docs/reviews/claude-language-ibibio-source-ledger.md` and `src/catalog/courses/ibibio-foundations/source-metadata.js`.

## Source register

| Owner/source | Access in Claude pass | What it establishes | Bloom use |
|---|---|---|---|
| [UNN Igbo course](https://elearning.unn.edu.ng/course.php?id=44) | Readable | Igbo-Izugbe declaration, dialect warning, six phrases, topic scope | Cite short facts/strings and link. Do not copy the paid curriculum or audio. No reuse licence was found. |
| [UNN Linguistics programmes](https://linguistics.unn.edu.ng/programmes/) | Readable | Institutional 101/102 scope for orthography, sounds, tones, syntax and word classes | Scope evidence only. It does not supply language-specific phrase content. |
| [LMU Munich Ibibio demo](https://www.phonetik.uni-muenchen.de/studium/skripten/languagedemos/Demos/ibibio.html) | Readable | Six tone-marked phonetic forms, three-tone description and audio identifiers | Link audio and cite facts. No licence was found; do not bundle. |
| [Uyo–Bielefeld Ibibio Dictionary](https://wwwhomes.uni-bielefeld.de/gibbon/Dafydd_Gibbon_Publication_PDFs/2004_Gibbon_Urua_Ekpenyong_Ibibio_Dictionary01.pdf) | Retrieved and read; SHA-256 recorded | Essien standard orthography, IPA/SAMPA fields, five tone categories and page-cited word entries | Short factual entries and original practice only. No reuse licence was found; do not reproduce definitions or a substantial slice. |
| [UT Austin COERLL Yorùbá Yé Mi](https://coerll.utexas.edu/yemi/) | Refused connections in this pass | Prior review records public chapters/audio and CC BY-NC-ND | Link only after a stable check. Do not adapt, remix, copy dialogue/exercises or bundle recordings. |
| [Yé Mi public audio lead](https://coerll.utexas.edu/yemi/audio.php?i=06-yy_ch01_l01_d01) | Unreachable in this pass | Prior review records public chapter-one audio | Link only after a stable check. |
| [UCLA Ibibio phonetics archive](https://archive.phonetics.ucla.edu/Language/IBB/ibb.html) | No readable output | Prior root check records 11 audio rows | Link only if rechecked. Not yet a curriculum or phrase source. |
| [Swarthmore Ibibio Talking Dictionary](https://talkingdictionary.swarthmore.edu/ibibio/) | Refused connection | Nothing verified in this pass | Do not cite counts, scrape entries or imply access. |
| [Peace Corps Niger Hausa lessons](https://files.peacecorps.gov/multimedia/audio/languagelessons/niger/NE_Hausa_Language_Lessons.pdf) | Upstream URL recorded; not read directly | Official upstream location for the Niger Hausa packet | Reference metadata only in this pass. The byte-checked mirror below supplied the read copy. |
| [FSI/Yojik Hausa PDF](https://fsi-languages.yojik.eu/languages/PeaceCorps/Hausa/NE_Hausa_Language_Lessons.pdf) | Retrieved and read; SHA-256 recorded | Niger Hausa phrase bank, grammar pages and 24-track mapping | Primary source for the authored 26-lesson Hausa course; linked audio remains external. |
| [UW-Madison Hausa greetings](https://wisc.pb.unizin.org/lctlresources/chapter/hausa-greetings/) | 403 | Search lead only | A snippet is not evidence. Licence and content remain unverified. |
| [Schuh and Yalwa, “Hausa”](https://doi.org/10.1017/S0025100300004886) | PDF unreadable | Existence of an authoritative phonetic description | Link only; the fetched rights notice restricted further distribution. |

## Standalone provenance and review sidecar

Course lessons carry stable `sourceRefs`, while quotations remain absent from catalog `evidence`. A standalone metadata sidecar records the page-level facts, forms, licence boundary, Unicode policy and derived readiness without changing loaders, routes or Core.

```js
{
  assetId,
  kind: 'string' | 'grammar' | 'dialogue' | 'audio-link' | 'lesson',
  textNfc,
  rawBytesHash,
  sourceVerified: {
    state: 'none' | 'snippet' | 'fetched' | 'primary',
    url,
    location,
    checkedOn,
  },
  nativeReviewed: {
    state: 'not-reviewed' | 'reviewed',
    reviewerRole,
    variety,
    scope: ['orthography', 'translation', 'pragmatics', 'audio'],
    reviewedOn,
  },
  audioLinked: { url, checkedOn },
  audioLicensed: { state: 'unknown' | 'link-only' | 'licensed', licence, grantDocument },
  dialectDeclared: { variety, orthographyPolicy, tonePolicy },
  publicationReady,
}
```

Rules:

1. A snippet never counts as source verification.
2. `primary` means the raw source was read and the exact location recorded; model-generated fetch summaries alone remain `fetched`.
3. A short factual string can be ready when it has primary verification, a declared variety/orthography policy and a successful NFC check.
4. A Bloom-composed sentence or dialogue also needs pragmatic review.
5. Linked audio needs a recently checked URL. Hosted, edited or bundled audio additionally needs an explicit reuse licence or grant.
6. `publicationReady` is derived from these fields and never entered by hand.

## Checkpoints and continuation

Each completed module should use retrieval, not only recognition:

- select the exact written form after a delay;
- choose the matching meaning or response;
- reconstruct a supported exchange from shuffled turns;
- say the line aloud, self-record if the learner chooses, and compare recall rather than claiming pronunciation grading;
- return missed items to a later checkpoint;
- end with the specific course, archive, teacher or speaker route that continues beyond Bloom's foundation.

The final completion copy should say what set the learner practised. It must not award fluency, native pronunciation, general dialect coverage or formal level certification.

## Smallest evidence needed to unlock authoring

| Language | Next bounded evidence unit |
|---|---|
| Hausa | Authored gate met. Preserve per-lesson `sourceRefs`, the three registered source records and empty `evidence` arrays during integration. |
| Igbo | Authored gate met for 18 lessons. A wider course still needs exact food, shopping, directions and permission forms from primary pages. |
| Yorùbá | Recover exact Unicode text from Yé Mi without repairing its corrupt extraction layer. Keep Yé Mi link-only under CC BY-NC-ND and write independent instruction rather than adapting its lesson expression. |
| Ibibio | Sound-and-word authoring gate met and implemented at 18 lessons. A sentence/conversation course still needs intact primary phrases or grammar with contextual use. |

Hausa, Igbo and Ibibio authoring and fresh Claude audits are complete within this unit. Root-owned integration determines catalog availability. Yorùbá is handled by its separate extraction and authoring decision.
