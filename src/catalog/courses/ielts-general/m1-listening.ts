import { moduleLessons } from '../../author.js'

// All recordings are original Bloom practice scripts read aloud as listening practice.
export default moduleLessons('general-listening', [
  {
    id: 'igt-listening-form-details', title: 'Listening once: capture form details', duration: 16, practice: 'listen-form',
    explanation: 'IELTS Listening is the same in Academic and General Training: four parts, 40 questions, and recordings heard once. Parts 1 and 2 use everyday social situations; Parts 3 and 4 use education or training. Before a completion task, use the form labels to predict the answer type. A label such as “contact number” prepares you for digits, while “preferred class” prepares you for a name or topic.\n\nPlay the original community-centre call once. Complete the member name, class, day and fee. Commit answers before reading the transcript. This small drill teaches a process; it is not a full Listening paper or band estimate.',
    example: 'Registration form\nMember: ______\nClass: ______\nDay: ______\nMonthly fee: ______\n\nCheck in this order: meaning, spelling, number, word limit.',
    question: 'Which class does the caller finally book?',
    options: ['Tuesday photography', 'Thursday photography', 'Thursday pottery', 'Saturday pottery'], correctAnswer: 2,
    answerExplanation: 'The caller first asks about photography, but it is full. She then accepts the Thursday pottery class.',
    hint: 'Follow the choice after the first class is unavailable.',
    sourceRefs: ['ielts-test-types', 'ielts-listening-format'],
    experience: { version: 1, media: [
      { id: 'centre-call', kind: 'speech', caption: 'Listening: original registration-call practice', transcript: 'Assistant: Greenway Community Centre. Caller: Hello, I am Amara Okeke. I wanted the Tuesday photography class. Assistant: That class is full, but pottery has a place on Thursday evening. Caller: Thursday pottery sounds good. Assistant: The monthly fee is thirty-six pounds, including materials for the first session. Caller: Please book that. My surname is O K E K E.', locale: 'en-GB', attribution: 'Bloom original practice script' },
    ], activities: [
      { id: 'form-match', type: 'match', prompt: 'Match each form label to the final stated detail.', pairs: [{ left: 'Member', right: 'Amara Okeke' }, { left: 'Class', right: 'Pottery' }, { left: 'Day', right: 'Thursday' }, { left: 'Fee', right: '£36' }], explanation: 'The final booking details matter; the unavailable photography class is a distractor.' },
    ] },
  },
  {
    id: 'igt-listening-announcement-map', title: 'Follow an announcement through a place', duration: 18, practice: 'listen-map',
    explanation: 'A public-information monologue may describe facilities or a route. Fix the speaker’s starting point, then follow each movement. Distinguish location pairs: before/after, left/right, beside/opposite. Do not let an attractive but irrelevant facility replace the requested destination.\n\nUse this text map: station entrance → ticket hall → platforms. The help desk is inside the hall. Play the original announcement once and follow the temporary route to platform 4.',
    example: 'Route skeleton\nentrance → ticket hall → left-hand passage → footbridge → lift → platform 4\n\nLandmarks mentioned but not used: café and platform 2 stairs.',
    question: 'Which route should passengers with luggage use for platform 4?',
    options: ['The stairs beside platform 2', 'The lift after the footbridge', 'The café entrance', 'The help desk corridor'], correctAnswer: 1,
    answerExplanation: 'The announcement directs passengers across the footbridge and to the lift, because the usual platform 4 escalator is closed.',
    hint: 'Listen for the route given after the closure notice.',
    sourceRefs: ['ielts-listening-format'],
    experience: { version: 1, media: [
      { id: 'station-route', kind: 'speech', caption: 'Listening: original station-announcement practice', transcript: 'Attention, please. The escalator to platform four is closed this morning. From the station entrance, continue through the ticket hall and take the left-hand passage. Cross the footbridge, then use the lift immediately on your right. The stairs beside platform two do not lead to platform four. The café and help desk remain open as usual.', locale: 'en-GB', attribution: 'Bloom original practice script' },
    ], activities: [
      { id: 'station-order', type: 'order', prompt: 'Order the temporary route to platform 4.', items: ['Enter the ticket hall.', 'Take the left-hand passage.', 'Cross the footbridge.', 'Use the lift on the right.', 'Arrive at platform 4.'], explanation: 'The ordered landmarks form the instructed route; the platform 2 stairs are explicitly ruled out.' },
    ] },
  },
  {
    id: 'igt-listening-speaker-views', title: 'Track two speakers and their reasons', duration: 19, practice: 'listen-views',
    explanation: 'In a multi-speaker discussion, note who owns each view. Names, pronouns and changes of mind matter. A shared final decision may differ from either person’s opening preference. Make a two-column note: speaker and reason. Then add a final-decision line.\n\nPlay the original workplace-training conversation once. Identify Lina’s concern, Sam’s preference and the agreed arrangement. On replay, listen for the phrase that signals compromise.',
    example: 'Speaker map\nLina: morning session conflicts with deliveries\nSam: morning is better for concentration\nCompromise: Friday afternoon, with a short follow-up guide\n\nThe agreed arrangement answers a decision question; an individual reason answers a view question.',
    question: 'What arrangement do Lina and Sam agree on?',
    options: ['Monday morning only', 'Friday afternoon plus a follow-up guide', 'Cancel the training', 'An online quiz with no session'], correctAnswer: 1,
    answerExplanation: 'After comparing timing constraints, they choose Friday afternoon and add a short follow-up guide for later review.',
    hint: 'The agreement comes after “How about a compromise?”.',
    sourceRefs: ['ielts-listening-format'],
    experience: { version: 1, media: [
      { id: 'training-talk', kind: 'speech', caption: 'Listening: original training-discussion practice', transcript: 'Lina: The safety session is booked for Monday morning, but that is when the weekly deliveries arrive. Half the warehouse team may miss it. Sam: I chose the morning because people concentrate better before the late shift. Lina: Could we use Friday afternoon instead? No deliveries are scheduled then. Sam: How about a compromise? We hold it Friday afternoon and send a short follow-up guide for anyone who needs to review the steps. Lina: Agreed. I will confirm the room.', locale: 'en-GB', attribution: 'Bloom original practice script' },
    ], activities: [
      { id: 'views-match', type: 'match', prompt: 'Match each person or outcome to the correct point.', pairs: [{ left: 'Lina', right: 'Morning clashes with deliveries' }, { left: 'Sam', right: 'Morning can support concentration' }, { left: 'Final decision', right: 'Friday afternoon with review guide' }], explanation: 'Speaker ownership prevents one person’s initial preference from being mistaken for the shared decision.' },
    ] },
  },
  {
    id: 'igt-listening-checkpoint-process', title: 'Listening checkpoint: a four-stage process', kind: 'checkpoint', duration: 22, practice: 'listen-notes',
    explanation: 'A process talk tests sequence and detail together. Preview the step labels, listen for ordering language, and note one noun or verb per stage. If the speaker adds a warning, attach it to the relevant step rather than treating it as a new stage.\n\nPlay the original recycling briefing once. Write the four stages in order and identify which material must be removed before weighing. Replay only after checking your first attempt. The checkpoint is a short original practice, not a full test section.',
    example: 'Process grid\n1 collect at closing time\n2 remove ______\n3 weigh and record\n4 move to locked store\n\nUseful sequence signals: first, before, once, finally.',
    question: 'What must staff remove before the bags are weighed?',
    options: ['Paper labels', 'Glass items', 'Food scraps', 'Metal shelves'], correctAnswer: 2,
    answerExplanation: 'The briefing says staff must remove food scraps before weighing. Glass is never placed in these bags.',
    hint: 'Listen for the instruction immediately before “weigh”.',
    sourceRefs: ['ielts-listening-format', 'ielts-general-samples'],
    experience: { version: 1, media: [
      { id: 'recycling-brief', kind: 'speech', caption: 'Listening: original workplace-briefing practice', transcript: 'First, collect the blue recycling bags from each floor at closing time. Before you weigh them, remove any food scraps and place those scraps in the green bin. Glass must never go into the blue bags. Once a bag is clean, weigh it and enter the figure on the tablet. Finally, move the labelled bag to the locked store beside the loading bay. The collection driver arrives every Wednesday morning.', locale: 'en-GB', attribution: 'Bloom original practice script' },
    ], activities: [
      { id: 'process-order', type: 'order', prompt: 'Put the recycling stages in the order heard.', items: ['Collect blue bags.', 'Remove food scraps.', 'Weigh and record each clean bag.', 'Move labelled bags to the locked store.'], explanation: 'The glass warning constrains the process but does not create a fifth stage.' },
      { id: 'briefing-speak', type: 'speak', prompt: 'Explain the four-stage process aloud to a new colleague without reading the transcript.', sample: 'First collect the blue bags. Remove food scraps, then weigh and record each clean bag. Finally, move it to the locked store.', rubric: ['All four stages appear in the correct order.', 'The warning about contamination is clear.', 'Sequence language guides the listener.', 'The explanation adds no unsupported procedure.'], durationSeconds: 90, locale: 'en-GB', explanation: 'Self-review clarity and order. Bloom does not score speech.' },
    ] },
  },
])
