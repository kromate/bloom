import { copyExperience } from '../lessonExperience.js'
import { isRecord, type AudioMedia, type CatalogCourse, type LessonActivity, type LessonExperience, type LessonMedia, type MatchActivity, type OrderActivity, type SpeechMedia, type WrittenActivity } from '../domain.js'

const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T
const LP_URL = 'https://languageprofiles.ca/home/yoruba/'
const YORUBA_WAV = 'https://languageprofiles.ca/wp-content/uploads/2023/05/'
const TOWN_SQUARE = '/learning/town-square.png'

const match = (id: string, prompt: string, pairs: Array<{ left: string; right: string }>, explanation: string): MatchActivity => ({ id, type: 'match', prompt, pairs, explanation })
const order = (id: string, prompt: string, items: string[], explanation: string): OrderActivity => ({ id, type: 'order', prompt, items, explanation })
const write = (id: string, prompt: string, sample: string, rubric: string[], explanation: string, minWords = 0): WrittenActivity => ({ id, type: 'write', prompt, sample, rubric, explanation, minWords })
const speak = (id: string, prompt: string, sample: string, rubric: string[], explanation: string, locale = 'en-GB', durationSeconds = 30): WrittenActivity => ({ id, type: 'speak', prompt, sample, rubric, explanation, locale, durationSeconds })
interface PlaceholderAudio extends AudioMedia { phraseId: string }
interface ExperienceDraft { version: 1; media: Array<LessonMedia | PlaceholderAudio>; activities: LessonActivity[] }
const exp = (activities: LessonActivity[], media: Array<LessonMedia | PlaceholderAudio> = []): ExperienceDraft => ({ version: 1, media, activities })

const image: LessonMedia = {
  id: 'town-square-scene', kind: 'image', src: TOWN_SQUARE,
  alt: 'A town square with a vendor selling fruit to a buyer, a blue bike by a tree, one person reading a blue book on a red bench, and another person entering a library.',
  caption: 'A town-square scene: a vendor sells fruit to a buyer; a blue bike rests by a tree; one person reads a blue book on a red bench while another enters the library.',
  attribution: 'Bloom · AI-generated practice illustration',
}

const speech = (id: string, transcript: string, caption: string): SpeechMedia => ({
  id, kind: 'speech', transcript, locale: 'en-GB', caption,
  attribution: 'Bloom original practice script',
})

const YORUBA: Record<string, readonly [string, string, string]> = {
  'LP-YOR-01': ['Hello_yoruba.wav?_=2', 'hello', 'ẹ ǹlẹ́'],
  'LP-YOR-02': ['good_bye_yoruba.wav?_=3', 'goodbye', 'Ó dábọ̀'],
  'LP-YOR-03': ['good_night__till_tomorrow_yoruba.wav?_=4', 'till tomorrow (good night)', 'Ó dàárọ̀'],
  'LP-YOR-04': ['I_thank_you__I_am_grateful_yoruba.wav?_=5', 'I thank you', 'Mó dúpẹ́'],
  'LP-YOR-05': ['We_thank_you__w_are_grateful_yoruba.wav?_=6', 'we thank you', 'A dúpẹ́'],
  'LP-YOR-06': ['Yes_yoruba.wav?_=7', 'yes', 'Bẹ́ẹ̀ni'],
  'LP-YOR-07': ['no_yoruba.wav?_=8', 'no', 'Bẹ́ẹ̀kọ́'],
  'LP-YOR-08': ['what_is_your_name_yoruba.wav?_=9', 'What’s your name?', 'Kílorúkọ̀ o rẹ'],
  'LP-YOR-09': ['My_name_is_Moremi_yoruba.wav?_=10', 'My name is Mọ́remí', 'Orúkọ̀ o mi ní Mọ́remí'],
  'LP-YOR-10': ['How_are_you_yoruba.wav?_=11', 'How are you?', 'báwó ni'],
  'LP-YOR-11': ['I_we_are_good_yoruba.wav?_=12', 'it is good (common response to “How are you?”)', 'Dáadáa ni'],
  'LP-YOR-12': ['welcome_yoruba.wav?_=13', 'welcome', 'Ẹ káàbọ̀ (ẹ kú àbọ̀)'],
  'LP-YOR-14': ['Good_morning_yoruba.wav?_=15', 'good morning', 'Ẹ káàrọ́ọ̀ (ẹ kú àárọ̀)'],
  'LP-YOR-15': ['Good_afternoon_yoruba.wav?_=16', 'good afternoon', 'Ẹ káàsán (ẹ kú ọ̀sán)'],
  'LP-YOR-16': ['Good_evening_yoruba.wav?_=17', 'good evening (lit: good night)', 'Ẹ káàlẹ́ (ẹ kú alẹ́)'],
}


