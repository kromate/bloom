// English Week 4 — Short presentations and meetings (Level 1, A2 into B1). Unit checkpoint comes later; same shape for now.
// Sources:
// - English Wiktionary, read through the MediaWiki API on 2026-11-26 (https://en.wiktionary.org/w/api.php, page and
//   "English lemmas" category check). Found as English entries with this exact spelling: agenda, update, item, minutes,
//   action point, progress, target, on track, behind schedule, discuss, suggest, decide, first, next, finally,
//   in my opinion. Those items are 'source-checked'.
// - Not found there as entries (so 'draft'): after that, to sum up, agree on, and the meeting formulae (Today I’d like to
//   talk about …, Sorry to interrupt, but …, That’s a good point.), written for this course from SCOPE-en.md.
// Usage notes describe common Nigerian usage and the formal or international alternative; they need a Nigerian teacher of English.
// All sentences and dialogues are 'draft'.
import type { Dialogue, LangItem, LangSentence, TrackWeek } from '../types.js'

/** Sentence helper: tokens and gloss tiles are split on single spaces, so they always join back exactly. */
const s = (id: string, text: string, gloss: string, itemIds: string[]): LangSentence => ({
  id, tokens: text.split(' '), gloss, glossTokens: gloss.split(' '), itemIds, review: 'draft',
})

