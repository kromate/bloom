import { moduleLessons } from '../../author.js'

// Role cards and listening models are original Bloom practice. No speech is examiner-scored.
export default moduleLessons('general-speaking', [
  {
    id: 'igt-speaking-part-one-flex', title: 'Speaking Part 1: direct, flexible answers', duration: 18, practice: 'speak-short',
    explanation: 'Speaking is shared by Academic and General Training. In Part 1, the examiner asks about familiar topics for about four to five minutes. Answer first, then extend with a reason, example or contrast. If the question changes, change your answer rather than forcing a memorised paragraph.\n\nRole card: “How often do you use public transport?” Follow-up: “What would make you use it more?” Take ten seconds, then give each answer in twenty to thirty seconds. Review whether the second answer proposes a change instead of repeating frequency.',
    example: 'I use buses about three times a week, mainly for journeys into the city centre where parking is difficult. I would use them more often if evening services were more predictable, because I sometimes finish work after the last frequent bus.',
    question: 'Which response answers “What would make you use it more?” most directly?',
    options: ['I used a bus yesterday.', 'More reliable evening services would make it practical after work.', 'Transport is a large topic.', 'I have memorised several travel words.'], correctAnswer: 1,
    answerExplanation: 'It identifies a specific change and explains why that change would affect use.',
    hint: 'Look for a condition and its effect.',
    sourceRefs: ['ielts-speaking-format', 'ielts-speaking-criteria'],
    experience: { version: 1, media: [
      { id: 'transport-model', kind: 'speech', caption: 'Listening: original Part 1 response model', transcript: 'I use buses about three times a week, mainly for journeys into the city centre where parking is difficult. I would use them more often if evening services were more predictable, because I sometimes finish work after the last frequent bus.', locale: 'en-GB', attribution: 'Bloom original practice response' },
    ], activities: [
      { id: 'transport-speak', type: 'speak', prompt: 'Answer both public-transport questions with a direct answer and one developed detail.', sample: 'How often do you use public transport? What would make you use it more?', rubric: ['Each answer addresses its own question.', 'A reason, condition or example extends the answer.', 'Ideas connect without a memorised speech.', 'Speech is understandable at a comfortable pace.'], durationSeconds: 120, locale: 'en-GB', explanation: 'Self-review only. Accent is not compared with the device voice and no pronunciation score is produced.' },
    ] },
  },
  {
    id: 'igt-speaking-part-two-story', title: 'Speaking Part 2: shape a clear story', duration: 22, practice: 'speak-long',
    explanation: 'Part 2 gives one minute to prepare and up to two minutes to speak. A simple story arc helps: set the scene, explain the challenge, describe what happened, and reflect on the result. The bullet points are coverage prompts, not a required sentence order. Brief notes should contain content words rather than full sentences.\n\nOriginal role card: Describe a time when someone gave you useful practical advice. Say who the person was, what problem you had, what advice they gave, and explain why the advice was useful.',
    example: 'Note route: neighbour Femi → balcony herbs kept drying → water early + move pots from afternoon wall → leaves recovered → learned to observe the site, not just follow a schedule. This route supplies a scene, change and reflection.',
    question: 'Which note plan best supports a connected long turn?',
    options: ['advice advice useful advice', 'Femi → dry herbs → early water + shade → recovery → lesson', 'Write a full memorised essay.', 'List five unrelated advisers.'], correctAnswer: 1,
    answerExplanation: 'It provides a sequence that covers the card and ends with why the advice mattered.',
    hint: 'Choose the notes with problem, action, result and reflection.',
    sourceRefs: ['ielts-speaking-format', 'ielts-speaking-criteria'],
    experience: { version: 1, media: [], activities: [
      { id: 'advice-speak', type: 'speak', prompt: 'Prepare for 60 seconds, then speak for up to two minutes about useful practical advice.', sample: 'Describe a time when someone gave you useful practical advice. Say who, the problem, the advice and why it was useful.', rubric: ['Every bullet receives relevant coverage.', 'The story progresses from problem to result.', 'Concrete detail extends the account.', 'Reflection explains why the advice mattered.', 'Speech remains understandable through pauses or self-correction.'], durationSeconds: 180, locale: 'en-GB', explanation: 'The timer includes preparation and speaking. Bloom does not act as an examiner.' },
    ] },
  },
  {
    id: 'igt-speaking-part-three-balance', title: 'Speaking Part 3: compare broader choices', duration: 20, practice: 'speak-discuss',
    explanation: 'Part 3 moves from the personal Part 2 topic to general and abstract discussion for about four to five minutes. Give a position, explain why, compare another possibility and identify a condition. This creates analysis without requiring specialist knowledge.\n\nQuestion: “Do people rely less on neighbours for practical advice than they did in the past?” Avoid an absolute answer. Consider online information, housing patterns, trust and the kind of problem involved.',
    example: 'People probably ask neighbours less often for technical information because a tutorial is immediately available online. However, local advice remains valuable when the problem depends on the building or area, such as a water supply interruption. The balance may therefore depend on whether the knowledge is general or tied to a particular place.',
    question: 'What is the main qualification in the model answer?',
    options: ['All online advice is wrong.', 'Neighbours never give technical information.', 'The value of local advice depends on whether the problem is place-specific.', 'Housing has not changed.'], correctAnswer: 2,
    answerExplanation: 'The response distinguishes general information from problems tied to a building or area.',
    hint: 'Find the condition introduced in the final sentence.',
    sourceRefs: ['ielts-speaking-format', 'ielts-speaking-criteria'],
    experience: { version: 1, media: [
      { id: 'neighbour-model', kind: 'speech', caption: 'Listening: original Part 3 response model', transcript: 'People probably ask neighbours less often for technical information because a tutorial is immediately available online. However, local advice remains valuable when the problem depends on the building or area, such as a water supply interruption. The balance may therefore depend on whether the knowledge is general or tied to a particular place.', locale: 'en-GB', attribution: 'Bloom original practice response' },
    ], activities: [
      { id: 'discussion-order', type: 'order', prompt: 'Order a useful response route for the neighbours question.', items: ['State a cautious overall view.', 'Explain the effect of online information.', 'Give a case where local knowledge still helps.', 'Define the condition that changes the answer.'], explanation: 'The route moves from a position to explanation, counterexample and qualification.' },
      { id: 'community-speak', type: 'speak', prompt: 'Answer: What can communities do to help people share useful skills across generations?', sample: 'Choose one or two practical mechanisms, explain why they might work, and name a condition or limitation.', rubric: ['A clear answer appears early.', 'Reasons explain how the proposal could work.', 'An example makes the idea concrete.', 'A limitation or condition is considered.', 'Speech is connected and intelligible.'], durationSeconds: 150, locale: 'en-GB', explanation: 'Review your reasoning and clarity; no band is inferred.' },
    ] },
  },
  {
    id: 'igt-speaking-integrated-checkpoint', title: 'Speaking checkpoint: from routine to society', kind: 'checkpoint', duration: 28, practice: 'speak-review',
    explanation: 'Complete a shortened original sequence. Part 1: two questions about shopping habits. Part 2: one minute to prepare and up to two minutes to describe a small business you value. Part 3: discuss how shopping choices affect local areas. The sequence should move from familiar information to a sustained story and then broader analysis.\n\nThis is shorter than a full 11–14 minute Speaking test and has no examiner interaction. Review with the official criterion areas—fluency and coherence, lexical resource, grammatical range and accuracy, and pronunciation—but record evidence and repairs, not a self-awarded band.',
    example: 'Evidence review\nFluency/coherence: Part 2 had a clear opening and ending; middle repeated one point.\nVocabulary: “shop” repeated; try retailer, stall or business only where accurate.\nGrammar: comparison in Part 3 was controlled.\nPronunciation: business name was unclear; slow that phrase.\nNext action: add one customer example to the middle.',
    question: 'What can this shortened checkpoint validly produce?',
    options: ['An official Speaking band', 'Proof of full exam readiness', 'A specific self-review and next practice action', 'Certified pronunciation feedback'], correctAnswer: 2,
    answerExplanation: 'The practice can support an evidence-based repair. It cannot replace an examiner, full test or certified score.',
    hint: 'Choose the outcome the learner can observe directly.',
    sourceRefs: ['ielts-test-types', 'ielts-speaking-format', 'ielts-speaking-criteria'],
    experience: { version: 1, media: [], activities: [
      { id: 'shopping-sequence', type: 'speak', prompt: 'Complete the three-part sequence on shopping habits, a valued small business and local effects.', sample: 'Part 1: Where do you usually buy everyday items? Has that changed? Part 2: Describe a small business you value. Part 3: How can shopping choices change a local area?', rubric: ['Part 1 answers are direct and extended.', 'Part 2 covers the card through a connected story.', 'Part 3 explains broader causes, effects or conditions.', 'Vocabulary and grammar communicate precise meaning.', 'Speech is understandable at a sustainable pace.'], durationSeconds: 720, locale: 'en-GB', explanation: 'Self-review the sequence; it is not a full mock and produces no score.' },
      { id: 'speaking-review', type: 'write', prompt: 'Write one observed strength, one repair under each official criterion area, and one next action.', sample: 'Strength: ...\nFluency/coherence repair: ...\nVocabulary repair: ...\nGrammar repair: ...\nPronunciation repair: ...\nNext action: ...', rubric: ['Notes refer to this attempt.', 'Repairs describe observable language or organisation.', 'No official band claim is made.', 'The next action is narrow enough to repeat.'], minWords: 40, durationSeconds: 300, explanation: 'The review is learner evidence, not certified examiner feedback.' },
    ] },
  },
])
