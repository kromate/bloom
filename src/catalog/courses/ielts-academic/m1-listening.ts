import { moduleLessons } from '../../author.js'

// All recordings in this module are original Bloom practice scripts. `speech` asks the learner's device
// to read the exact transcript; it is not an IELTS recording and does not imitate an official test voice.
export default moduleLessons('academic-listening', [
  {
    id: 'ia-listening-format-first-pass', title: 'Listening once: build a first-pass routine', duration: 16, practice: 'listen-notes',
    explanation: 'IELTS Listening is shared by Academic and General Training. The official format has four parts and 40 questions; the recording is heard once. Parts 1 and 2 use social situations, while Parts 3 and 4 use educational or training situations. A useful first-pass routine is: preview what each gap needs, listen for meaning, record the answer, then move on. Do not wait for certainty while the recording continues.\n\nPractice with the original booking call below. Before playing it, predict whether each note needs a name, date, time or price. Play it once. Write four details in Notes, then check the transcript. This is a short skill drill, not a full IELTS section and Bloom does not convert it to a band score.',
    example: 'Booking notes\nGuest: ______\nArrival: ______\nWorkshop starts: ______\nDeposit: ______\n\nAfter checking, label each miss: meaning, spelling, number or attention. That label gives you a specific repair for the next practice.',
    question: 'What deposit does the caller finally agree to pay?',
    options: ['£18', '£40', '£48', '£80'], correctAnswer: 2,
    answerExplanation: 'The first price mentioned is £80 for the room, but the deposit is £48. The question asks for the deposit, so £48 is the grounded answer.',
    hint: 'Listen for the noun “deposit”, not the first amount you hear.',
    sourceRefs: ['ielts-test-types', 'ielts-listening-format'],
    experience: { version: 1, media: [
      { id: 'booking-call', kind: 'speech', caption: 'Listening: original booking-call practice', transcript: 'Receptionist: River House, how can I help? Caller: I would like a room for Friday the eighteenth of July. Receptionist: We have a single room at eighty pounds. Breakfast begins at seven, and your workshop starts at nine thirty. Caller: Good. Is the deposit eighteen pounds? Receptionist: It is forty-eight pounds. Caller: Forty-eight, understood. Please book it under the name Kemi Adebayo.', locale: 'en-GB', attribution: 'Bloom original practice script' },
    ], activities: [
      { id: 'detail-match', type: 'match', prompt: 'Match each note label to the detail stated in the call.', pairs: [{ left: 'Guest', right: 'Kemi Adebayo' }, { left: 'Arrival', right: 'Friday 18 July' }, { left: 'Workshop', right: '9:30' }, { left: 'Deposit', right: '£48' }], explanation: 'The labels predict the answer type. Dates, times, names and prices need especially careful spelling or number checking.' },
    ] },
  },
  {
    id: 'ia-listening-distractors-repairs', title: 'Follow corrections and final decisions', duration: 18, practice: 'listen-select',
    explanation: 'A speaker may mention one possibility and then replace it: “Tuesday—actually, Thursday.” The earlier detail is a distractor; the final agreed detail answers the question. Listen for repair signals such as actually, rather, instead, I mean and on second thought. Also separate a speaker’s preference from the group’s decision.\n\nIn the original tutorial dialogue below, preview the question, play the speech once and choose the final research topic. Then play it once more outside timed conditions and write the exact repair phrase. During a real test you hear the recording once; replay here is for deliberate practice.',
    example: 'Decision trail: initial idea → reason it changes → final choice.\n“We could study bike use → travel data is delayed → we will study library attendance.”\n\nThe final choice carries the answer, while the discarded choice helps explain the conversation.',
    question: 'Which topic do the students finally choose?',
    options: ['Bike use', 'Café prices', 'Library attendance', 'Park lighting'], correctAnswer: 2,
    answerExplanation: 'Mara first proposes bike use. Dev explains that the travel data will arrive too late, and both agree on library attendance.',
    hint: 'Track the proposal that remains after the objection.',
    sourceRefs: ['ielts-listening-format'],
    experience: { version: 1, media: [
      { id: 'tutorial-choice', kind: 'speech', caption: 'Listening: original tutorial-dialogue practice', transcript: 'Mara: We could compare bicycle use before and after the new lane opened. Dev: I like that, but the travel office cannot send its data until next month. Our presentation is in two weeks. Mara: Then perhaps café prices? Dev: That gives us numbers, but not enough to discuss. What about library attendance? The library already publishes hourly counts. Mara: Yes. Let us study library attendance and compare mornings with evenings. I will download the counts today, and you can draft the chart.', locale: 'en-GB', attribution: 'Bloom original practice script' },
    ], activities: [
      { id: 'decision-order', type: 'order', prompt: 'Put the decision sequence in the order heard.', items: ['Mara proposes bicycle use.', 'Dev identifies a data delay.', 'Café prices are considered and rejected.', 'They agree to compare library attendance.'], explanation: 'The order exposes how the speakers move from an initial proposal through two evaluations to a final decision.' },
    ] },
  },
  {
    id: 'ia-listening-note-completion', title: 'Complete notes with grammar and word limits', duration: 18, practice: 'listen-write',
    explanation: 'Completion questions give two kinds of constraint. The written sentence tells you what grammar can fit; the instruction tells you the maximum number of words or numbers. Before listening, mark the likely form: singular noun, plural noun, number, adjective or verb. After writing an answer, read the whole line to check that it is grammatical and within the stated limit.\n\nFor this drill, use NO MORE THAN TWO WORDS for each gap. Play the original mini-lecture once. Complete: (1) Roof sensors record surface ______. (2) Readings are taken every ______. (3) The shaded roof is above the campus ______. Check spelling against the transcript only after committing your answers.',
    example: 'Prediction grid\n1 surface + plural noun: temperatures\n2 every + time phrase: ten minutes\n3 campus + singular place noun: library\n\nAnswers: temperatures; ten minutes; library. Each stays within the two-word limit.',
    question: 'Which answer correctly completes “Readings are taken every ____” under a two-word limit?',
    options: ['ten minutes', 'each ten minute period', 'minutes', 'at ten-minute intervals'], correctAnswer: 0,
    answerExplanation: '“Ten minutes” is the exact phrase in the recording, fits the grammar after “every” and stays within the two-word limit.',
    hint: 'Use the words spoken and count them.',
    sourceRefs: ['ielts-listening-format'],
    experience: { version: 1, media: [
      { id: 'roof-lecture', kind: 'speech', caption: 'Listening: original mini-lecture practice', transcript: 'Our pilot compares three roofs during the hottest month. Small sensors record surface temperatures every ten minutes. The first roof is dark metal, the second has a pale reflective coating, and the third is shaded by lightweight panels. The shaded roof sits above the campus library. We also record indoor temperature, but energy use is not part of this first study. At the end of August, the team will compare midday peaks rather than daily averages.', locale: 'en-GB', attribution: 'Bloom original practice script' },
    ], activities: [
      { id: 'note-write', type: 'write', prompt: 'Write the three note-completion answers, then add the grammar label you predicted for each gap.', sample: '1 temperatures — plural noun\n2 ten minutes — time phrase\n3 library — singular place noun', rubric: ['Every answer uses words from the transcript.', 'Every answer stays within two words.', 'Spelling and singular or plural form match the sentence.', 'Each grammar prediction explains why the answer fits.'], minWords: 8, durationSeconds: 300, explanation: 'Self-review only. Bloom checks the separate multiple-choice item, not this written response.' },
    ] },
  },
  {
    id: 'ia-listening-checkpoint-route', title: 'Listening checkpoint: directions and sequence', kind: 'checkpoint', duration: 22, practice: 'listen-map',
    explanation: 'Direction tasks combine location words with a moving viewpoint. Fix the starting point before the audio begins. Follow one instruction at a time, and update your position only when you hear movement. Words such as opposite, beyond, at the end of and immediately on your left describe different relationships.\n\nImagine a research centre with this text map: ENTRANCE → reception → central corridor. The archive is opposite the café. The seminar room is beyond the archive. Play the original orientation once, then write the route from the entrance to the equipment desk. Finally, compare your route with the transcript. This drill contains one route, not a full official map task.',
    example: 'Text map\nEntrance\n  ↓\nReception — central corridor — café\n                         opposite: archive — beyond: seminar room\n\nRoute notes should use landmarks, not every word: reception → corridor → café → stairs → equipment desk.',
    question: 'Where is the equipment desk?',
    options: ['Inside reception', 'Opposite the archive', 'At the top of the stairs', 'Beyond the seminar room'], correctAnswer: 2,
    answerExplanation: 'The speaker says to pass the café, turn left at the stairs and find the equipment desk at the top.',
    hint: 'Continue following the route after the café.',
    sourceRefs: ['ielts-listening-format', 'ielts-academic-samples'],
    experience: { version: 1, media: [
      { id: 'centre-route', kind: 'speech', caption: 'Listening: original orientation practice', transcript: 'Welcome to the Field Research Centre. From the entrance, walk straight through reception and enter the central corridor. The café is the second door on your right. Directly opposite it is the archive. Do not enter the archive today. Continue past the café and turn left when you reach the stairs. The equipment desk is at the top of those stairs. The seminar room is farther along the ground-floor corridor, beyond the archive.', locale: 'en-GB', attribution: 'Bloom original practice script' },
    ], activities: [
      { id: 'route-order', type: 'order', prompt: 'Order the landmarks on the route to the equipment desk.', items: ['Walk through reception.', 'Enter the central corridor.', 'Pass the café.', 'Turn left at the stairs.', 'Reach the equipment desk.'], explanation: 'The archive and seminar room are orientation details, but neither lies on the instructed route.' },
      { id: 'route-speak', type: 'speak', prompt: 'Without reading the transcript, explain the route aloud as if guiding a new student.', sample: 'Go through reception into the central corridor. Pass the café, turn left at the stairs, and go up to the equipment desk.', rubric: ['The starting point is clear.', 'The landmarks are in the correct order.', 'Direction words are easy to follow.', 'No extra destination is invented.'], durationSeconds: 90, locale: 'en-GB', explanation: 'Record only if your device and privacy setting permit it. Review your own clarity; Bloom does not score pronunciation.' },
    ] },
  },
])