export const items: LangItem[] = [
  // Day 1 — opening a short talk
  { id: 'en-today-id-like', text: 'Today I’d like to talk about …', gloss: 'opens a talk by naming the topic', pos: 'phrase', accept: ["Today I'd like to talk about …"], review: 'draft' },
  { id: 'en-agenda', text: 'agenda', gloss: 'the list of topics for a meeting', pos: 'noun', sayItLike: 'uh-JEN-duh', note: 'Stress the middle: a-GEN-da.', review: 'source-checked' },
  { id: 'en-item', text: 'item', gloss: 'one point on a list, such as the agenda', pos: 'noun', sayItLike: 'EYE-tem', review: 'source-checked' },
  { id: 'en-update', text: 'update', gloss: 'news about how work is going', pos: 'noun', sayItLike: 'UP-date', note: 'The noun is UP-date; the verb is up-DATE: “Let me up-DATE you.”', review: 'source-checked' },
  { id: 'en-minutes', text: 'minutes', gloss: 'the written record of a meeting', pos: 'noun', sayItLike: 'MIN-its', note: 'Always plural in this meaning: “Who is taking the minutes?”', review: 'source-checked' },
  { id: 'en-first', text: 'First,', gloss: 'introduces your first point', pos: 'adverb', review: 'source-checked' },
  { id: 'en-discuss', text: 'discuss', gloss: 'talk about something in detail', pos: 'verb', sayItLike: 'dis-KUSS', note: 'No “about” after it: “We will discuss the deadline”, not “discuss about the deadline”.', review: 'source-checked' },

  // Day 2 — first, next, finally
  { id: 'en-next', text: 'Next,', gloss: 'moves on to your following point', pos: 'adverb', review: 'source-checked' },
  { id: 'en-after-that', text: 'After that,', gloss: 'introduces what comes later in the order', pos: 'adverb', review: 'draft' },
  { id: 'en-finally', text: 'Finally,', gloss: 'introduces your last point', pos: 'adverb', note: 'Sequence words like First, Next and Finally help people follow a talk. Put a comma after them.', review: 'source-checked' },
  { id: 'en-to-sum-up', text: 'To sum up,', gloss: 'introduces a short summary at the end', pos: 'phrase', review: 'draft' },
  { id: 'en-progress', text: 'progress', gloss: 'movement towards finishing a task', pos: 'noun', sayItLike: 'PROH-gress', note: 'As a noun, stress the first part: PRO-gress. It has no plural: “good progress”, not “progresses”.', review: 'source-checked' },
  { id: 'en-target', text: 'target', gloss: 'a result you plan to reach', pos: 'noun', sayItLike: 'TAR-git', review: 'source-checked' },
  { id: 'en-on-track', text: 'on track', gloss: 'going as planned', pos: 'phrase', review: 'source-checked' },

  // Day 3 — giving your opinion
  { id: 'en-in-my-opinion', text: 'In my opinion,', gloss: 'introduces your own view', pos: 'phrase', note: 'After “In my opinion”, “I think” or “I believe”, give a full sentence: “I think the plan is good.”', review: 'source-checked' },
  { id: 'en-i-think-we-should', text: 'I think we should …', gloss: 'makes a suggestion to the group', pos: 'phrase', note: 'Use “should” with the plain verb for advice: “We should start”, not “should starting”.', review: 'draft' },
  { id: 'en-suggest', text: 'suggest', gloss: 'put forward an idea for others to consider', pos: 'verb', sayItLike: 'suh-JEST', note: 'Follow it with -ing or with that: “I suggest meeting on Friday.”', review: 'source-checked' },
  { id: 'en-behind-schedule', text: 'behind schedule', gloss: 'later than planned', pos: 'phrase', review: 'source-checked' },
  { id: 'en-action-point', text: 'action point', gloss: 'a task someone agrees to do after a meeting', pos: 'noun', review: 'source-checked' },
  { id: 'en-decide', text: 'decide', gloss: 'make a choice', pos: 'verb', sayItLike: 'di-SIDE', review: 'source-checked' },

  // Day 4 — agreeing, disagreeing and interrupting
  { id: 'en-i-agree', text: 'I agree.', gloss: 'says you have the same view', pos: 'phrase', note: 'Say “I agree”, not “I am agreeing” or “I’m agreed”.', review: 'draft' },
  { id: 'en-not-sure-i-agree', text: 'I’m not sure I agree.', gloss: 'a soft way to disagree', pos: 'phrase', accept: ["I'm not sure I agree."], review: 'draft' },
  { id: 'en-good-point', text: 'That’s a good point.', gloss: 'praises someone’s idea', pos: 'phrase', accept: ["That's a good point."], review: 'draft' },
  { id: 'en-sorry-to-interrupt', text: 'Sorry to interrupt, but …', gloss: 'politely cuts into a discussion', pos: 'phrase', review: 'draft' },
  { id: 'en-may-i-add', text: 'May I add something?', gloss: 'asks to give one more idea', pos: 'question', note: '“I want to chip in” is fine with friends. In a meeting, ask “May I add something?”', register: 'respectful', review: 'draft' },
  { id: 'en-let-me-finish', text: 'Let me finish.', gloss: 'asks to complete what you are saying', pos: 'phrase', note: 'At home you may hear “Let me land.” In a meeting, say “Let me finish, please.”', review: 'draft' },

  // Day 5 — questions and closing
  { id: 'en-any-questions', text: 'Does anyone have any questions?', gloss: 'invites the audience to ask', pos: 'question', review: 'draft' },
  { id: 'en-good-question', text: 'That’s a good question.', gloss: 'welcomes a question before you answer', pos: 'phrase', accept: ["That's a good question."], review: 'draft' },
  { id: 'en-find-out', text: 'I’ll find out and let you know.', gloss: 'promises an answer you don’t have yet', pos: 'phrase', accept: ["I'll find out and let you know."], review: 'draft' },
  { id: 'en-lets-move-on', text: 'Let’s move on.', gloss: 'says it is time for the next topic', pos: 'phrase', accept: ["Let's move on."], review: 'draft' },
  { id: 'en-thank-you-for-listening', text: 'Thank you for listening.', gloss: 'a polite last line of a talk', pos: 'phrase', review: 'draft' },
  { id: 'en-agree-on', text: 'agree on', gloss: 'decide something together', pos: 'verb', note: 'You agree with a person, and agree on a plan or a date.', review: 'draft' },
]