function sourceForm(_course: CatalogCourse, phraseId: string): string {
  const entry = YORUBA[phraseId]
  if (!entry) throw new Error(`Unsupported or excluded Yorùbá phrase ${phraseId}.`)
  return entry[2].normalize('NFC')
}

const MAP: Record<string, Record<string, ExperienceDraft>> = {
  'js-core': {
    'js-values-and-types': exp([match('values-types-match', 'Match each JavaScript value with the lesson category.', [{ left: '42', right: 'number' }, { left: '"ready"', right: 'string' }, { left: 'true', right: 'boolean' }], 'The lesson distinguishes primitive value types before operators change or compare them.')]),
    'js-loops': exp([order('loops-order', 'Put the loop decisions in the order used by the lesson.', ['set the starting value', 'check the condition', 'run the body', 'update the value'], 'A loop needs an initial value, a condition, a body, and an update so it can make progress.')]),
    'js-function-basics': exp([write('function-write', 'Write a small function that accepts one name and returns a greeting string.', 'function greet(name) { return `Hello, ${name}` }', ['The function has a parameter.', 'The return value uses that parameter.', 'The function can be called without changing its body.'], 'This makes the lesson’s function, parameter and return-value relationship concrete.', 1)]),
  },
  'js-modern-async': {
    'jsa-destructuring': exp([match('destructuring-match', 'Match each modern syntax tool to the lesson job.', [{ left: 'destructuring', right: 'take named values from an object or array' }, { left: 'spread', right: 'copy values into a new array or object' }, { left: 'optional chaining', right: 'read a possibly missing property safely' }], 'The lesson compares these tools by the shape of the value they read or create.')]),
    'jsa-promise-states': exp([order('promise-states-order', 'Order the states a promise can move through.', ['pending', 'fulfilled or rejected'], 'A promise starts pending and settles once as fulfilled or rejected.')]),
    'jsa-fetch-response-status': exp([write('fetch-response-write', 'Write the response checks a fetch helper should perform before using JSON.', 'Check response.ok, then parse response.json(), then handle a parse or network failure.', ['The response status is checked.', 'JSON parsing is treated as fallible.', 'The caller receives a useful failure state.'], 'The lesson is about separating transport success, parsing, and application use.', 1)]),
  },
  'fe-html-css': {
    'hc-elements-tree': exp([order('elements-tree-order', 'Order how the browser turns a document into a page tree.', ['parse the document', 'create parent and child elements', 'place text inside elements', 'render the tree'], 'The lesson treats HTML as nested structure before CSS changes presentation.')]),
    'hc-links-lists-images': exp([match('html-elements-match', 'Match each HTML element to its semantic job.', [{ left: '<a>', right: 'link to another destination' }, { left: '<ul>', right: 'unordered list' }, { left: '<img>', right: 'image with alternative text' }], 'The lesson uses element meaning and accessible alternatives, not visual appearance alone.')]),
    'hc-keyboard-focus': exp([write('focus-write', 'Write two checks for a keyboard user moving through a page.', 'I can see which control has focus, and I can reach every interactive control without a mouse.', ['Focus is visible.', 'Every interactive control is reachable.', 'The order makes sense.'], 'The lesson connects keyboard operation to visible focus and usable order.', 1)]),
  },
  'fe-interactive': {
    'fi-dom-change': exp([order('dom-change-order', 'Order the DOM update described in this lesson.', ['select the element', 'change its state or text', 'let the browser repaint', 'check the result'], 'The lesson treats the DOM as the rendered state that JavaScript changes.')]),
    'fi-constraint-validation': exp([match('validation-match', 'Match each form constraint to the user-facing check.', [{ left: 'required', right: 'a value must be supplied' }, { left: 'minlength', right: 'text must reach a minimum length' }, { left: 'type=email', right: 'value should follow email input rules' }], 'Constraints describe the input contract before custom messaging improves the experience.')]),
    'fi-loading-error-states': exp([write('loading-states-write', 'Write the three states a JSON request should show while it runs.', 'Show loading first, then either the data or a clear error with a way to try again.', ['Loading is visible while waiting.', 'Success renders the returned data.', 'Failure explains what happened and offers recovery.'], 'The lesson’s core is honest feedback while an asynchronous request changes state.', 1)]),
  },
  'be-foundations': {
    'bf-http-request-response': exp([order('http-order', 'Order the parts of one HTTP exchange.', ['client sends a request', 'server routes and handles it', 'server sends status and body', 'client reads the response'], 'The request comes before server handling, and the response is available only after the server sends it.')]),
    'bf-json-responses': exp([match('json-response-match', 'Match each response part to its job.', [{ left: 'status code', right: 'describe the outcome class' }, { left: 'headers', right: 'describe metadata' }, { left: 'JSON body', right: 'carry structured data' }], 'The lesson separates protocol metadata from the structured payload.')]),
    'bf-validate-input': exp([write('validate-input-write', 'Write a validation rule for a required title field and the error it should return.', 'If title is missing or blank, return a clear 400 validation error; otherwise continue.', ['The rule rejects missing input.', 'The error is safe and specific.', 'Valid input reaches the next step.'], 'Validation belongs at the boundary before business logic or storage.', 1)]),
  },
  'be-data-security': {
    'bds-tables-columns': exp([match('schema-match', 'Match each database concept to its responsibility.', [{ left: 'table', right: 'group related records' }, { left: 'column', right: 'define one field on each row' }, { left: 'constraint', right: 'protect an allowed data rule' }], 'The lesson starts with a data model that makes invalid states harder to store.')]),
    'bds-safe-db-calls': exp([order('safe-db-order', 'Order a safe parameterised database call.', ['validate the request', 'bind parameters', 'execute the query', 'return the least data needed'], 'Parameter binding and validation happen before execution, then the response is deliberately limited.')]),
    'bds-sql-injection': exp([write('sql-injection-write', 'Rewrite this unsafe idea as a safer database boundary: concatenate a user name into SQL.', 'Validate the name and pass it as a bound parameter to a prepared query.', ['No user text is concatenated into SQL.', 'The input is validated.', 'The query returns only the intended records.'], 'The lesson’s trust boundary is the query construction step.', 1)]),
  },
  'en-foundations': {
    'ef-places-in-town': exp([match('town-places-match', 'Look at the picture. Match each object to its position.', [{ left: 'blue bicycle', right: 'beside the tree' }, { left: 'red bench', right: 'to the right of the bicycle' }, { left: 'library entrance', right: 'behind the bicycle' }], 'Use the picture to check each position. Beside, to the right of and behind describe different spatial relationships.')], [image]),
    'ef-giving-directions': exp([order('directions-order', 'Put the route steps in a clear order.', ['go out of the station', 'turn left and walk along Park Road', 'pass the bank', 'take the second left into Mill Road', 'find the pharmacy next to the library'], 'The lesson uses sequence words and landmarks so a listener can follow one action at a time.')]),
    'ef-asking-directions': exp([speak('directions-speak', 'Role-play a traveller asking for the library, repair one missed step, then repeat the route.', 'Excuse me, could you tell me how to get to the library? Sorry, could you say that again, please? So I go straight on, then turn left at the lights?', ['Every step is understandable.', 'A polite repair phrase is included.', 'The route is repeated in the speaker’s own words.'], 'The activity follows the lesson’s traveller/helper dialogue and checks clarity, politeness and repair.')]),
    'ef-introduce-yourself': exp([write('introduction-write', 'Write a four-line introduction with a greeting, name, origin and a polite ending.', 'Hello. My name is Ngozi. I’m from Enugu. Nice to meet you.', ['The introduction has all four jobs.', 'The verb be is complete.', 'The ending is polite.'], 'The prompt follows the lesson’s introduction patterns and keeps the learner’s details editable.', 4)], [speech('english-introduction-dialogue', `A: Hello. I'm Kemi. What's your name?\nB: My name is Tomas. Nice to meet you.\nA: Nice to meet you, too. Where are you from, Tomas?\nB: I'm from Poland, but I live in Leeds now. How do you spell your name?\nA: K-E-M-I.`, 'Original lesson dialogue read by the device voice.')]),
    'ef-listen-first-conversations': exp([speak('english-listening-rehearsal', 'Choose a short external recording, listen three times with one small job each time, and say one repair phrase aloud.', 'First listen: who is speaking? Second listen: write only the names. Third listen: write one greeting or polite phrase.', ['The listening job gets smaller each time.', 'One phrase is recorded in the learner’s own words.', 'A repair phrase is rehearsed.'], 'This follows the lesson’s look, small job, and phrase listening loop; Bloom does not claim to hear the external recording.', 'en-GB', 30)]),
  },
  'en-work-study': {
    'ws-email-polite-requests': exp([write('polite-email-write', 'Write a short workplace email asking a colleague to send the missing report.', 'Subject: Missing report\nHello Ada, could you send the March report by Thursday, please? Thank you.\nBest, Sam', ['The subject states the purpose.', 'The request is polite and specific.', 'The closing fits a workplace email.'], 'The lesson practises subject lines, polite requests and a clear next action.', 12)]),
    'ws-sequence-signposts-speaking': exp([speak('meeting-sequence-speak', 'Explain a three-step work process using first, then, after that and finally.', 'First, I check the request. Then I confirm the owner. After that, I record the decision. Finally, I send the follow-up.', ['The steps are in order.', 'At least three signposts are audible.', 'Each step has a clear action.'], 'The lesson treats signposts as spoken structure for a meeting or process update.')]),
    'ws-support-details': exp([match('paragraph-support-match', 'Match each paragraph role to the kind of support it needs.', [{ left: 'reason', right: 'why the topic sentence is true' }, { left: 'example', right: 'a specific case' }, { left: 'explanation', right: 'what the example shows' }], 'The lesson distinguishes reasons, examples and explanations so a paragraph does not make unsupported claims.')]),
  },
  'hausa-foundations': {
    'hausa-first-greeting': exp([match('hausa-greeting-match', 'Match the Hausa greeting role to the linked lesson situation.', [{ left: 'Sannu!', right: 'hello or hi' }, { left: 'Na gode!', right: 'thanks' }, { left: 'Sai gobe.', right: 'see you tomorrow' }], 'These are the course’s source-led greeting and leave-taking forms; the activity tests recognition, not a new dialogue.')]),
    'hausa-repair-phrases': exp([order('hausa-repair-order', 'Order a respectful repair exchange using only the course’s taught moves.', ['say you do not understand', 'ask the speaker to speak slowly', 'listen again', 'thank the speaker'], 'The lesson groups repair phrases around a practical listening breakdown without inventing an unattested reply.')]),
    'hausa-needs-and-wants': exp([speak('hausa-needs-speak', 'Rehearse a short market role card: ask the price, say what you want, and stop for a speaker check.', 'Nawa nawa ne? I want to buy. Please check my Hausa with a speaker before treating the role card as natural.', ['The price question is clear.', 'The learner marks any form a speaker must check.', 'No new Hausa sentence is claimed as source-attested.'], 'The lesson’s market language is source-led and explicitly asks for speaker feedback.', 'ha', 30)]),
  },
  'ibibio-foundations': {
    'ibibio-reading-a-dictionary-entry': exp([match('ibibio-entry-match', 'Match each dictionary entry feature to what the foundation course records.', [{ left: 'headword', right: 'the printed word form' }, { left: 'tone code', right: 'the source’s H/L/F-style tone label' }, { left: 'gloss', right: 'the short recorded meaning' }], 'The activity stays at the dictionary-entry level and does not invent a sentence or conversational use.')]),
    'ibibio-one-two-three-five': exp([order('ibibio-number-order', 'Order the taught Ibibio number entries from one to five, skipping the numbers not in this course.', ['keet', 'iba', 'ita', 'ition'], 'The course teaches these printed entries only; it deliberately does not fill the gaps with guessed forms.')]),
    'ibibio-word-map-project': exp([write('ibibio-word-map-write', 'Write a word-map row for one taught entry with its exact spelling, gloss and printed tone code.', 'Example row: copy one course entry exactly, then add its recorded gloss and tone code.', ['The spelling is copied exactly.', 'The gloss matches the course entry.', 'The tone code is copied without inventing pronunciation.'], 'The project is a bounded dictionary retrieval task; it is not a sentence or pronunciation score.', 1)]),
  },
  'igbo-foundations': {
    'igbo-how-are-you': exp([match('igbo-greeting-match', 'Match each source-printed Igbo form to its recorded meaning or role.', [{ left: 'Kedụ?', right: 'How are you?' }, { left: 'Ọ dị mma', right: 'listed reply to Kedụ?' }, { left: 'Daalụ', right: 'Thank you' }], 'The foundation course keeps these short forms tied to the cited page and does not invent a larger conversation.')]),
    'igbo-name-and-friend': exp([write('igbo-copy-write', 'Copy one source-printed introduction exactly, preserving every dotted letter, then write the English meaning recorded by the course.', 'Kedụ aha gi? — name question; copy the course form exactly.', ['Dots and NFC spelling are preserved.', 'The form is copied rather than respelled.', 'The meaning stays within the course evidence.'], 'The lesson’s target is exact Unicode-aware retrieval, not a learner-composed Igbo sentence.', 1)]),
    'igbo-routine-words-and-questions': exp([speak('igbo-routine-speak', 'Read the course’s daily-routine roots and one recorded question aloud, then note one sound or tone question for a speaker.', 'Use only the forms printed in the lesson. Record what a speaker corrects; Bloom does not grade pronunciation.', ['The learner keeps the printed forms unchanged.', 'A speaker-check question is recorded.', 'No invented conjugation is added.'], 'The foundation explicitly treats roots and sound as recognition material and defers tone confirmation to a speaker.', 'ig', 30)]),
  },
  'yoruba-foundations': {
    'yoruba-hello-welcome-arrival': exp([match('yoruba-greeting-match', 'Match each exact source entry to its gloss.', [{ left: 'ẹ ǹlẹ́', right: 'hello' }, { left: 'Ó dábọ̀', right: 'goodbye' }, { left: 'Ẹ káàbọ̀ (ẹ kú àbọ̀)', right: 'welcome' }], 'These are the taught Language Profiles entries; LP-YOR-13 is excluded and is not part of this activity.')], [yorubaAudioPlaceholder('LP-YOR-01'), yorubaAudioPlaceholder('LP-YOR-02'), yorubaAudioPlaceholder('LP-YOR-03'), yorubaAudioPlaceholder('LP-YOR-12')]),
    'yoruba-times-of-day': exp([order('yoruba-time-order', 'Order the taught time-of-day entries from morning through evening.', ['Ẹ káàrọ́ọ̀ (ẹ kú àárọ̀)', 'Ẹ káàsán (ẹ kú ọ̀sán)', 'Ẹ káàlẹ́ (ẹ kú alẹ́)'], 'The activity follows the source glosses and keeps each parenthesised alternative intact.')], [yorubaAudioPlaceholder('LP-YOR-14'), yorubaAudioPlaceholder('LP-YOR-15'), yorubaAudioPlaceholder('LP-YOR-16')]),
    'yoruba-names-and-wellbeing': exp([speak('yoruba-name-speak', 'Play the source recording, rehearse the exact name question and source name response, then self-review marks and clarity.', 'Use the exact forms in the lesson; do not replace the source name with a new frame.', ['Every accent and dot is retained.', 'The learner distinguishes the question from the response.', 'Any pronunciation uncertainty is sent to a speaker, not scored by Bloom.'], 'The lesson explicitly keeps the name card as a source form and does not extract a general sentence frame.', 'yo', 30)], [yorubaAudioPlaceholder('LP-YOR-08'), yorubaAudioPlaceholder('LP-YOR-09'), yorubaAudioPlaceholder('LP-YOR-10'), yorubaAudioPlaceholder('LP-YOR-11')]),
    'yoruba-thanks-yes-no': exp([match('yoruba-thanks-match', 'Match each exact entry to its source gloss.', [{ left: 'Mó dúpẹ́', right: 'I thank you' }, { left: 'A dúpẹ́', right: 'we thank you' }, { left: 'Bẹ́ẹ̀ni', right: 'yes' }, { left: 'Bẹ́ẹ̀kọ́', right: 'no' }], 'The activity uses only the four taught source entries and their recorded glosses.')], [yorubaAudioPlaceholder('LP-YOR-04'), yorubaAudioPlaceholder('LP-YOR-05'), yorubaAudioPlaceholder('LP-YOR-06'), yorubaAudioPlaceholder('LP-YOR-07')]),
  },
}

