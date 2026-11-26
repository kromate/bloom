import { examEntries, examPathways } from './examEntries.js'
import type { CatalogEntry, CatalogPathway } from '../domain.js'
// Library index. This file holds metadata only and imports no lesson content, so it is cheap to load on every page that needs it.
// catalogId values are permanent. Bump a course's `revision` whenever its content changes.
export const CATALOG_SCHEMA_VERSION = 1

// Every pathway, including ones retired from discovery (kept so existing enrolments, previews and follow-ups still resolve).
const allPathways: CatalogPathway[] = [
  ...examPathways,
  { id: 'javascript', title: 'JavaScript', tone: 'sun', summary: 'The language of the web, from first values to a small finished utility.', courseIds: ['js-core', 'js-modern-async'] },
  { id: 'frontend', title: 'Frontend', tone: 'sky', summary: 'Build pages people can read, use and reach with any device or assistive tool.', courseIds: ['fe-html-css', 'fe-interactive'] },
  { id: 'backend', title: 'Backend', tone: 'lilac', summary: 'Understand how servers, requests and stored data fit together, and how to keep them safe.', courseIds: ['be-foundations', 'be-data-security'] },
  { id: 'english', title: 'English', tone: 'coral', summary: 'Everyday and workplace English through listening, reading, writing and self-reviewed speaking practice.', courseIds: ['en-foundations', 'en-work-study'] },
  { id: 'hausa', title: 'Hausa', tone: 'sun', summary: 'A source-led foundation in the Niger variety represented by the linked Peace Corps material.', courseIds: ['hausa-foundations'] },
  { id: 'igbo', title: 'Igbo', tone: 'leaf', summary: 'First phrases, dotted letters and retrieval practice from the linked ELIAS and UNN source set.', courseIds: ['igbo-foundations'] },
  { id: 'yoruba', title: 'Yorùbá', tone: 'lilac', summary: 'Exact writing, linked listening and retrieval practice for a bounded set of source-printed entries.', courseIds: ['yoruba-foundations'] },
  { id: 'ibibio', title: 'Ibibio', tone: 'coral', summary: 'A careful first-word and tone-code course grounded in linked dictionary and phonetics sources.', courseIds: ['ibibio-foundations'] },
]

// The old source-led Nigerian-language courses are replaced by Bloom's language tracks (src/tracks), so the Library no longer
// lists them. Their catalog entries stay available: learners already enrolled keep their copies, and direct links still open.
export const RETIRED_FROM_DISCOVERY = new Set(['hausa-foundations', 'igbo-foundations', 'yoruba-foundations', 'ibibio-foundations'])
/** Pathways shown in the Library. */
export const pathways: CatalogPathway[] = allPathways
  .map(pathway => ({ ...pathway, courseIds: pathway.courseIds.filter(id => !RETIRED_FROM_DISCOVERY.has(id)) }))
  .filter(pathway => pathway.courseIds.length > 0)

