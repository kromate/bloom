import { moduleLessons } from '../../author.js'

// Notices, policies and passages are original Bloom practice texts.
export default moduleLessons('general-reading', [
  {
    id: 'igt-reading-notices-purpose', title: 'Section 1: scan everyday notices', duration: 18, practice: 'read-scan',
    explanation: 'General Training Reading has three sections and 40 questions in 60 minutes. Section 1 uses everyday materials such as notices, advertisements and timetables. Scan for the feature the question names—time, eligibility, price, exception—then read the full line. Similar notices may share vocabulary but differ in purpose.\n\nRead the original notice set. A: Pool closes at 18:00 on Friday for staff training; lessons ending before 17:30 continue. B: Saturday market moves to King Street this week; bicycle parking remains at Town Hall. C: Library returns box is unavailable overnight; return items at the main desk from 09:00.',
    example: 'Question feature → search target\n“Which service changes because employees are learning?” → staff training\n“Where can bicycles still be left?” → bicycle parking\n“When can books be returned?” → opening time and place',
    question: 'Which notice says some scheduled activities will still take place?',
    options: ['Notice A', 'Notice B', 'Notice C', 'All three notices'], correctAnswer: 0,
    answerExplanation: 'Notice A says lessons ending before 17:30 continue even though the pool closes at 18:00.',
    hint: 'Look for a statement that preserves an activity despite a change.',
    sourceRefs: ['ielts-general-reading-format'],
    experience: { version: 1, media: [], activities: [
      { id: 'notice-match', type: 'match', prompt: 'Match the need to the notice that answers it.', pairs: [{ left: 'Check whether an early swimming lesson runs', right: 'A' }, { left: 'Find the temporary market street', right: 'B' }, { left: 'Return a library item safely', right: 'C' }], explanation: 'Identify the reader’s purpose before scanning; repeated words alone may point to the wrong notice.' },
    ] },
  },
  {
    id: 'igt-reading-workplace-policy', title: 'Section 2: apply a workplace policy', duration: 20, practice: 'read-policy',
    explanation: 'Section 2 focuses on work-related texts such as contracts, job descriptions and training material. Policy questions often depend on conditions: who qualifies, when a step applies and what exception changes it. Turn each rule into if–then language, then match it to the scenario.\n\nRead the original policy. “Staff may work remotely for up to two days a week after completing probation. Requests must reach the team lead by Thursday for the following week. A same-day request is considered only when travel is disrupted or an urgent caring need arises. Client-site staff must also confirm that no in-person appointment is scheduled.”',
    example: 'Rule map\nIf probation complete → up to two remote days.\nIf planning next week → request by Thursday.\nIf same-day → only travel disruption or urgent caring need.\nIf client-site role → also check appointments.',
    question: 'Mina completed probation and wants to work remotely next Tuesday. When should the ordinary request arrive?',
    options: ['By the previous Thursday', 'On Tuesday morning', 'After Tuesday', 'Only after a travel disruption'], correctAnswer: 0,
    answerExplanation: 'The policy requires ordinary requests for the following week to reach the team lead by Thursday.',
    hint: 'The scenario is planned, not a same-day exception.',
    sourceRefs: ['ielts-general-reading-format'],
    experience: { version: 1, media: [], activities: [
      { id: 'policy-order', type: 'order', prompt: 'Order the checks for an ordinary remote-work request.', items: ['Confirm probation is complete.', 'Choose no more than two remote days.', 'Check any client appointment.', 'Send the request by Thursday.', 'Wait for the team lead’s decision.'], explanation: 'The sequence turns scattered conditions into a usable workplace action.' },
    ] },
  },
  {
    id: 'igt-reading-long-text-evidence', title: 'Section 3: trace evidence in a longer text', duration: 22, practice: 'read-evidence',
    explanation: 'Section 3 uses one longer, more complex text of general interest. Map each paragraph, then return to the exact evidence. For True/False/Not Given, False requires contradiction; missing information is Not Given. Keep the text’s scope: a finding about one neighbourhood is not automatically a claim about every city.\n\nRead the original passage below, label the paragraphs, and answer only from what is written.',
    example: 'REPAIR CAFÉS AND SHARED SKILLS\n\nA. Once a month, the Lakeside hall fills with broken lamps, loose chair legs and silent radios. Owners sit beside volunteers who attempt repairs and explain each step. No fee is charged, although visitors may donate toward tools.\n\nB. The organisers record outcomes without promising success. Last year, 58 per cent of items left working, 17 per cent needed a part the owner could later buy, and the remainder could not be repaired safely. Electrical items are opened only by volunteers with relevant training.\n\nC. Avoided waste matters, but the organisers also value confidence. Visitors who begin by watching often hold a torch, tighten a screw or test a cable. A follow-up survey found that some attempted a different small repair at home; it did not ask how long those repairs lasted.\n\nD. The model has limits. A monthly event cannot replace professional services, and rare parts are difficult to store. Even so, nearby districts are adapting the idea with smaller sessions in libraries.',
    question: '“The survey measured how long home repairs lasted.” What is the correct decision?',
    options: ['True', 'False', 'Not Given', 'The text gives a percentage instead'], correctAnswer: 1,
    answerExplanation: 'Paragraph C explicitly says the survey did not ask how long those repairs lasted, so the statement is contradicted.',
    hint: 'Find the survey sentence and test the verb “measured”.',
    sourceRefs: ['ielts-general-reading-format'],
    experience: { version: 1, media: [], activities: [
      { id: 'repair-headings', type: 'match', prompt: 'Match each paragraph to its main purpose.', pairs: [{ left: 'A', right: 'How the event works' }, { left: 'B', right: 'Recorded outcomes and safety' }, { left: 'C', right: 'Confidence beyond waste reduction' }, { left: 'D', right: 'Limits and adaptation' }], explanation: 'The heading should cover the paragraph’s central work, not just one example.' },
    ] },
  },
  {
    id: 'igt-reading-checkpoint-mixed', title: 'Reading checkpoint: notice, rule and narrative', kind: 'checkpoint', duration: 25, practice: 'read-timed',
    explanation: 'Set a fifteen-minute timer for three short original texts: a notice, a workplace rule and a short narrative. Scan the short texts first, then map the narrative. Reserve two minutes to check word limits and absolute language. This does not reproduce the length or 40 questions of a full General Training Reading paper.\n\nNotice: “Garden tour starts at 10:15 from the east gate. Online tickets remain valid. The west gate opens at 11:00.” Rule: “Loan bicycles may be kept overnight only with written supervisor approval.” Narrative: “When the town archive digitised its photo index, staff expected fewer visitors. Instead, online searches helped families identify boxes they wanted to inspect, and reading-room bookings rose.”',
    example: 'Evidence grid\nTour start: 10:15, east gate.\nOvernight bicycle: written supervisor approval.\nArchive outcome: online discovery increased targeted in-person visits.\n\nPossible traps: west gate time; assuming all bicycles may be kept; assuming digital access replaced visits.',
    question: 'What happened after the archive put its photo index online?',
    options: ['The reading room closed.', 'All photographs were available to download.', 'Families identified boxes and bookings increased.', 'Staff stopped helping visitors.'], correctAnswer: 2,
    answerExplanation: 'The narrative states that searches helped families identify boxes and that reading-room bookings rose.',
    hint: 'Use the stated result, not the staff’s expectation.',
    sourceRefs: ['ielts-general-reading-format', 'ielts-general-samples'],
    experience: { version: 1, media: [], activities: [
      { id: 'mixed-match', type: 'match', prompt: 'Match each question to its evidence source.', pairs: [{ left: 'Where does the tour begin?', right: 'East gate' }, { left: 'What permits overnight bicycle use?', right: 'Written supervisor approval' }, { left: 'What increased at the archive?', right: 'Reading-room bookings' }], explanation: 'Each answer comes from a different text type, so identify the source before locating detail.' },
      { id: 'reading-log', type: 'write', prompt: 'Record one answer you checked, quote or paraphrase its evidence, name the trap, and state one next-step repair.', sample: 'Answer: families identified boxes and bookings increased. Evidence: the final clause says bookings rose. Trap: staff expected fewer visitors. Repair: separate prediction from result.', rubric: ['The evidence is drawn from the supplied text.', 'The trap is specific.', 'The repair can be repeated on another passage.', 'No score or band is inferred.'], minWords: 25, durationSeconds: 240, explanation: 'The log records a reading process, not an official test result.' },
    ] },
  },
])