export const sentences: LangSentence[] = [
  // Day 1
  s('en-s-talk-about-schedule', 'Good morning. Today I’d like to talk about the new schedule.', 'Opening a talk by greeting people and naming the topic.', ['en-good-morning', 'en-today-id-like', 'en-schedule']),
  s('en-s-three-items-agenda', 'There are three items on the agenda.', 'The meeting has three topics on its list.', ['en-item', 'en-agenda']),
  s('en-s-first-short-update', 'First, a short update.', 'To begin, some quick news on the work.', ['en-first', 'en-update']),
  s('en-s-who-taking-minutes', 'Who is taking the minutes today?', 'Asking which person is writing the meeting record.', ['en-who', 'en-minutes']),
  s('en-s-discuss-the-deadline', 'We need to discuss the deadline.', 'We must talk about the final date.', ['en-discuss', 'en-deadline']),
  // Day 2
  s('en-s-first-progress-next-targets', 'First, our progress. Next, the targets for May.', 'The talk starts with how far we are, then moves to May’s goals.', ['en-first', 'en-progress', 'en-next', 'en-target']),
  s('en-s-after-that-schedule', 'After that, we will discuss the schedule.', 'Later in the talk, we will go over the plan of times.', ['en-after-that', 'en-discuss', 'en-schedule']),
  s('en-s-finally-deadline', 'Finally, let’s look at the deadline.', 'As the last point, we check the final date.', ['en-finally', 'en-deadline']),
  s('en-s-on-track-target', 'We are on track to meet our target.', 'Work is going to plan, and we will reach our goal.', ['en-on-track', 'en-target']),
  s('en-s-to-sum-up-on-track', 'To sum up, the project is on track.', 'In short, the project is going as planned.', ['en-to-sum-up', 'en-on-track']),
  // Day 3
  s('en-s-opinion-behind-schedule', 'In my opinion, we are behind schedule.', 'My view is that we are later than planned.', ['en-in-my-opinion', 'en-behind-schedule']),
  s('en-s-think-we-should-start', 'I think we should start next week.', 'My suggestion is to begin next week.', ['en-i-think-we-should']),
  s('en-s-suggest-meeting-friday', 'I suggest meeting again on Friday.', 'My idea is to meet once more on Friday.', ['en-suggest', 'en-meeting']),
  s('en-s-decide-by-friday', 'We need to decide by Friday.', 'We must make a choice on or before Friday.', ['en-decide', 'en-by-friday']),
  s('en-s-what-action-points', 'What are the action points from today?', 'Asking which tasks people agreed to do after today’s meeting.', ['en-what', 'en-action-point']),
  // Day 4
  s('en-s-good-point-agree', 'That’s a good point. I agree.', 'Praising the idea and saying you think the same.', ['en-good-point', 'en-i-agree']),
  s('en-s-not-sure-agree-target', 'I’m not sure I agree. In my opinion, the target is too high.', 'Disagreeing softly and saying the goal is too big.', ['en-not-sure-i-agree', 'en-in-my-opinion', 'en-target']),
  s('en-s-interrupt-behind-schedule', 'Sorry to interrupt, but we are behind schedule.', 'Cutting in politely to say the work is late.', ['en-sorry-to-interrupt', 'en-behind-schedule']),
  s('en-s-add-something-ask-tunde', 'May I add something? I think we should ask Tunde.', 'Asking to give one more idea: let us ask Tunde.', ['en-may-i-add', 'en-i-think-we-should']),
  s('en-s-let-me-finish-go-ahead', 'Let me finish, please. Then go ahead.', 'Asking to complete your point before the other person speaks.', ['en-let-me-finish', 'en-please', 'en-go-ahead']),
  // Day 5
  s('en-s-thanks-listening-questions', 'Thank you for listening. Does anyone have any questions?', 'Closing a talk and inviting the audience to ask.', ['en-thank-you-for-listening', 'en-any-questions']),
  s('en-s-good-question-find-out', 'That’s a good question. I’ll find out and let you know.', 'Welcoming the question and promising an answer later.', ['en-good-question', 'en-find-out']),
  s('en-s-move-on-next-item', 'Let’s move on to the next item.', 'Time for the following topic on the agenda.', ['en-lets-move-on', 'en-item']),
  s('en-s-agree-on-deadline', 'Can we agree on a new deadline?', 'Asking the group to choose a new final date together.', ['en-agree-on', 'en-deadline']),
  s('en-s-agreed-three-action-points', 'To sum up, we agreed on three action points.', 'In short, we chose three tasks together.', ['en-to-sum-up', 'en-agree-on', 'en-action-point']),
  // Day 6 — word stress
  s('en-s-present-progress', 'Today I’d like to present our progress.', 'Opening a talk to show how far the work has come.', ['en-progress']),
  s('en-s-short-presentation-targets', 'This is a short presentation on our targets.', 'Saying the talk is brief and about our goals.', ['en-target']),

  // Dialogue lines
  s('en-s-dl-bisi-give-update', 'Ngozi, could you give us a short update?', 'Ngozi, please tell us quickly how the work is going.', ['en-could-you-please', 'en-update']),
  s('en-s-dl-of-course-on-track', 'Of course. We are on track to meet our target.', 'Sure. The work is going to plan and we will reach our goal.', ['en-of-course', 'en-on-track', 'en-target']),
  s('en-s-dl-bisi-when-report-ready', 'Good. When will the report be ready?', 'Good. On what day will the report be finished?', ['en-when']),
  s('en-s-dl-bisi-thanks-any-questions', 'Thank you. Does anyone have any questions?', 'Thanks. Asking the room if anyone wants to ask something.', ['en-thank-you', 'en-any-questions']),
  s('en-s-dl-bisi-monday-agenda', 'Good morning, everyone. There are three items on the agenda.', 'Hello, all. The meeting has three topics.', ['en-good-morning', 'en-item', 'en-agenda']),
  s('en-s-dl-bisi-i-will-first-update', 'I will. First, Ngozi will give us an update.', 'Mrs Bisi will write the record. To start, Ngozi shares her news.', ['en-first', 'en-update']),
  s('en-s-dl-today-talk-progress', 'Thank you. Today I’d like to talk about our progress.', 'Thanking her, then naming the topic of your talk.', ['en-thank-you', 'en-today-id-like', 'en-progress']),
  s('en-s-dl-bisi-are-we-on-track', 'Are we on track?', 'Is the work going to plan?', ['en-on-track']),
  s('en-s-dl-behind-should-move-deadline', 'We are behind schedule. I think we should move the deadline.', 'The work is late, so you suggest a later final date.', ['en-behind-schedule', 'en-i-think-we-should', 'en-deadline']),
  s('en-s-dl-bisi-good-point-friday', 'That’s a good point. Can we agree on Friday?', 'She likes the idea and asks the team to choose Friday.', ['en-good-point', 'en-agree-on']),
  s('en-s-dl-agree-thanks-listening', 'I agree. Thank you for listening.', 'Saying you think the same, then closing your talk.', ['en-i-agree', 'en-thank-you-for-listening']),
  s('en-s-dl-tunde-what-is-action-point', 'Sorry to interrupt, but what is an action point?', 'Tunde cuts in politely to ask what the term means.', ['en-sorry-to-interrupt', 'en-action-point']),
  s('en-s-dl-good-question-task', 'That’s a good question. It’s a task we agree on in the meeting.', 'Welcoming the question and explaining the term.', ['en-good-question', 'en-agree-on', 'en-meeting']),
  s('en-s-dl-tunde-thanks-may-i-add', 'Thanks. May I add something?', 'Thanking you, then asking to give an idea.', ['en-may-i-add']),
  s('en-s-dl-tunde-suggest-email-minutes', 'I suggest sending the minutes by email.', 'His idea is to share the meeting record by email.', ['en-suggest', 'en-minutes']),
  s('en-s-dl-tunde-when-decide', 'When will we decide?', 'Asking what day the choice will be made.', ['en-when', 'en-decide']),
  s('en-s-dl-not-sure-find-out', 'I’m not sure. I’ll find out and let you know.', 'You don’t know yet and promise to tell him later.', ['en-find-out']),
]

