import { moduleLessons } from '../../author.js'

// All tables, prompts and model fragments are original Bloom practice material.
export default moduleLessons('academic-writing-one', [
  {
    id: 'ia-writing-one-read-data', title: 'Task 1: read the visual before writing', duration: 22, practice: 'analyse-table',
    explanation: 'Academic Writing Task 1 asks for at least 150 words in about 20 minutes on visual information such as a graph, chart, table or process. Start by reading the title, units, categories and time period. Then identify two or three features that organise the response: the highest or lowest value, a clear change, a similarity or a contrast. Do not list every number.\n\nUse only the original table below. Spend three minutes marking key features. The data gives weekday bicycle trips counted at three bridges in the same city. Because the figures are counts of trips, do not call them percentages or numbers of people.',
    example: 'WEEKDAY BICYCLE TRIPS\nBridge | 2019 | 2022 | 2025\nNorth  | 1,200 | 1,650 | 2,100\nCentral| 2,400 | 2,300 | 2,750\nHarbour|   800 | 1,400 | 2,200\n\nUseful features: Central is highest in 2019 and 2025; Harbour has the largest rise; Central dips before recovering; all three end above their 2019 level.',
    question: 'Which bridge shows the largest rise from 2019 to 2025?',
    options: ['North', 'Central', 'Harbour', 'All rise by the same amount'], correctAnswer: 2,
    answerExplanation: 'Harbour rises by 1,400 trips, from 800 to 2,200. North rises by 900 and Central by 350.',
    hint: 'Subtract each 2019 value from its 2025 value.',
    sourceRefs: ['ielts-academic-writing-format', 'ielts-writing-criteria'],
    experience: { version: 1, media: [], activities: [
      { id: 'feature-match', type: 'match', prompt: 'Match each feature to its evidence.', pairs: [{ left: 'Largest absolute rise', right: 'Harbour: +1,400' }, { left: 'Only temporary fall', right: 'Central: 2,400 to 2,300' }, { left: 'Highest 2025 count', right: 'Central: 2,750' }], explanation: 'Feature selection should be traceable to exact figures before you turn it into prose.' },
    ] },
  },
  {
    id: 'ia-writing-one-overview', title: 'Write an overview, not a data list', duration: 22, practice: 'write-overview',
    explanation: 'An overview states the largest patterns without drowning them in figures. For the bicycle table, a useful overview could mention that all bridges end higher, Harbour grows fastest, and Central remains the busiest despite a temporary decline. Details and exact numbers belong in later paragraphs. Avoid causes unless the visual provides them; the table does not explain why cycling changed.\n\nBuild the overview in two moves: one sentence for the broad direction, then one for the strongest contrast. Check that a reader could understand the main picture without seeing every value.',
    example: 'Clear overview: Overall, weekday bicycle traffic increased at all three bridges over the period. Harbour recorded by far the fastest growth, while Central remained the busiest crossing despite a slight fall in 2022.\n\nUnsupported: Cycling rose because the council built safer lanes. The table gives no cause.',
    question: 'Which sentence is a supported overview of the table?',
    options: ['All bridges became safer after new lanes were built.', 'Overall, all three bridges ended with higher counts, and Harbour grew the most.', 'North recorded exactly 1,200, 1,650 and 2,100 trips.', 'Cyclists preferred Central because it was convenient.'], correctAnswer: 1,
    answerExplanation: 'The sentence selects two broad, supported features. The cause claims are not in the table, while the number list gives detail rather than an overview.',
    hint: 'Choose patterns that the figures show without inventing reasons.',
    sourceRefs: ['ielts-academic-writing-format', 'ielts-writing-criteria'],
    experience: { version: 1, media: [], activities: [
      { id: 'overview-write', type: 'write', prompt: 'Write a two-sentence overview of the bicycle table. Do not include more than one exact number and do not propose causes.', sample: 'Overall, weekday bicycle traffic increased at all three bridges. Harbour experienced the strongest growth, whereas Central remained the busiest despite a small mid-period decline.', rubric: ['The first sentence states the broad direction.', 'The second selects a useful comparison or contrast.', 'Every claim is supported by the table.', 'The overview does not list all values or invent causes.'], minWords: 30, durationSeconds: 300, explanation: 'Self-review against the four checks. Bloom does not assign a Writing band.' },
    ] },
  },
  {
    id: 'ia-writing-one-group-compare', title: 'Group details and compare accurately', duration: 24, practice: 'write-details',
    explanation: 'Detail paragraphs become clearer when related data sits together. One approach is to compare North and Harbour because both rise continuously, then describe Central’s different pattern. Use exact subjects so the reader knows whether a number belongs to a bridge, year or change. Useful comparison language includes rose from ... to ..., exceeded, remained below, overtook and by contrast.\n\nAccuracy matters more than variety. “Harbour overtook North in 2025” is accurate because 2,200 is above 2,100. “Harbour doubled every year” is false. Check each comparative against the table before keeping it.',
    example: 'Grouped detail: North rose steadily from 1,200 trips in 2019 to 2,100 in 2025. Harbour grew more sharply, from only 800 to 2,200, and narrowly overtook North in the final year. By contrast, Central slipped from 2,400 to 2,300 in 2022 before climbing to 2,750.',
    question: 'Which comparison is accurate?',
    options: ['Harbour remained below North in every year.', 'Central fell throughout the period.', 'Harbour narrowly overtook North in 2025.', 'North increased by more than Harbour.'], correctAnswer: 2,
    answerExplanation: 'In 2025 Harbour records 2,200 trips and North 2,100, so Harbour is higher by 100. The other statements contradict the data.',
    hint: 'Compare the 2025 Harbour and North values directly.',
    sourceRefs: ['ielts-academic-writing-format', 'ielts-writing-criteria'],
    experience: { version: 1, media: [], activities: [
      { id: 'report-order', type: 'order', prompt: 'Order a clear Task 1 response plan.', items: ['Paraphrase what the table shows.', 'State the main overview.', 'Compare the two continuously rising bridges.', 'Describe Central’s dip and recovery.', 'Check every number and comparison.'], explanation: 'Planning by function reduces repetition and keeps the overview separate from detailed evidence.' },
    ] },
  },
  {
    id: 'ia-writing-one-full-practice', title: 'Full Task 1 practice: campus energy table', kind: 'checkpoint', duration: 28, practice: 'write-150',
    explanation: 'Now write a complete response to an original table. Allow 20 minutes: about three to analyse and plan, fourteen to write, and three to check. Write at least 150 words in connected prose. Include an introduction, a clear overview and selected comparisons. Do not explain causes that are absent from the table.\n\nTask: The table shows annual electricity use, in megawatt-hours, in four buildings at Westmere College in 2020 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nBuilding | 2020 | 2025\nLibrary | 820 | 690\nLaboratory | 1,150 | 1,280\nSports centre | 940 | 760\nResidence | 1,320 | 1,050',
    example: 'Plan only: Introduction—paraphrase table. Overview—three buildings used less electricity; the laboratory alone increased and became the largest user. Details—group Library/Sports centre, then Laboratory/Residence. Verify: Residence has the largest fall, 270 MWh.',
    question: 'Which feature belongs in the overview?',
    options: ['The laboratory was the only building whose use increased.', 'The library used 820 MWh in 2020.', 'The sports centre used 760 MWh in 2025.', 'The residence fell by exactly 270 MWh.'], correctAnswer: 0,
    answerExplanation: 'The laboratory’s unique rise is a broad pattern across the table. The other choices are useful supporting details for later paragraphs.',
    hint: 'Choose the statement that summarises a relationship across categories.',
    sourceRefs: ['ielts-academic-writing-format', 'ielts-writing-criteria'],
    experience: { version: 1, media: [], activities: [
      { id: 'full-report-write', type: 'write', prompt: 'Write at least 150 words on the Westmere College table in 20 minutes. Use connected prose rather than notes or bullet points.', sample: 'Suggested structure: one-sentence introduction; two-sentence overview; two detail paragraphs grouped by meaningful comparison. Use your own wording and verify every figure.', rubric: ['The response is at least 150 words and addresses only the given table.', 'A clear overview identifies the overall fall and the laboratory exception.', 'Selected figures support accurate comparisons rather than forming a list.', 'Paragraphs progress logically and referencing is clear.', 'Vocabulary and sentence structures are varied enough to express the data accurately.'], minWords: 150, durationSeconds: 1200, explanation: 'Use this rubric for self-review. It reflects the official criteria at a practice level but is not an examiner assessment or band score.' },
    ] },
  },
])