export const courses: CatalogEntry[] = [
  ...examEntries,
  {
    catalogId: 'js-core', pathwayId: 'javascript', order: 1, title: 'Core JavaScript', subject: 'JavaScript programming', color: 'sun', level: 'Beginner', revision: 2, availability: 'available',
    summary: 'Learn how JavaScript stores values, makes decisions, repeats work, organises logic into functions and handles mistakes, then build a small text utility of your own.',
    goal: 'Read and write small JavaScript programs, and explain why they behave the way they do.',
    prerequisites: ['No programming experience needed.', 'A browser, and a code editor you can open files in, for the practice and the final project.'],
    outcomes: ['Predict what a short piece of JavaScript will output before running it.', 'Choose between conditions, loops and array methods for a task.', 'Write functions that take inputs and return results, and explain closures.', 'Read an error message and narrow down where a bug started.', 'Plan, build and self-review a small text utility in your own editor.'],
    lessonCount: 28, moduleCount: 7, minutes: 223,
    modules: [
      { id: 'values-expressions', title: 'Values & expressions', summary: 'Numbers, text, true and false, and how JavaScript combines them.' },
      { id: 'decisions-repetition', title: 'Decisions & repetition', summary: 'Conditions, comparisons and loops.' },
      { id: 'functions', title: 'Functions', summary: 'Packaging logic with inputs and a result.' },
      { id: 'arrays-objects', title: 'Arrays & objects', summary: 'Lists and labelled records, and the methods that work on them.' },
      { id: 'scope-closures', title: 'Scope & closures', summary: 'Where names live and what a function remembers.' },
      { id: 'errors-debugging', title: 'Errors & debugging', summary: 'Reading failures, tracing values and handling problems on purpose.' },
      { id: 'capstone-text-utility', title: 'Capstone: text utility', summary: 'Plan and build a small text tool in your own editor, then review it yourself.' },
    ],
    project: { title: 'A small text utility', summary: 'You write a set of functions that clean and describe text, such as a slug maker and a word counter. You build it in your own editor and check it against your own list. Bloom does not run or grade it.' },
    referenceIds: ['mdn-javascript'],
  },
  {
    catalogId: 'js-modern-async', pathwayId: 'javascript', order: 2, title: 'Modern & Async JavaScript', subject: 'JavaScript programming', color: 'sun', level: 'Beginner to intermediate', revision: 2, availability: 'available',
    summary: 'Use current language features, split code into modules, and handle work that finishes later with promises and async functions.',
    goal: 'Write modern JavaScript and fetch data without losing track of errors.',
    prerequisites: ['Core JavaScript, or comfort with functions, arrays and objects.'],
    outcomes: ['Use destructuring, spread and optional chaining to simplify code.', 'Split a program into modules with clear imports and exports.', 'Model things with classes when that fits, and say when it does not.', 'Chain promises and handle their failures.', 'Fetch JSON with async functions and report problems clearly.'],
    lessonCount: 24, moduleCount: 6, minutes: 190,
    modules: [
      { id: 'modern-syntax', title: 'Modern syntax', summary: 'Destructuring, spread, rest and optional chaining.' },
      { id: 'modules', title: 'Modules', summary: 'Imports, exports and organising files.' },
      { id: 'classes', title: 'Classes & objects', summary: 'Classes, methods, and when composition is simpler.' },
      { id: 'promises', title: 'Promises', summary: 'From callbacks to promises, chaining and failure.' },
      { id: 'async-fetch', title: 'async/await & fetch', summary: 'Async functions, fetching JSON and handling errors.' },
      { id: 'capstone-data-fetch', title: 'Capstone: data-fetch utility', summary: 'Plan and build a small module that fetches and reshapes data.' },
    ],
    project: { title: 'A data-fetch utility', summary: 'A small module that fetches JSON, handles failure cases and exposes a clean function. Built in your editor and self-reviewed.' },
    referenceIds: ['mdn-javascript'],
  },
  {
    catalogId: 'fe-html-css', pathwayId: 'frontend', order: 1, title: 'HTML & CSS', subject: 'Web development', color: 'sky', level: 'Beginner', revision: 3, availability: 'available',
    summary: 'Structure a page with meaningful HTML, style it with CSS, lay it out with flexbox and grid, and make it work on small screens and with assistive tools.',
    goal: 'Build a responsive, accessible page from a blank file.',
    prerequisites: ['No coding experience needed.', 'A browser and a code editor.'],
    outcomes: ['Choose the HTML element that matches the meaning of the content.', 'Label form fields so everyone can use them.', 'Explain how the cascade and specificity decide which style wins.', 'Lay out content with flexbox and grid.', 'Adapt a layout to different screen sizes.'],
    lessonCount: 24, moduleCount: 6, minutes: 190,
    modules: [
      { id: 'how-pages-work', title: 'How a page works', summary: 'Browsers, files, documents and the element tree.' },
      { id: 'semantic-html', title: 'Semantic HTML & forms', summary: 'Headings, landmarks, lists, links and labelled form controls.' },
      { id: 'css-fundamentals', title: 'CSS fundamentals', summary: 'Selectors, the cascade, the box model and typography.' },
      { id: 'layout', title: 'Layout with flexbox & grid', summary: 'Arranging content in one and two dimensions.' },
      { id: 'responsive-accessible', title: 'Responsive & accessible', summary: 'Flexible layouts, media queries, contrast and keyboard use.' },
      { id: 'capstone-landing-page', title: 'Capstone: responsive landing page', summary: 'Plan and build a one-page site, then check it against your own list.' },
    ],
    project: { title: 'A responsive landing page', summary: 'A one-page site with a clear structure, a labelled form and a layout that holds up on a phone. Built in your editor and self-reviewed.' },
    referenceIds: ['mdn-learn-web-development', 'mdn-accessibility', 'w3c-wai-forms'],
  },
  {
    catalogId: 'fe-interactive', pathwayId: 'frontend', order: 2, title: 'Interactive Frontend', subject: 'Web development', color: 'sky', level: 'Intermediate', revision: 3, availability: 'available',
    summary: 'Make pages respond: read and change the document, handle events and forms, fetch data and keep what is on screen in step with your data.',
    goal: 'Build a small interactive page and debug it with browser tools.',
    prerequisites: ['HTML & CSS.', 'Core JavaScript.'],
    outcomes: ['Select and change elements with the DOM.', 'Handle clicks and keyboard input, including delegated events.', 'Validate forms and explain errors helpfully.', 'Fetch JSON and show loading and failure states.', 'Use the browser developer tools to find a bug.'],
    lessonCount: 24, moduleCount: 6, minutes: 190,
    modules: [
      { id: 'dom-events', title: 'DOM & events', summary: 'Selecting, changing and listening.' },
      { id: 'forms-validation', title: 'Forms & validation UX', summary: 'Reading input and giving useful feedback.' },
      { id: 'fetch-json', title: 'Fetch & JSON in the browser', summary: 'Requests, responses and states while waiting.' },
      { id: 'state-rendering', title: 'State & rendering', summary: 'One source of truth and a function that draws it.' },
      { id: 'devtools', title: 'Debugging with devtools', summary: 'Console, elements, network and breakpoints.' },
      { id: 'capstone-tracker', title: 'Capstone: interactive tracker', summary: 'Plan and build a small tracker page, then review it yourself.' },
    ],
    project: { title: 'An interactive tracker', summary: 'A habit or reading tracker that stores items, updates the page and handles bad input. Built in your editor and self-reviewed.' },
    referenceIds: ['mdn-learn-web-development', 'mdn-javascript', 'mdn-accessibility'],
  },
  {
    catalogId: 'be-foundations', pathwayId: 'backend', order: 1, title: 'Backend Foundations', subject: 'Backend development', color: 'lilac', level: 'Intermediate', revision: 3, availability: 'available',
    summary: 'Understand HTTP, run JavaScript on a server with Node.js, route requests, validate input and design a clear API.',
    goal: 'Build and test a small JSON web API and say how each request travels through it.',
    prerequisites: ['Core JavaScript.', 'A basic idea of how a web page loads is helpful.'],
    outcomes: ['Read an HTTP request and response, including methods and status codes.', 'Explain what Node.js adds to JavaScript.', 'Route requests and return JSON.', 'Validate input and return useful errors.', 'Build and test resource-style endpoints with Node’s standard library.'],
    lessonCount: 24, moduleCount: 6, minutes: 190,
    modules: [
      { id: 'http-apis', title: 'HTTP & APIs', summary: 'Requests, responses, methods, status codes and headers.' },
      { id: 'node-basics', title: 'Node.js basics', summary: 'Running JavaScript outside the browser.' },
      { id: 'routing-json', title: 'Routing & JSON', summary: 'Mapping requests to handlers and returning data.' },
      { id: 'validation-errors', title: 'Validation & errors', summary: 'Checking input and failing clearly.' },
      { id: 'rest-design', title: 'REST design', summary: 'Naming resources and choosing methods and codes.' },
      { id: 'capstone-api-spec', title: 'Capstone: runnable notes API', summary: 'Build a small JSON API with Node’s standard library, run it and check it with curl.' },
    ],
    project: { title: 'A runnable notes API', summary: 'One Node file you write, run in your terminal and check against your own list.' },
    referenceIds: ['nodejs-learn', 'nodejs-introduction'],
  },
  {
    catalogId: 'be-data-security', pathwayId: 'backend', order: 2, title: 'Data & Security', subject: 'Backend development', color: 'lilac', level: 'Intermediate', revision: 3, availability: 'available',
    summary: 'Model data in tables, query it with SQL, understand sign-in and sessions, and learn the habits that keep user input from causing harm.',
    goal: 'Build a PostgreSQL-backed notes API with owner-scoped queries and explain where real sign-in must be integrated.',
    prerequisites: ['Backend Foundations.'],
    outcomes: ['Design tables and relationships for a small application.', 'Write parameterized queries that filter, join and summarise.', 'Explain how passwords, sessions and tokens differ without building home-grown authentication.', 'Scope every notes query to its owner and recognise common input risks.', 'Configure a local database and run a two-user manual verification checklist.'],
    lessonCount: 24, moduleCount: 6, minutes: 190,
    modules: [
      { id: 'sql-modelling', title: 'SQL & data modelling', summary: 'Tables, keys, relationships and basic queries.' },
      { id: 'queries-indexes', title: 'Queries & indexes', summary: 'Joins, grouping and why indexes help.' },
      { id: 'auth-sessions', title: 'Auth & sessions', summary: 'Passwords, sessions, tokens and permissions.' },
      { id: 'input-safety', title: 'Input safety', summary: 'Injection, escaping and trusting nothing from the client.' },
      { id: 'config-testing-deploy', title: 'Config, testing & deployment', summary: 'Secrets, environments, tests and releases as concepts.' },
      { id: 'capstone-notes-api', title: 'Capstone: notes API with ownership', summary: 'Build a PostgreSQL notes API where every query is scoped to the owner, using a labelled stand-in for sign-in, and test it with two users.' },
    ],
    project: { title: 'A PostgreSQL notes API with ownership', summary: 'Built in your editor against your own local database. It uses a labelled stand-in for identity, not real sign-in, and is not production-ready security. Self-reviewed.' },
    referenceIds: ['postgresql-tutorial', 'postgresql-sql', 'nodejs-learn'],
  },
  {
    catalogId: 'en-foundations', pathwayId: 'english', order: 1, title: 'English Foundations', subject: 'English language', color: 'coral', level: 'Beginner', revision: 2, availability: 'available',
    summary: 'Build everyday English for greetings, time, home, food, directions, work and plans through short listening, reading, writing and self-reviewed speaking tasks.',
    goal: 'Understand and use common everyday English in short messages and rehearsed conversations.',
    prerequisites: ['Able to follow simple instructions in English.'],
    outcomes: ['Introduce yourself and greet people politely in writing and self-reviewed speaking practice.', 'Understand numbers, times and dates.', 'Describe family, home, food and shopping in simple sentences.', 'Follow and give simple directions.', 'Talk about plans and past events with common verb forms.'],
    lessonCount: 28, moduleCount: 7, minutes: 224,
    modules: [
      { id: 'greetings-introductions', title: 'Greetings & introductions', summary: 'Meeting people and saying who you are.' },
      { id: 'numbers-time', title: 'Numbers, time & dates', summary: 'Counting, telling the time and giving dates.' },
      { id: 'family-home', title: 'Family & home', summary: 'People, rooms and everyday objects.' },
      { id: 'food-shopping', title: 'Food & shopping', summary: 'Ordering, asking prices and quantities.' },
      { id: 'directions-places', title: 'Directions & places', summary: 'Finding your way around town.' },
      { id: 'work-school', title: 'Work & school', summary: 'Jobs, subjects and daily routines.' },
      { id: 'plans-past', title: 'Plans & the past', summary: 'Future plans and what already happened, ending with a short written introduction.' },
    ],
    project: { title: 'A short written introduction', summary: 'You write a few sentences about yourself in your own notes and check them against a checklist. Bloom does not mark your writing.' },
    referenceIds: ['british-council-free-resources', 'british-council-a1-listening', 'british-council-starting-out', 'british-council-meeting-team', 'british-council-ordering-cafe'],
  },
  {
    catalogId: 'en-work-study', pathwayId: 'english', order: 2, title: 'English for Work & Study', subject: 'English language', color: 'coral', level: 'Intermediate', revision: 2, availability: 'available',
    summary: 'Practise emails, meeting listening and role-play, grammar in context, and short supported paragraphs for work and study.',
    goal: 'Write a clear short email and a well-organised paragraph, then rehearse their key message aloud.',
    prerequisites: ['English Foundations, or comfort reading simple English texts.'],
    outcomes: ['Choose an appropriate tone and structure for an email.', 'Listen for requests, decisions and actions in a meeting.', 'Choose correct grammar from the context of a sentence.', 'Link ideas with connectors in writing and self-reviewed speaking.', 'Organise a paragraph around one main point and revise it with a rubric.'],
    lessonCount: 24, moduleCount: 6, minutes: 190,
    modules: [
      { id: 'emails', title: 'Emails', summary: 'Subject lines, openings, requests and closings.' },
      { id: 'meetings', title: 'Meetings & listening', summary: 'Meeting roles, listening for actions and decisions, and polite disagreement in role-play.' },
      { id: 'grammar-context', title: 'Grammar in context', summary: 'Tenses, articles and prepositions chosen from context.' },
      { id: 'connectors', title: 'Connectors & structure', summary: 'Linking ideas and signalling contrast and cause.' },
      { id: 'paragraph-writing', title: 'Paragraph writing', summary: 'Topic sentences, support and conclusions.' },
      { id: 'capstone-email-paragraph', title: 'Capstone: email & paragraph', summary: 'Write a short email and a paragraph in your notes and check them against a list.' },
    ],
    project: { title: 'A short email and a paragraph', summary: 'You write both in your own notes and review them against a checklist. Bloom does not mark your writing.' },
    referenceIds: ['british-council-free-resources', 'british-council-b1-listening', 'british-council-phone-customer', 'british-council-team-diversity', 'british-council-making-decision'],
  },
  {
    catalogId: 'hausa-foundations', pathwayId: 'hausa', order: 1, title: 'Hausa Foundations', subject: 'Hausa language', color: 'sun', level: 'Beginner · Niger source', revision: 4, availability: 'available',
    summary: 'Practise Hausa greetings, introductions, repair phrases, numbers, market expressions and grammar patterns with linked Niger audio.',
    goal: 'Use and recognise foundational Hausa greetings, introductions, repair phrases, numbers, market expressions and basic grammar, then continue with linked listening.',
    prerequisites: ['Able to follow simple instructions in English.', 'Use the linked source and audio for the regional forms and listening practice.'],
    outcomes: ['Recognise the source’s Niger variety and its printed special sounds.', 'Retrieve greetings, leave-taking, introductions and repair phrases.', 'Use a small declared set of day, number, food, market and place frames.', 'Recognise ne and ce, ba … ba, za, and completed pronoun shapes in the source phrases.', 'Rehearse a source-supported exchange and continue with the linked audio and FSI material.'],
    lessonCount: 26, moduleCount: 7, minutes: 216,
    modules: [
      { id: 'hausa-sounds-variety', title: 'Sounds, spelling and variety', summary: 'Recognise special-sound spellings, hear them in the linked Niger audio, and notice regional variation.' },
      { id: 'hausa-greetings', title: 'Greetings and leave-taking', summary: 'Greet, ask after health, home and work, and part for later, tomorrow or the night, then match greeting cards.' },
      { id: 'hausa-introductions-repair', title: 'Names, origin and repair', summary: 'Say your name, ask a man or a woman their name and origin, handle misunderstanding, and sort first-meeting role cards.' },
      { id: 'hausa-days-numbers-food', title: 'Days, numbers and food', summary: 'Ask the day, use today, yesterday and tomorrow, count to five, build the teens, and recognise a coffee question and its refusal.' },
      { id: 'hausa-market-places', title: 'Market, needs and places', summary: 'Ask prices, ask or state what is wanted, notice the -na forms for places and possession, and sort stall role cards.' },
      { id: 'hausa-grammar-recognition', title: 'Grammar shapes to recognise', summary: 'Recognise ne and ce, ba … ba negation, the za future and completed pronoun forms in familiar phrases.' },
      { id: 'hausa-review-continuation', title: 'Project, listening and next steps', summary: 'Plan and rehearse role cards, practise with linked audio, record yourself and choose your next study step.' },
    ],
    project: { title: 'A Hausa role-card rehearsal', summary: 'Build and rehearse role cards from the phrases in this course, record yourself, then note what you want to practise next.' },
    referenceIds: ['peace-corps-niger-hausa', 'peace-corps-niger-hausa-audio', 'fsi-hausa-basic'],
  },
  {
    catalogId: 'igbo-foundations', pathwayId: 'igbo', order: 1, title: 'Igbo Foundations', subject: 'Igbo language', color: 'leaf', level: 'Beginner · source-led', revision: 2, availability: 'available',
    summary: 'Practise first Igbo greetings, introductions, pronouns, time and routine words, and health phrases through retrieval cards and listening.',
    goal: 'Recall Igbo greetings, introductions, pronouns, parts of the day, everyday verb roots and six health and courtesy phrases, practise them with cards and listening, and know where to keep learning.',
    prerequisites: ['Able to follow simple instructions in English.', 'Use the linked source pages for listening and to see the forms in context.'],
    outcomes: ['Copy dotted letters such as ị, ọ and ụ accurately.', 'Match greeting questions with their replies and recall thanks and sympathy phrases.', 'Ask and answer the course’s questions about name, home and work.', 'Recognise pronouns, parts of the day and everyday verb roots.', 'Build and rehearse a retrieval card deck, then choose a next listening step.'],
    lessonCount: 18, moduleCount: 6, minutes: 149,
    modules: [
      { id: 'igbo-source-variety-unicode', title: 'Spelling and dotted letters', summary: 'Meet three everyday phrases, see why the dotted letters ị, ọ and ụ matter, and practise copying phrases exactly.' },
      { id: 'igbo-greetings', title: 'Greetings', summary: 'Match two greeting questions to their replies, then learn the phrases for thanks and sympathy.' },
      { id: 'igbo-introductions-work', title: 'Introductions and work', summary: 'Ask and answer questions about your name, where you live and your work.' },
      { id: 'igbo-pronouns-time', title: 'Pronouns and time', summary: 'Recognise the personal pronouns, the parts of the day and the question “What time is it?”.' },
      { id: 'igbo-daily-routine', title: 'Daily routine', summary: 'Recognise nine everyday verb roots, the words for putting a day in order, and the question “What is your day like?”.' },
      { id: 'igbo-health-review', title: 'Health and review', summary: 'Learn six phrases for feeling unwell, sympathy and thanks, rehearse everything with a card deck, and plan how to keep learning.' },
    ],
    project: { title: 'An Igbo retrieval card deck', summary: 'Build cards from the phrases and words in this course, use them for recall and listening, then note the gaps you want to study next.' },
    referenceIds: ['harvard-elias-igbo-greetings', 'harvard-elias-igbo-introductions', 'harvard-elias-igbo-time', 'harvard-elias-igbo-routine', 'unn-igbo-course', 'peace-corps-igbo-guide'],
  },
  {
    catalogId: 'yoruba-foundations', pathwayId: 'yoruba', order: 1, title: 'Yorùbá Foundations', subject: 'Yorùbá language', color: 'lilac', level: 'Beginner · source-led', revision: 2, availability: 'available',
    summary: 'Practise 15 source-printed Yorùbá entries through exact writing, linked listening, retrieval and a card-sheet project.',
    sourceNote: 'The 15 taught entries preserve the linked Language Profiles wording, letters and marks; one entry with an ambiguous English note is left out.',
    goal: 'Recognise, retrieve, listen to and rehearse 15 source-printed Yorùbá greetings, name, wellbeing, thanks, yes/no and leave-taking entries, then plan where to continue.',
    prerequisites: ['Able to follow simple instructions in English.', 'Open the linked Language Profiles page to use its recordings during listening practice.'],
    outcomes: ['Copy the course’s dots and accent marks accurately.', 'Use a repeatable listen, cover, recall and compare routine.', 'Retrieve greetings, name and wellbeing entries from their meanings.', 'Distinguish thanks, yes, no and leave-taking entries by sound and meaning.', 'Build, rehearse and self-review a six-to-eight-card practice sheet.'],
    lessonCount: 20, moduleCount: 6, minutes: 190,
    modules: [
      { id: 'yoruba-source-writing', title: 'Phrase map, marks and exact writing', summary: 'Map the 15 taught entries by job, see how the three tones are written, and practise copying dots and accents exactly, with a writing checkpoint.' },
      { id: 'yoruba-sounds-tones', title: 'Listening loop and near neighbours', summary: 'Run a repeatable listening loop with the linked recordings, tell look-alike phrases apart, and check the contrasts from memory.' },
      { id: 'yoruba-greetings-names', title: 'Greetings, names and wellbeing', summary: 'Choose greetings by scene, retrieve the time-of-day pairs, ask and give a name, ask how someone is, and recall the entries from memory.' },
      { id: 'yoruba-listening-meaning', title: 'Listening for meaning', summary: 'Match thanks, yes, no and leave-taking to their meanings with hidden-text listening, and keep a listening log you can check.' },
      { id: 'yoruba-practice-retrieval', title: 'Practice and retrieval', summary: 'Sort the 15 taught entries by role-card job, rebuild exact forms from meaning, and test the whole set from memory.' },
      { id: 'yoruba-review-continuation', title: 'Project, review and next steps', summary: 'Build, listen to and rehearse a card sheet, review it against a rubric, and plan your next study.' },
    ],
    project: { title: 'A Yorùbá listening and retrieval card sheet', summary: 'Build six to eight cards in Notes, listen and rehearse from them, then use the course rubric to record repairs and a next step.' },
    referenceIds: ['language-profiles-yoruba', 'fsi-yoruba-basic', 'ut-yoruba-yemi'],
  },
  {
    catalogId: 'ibibio-foundations', pathwayId: 'ibibio', order: 1, title: 'Ibibio: Sounds & First Words', subject: 'Ibibio language', color: 'coral', level: 'Beginner · word and sound foundations', revision: 2, availability: 'available',
    summary: 'Learn first Ibibio words, distinguish close spellings and meanings, read printed H/L/F tone codes, and train your ear with linked tone audio.',
    goal: 'Learn 28 first Ibibio words across numbers, family, place, time, food, actions and the market, read their H, L and F tone codes, and train your ear on high, low and falling tone.',
    prerequisites: ['Able to follow simple instructions in English.', 'This is a word-and-sound course; it does not teach conversation or sentence building.'],
    outcomes: ['Read a word card and its printed H, L and F tone codes.', 'Recall a small set of number, family, place, time and food words.', 'Distinguish close spellings and separate two meanings of the same printed form.', 'Recognise five action words as individual headwords.', 'Build a word map and choose a next step for listening or wider language study.'],
    lessonCount: 18, moduleCount: 6, minutes: 133,
    modules: [
      { id: 'ibibio-source-tone', title: 'Words, spelling and tone', summary: 'Meet your first words, learn how to read a word card and its H, L and F tone code, and listen to high, low and falling tone.' },
      { id: 'ibibio-numbers', title: 'Numbers', summary: 'Learn the words for one, two, three, five, six, seven, eight and ten, and tell the look-alike ones apart.' },
      { id: 'ibibio-people-address', title: 'Family and people', summary: 'Learn the words for mother, father, man and woman, and the respectful use listed for two of them.' },
      { id: 'ibibio-place-time-food', title: 'Place, time and food', summary: 'Learn town, market, day, night, time, rice and stew or soup, and sort them into groups.' },
      { id: 'ibibio-actions', title: 'Action words', summary: 'Learn speak, hear, sit, stand and sleep as single words, and tell the close pair da and daa apart.' },
      { id: 'ibibio-market-review', title: 'Market words and review', summary: 'Learn market, buy and sell, separate the two words spelled dep, build a word map of everything, and plan what to study next.' },
    ],
    project: { title: 'An Ibibio word map', summary: 'Group the 28 entries by meaning, mark the printed tone codes, practise recall, and record where linked listening changes what you notice.' },
    referenceIds: ['uyo-bielefeld-ibibio-dictionary', 'lmu-ibibio-tone-demo', 'ucla-ibibio-archive'],
  },
]

