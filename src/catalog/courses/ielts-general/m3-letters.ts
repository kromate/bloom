import { moduleLessons } from '../../author.js'

// Letter scenarios and models are original Bloom practice material.
export default moduleLessons('general-writing-one', [
  {
    id: 'igt-letter-purpose-register', title: 'Task 1 letters: purpose, reader and tone', duration: 21, practice: 'plan-letter',
    explanation: 'General Training Writing Task 1 asks for a letter of at least 150 words in about 20 minutes. The relationship and purpose shape the register: a friend can receive personal language; a manager or unknown service provider usually needs a formal or semi-formal tone. State the purpose early, cover all three bullet points and use a greeting and sign-off. No address is required at the top.\n\nOriginal scenario: You borrowed camping equipment from a colleague and one item was damaged. Write to your colleague. Explain what happened, describe what you have done, and suggest how you will replace it. Because the reader is a colleague you know, a warm semi-formal tone fits.',
    example: 'Purpose line: I’m writing about the camping stove you kindly lent me last weekend, because one of its supports was damaged during the trip.\n\nTone choice: direct apology + clear action. Avoid a cold complaint template or slang that hides responsibility.',
    question: 'Which opening best fits the colleague scenario?',
    options: ['Dear Sir or Madam, I hereby submit a complaint.', 'Hi Ben, I’m sorry, but one support on the stove you lent me was damaged during our trip.', 'Yo! The stove thing went bad.', 'To whom it may concern: camping.'], correctAnswer: 1,
    answerExplanation: 'It names the item and purpose early, apologises and uses an appropriately warm tone for a known colleague.',
    hint: 'Match the relationship and state the reason for writing.',
    sourceRefs: ['ielts-general-writing-format', 'ielts-writing-criteria'],
    experience: { version: 1, media: [], activities: [
      { id: 'register-match', type: 'match', prompt: 'Match the relationship to a suitable greeting and tone.', pairs: [{ left: 'Close friend', right: 'Hi Ada, personal tone' }, { left: 'Known manager', right: 'Dear Ms Khan, semi-formal tone' }, { left: 'Unknown company', right: 'Dear Sir or Madam, formal tone' }], explanation: 'Register follows who the reader is and what the letter must achieve.' },
    ] },
  },
  {
    id: 'igt-letter-cover-bullets', title: 'Turn every bullet into a developed paragraph', duration: 22, practice: 'write-letter-plan',
    explanation: 'Task Achievement depends partly on covering every bullet clearly. Convert each bullet into a paragraph job, then add the information the reader needs. “Describe the problem” should include the specific problem and its effect; repeating the bullet in different words does not develop it. Keep the overall purpose visible across the letter.\n\nOriginal formal scenario: Your evening bus has repeatedly arrived too late for your work shift. Write to the bus company. Describe the service you use, explain how the delays affect you, and say what action you want the company to take.',
    example: 'Paragraph map\n1 Purpose + route: Route 18, Oak Road stop, scheduled 18:10.\n2 Effect: arrived after 18:35 three times; late for 19:00 shift.\n3 Requested action: investigate the weekday service and publish accurate live updates.\nClose: request a response.',
    question: 'Which detail best develops the “effect” bullet?',
    options: ['Buses are vehicles.', 'The 18:10 service arrived after 18:35 three times, making me late for a 19:00 shift.', 'I use Route 18.', 'Please investigate.'], correctAnswer: 1,
    answerExplanation: 'It gives a specific delay and a concrete consequence, so the reader understands the impact.',
    hint: 'Choose the sentence that shows what the delay caused.',
    sourceRefs: ['ielts-general-writing-format', 'ielts-writing-criteria'],
    experience: { version: 1, media: [], activities: [
      { id: 'letter-order', type: 'order', prompt: 'Order a clear formal complaint letter.', items: ['Greet the company.', 'State the route and purpose.', 'Describe the repeated delay and impact.', 'Request specific action.', 'Close and ask for a response.'], explanation: 'The sequence helps the reader move from context to evidence and then to a reasonable request.' },
    ] },
  },
  {
    id: 'igt-letter-cohesion-politeness', title: 'Make requests clear, polite and connected', duration: 22, practice: 'revise-letter',
    explanation: 'A successful letter balances clarity with the relationship. Formal requests can be firm without hostility: “I would appreciate it if you could investigate...” Personal requests can be direct while still considerate. Use paragraphing and reference words so the reader can follow what “this delay” or “the replacement” means. Avoid filling the letter with stock phrases that do not advance the task.\n\nRevise for function: purpose, account, effect, request and close. Each sentence should help one of those jobs.',
    example: 'Blunt: Fix your terrible buses now.\nVague: I hope something can perhaps be done about various matters.\nClear and polite: I would appreciate it if you could investigate the weekday Route 18 schedule and provide accurate live updates when a bus is delayed.',
    question: 'Which request is clearest and appropriately formal?',
    options: ['Do something.', 'Fix it now because this is ridiculous.', 'I would appreciate it if you could investigate the weekday schedule and improve delay updates.', 'I have many thoughts.'], correctAnswer: 2,
    answerExplanation: 'It names two realistic actions and uses a firm, courteous structure.',
    hint: 'Look for a specific action and suitable tone.',
    sourceRefs: ['ielts-general-writing-format', 'ielts-writing-criteria'],
    experience: { version: 1, media: [], activities: [
      { id: 'request-write', type: 'write', prompt: 'Write a 70–100 word request-and-closing section for the bus-company letter.', sample: 'I would appreciate it if you could investigate why the 18:10 weekday service has been arriving so late and confirm whether the published timetable will be revised. Accurate live updates would also help passengers make other arrangements. I look forward to your response and to a more reliable service.', rubric: ['The requested action is specific.', 'The tone is firm and courteous.', 'Reference words point clearly to the service problem.', 'The close fits an unknown company.'], minWords: 70, durationSeconds: 600, explanation: 'Self-review against the relationship, purpose and four writing criterion areas.' },
    ] },
  },
  {
    id: 'igt-letter-full-practice', title: 'Full Task 1 practice: shared garden', kind: 'checkpoint', duration: 28, practice: 'write-150',
    explanation: 'Complete an original 20-minute Task 1. Write at least 150 words in connected prose, with a greeting and sign-off. Spend about three minutes planning, fourteen writing and three checking.\n\nScenario: You recently moved into a building with a shared garden. Write to the building manager. Describe a problem with the garden, explain how it affects residents, and suggest two practical improvements.\n\nAssume you know the manager’s name, Ms Bello. Choose a semi-formal tone. Cover every bullet and make the two improvements concrete. Bloom cannot grade the letter or issue a band.',
    example: 'Plan\nDear Ms Bello,\nPurpose: shared garden unusable after rain.\nProblem: blocked drain; water remains near entrance.\nEffect: slippery path; children and older residents avoid area.\nImprovements: clear drain; add gravel strip or repair slope.\nYours sincerely,\n[Name]',
    question: 'Which plan item directly answers the third bullet?',
    options: ['The garden is shared.', 'Water remains after rain.', 'Residents avoid the path.', 'Clear the drain and add a gravel strip.'], correctAnswer: 3,
    answerExplanation: 'The third bullet asks for two practical improvements, and this choice supplies two clear actions.',
    hint: 'Find the option containing two proposed actions.',
    sourceRefs: ['ielts-general-writing-format', 'ielts-writing-criteria'],
    experience: { version: 1, media: [], activities: [
      { id: 'full-letter-write', type: 'write', prompt: 'Write at least 150 words to Ms Bello in 20 minutes. Cover the garden problem, its effect and two improvements.', sample: 'Use your own letter. A clear structure is greeting; purpose; problem and evidence; effect on residents; two requests; courteous close and sign-off.', rubric: ['The letter is at least 150 words and covers all three bullets.', 'The purpose is clear near the beginning.', 'The semi-formal tone suits a known building manager.', 'Ideas progress logically with specific supporting detail.', 'Vocabulary and grammar communicate the situation accurately.'], minWords: 150, durationSeconds: 1200, explanation: 'The rubric supports self-review under the official criterion areas. It is not an examiner assessment.' },
    ] },
  },
])
