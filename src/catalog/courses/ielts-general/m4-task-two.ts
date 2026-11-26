import { moduleLessons } from '../../author.js'

// Essay prompts and examples are original Bloom practice material.
export default moduleLessons('general-writing-two', [
  {
    id: 'igt-task-two-decode-prompt', title: 'Task 2: map the instruction and your position', duration: 22, practice: 'plan-essay',
    explanation: 'General Training Writing Task 2 asks for a semi-formal or neutral essay of at least 250 words in about 40 minutes. It contributes twice as much as Task 1 to the Writing score. Map the topic, instruction and required position before generating examples.\n\nOriginal prompt: Some people think local councils should spend more money on public parks, while others believe sports centres are a better investment. Discuss both views and give your own opinion. A complete plan explains the case for parks, the case for sports centres and a maintained position.',
    example: 'Task map\nParks: free, open access; informal activity; shade and social space.\nSports centres: equipment, coaching, all-weather use.\nPosition: councils should protect free parks first, then target sports-centre spending where facilities are genuinely scarce.',
    question: 'Which plan meets every instruction?',
    options: ['Describe only a favourite park.', 'Explain parks and sports centres, then defend a spending priority.', 'List council departments.', 'Argue for sports centres without considering parks.'], correctAnswer: 1,
    answerExplanation: 'It covers both stated views and includes the writer’s opinion, exactly matching the instruction.',
    hint: 'Count the required views and position.',
    sourceRefs: ['ielts-general-writing-format', 'ielts-writing-criteria'],
    experience: { version: 1, media: [], activities: [
      { id: 'prompt-match', type: 'match', prompt: 'Match each task phrase to its writing job.', pairs: [{ left: 'Public parks', right: 'Explain free and flexible public value' }, { left: 'Sports centres', right: 'Explain specialist and all-weather value' }, { left: 'Your opinion', right: 'Choose and qualify a priority' }], explanation: 'A task map prevents a balanced discussion from losing the required personal position.' },
    ] },
  },
  {
    id: 'igt-task-two-explain-example', title: 'Develop reasons with relevant examples', duration: 24, practice: 'write-paragraph',
    explanation: 'Development means explaining why a claim matters and showing it in a relevant example. “Parks are accessible” needs a mechanism: no booking or fee can make informal exercise possible for people who cannot commit to a membership. An example should illustrate that reasoning rather than introduce an unrelated story. Avoid invented statistics presented as evidence.\n\nUse a paragraph route: claim → why → example → implication for the council decision. Keep one main purpose per paragraph.',
    example: 'Public parks can support activity for residents who would not use a formal facility. Because entry is free and no booking is needed, someone can walk, play or exercise around work and caring responsibilities. For example, a parent may use a playground and walking path during the same short visit. This flexibility gives park spending a broad public reach, although specialist training may still require a sports centre.',
    question: 'Which sentence connects the example back to the council decision?',
    options: ['Parents have schedules.', 'Some parks contain trees.', 'This flexibility gives park spending a broad public reach.', 'Sports have many rules.'], correctAnswer: 2,
    answerExplanation: 'It states why the example supports spending on parks, returning to the decision in the prompt.',
    hint: 'Look for the sentence that names public value and spending.',
    sourceRefs: ['ielts-general-writing-format', 'ielts-writing-criteria'],
    experience: { version: 1, media: [], activities: [
      { id: 'centre-paragraph-write', type: 'write', prompt: 'Write 90–120 words explaining the case for a sports centre. Include a claim, mechanism, example and link to spending.', sample: 'Possible route: specialist equipment and coaching → activities that cannot happen safely in a park → swimming lessons or rehabilitation session → targeted value for community needs.', rubric: ['One main claim controls the paragraph.', 'The reason explains how the benefit occurs.', 'The example is concrete and relevant.', 'The final line returns to council investment.', 'No invented statistic is treated as fact.'], minWords: 90, durationSeconds: 720, explanation: 'Use the rubric to self-review reasoning and language. Bloom does not grade the paragraph.' },
    ] },
  },
  {
    id: 'igt-task-two-organise-revise', title: 'Organise the essay and run a criterion check', duration: 22, practice: 'revise-essay',
    explanation: 'A clear essay gives each paragraph a job and develops ideas in a logical order. Cohesion comes from that progression, precise references and appropriate connectors. During revision, use four lenses: task response, coherence and cohesion, lexical resource, and grammatical range and accuracy. Do not revise vocabulary by replacing every common word with a rare synonym; precision matters more.\n\nRead the topic sentences alone. They should reveal the argument: why one view has value, why the other has value, and how your position weighs them.',
    example: 'Topic-sentence route\n1 Parks offer the widest low-cost access to everyday activity.\n2 Sports centres justify investment when residents need specialist equipment and instruction.\n3 Councils should therefore secure free outdoor access first, then fund centres according to a documented local gap.\n\nThe third sentence weighs the two views instead of merely repeating them.',
    question: 'Which revision question mainly tests coherence and cohesion?',
    options: ['Have I answered every part of the prompt?', 'Can a reader follow the relationship between my paragraphs?', 'Is each chosen word accurate for this meaning?', 'Have I checked sentence agreement and tense?'], correctAnswer: 1,
    answerExplanation: 'Coherence and cohesion concern organisation, progression and connections that help a reader follow the response.',
    hint: 'Choose the question about logical movement and connections.',
    sourceRefs: ['ielts-writing-criteria'],
    experience: { version: 1, media: [], activities: [
      { id: 'criteria-match', type: 'match', prompt: 'Match each revision lens to its main question.', pairs: [{ left: 'Task response', right: 'Did I answer and develop the task?' }, { left: 'Coherence and cohesion', right: 'Can the reader follow the progression?' }, { left: 'Lexical resource', right: 'Are word choices varied and precise?' }, { left: 'Grammar', right: 'Are structures varied and controlled?' }], explanation: 'Use every lens to find a repair; do not turn the list into a self-awarded band.' },
    ] },
  },
  {
    id: 'igt-task-two-full-practice', title: 'Full Task 2 practice: practical life skills', kind: 'checkpoint', duration: 30, practice: 'write-250',
    explanation: 'Complete a full 40-minute original Task 2 practice. The activity timer represents the full task even though lesson metadata is capped at 30 minutes. Write at least 250 words in connected prose. Plan for about five minutes, write for thirty, and check for five.\n\nPrompt: Schools should teach practical life skills, such as managing money and preparing simple meals, as part of the regular timetable. To what extent do you agree or disagree?\n\nDefine the extent of your position. You may consider time, family differences, teacher expertise and the relationship between practical and academic learning. Use examples to develop your own reasoning.',
    example: 'Possible position: I strongly agree that a small, structured life-skills programme belongs in the timetable because every learner needs basic financial and food decisions. It should complement academic subjects and use trained staff rather than displace core teaching without limits.',
    question: 'Which thesis gives a clear and qualified position?',
    options: ['Life skills are things people use.', 'There are opinions on both sides.', 'I strongly support a bounded life-skills programme that complements rather than replaces core subjects.', 'This essay will discuss schools.'], correctAnswer: 2,
    answerExplanation: 'It states the degree of agreement and defines how the proposal should fit within the timetable.',
    hint: 'Choose the sentence with a stance and a boundary.',
    sourceRefs: ['ielts-general-writing-format', 'ielts-writing-criteria'],
    experience: { version: 1, media: [], activities: [
      { id: 'general-full-essay', type: 'write', prompt: 'Write at least 250 words on the life-skills prompt in 40 minutes. Maintain one clear position.', sample: 'Suggested plan: introduction with degree of agreement; universal value of basic skills; how schools can reduce unequal access; limits around timetable and expertise; conclusion restating the bounded proposal.', rubric: ['The response is at least 250 words and answers “to what extent”.', 'The position is clear and consistent.', 'Main ideas are extended with reasons and relevant examples.', 'Paragraphs progress logically and references are clear.', 'Vocabulary is precise and sentence structures are reviewed for control.'], minWords: 250, durationSeconds: 2400, explanation: 'Self-review under the official criterion areas. This practice is not examiner-marked and produces no band.' },
    ] },
  },
])