// Language directions with an open Library pathway. Nigerian languages are taught as Bloom language tracks instead.
export const languageDirections = [
  { id: 'english', name: 'English', where: 'pathway' },
]

const byId = new Map<string, CatalogEntry>(courses.map(course => [course.catalogId, course as CatalogEntry]))
export const getCatalogEntry = (catalogId: string): CatalogEntry | null => byId.get(String(catalogId)) || null
export const pathwayCourses = (pathway: CatalogPathway): CatalogEntry[] => pathway.courseIds.map(id => byId.get(id)).filter((entry): entry is CatalogEntry => entry !== undefined)
export const isAvailable = (entry: CatalogEntry | null | undefined): entry is CatalogEntry => Boolean(entry) && entry?.availability === 'available'

// What follows a finished course: the next course in its pathway, honestly labelled by availability, or the Library itself.
export type CatalogFollowUp = { kind: 'library'; pathway: CatalogPathway | null } | { kind: 'next-available' | 'next-soon'; entry: CatalogEntry; pathway: CatalogPathway }
export function afterCourse(catalogId: string): CatalogFollowUp {
  const entry = getCatalogEntry(catalogId)
  const pathway = entry ? allPathways.find(item => item.id === entry.pathwayId) : undefined
  const currentIndex = entry && pathway ? pathway.courseIds.indexOf(entry.catalogId) : -1
  const nextId = currentIndex >= 0 ? pathway?.courseIds[currentIndex + 1] : undefined
  const next = pathway && pathway.kind !== 'choice' && nextId ? byId.get(nextId) : null
  if (!next || !pathway) return { kind: 'library', pathway: pathway || null }
  return { kind: isAvailable(next) ? 'next-available' : 'next-soon', entry: next, pathway }
}
