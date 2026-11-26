import { moduleLessons } from '../../author.js'

// The passages in this module are original Bloom practice texts, not extracts from IELTS materials.
export default moduleLessons('academic-reading', [
  {
    id: 'ia-reading-main-detail', title: 'Read in layers: purpose, map, detail', duration: 20, practice: 'read-map',
    explanation: 'Academic Reading uses three sections and 40 questions in 60 minutes. The official texts are written for non-specialists and may be descriptive, narrative or argumentative. A layered read is more efficient than treating every sentence equally. First, read the title and opening to predict the purpose. Second, map each paragraph in three to six words. Third, return to the exact location for the question and read closely.\n\nUse the original passage below. Give each paragraph a short map label, then answer from the stated evidence. Do not add outside knowledge about roofs or climate.',
    example: 'COOL ROOFS IN A FIELD TRIAL\n\nA. In 2024, researchers coated twelve similar warehouse roofs in the coastal city of Luma. Four remained dark grey, four received a white reflective layer, and four were covered by raised shade panels. Sensors measured roof-surface and indoor temperatures for eight weeks.\n\nB. At midday, the white roofs were usually cooler than the dark roofs. The shaded roofs were cooler still, but their advantage narrowed on windy days. Indoor results were less consistent because some warehouse managers kept loading doors open.\n\nC. The team warns against treating the trial as a city-wide forecast. Twelve buildings cannot represent every roof shape or use. A second study will include homes and offices, and will record electricity consumption as well as temperature.\n\nParagraph map: A method; B results and complication; C limitation and next study.',
    question: 'Why were the indoor results less consistent?',
    options: ['Some loading doors were left open.', 'The sensors stopped after midday.', 'The white coating was removed.', 'Only homes were included.'], correctAnswer: 0,
    answerExplanation: 'Paragraph B directly links inconsistent indoor results to warehouse managers keeping loading doors open.',
    hint: 'Find the sentence containing “less consistent” and read its reason.',
    sourceRefs: ['ielts-academic-reading-format'],
    experience: { version: 1, media: [], activities: [
      { id: 'paragraph-match', type: 'match', prompt: 'Match each paragraph to its main job.', pairs: [{ left: 'A', right: 'Method and groups' }, { left: 'B', right: 'Results with a complication' }, { left: 'C', right: 'Limitation and next step' }], explanation: 'A useful map names what a paragraph does, not one small detail inside it.' },
    ] },
  },
  {
    id: 'ia-reading-true-false-not-given', title: 'Separate false from not given', duration: 20, practice: 'read-evidence',
    explanation: 'For True/False/Not Given, compare the statement with the passage only. True means the passage supports it. False means the passage contradicts it. Not Given means the passage does neither. A statement can sound likely and still be Not Given. Underline its subject, comparison and scope words such as all, only, always or more. Then find the nearest passage evidence.\n\nRead the original passage and decide: “All students who used a pod slept during the session.” The correct decision depends on whether the passage states, contradicts or stays silent about every user.',
    example: 'QUIET PODS AT NORTHBANK LIBRARY\n\nNorthbank University placed six quiet pods in its library during a six-week trial. Students could reserve a pod for twenty-five minutes between noon and 6 p.m. The pods blocked some conversation noise but did not contain beds. Usage logs showed that reservations were highest on Tuesdays and lowest on Fridays.\n\nA voluntary survey of 114 users found that most used the pods for uninterrupted reading. Some practised presentations quietly, and nine respondents said they had closed their eyes for part of the session. The survey did not ask whether users returned on another day. Library staff will keep four pods next term and move two to the engineering building.',
    question: '“All students who used a pod slept during the session.” What is the correct answer?',
    options: ['True', 'False', 'Not Given', 'Cannot answer without outside research'], correctAnswer: 1,
    answerExplanation: 'The passage says most users read, some practised presentations and only nine respondents reported closing their eyes. That contradicts “all ... slept”, so the answer is False.',
    hint: 'Test the absolute word “all” against the listed uses.',
    sourceRefs: ['ielts-academic-reading-format'],
    experience: { version: 1, media: [], activities: [
      { id: 'evidence-match', type: 'match', prompt: 'Match each statement to the correct evidence decision.', pairs: [{ left: 'Reservations peaked on Tuesdays.', right: 'True' }, { left: 'The pods contained beds.', right: 'False' }, { left: 'Most users returned the next day.', right: 'Not Given' }], explanation: 'The return claim is Not Given because the survey did not ask about returning. It is not False merely because the data is absent.' },
    ] },
  },
  {
    id: 'ia-reading-headings-argument', title: 'Match headings to paragraph arguments', duration: 22, practice: 'read-headings',
    explanation: 'A heading captures the paragraph’s central claim. Examples, dates and named studies often support that claim but are too narrow to serve as the heading. Read the first and final sentence, then ask what the middle sentences prove. If two headings look possible, prefer the one that covers the whole paragraph.\n\nThe original passage below develops an argument about shade in cities. Match the headings to paragraphs before answering the knowledge check. Extra heading: “A complete replacement for public transport.”',
    example: 'SHADE AS URBAN INFRASTRUCTURE\n\nA. City tree programmes are often described as beautification, yet their practical effect can be measured in cooler walking routes. Shade can change whether a ten-minute trip feels manageable at midday, especially for older people and young children.\n\nB. Planting is not a quick fix. A sapling may take years to cast useful shade, and roots need soil volume that crowded streets do not always provide. Fabric canopies and covered walkways can therefore protect routes while trees mature.\n\nC. Location matters more than a headline planting total. A hundred trees around an already cool park may help wildlife, but they do little for commuters crossing an exposed bus interchange. Planners should map where people wait and walk before choosing sites.\n\nHeadings: 1 Benefits beyond appearance; 2 Time and space constraints; 3 Put shade where journeys happen.',
    question: 'Which heading best matches paragraph C?',
    options: ['Benefits beyond appearance', 'Time and space constraints', 'Put shade where journeys happen', 'A complete replacement for public transport'], correctAnswer: 2,
    answerExplanation: 'Paragraph C argues that placement should follow waiting and walking routes, so “Put shade where journeys happen” covers the whole paragraph.',
    hint: 'Ignore the example of the park and state the paragraph’s broader point.',
    sourceRefs: ['ielts-academic-reading-format'],
    experience: { version: 1, media: [], activities: [
      { id: 'heading-match', type: 'match', prompt: 'Match each paragraph to its broadest accurate heading.', pairs: [{ left: 'A', right: 'Benefits beyond appearance' }, { left: 'B', right: 'Time and space constraints' }, { left: 'C', right: 'Put shade where journeys happen' }], explanation: 'The unused transport heading makes a claim the passage never makes.' },
    ] },
  },
  {
    id: 'ia-reading-checkpoint-synthesis', title: 'Reading checkpoint: claims, evidence and limits', kind: 'checkpoint', duration: 25, practice: 'read-timed',
    explanation: 'This checkpoint combines paragraph mapping, detail location and writer-claim reading. Set a twelve-minute timer for the passage and activities. First map the paragraphs. Then answer from evidence. Reserve the final two minutes to check scope words and question instructions. This is a short original set with a few items; it is not a full 60-minute Reading test and cannot estimate a band.\n\nAfter checking, classify every error as location, interpretation, scope or time. Write one repair action, such as “circle absolute words before searching.”',
    example: 'COMMUNITY SCIENCE AND RIVER DATA\n\nA. Along the Omi River, volunteers use low-cost sensors to record water clarity each Saturday. The project began when local schools asked for field activities, but its records are now also consulted by two university teams.\n\nB. Volunteer data can cover places that professional teams visit rarely. However, broad coverage is useful only when measurements are comparable. The project therefore gives every group the same container, depth guide and calibration routine. New volunteers practise beside an experienced recorder before submitting results alone.\n\nC. The records do not replace laboratory analysis. A clarity reading can show that conditions changed, but it cannot identify every substance in the water. When three nearby groups report an unusual fall, a professional team collects samples for laboratory testing.\n\nD. The project’s strongest outcome may be social rather than technical. Residents who once received an annual report now discuss weekly patterns and ask sharper questions. The coordinator argues that this participation is valuable even when a volunteer reading later proves inaccurate.',
    question: 'What does the writer present as a likely major benefit of the project?',
    options: ['It identifies every substance in the river.', 'It removes the need for laboratories.', 'It increases residents’ participation in local evidence.', 'It guarantees every volunteer reading is accurate.'], correctAnswer: 2,
    answerExplanation: 'Paragraph D says the strongest outcome may be social: residents discuss patterns and ask sharper questions. The other options contradict paragraphs C or D.',
    hint: 'Look for the writer’s evaluation, signalled by “strongest outcome”.',
    sourceRefs: ['ielts-academic-reading-format', 'ielts-academic-samples'],
    experience: { version: 1, media: [], activities: [
      { id: 'argument-order', type: 'order', prompt: 'Order the passage’s development.', items: ['The project and its users are introduced.', 'Standardisation is explained.', 'The limits of volunteer measurements are defined.', 'A wider social benefit is evaluated.'], explanation: 'Following the argument structure makes the final evaluation easier to locate and interpret.' },
      { id: 'error-log-write', type: 'write', prompt: 'Write one evidence line for your answer, name any error type, and state one repair for the next passage.', sample: 'Evidence: residents now discuss weekly patterns and ask sharper questions. Error type: scope. Repair: test words such as every and replace against the exact sentence.', rubric: ['The evidence comes from the passage.', 'The answer does not rely on outside knowledge.', 'The error label is specific.', 'The repair is an action you can repeat.'], minWords: 25, durationSeconds: 240, explanation: 'This log turns a checked answer into a concrete reading adjustment.' },
    ] },
  },
])