export const dialogues: Dialogue[] = [
  {
    id: 'en-d-bisi-short-update',
    scene: 'At the end of a short team meeting, Mrs Bisi turns to you for an update.',
    lines: [
      { speaker: 'bisi', textId: 'en-s-dl-bisi-give-update' },
      { speaker: 'learner', textId: 'en-s-dl-of-course-on-track', distractorIds: ['en-s-move-on-next-item', 'en-s-interrupt-behind-schedule'] },
      { speaker: 'bisi', textId: 'en-s-dl-bisi-when-report-ready' },
      { speaker: 'learner', textId: 'en-s-good-question-find-out', distractorIds: ['en-s-good-point-agree', 'en-s-add-something-ask-tunde'] },
      { speaker: 'bisi', textId: 'en-s-dl-bisi-thanks-any-questions' },
      { speaker: 'learner', textId: 'en-s-what-action-points', distractorIds: ['en-s-thanks-listening-questions', 'en-s-let-me-finish-go-ahead'] },
    ],
    review: 'draft',
  },
  {
    id: 'en-d-bisi-monday-meeting',
    scene: 'It is Monday morning, and Mrs Bisi opens the weekly team meeting in Abuja.',
    lines: [
      { speaker: 'bisi', textId: 'en-s-dl-bisi-monday-agenda' },
      { speaker: 'learner', textId: 'en-s-who-taking-minutes', distractorIds: ['en-s-move-on-next-item', 'en-s-thanks-listening-questions'] },
      { speaker: 'bisi', textId: 'en-s-dl-bisi-i-will-first-update' },
      { speaker: 'learner', textId: 'en-s-dl-today-talk-progress', distractorIds: ['en-s-not-sure-agree-target', 'en-s-agree-on-deadline'] },
      { speaker: 'bisi', textId: 'en-s-dl-bisi-are-we-on-track' },
      { speaker: 'learner', textId: 'en-s-dl-behind-should-move-deadline', distractorIds: ['en-s-good-point-agree', 'en-s-who-taking-minutes'] },
      { speaker: 'bisi', textId: 'en-s-dl-bisi-good-point-friday' },
      { speaker: 'learner', textId: 'en-s-dl-agree-thanks-listening', distractorIds: ['en-s-interrupt-behind-schedule', 'en-s-first-short-update'] },
    ],
    review: 'draft',
  },
  {
    id: 'en-d-tunde-meeting-questions',
    scene: 'After your update, Tunde, the new intern, has questions for you.',
    lines: [
      { speaker: 'tunde', textId: 'en-s-dl-tunde-what-is-action-point' },
      { speaker: 'learner', textId: 'en-s-dl-good-question-task', distractorIds: ['en-s-let-me-finish-go-ahead', 'en-s-opinion-behind-schedule'] },
      { speaker: 'tunde', textId: 'en-s-dl-tunde-thanks-may-i-add' },
      { speaker: 'learner', textId: 'en-s-dl-sure-go-ahead', distractorIds: ['en-s-move-on-next-item', 'en-s-who-taking-minutes'] },
      { speaker: 'tunde', textId: 'en-s-dl-tunde-suggest-email-minutes' },
      { speaker: 'learner', textId: 'en-s-good-point-agree', distractorIds: ['en-s-what-action-points', 'en-s-thanks-listening-questions'] },
      { speaker: 'tunde', textId: 'en-s-dl-tunde-when-decide' },
      { speaker: 'learner', textId: 'en-s-dl-not-sure-find-out', distractorIds: ['en-s-move-on-next-item', 'en-s-dl-today-talk-progress'] },
    ],
    review: 'draft',
  },
]