function yorubaAudioPlaceholder(id: string): PlaceholderAudio {
  const [file, gloss] = YORUBA[id] || []
  if (!file || !gloss) throw new Error(`Unsupported or excluded Yorùbá phrase ${id}.`)
  return { id: `audio-${id.toLowerCase()}`, kind: 'audio', src: `${YORUBA_WAV}${file}`, phraseId: id, transcript: '', locale: 'yo', caption: `Source recording for “${gloss}”`, attribution: 'Language Profiles Project · linked source recording', sourceUrl: LP_URL }
}

function materializeMedia(course: CatalogCourse, media: Array<LessonMedia | PlaceholderAudio>): LessonMedia[] {
  return media.map(item => {
    if (!('phraseId' in item)) return item
    const { phraseId, ...clean } = item
    return { ...clean, transcript: sourceForm(course, phraseId) }
  })
}

export function enrichCatalogCourse(course: unknown): CatalogCourse {
  if (!isRecord(course) || typeof course.catalogId !== 'string' || !Array.isArray(course.lessons)) throw new Error('This course could not be opened: its bundled content is unreadable.')
  const copied = clone(course) as unknown as CatalogCourse
  const lessonMap = MAP[copied.catalogId]
  if (!lessonMap) return copied
  copied.lessons = (copied.lessons || []).map(lesson => {
    const spec = lessonMap[lesson.id]
    if (!spec) return lesson
    const experience: LessonExperience | undefined = copyExperience({ ...spec, media: materializeMedia(copied, spec.media) })
    return { ...lesson, experience }
  })
  return copied
}
