import { moduleLessons } from '../../author.js'

// Prompts and examples are original Bloom practice material.
export default moduleLessons('academic-writing-two', [
  {
    id: 'ia-writing-two-read-position', title: 'Task 2: answer the exact question', duration: 22, practice: 'plan-essay',
    explanation: 'Academic Writing Task 2 asks for at least 250 words in about 40 minutes and contributes twice as much as Task 1 to the Writing score. Before planning ideas, identify the topic, the instruction and any limits. “Discuss both views and give your opinion” requires both positions and a clear personal position. “To what extent do you agree?” requires a degree of agreement, not merely advantages and disadvantages.\n\nOriginal prompt: Some universities record every lecture and make the videos available to students. Some people think this improves access to education, while others believe it reduces active participation in class. Discuss both views and give your own opinion.',
    example: 'Task map\nTopic: universal lecture recording\nView A: improves access\nView B: reduces participation\nRequired position: discuss both and state my view\nPossible thesis: Recordings widen access, but they work best as a backup rather than a replacement for live participation.',
    question: 'Which plan fully answers the prompt?',
    options: ['Explain only why recordings help.', 'List recording technology used by universities.', 'Discuss access and participation, then state a reasoned position.', 'Describe one memorable lecture.'], correctAnswer: 2,
    answerExplanation: 'The prompt explicitly asks for both views and the writer’s opinion, so the plan must include all three elements.',
    hint: 'Match every instruction phrase to a section of the plan.',
    sourceRefs: ['ielts-academic-writing-format', 'ielts-writing-criteria'],
    experience: { version: 1, media: [], activities: [
      { id: 'essay-plan-match', type: 'match', prompt: 'Match each prompt element to the paragraph job it creates.', pairs: [{ left: 'Improves access', right: 'Explain who benefits and why' }, { left: 'Reduces participation', right: 'Explain the classroom risk' }, { left: 'Your opinion', right: 'State and maintain a position' }], explanation: 'A task map makes missing coverage visible before you write.' },
    ] },
  },
  {
    id: 'ia-essay-develop-paragraph', title: 'Develop one idea instead of listing many', duration: 24, practice: 'write-paragraph',
    explanation: 'A developed body paragraph makes one clear claim, explains how it works, gives a relevant example and connects the example back to the question. One well-developed idea is usually more useful than four undeveloped claims. Examples may come from general knowledge or experience, but they should illustrate reasoning rather than pretend to be invented research.\n\nFor the lecture-recording prompt, “recordings improve access” is only a claim. Develop it by naming a barrier, explaining how replay helps, and limiting the point: a recording cannot reproduce every live discussion.',
    example: 'One reason to provide recordings is that students do not all receive information under the same conditions. A learner who is ill, uses captions or needs to pause unfamiliar terminology can revisit a lecture at a workable pace. For example, replaying a definition before completing the weekly reading may prevent a small gap from becoming a larger one. This access benefit is strongest when the video supports, rather than replaces, opportunities to ask questions.',
    question: 'Which sentence best explains how the example supports the claim?',
    options: ['Recordings exist at many universities.', 'Replaying a definition can stop an early knowledge gap from growing.', 'Some lectures are long.', 'Technology changes quickly.'], correctAnswer: 1,
    answerExplanation: 'It links the action in the example—replaying—to the access benefit claimed in the paragraph.',
    hint: 'Choose the sentence that contains a cause-and-effect link.',
    sourceRefs: ['ielts-academic-writing-format', 'ielts-writing-criteria'],
    experience: { version: 1, media: [], activities: [
      { id: 'paragraph-order', type: 'order', prompt: 'Order the moves in a developed paragraph.', items: ['State the paragraph’s claim.', 'Explain the mechanism or reason.', 'Give a relevant example.', 'Connect the example back to the question.', 'Add a qualification if the claim has a limit.'], explanation: 'The sequence creates progression instead of a loose list of ideas.' },
      { id: 'body-write', type: 'write', prompt: 'Write one 90–120 word paragraph arguing that recordings may reduce participation. Include claim, explanation, example and link.', sample: 'Possible line of reasoning: if students assume the video is a complete substitute, they may skip the live questions and peer exchange that make difficult ideas visible.', rubric: ['One central claim controls the paragraph.', 'The explanation shows why the effect could occur.', 'The example is specific and relevant.', 'The final sentence reconnects to participation.', 'No invented statistic is presented as fact.'], minWords: 90, durationSeconds: 720, explanation: 'Review the paragraph’s reasoning and language yourself; Bloom does not score it.' },
    ] },
  },
  {
    id: 'ia-writing-two-cohesion-revision', title: 'Create cohesion through ideas and reference', duration: 22, practice: 'revise-essay',
    explanation: 'Cohesion is not the number of linking phrases in an essay. It comes from a logical sequence, clear paragraph focus and references that a reader can follow. Use pronouns and repeated key terms carefully: “this support” must point to a clear earlier idea. Add connectors only when the relationship needs signalling. “However” cannot repair two unrelated sentences.\n\nRevise by reading each paragraph’s first sentence in sequence. Together they should show the argument. Then circle references such as this, these and they, and check that each has one obvious meaning.',
    example: 'Weak: Recordings are useful. Moreover, students may skip class. Furthermore, videos can have captions.\n\nRevised: Recordings widen access because students can replay or caption difficult material. However, making them a complete substitute for attendance may reduce live questions and peer discussion. Universities should therefore present recordings as a backup within a participatory course.',
    question: 'In the revised example, what relationship does “However” signal?',
    options: ['A time sequence', 'A contrast between access and participation', 'An example of captions', 'A definition of attendance'], correctAnswer: 1,
    answerExplanation: 'The first sentence gives an access benefit; the second introduces a participation risk, so the relationship is contrast.',
    hint: 'Compare the meaning before and after the connector.',
    sourceRefs: ['ielts-writing-criteria'],
    experience: { version: 1, media: [], activities: [
      { id: 'revision-match', type: 'match', prompt: 'Match each revision question to the writing criterion it mainly supports.', pairs: [{ left: 'Does every paragraph answer the prompt?', right: 'Task response' }, { left: 'Can the reader follow the argument?', right: 'Coherence and cohesion' }, { left: 'Is this word precise here?', right: 'Lexical resource' }, { left: 'Are sentence forms controlled?', right: 'Grammatical range and accuracy' }], explanation: 'The four official criteria provide a balanced revision pass; none should be treated as a simple word-count checklist.' },
    ] },
  },
  {
    id: 'ia-writing-two-full-practice', title: 'Full Task 2 practice: public research', kind: 'checkpoint', duration: 30, practice: 'write-250',
    explanation: 'Complete an original 40-minute Task 2 practice. The activity timer is longer than this lesson’s planning estimate because it represents the full writing task. Write at least 250 words in connected prose. Reserve about five minutes to analyse and plan, thirty to write, and five to check.\n\nPrompt: Research funded mainly by the public should be freely available for anyone to read. To what extent do you agree or disagree?\n\nChoose a defensible degree of agreement. Consider access, public value, costs of publishing, sensitive data or temporary limits, but use only the points that serve your position. Do not claim that a short Bloom response predicts an official band.',
    example: 'Possible qualified position: Publicly funded findings should normally be readable without charge because the public financed the work and wider access supports learning and innovation. Limited delays may be justified for privacy, security or responsible review, but permanent paywalls should require a stronger reason.',
    question: 'Which thesis gives a clear degree of agreement?',
    options: ['Public research is an interesting topic.', 'There are advantages and disadvantages on both sides.', 'I largely agree with open access, while accepting narrow temporary limits for privacy or security.', 'This essay will discuss research.'], correctAnswer: 2,
    answerExplanation: 'It states a strong overall position and defines the limited exception the essay would need to explain.',
    hint: 'Look for both a stance and its boundary.',
    sourceRefs: ['ielts-academic-writing-format', 'ielts-writing-criteria'],
    experience: { version: 1, media: [], activities: [
      { id: 'academic-full-essay', type: 'write', prompt: 'Write at least 250 words on the public-research prompt in 40 minutes. Use connected prose and maintain one clear position.', sample: 'Suggested plan: introduction with position; reason 1 on public value and access; reason 2 on wider learning or innovation; paragraph defining justified temporary limits; conclusion that restates the boundary.', rubric: ['The response is at least 250 words and answers “to what extent”.', 'A clear position appears early and remains consistent.', 'Main ideas are extended with explanation and relevant examples.', 'Paragraphs form a logical progression with clear references.', 'Vocabulary is precise and grammar is varied with errors reviewed.'], minWords: 250, durationSeconds: 2400, explanation: 'Self-review with the four official criterion areas. This is original practice, not examiner-marked work, and Bloom does not issue a band.' },
    ] },
  },
])