export const week: TrackWeek = {
  number: 4,
  title: 'Short presentations and meetings',
  outcome: 'By the end of this week you can give a two-minute update, share your opinion in a meeting and ask good questions.',
  canSay: [
    { text: 'Today I’d like to talk about our progress.', gloss: 'opening a short talk' },
    { text: 'There are three items on the agenda.', gloss: 'naming the topics of a meeting' },
    { text: 'We are on track to meet our target.', gloss: 'saying work is going to plan' },
    { text: 'In my opinion, we are behind schedule.', gloss: 'giving your view in a meeting' },
    { text: 'I think we should start next week.', gloss: 'suggesting a plan' },
    { text: 'Sorry to interrupt, but …', gloss: 'joining a discussion politely' },
    { text: 'That’s a good point. I agree.', gloss: 'agreeing with a colleague' },
    { text: 'Does anyone have any questions?', gloss: 'closing a talk' },
    { text: 'I’ll find out and let you know.', gloss: 'promising an answer later' },
  ],
  status: 'ready',
  days: [
    {
      id: 'english-w4-d1', day: 1, title: 'Opening a short talk', outcome: 'Start a talk by greeting people, naming your topic and pointing to the agenda', minutes: 12, kind: 'learn',
      newItemIds: ['en-today-id-like', 'en-agenda', 'en-item', 'en-update', 'en-minutes', 'en-first', 'en-discuss'],
      sentenceIds: ['en-s-talk-about-schedule', 'en-s-three-items-agenda', 'en-s-first-short-update', 'en-s-who-taking-minutes', 'en-s-discuss-the-deadline'],
      dialogueIds: [],
    },
    {
      id: 'english-w4-d2', day: 2, title: 'First, next, finally', outcome: 'Order your points so people can follow them, and say whether work is on track', minutes: 12, kind: 'learn',
      newItemIds: ['en-next', 'en-after-that', 'en-finally', 'en-to-sum-up', 'en-progress', 'en-target', 'en-on-track'],
      sentenceIds: ['en-s-first-progress-next-targets', 'en-s-after-that-schedule', 'en-s-finally-deadline', 'en-s-on-track-target', 'en-s-to-sum-up-on-track'],
      dialogueIds: [],
    },
    {
      id: 'english-w4-d3', day: 3, title: 'Giving your opinion', outcome: 'Share your view and suggest what the team should do', minutes: 12, kind: 'learn',
      newItemIds: ['en-in-my-opinion', 'en-i-think-we-should', 'en-suggest', 'en-behind-schedule', 'en-action-point', 'en-decide'],
      sentenceIds: ['en-s-opinion-behind-schedule', 'en-s-think-we-should-start', 'en-s-suggest-meeting-friday', 'en-s-decide-by-friday', 'en-s-what-action-points'],
      dialogueIds: [],
    },
    {
      id: 'english-w4-d4', day: 4, title: 'Agreeing and disagreeing', outcome: 'Agree or disagree politely, and interrupt or hold the floor without offence', minutes: 12, kind: 'learn',
      newItemIds: ['en-i-agree', 'en-not-sure-i-agree', 'en-good-point', 'en-sorry-to-interrupt', 'en-may-i-add', 'en-let-me-finish'],
      sentenceIds: ['en-s-good-point-agree', 'en-s-not-sure-agree-target', 'en-s-interrupt-behind-schedule', 'en-s-add-something-ask-tunde', 'en-s-let-me-finish-go-ahead'],
      dialogueIds: [],
    },
    {
      id: 'english-w4-d5', day: 5, title: 'Questions and closing', outcome: 'Invite questions, answer them honestly and close a meeting', minutes: 14, kind: 'learn',
      newItemIds: ['en-any-questions', 'en-good-question', 'en-find-out', 'en-lets-move-on', 'en-thank-you-for-listening', 'en-agree-on'],
      sentenceIds: ['en-s-thanks-listening-questions', 'en-s-good-question-find-out', 'en-s-move-on-next-item', 'en-s-agree-on-deadline', 'en-s-agreed-three-action-points'],
      dialogueIds: ['en-d-bisi-short-update'],
    },
    {
      id: 'english-w4-d6', day: 6, title: 'Review: stress and rhythm', outcome: 'Say aGENda, PROgress and UPdate, and preSENT as a verb, with the stress in the right place', minutes: 12, kind: 'review',
      newItemIds: [],
      sentenceIds: ['en-s-present-progress', 'en-s-short-presentation-targets', 'en-s-three-items-agenda', 'en-s-first-progress-next-targets', 'en-s-opinion-behind-schedule', 'en-s-suggest-meeting-friday', 'en-s-decide-by-friday', 'en-s-good-point-agree'],
      dialogueIds: [],
    },
    {
      id: 'english-w4-d7', day: 7, title: 'Conversation: the Monday meeting', outcome: 'Give a short update in Mrs Bisi’s team meeting and answer a colleague’s questions', minutes: 15, kind: 'conversation',
      newItemIds: [],
      sentenceIds: ['en-s-talk-about-schedule', 'en-s-thanks-listening-questions', 'en-s-to-sum-up-on-track'],
      dialogueIds: ['en-d-bisi-monday-meeting', 'en-d-tunde-meeting-questions'],
    },
  ],
}
