// English Week 2 — Requests and questions at work and school (Level 1, A2 into B1).
// Sources:
// - English Wiktionary, read through the MediaWiki API on 2026-11-26 (https://en.wiktionary.org/w/api.php, page and
//   "English lemmas" category check). Found as English entries with this exact spelling: lend, borrow, send, file,
//   document, copy, print, sign, submit, deadline, meeting, schedule, who, what, when, where, why, how, which, how much,
//   how many, how long, of course, go ahead, no problem. Those items are 'source-checked'.
// - Request, permission and classroom formulae (Could you … please?, Would you mind …ing?, May I …?, I didn’t catch that.)
//   are standard English written for this course from SCOPE-en.md and are 'draft' until a Nigerian teacher of English reviews them.
// Usage notes describe common Nigerian usage and the formal or international alternative; they need that reviewer too.
// All sentences and dialogues are 'draft'.
import type { Dialogue, LangItem, LangSentence, TrackWeek } from '../types.js'

/** Sentence helper: tokens and gloss tiles are split on single spaces, so they always join back exactly. */
const s = (id: string, text: string, gloss: string, itemIds: string[]): LangSentence => ({
  id, tokens: text.split(' '), gloss, glossTokens: gloss.split(' '), itemIds, review: 'draft',
})

export const items: LangItem[] = [
  // Day 1 — polite requests
  { id: 'en-could-you-please', text: 'Could you … please?', gloss: 'the everyday polite way to ask for something', pos: 'question', note: '“Could you …?” is softer than “Can you …?”. Keep the verb plain after it: “Could you send it?”, not “Could you sending it?”', review: 'draft' },
  { id: 'en-would-you-mind', text: 'Would you mind …ing?', gloss: 'a very polite request; the next verb ends in -ing', pos: 'question', note: 'Say “Would you mind closing the door?”. If they answer “No”, it means they will do it.', register: 'respectful', review: 'draft' },
  { id: 'en-can-i-have', text: 'Can I have …?', gloss: 'asks to be given something', pos: 'question', note: 'Let your voice rise at the end and add “please”. Said flat, it can sound like an order.', review: 'draft' },
  { id: 'en-send', text: 'send', gloss: 'make something go to someone, by email or by hand', pos: 'verb', review: 'source-checked' },
  { id: 'en-lend', text: 'lend', gloss: 'give something to someone for a short time', pos: 'verb', note: 'At home you will hear “Borrow me your pen.” At work, say “Could you lend me your pen?”: you lend to someone.', review: 'source-checked' },
  { id: 'en-borrow', text: 'borrow', gloss: 'take something for a short time, then return it', pos: 'verb', note: 'You borrow from someone: “Could I borrow your pen?”', review: 'source-checked' },
  { id: 'en-copy', text: 'copy', gloss: 'a second version of a page or file', pos: 'noun', review: 'source-checked' },
  { id: 'en-print', text: 'print', gloss: 'put a document onto paper', pos: 'verb', review: 'source-checked' },

  // Day 2 — asking permission
  { id: 'en-may-i', text: 'May I …?', gloss: 'the most polite way to ask permission', pos: 'question', note: 'Use it at work and with elders: “May I come in?”. With friends, “Can I …?” is fine.', register: 'respectful', review: 'draft' },
  { id: 'en-is-it-okay-if', text: 'Is it okay if I …?', gloss: 'asks permission in a friendly way', pos: 'question', note: 'The verb after “I” is in the present: “Is it okay if I leave early?”', review: 'draft' },
  { id: 'en-of-course', text: 'Of course.', gloss: 'a warm, certain yes', pos: 'phrase', review: 'source-checked' },
  { id: 'en-go-ahead', text: 'Go ahead.', gloss: 'tells someone they may start', pos: 'phrase', note: 'The usual reply to “Could I ask you something?”. At work, ask that rather than “I want to ask you something.”', review: 'source-checked' },
  { id: 'en-im-sorry-but', text: 'I’m sorry, but …', gloss: 'softens a no or bad news', pos: 'phrase', accept: ["I'm sorry, but …"], review: 'draft' },
  { id: 'en-sign', text: 'sign', gloss: 'write your name on something to agree to it', pos: 'verb', sayItLike: 'sine', note: 'The g is silent: it rhymes with “line”.', review: 'source-checked' },
  { id: 'en-submit', text: 'submit', gloss: 'hand in work or a form officially', pos: 'verb', sayItLike: 'sub-MIT', review: 'source-checked' },
  { id: 'en-document', text: 'document', gloss: 'an official paper or computer file with information', pos: 'noun', sayItLike: 'DOK-yoo-ment', review: 'source-checked' },

  // Day 3 — question words
  { id: 'en-who', text: 'Who?', gloss: 'asks about a person', pos: 'question', review: 'source-checked' },
  { id: 'en-what', text: 'What?', gloss: 'asks about a thing or some information', pos: 'question', note: 'On its own, “What?” can sound rude. If you didn’t hear, say “Sorry?” or “Pardon?”', review: 'source-checked' },
  { id: 'en-when', text: 'When?', gloss: 'asks about a time or a day', pos: 'question', review: 'source-checked' },
  { id: 'en-where', text: 'Where?', gloss: 'asks about a place', pos: 'question', note: 'With most verbs, put do or does after the question word: “Where does she work?”, not “Where she works?”', review: 'source-checked' },
  { id: 'en-which', text: 'Which?', gloss: 'asks someone to choose from a few options', pos: 'question', review: 'source-checked' },
  { id: 'en-how-much', text: 'How much?', gloss: 'asks about a price or an amount', pos: 'question', review: 'source-checked' },
  { id: 'en-how-many', text: 'How many?', gloss: 'asks about a number of things you can count', pos: 'question', review: 'source-checked' },
  { id: 'en-what-time-start', text: 'What time does … start?', gloss: 'asks when an event begins', pos: 'question', note: 'Use “does” for one thing, and keep the verb plain: “What time does the class start?”, not “starts”.', review: 'draft' },

  // Day 4 — when you didn't understand
  { id: 'en-why', text: 'Why?', gloss: 'asks for a reason', pos: 'question', review: 'source-checked' },
  { id: 'en-how', text: 'How?', gloss: 'asks about the way something is done', pos: 'question', review: 'source-checked' },
  { id: 'en-how-long', text: 'How long?', gloss: 'asks about a length of time', pos: 'question', review: 'source-checked' },
  { id: 'en-say-that-again', text: 'Could you say that again?', gloss: 'asks for a repeat when you missed the words', pos: 'question', review: 'draft' },
  { id: 'en-speak-more-slowly', text: 'Could you speak more slowly, please?', gloss: 'asks someone to talk at a slower pace', pos: 'question', review: 'draft' },
  { id: 'en-what-does-mean', text: 'What does … mean?', gloss: 'asks the meaning of a word', pos: 'question', note: 'Put the word in the gap: “What does ‘deadline’ mean?”', review: 'draft' },
  { id: 'en-how-do-you-spell', text: 'How do you spell that?', gloss: 'asks for the letters of a word or name', pos: 'question', review: 'draft' },
  { id: 'en-didnt-catch', text: 'I didn’t catch that.', gloss: 'says you did not hear clearly', pos: 'phrase', accept: ["I didn't catch that."], review: 'draft' },

  // Day 5 — saying yes and no at work
  { id: 'en-let-me-check', text: 'Let me check.', gloss: 'says you will look something up first', pos: 'phrase', review: 'draft' },
  { id: 'en-get-back-to-you', text: 'I’ll get back to you.', gloss: 'promises to reply later', pos: 'phrase', accept: ["I'll get back to you."], review: 'draft' },
  { id: 'en-no-problem', text: 'No problem.', gloss: 'says a request is easy for you', pos: 'phrase', review: 'source-checked' },
  { id: 'en-afraid-i-cant', text: 'I’m afraid I can’t.', gloss: 'politely refuses a request', pos: 'phrase', accept: ["I'm afraid I can't."], register: 'respectful', review: 'draft' },
  { id: 'en-meeting', text: 'meeting', gloss: 'a planned time when people talk together', pos: 'noun', review: 'source-checked' },
  { id: 'en-deadline', text: 'deadline', gloss: 'the latest time to finish something', pos: 'noun', review: 'source-checked' },
  { id: 'en-schedule', text: 'schedule', gloss: 'a plan of when things will happen', pos: 'noun', sayItLike: 'SHED-yool', note: 'British English says SHED-yool; SKED-yool is also widely understood.', review: 'source-checked' },
  { id: 'en-file', text: 'file', gloss: 'a saved computer item, or a folder of papers', pos: 'noun', review: 'source-checked' },
]

export const sentences: LangSentence[] = [
  // Day 1
  s('en-s-send-me-a-copy', 'Could you send me a copy, please?', 'Please send me a second version, if you can.', ['en-could-you-please', 'en-send', 'en-copy', 'en-please']),
  s('en-s-lend-me-your-charger', 'Could you lend me your charger, please?', 'A polite request to use someone’s charger for a while.', ['en-could-you-please', 'en-lend', 'en-please']),
  s('en-s-borrow-your-pen', 'Excuse me, sir. Could I borrow your pen?', 'Getting a man’s attention, then asking to use his pen and return it.', ['en-excuse-me', 'en-sir', 'en-borrow']),
  s('en-s-mind-printing-this', 'Would you mind printing this for me?', 'A very polite request to put this on paper for you.', ['en-would-you-mind', 'en-print']),
  s('en-s-can-i-have-a-copy', 'Good morning, madam. Can I have a copy, please?', 'A respectful morning request for your own copy.', ['en-good-morning', 'en-madam', 'en-can-i-have', 'en-copy', 'en-please']),
  // Day 2
  s('en-s-may-i-ask-a-question', 'May I ask a question?', 'Asking permission to speak.', ['en-may-i']),
  s('en-s-okay-if-i-leave-early', 'Is it okay if I leave early today?', 'Asking whether you can go before the usual time.', ['en-is-it-okay-if']),
  s('en-s-of-course-go-ahead', 'Of course. Go ahead.', 'Yes, you can. Please start.', ['en-of-course', 'en-go-ahead']),
  s('en-s-sorry-but-sign-first', 'I’m sorry, but you need to sign the document first.', 'A polite no: the paper needs your name on it before anything else.', ['en-im-sorry-but', 'en-sign', 'en-document']),
  s('en-s-may-i-submit-friday', 'Excuse me, madam. May I submit the document on Friday?', 'Asking a woman respectfully if you can hand in the paper on Friday.', ['en-excuse-me', 'en-madam', 'en-may-i', 'en-submit', 'en-document']),
  // Day 3
  s('en-s-where-does-bisi-sit', 'Excuse me, where does Mrs Bisi sit?', 'Politely asking where Mrs Bisi’s desk is.', ['en-excuse-me', 'en-where']),
  s('en-s-what-do-you-study', 'What do you study, Tunde?', 'Asking Tunde about his course.', ['en-what']),
  s('en-s-when-does-class-start', 'What time does the class start?', 'Asking when the lesson begins.', ['en-what-time-start']),
  s('en-s-how-many-copies', 'How many copies do you need?', 'Asking for the number of copies someone wants.', ['en-how-many', 'en-copy']),
  s('en-s-which-document-sign', 'Which document do I sign?', 'Asking someone to point out the right paper to sign.', ['en-which', 'en-document', 'en-sign']),
  // Day 4
  s('en-s-didnt-catch-say-again', 'Sorry, I didn’t catch that. Could you say that again?', 'Sorry, I missed your words. Please repeat them.', ['en-sorry', 'en-didnt-catch', 'en-say-that-again']),
  s('en-s-speak-more-slowly-sir', 'Excuse me, sir. Could you speak more slowly, please?', 'Politely asking a man to talk at a slower pace.', ['en-excuse-me', 'en-sir', 'en-speak-more-slowly', 'en-please']),
  s('en-s-what-does-submit-mean', 'What does “submit” mean?', 'Asking for the meaning of the word “submit”.', ['en-what-does-mean', 'en-submit']),
  s('en-s-how-do-you-spell-that', 'Thank you. How do you spell that?', 'Thanks. Which letters does it have?', ['en-thank-you', 'en-how-do-you-spell']),
  s('en-s-why-do-you-need-it', 'Why do you need the document?', 'Asking the reason someone wants the paper.', ['en-why', 'en-document']),
  s('en-s-how-long-does-it-take', 'How long does it take?', 'Asking how much time it needs.', ['en-how-long']),
  // Day 5
  s('en-s-let-me-check-schedule', 'Let me check the schedule.', 'I will look at the plan of times first.', ['en-let-me-check', 'en-schedule']),
  s('en-s-no-problem-send-file', 'No problem. I’ll send the file now.', 'That is easy for me. The file is coming now.', ['en-no-problem', 'en-send', 'en-file']),
  s('en-s-afraid-i-cant-meeting', 'I’m afraid I can’t. I have a meeting at two.', 'Sorry, I am not able to. I am busy at 2 pm.', ['en-afraid-i-cant', 'en-meeting']),
  s('en-s-when-is-the-deadline', 'When is the deadline?', 'Asking for the last day or time to finish.', ['en-when', 'en-deadline']),
  s('en-s-get-back-after-meeting', 'I’ll get back to you after the meeting.', 'I will answer you once the meeting ends.', ['en-get-back-to-you', 'en-meeting']),
  // Day 6 — th in this, that, there
  s('en-s-this-there', 'Is this the document? Could you put it there, please?', 'Checking it is the right paper, then asking someone to place it in that spot.', ['en-document', 'en-could-you-please', 'en-please']),

  // Dialogue lines
  s('en-s-dl-bisi-print-file', 'Good morning. Could you print the file for the meeting, please?', 'Hello. Please put the meeting file on paper.', ['en-good-morning', 'en-could-you-please', 'en-print', 'en-file', 'en-meeting', 'en-please']),
  s('en-s-dl-of-course-how-many', 'Of course. How many copies do you need?', 'Yes, sure. What number of copies do you want?', ['en-of-course', 'en-how-many', 'en-copy']),
  s('en-s-dl-bisi-ten-and-schedule', 'Ten, please. And could you send me the schedule?', 'Ten copies. Please also send me the plan of times.', ['en-please', 'en-could-you-please', 'en-send', 'en-schedule']),
  s('en-s-dl-check-get-back', 'Let me check. I’ll get back to you.', 'I will look and answer you soon.', ['en-let-me-check', 'en-get-back-to-you']),
  s('en-s-dl-bisi-meeting-at-ten', 'Thank you. The meeting starts at ten.', 'Thanks. We begin at 10 o’clock.', ['en-thank-you', 'en-meeting']),
  s('en-s-dl-no-problem-madam', 'No problem, madam.', 'A respectful way to say it is easy for you.', ['en-no-problem', 'en-madam']),
  s('en-s-dl-bisi-sign-this', 'Good morning. Could you sign this document, please?', 'Hello. Please put your name on this paper.', ['en-good-morning', 'en-could-you-please', 'en-sign', 'en-document', 'en-please']),
  s('en-s-dl-of-course-where-sign', 'Of course. Where do I sign?', 'Yes, sure. Which place is for my name?', ['en-of-course', 'en-where', 'en-sign']),
  s('en-s-dl-bisi-then-submit', 'Here. Then please submit it before the meeting.', 'In this spot. After that, hand it in before we meet.', ['en-please', 'en-submit', 'en-meeting']),
  s('en-s-dl-what-time-meeting', 'What time does the meeting start?', 'Asking when the meeting begins.', ['en-what-time-start', 'en-meeting']),
  s('en-s-dl-bisi-at-ten-deadline', 'At ten. And the deadline for the report is today.', 'It begins at 10, and the report must be finished today.', ['en-deadline']),
  s('en-s-dl-okay-if-send-after', 'Is it okay if I send it after the meeting?', 'Asking if you can send it once the meeting ends.', ['en-is-it-okay-if', 'en-send', 'en-meeting']),
  s('en-s-dl-bisi-sorry-need-now', 'I’m sorry, but I need it now.', 'Sorry, it must come straight away.', ['en-im-sorry-but']),
  s('en-s-dl-tunde-could-i-ask', 'Hi. How’s it going? Could I ask you something?', 'Hello, how are things? Can I ask you a question?', ['en-hi', 'en-hows-it-going']),
  s('en-s-dl-sure-go-ahead', 'Sure. Go ahead.', 'Yes, please ask.', ['en-sure', 'en-go-ahead']),
  s('en-s-dl-tunde-what-does-deadline-mean', 'What does “deadline” mean?', 'Asking for the meaning of the word “deadline”.', ['en-what-does-mean', 'en-deadline']),
  s('en-s-dl-last-day-to-submit', 'It’s the last day to submit your work.', 'It is the final day to hand in what you did.', ['en-submit']),
  s('en-s-dl-tunde-when-our-deadline', 'Thanks. When is the deadline for our essay?', 'Thanks. What is the last day for our essay?', ['en-when', 'en-deadline']),
  s('en-s-dl-tunde-thanks-see-you', 'Thanks a lot. See you in class.', 'Many thanks. I will see you in the lesson.', ['en-thanks-a-lot']),
  s('en-s-dl-no-problem-see-you', 'No problem. See you tomorrow.', 'It was easy to help. Goodbye until tomorrow.', ['en-no-problem', 'en-see-you-tomorrow']),
]

export const dialogues: Dialogue[] = [
  {
    id: 'en-d-bisi-copies',
    scene: 'Mrs Bisi stops at your desk on a busy morning in the Abuja office.',
    lines: [
      { speaker: 'bisi', textId: 'en-s-dl-bisi-print-file' },
      { speaker: 'learner', textId: 'en-s-dl-of-course-how-many', distractorIds: ['en-s-okay-if-i-leave-early', 'en-s-why-do-you-need-it'] },
      { speaker: 'bisi', textId: 'en-s-dl-bisi-ten-and-schedule' },
      { speaker: 'learner', textId: 'en-s-dl-check-get-back', distractorIds: ['en-s-what-does-submit-mean', 'en-s-of-course-go-ahead'] },
      { speaker: 'bisi', textId: 'en-s-dl-bisi-meeting-at-ten' },
      { speaker: 'learner', textId: 'en-s-dl-no-problem-madam', distractorIds: ['en-s-afraid-i-cant-meeting', 'en-s-how-long-does-it-take'] },
    ],
    review: 'draft',
  },
  {
    id: 'en-d-bisi-busy-morning',
    scene: 'Mrs Bisi brings you a document to sign before the ten o’clock meeting.',
    lines: [
      { speaker: 'bisi', textId: 'en-s-dl-bisi-sign-this' },
      { speaker: 'learner', textId: 'en-s-dl-of-course-where-sign', distractorIds: ['en-s-okay-if-i-leave-early', 'en-s-how-many-copies'] },
      { speaker: 'bisi', textId: 'en-s-dl-bisi-then-submit' },
      { speaker: 'learner', textId: 'en-s-dl-what-time-meeting', distractorIds: ['en-s-dl-no-problem-madam', 'en-s-lend-me-your-charger'] },
      { speaker: 'bisi', textId: 'en-s-dl-bisi-at-ten-deadline' },
      { speaker: 'learner', textId: 'en-s-dl-okay-if-send-after', distractorIds: ['en-s-what-do-you-study', 'en-s-how-do-you-spell-that'] },
      { speaker: 'bisi', textId: 'en-s-dl-bisi-sorry-need-now' },
      { speaker: 'learner', textId: 'en-s-no-problem-send-file', distractorIds: ['en-s-why-do-you-need-it', 'en-s-dl-check-get-back'] },
    ],
    review: 'draft',
  },
  {
    id: 'en-d-tunde-seminar',
    scene: 'After Tunde’s seminar at the university in Lagos, he turns to you with a question.',
    lines: [
      { speaker: 'tunde', textId: 'en-s-dl-tunde-could-i-ask' },
      { speaker: 'learner', textId: 'en-s-dl-sure-go-ahead', distractorIds: ['en-s-afraid-i-cant-meeting', 'en-s-how-many-copies'] },
      { speaker: 'tunde', textId: 'en-s-dl-tunde-what-does-deadline-mean' },
      { speaker: 'learner', textId: 'en-s-dl-last-day-to-submit', distractorIds: ['en-s-let-me-check-schedule', 'en-s-where-does-bisi-sit'] },
      { speaker: 'tunde', textId: 'en-s-dl-tunde-when-our-deadline' },
      { speaker: 'learner', textId: 'en-s-dl-check-get-back', distractorIds: ['en-s-okay-if-i-leave-early', 'en-s-lend-me-your-charger'] },
      { speaker: 'tunde', textId: 'en-s-dl-tunde-thanks-see-you' },
      { speaker: 'learner', textId: 'en-s-dl-no-problem-see-you', distractorIds: ['en-s-what-does-submit-mean', 'en-s-how-do-you-spell-that'] },
    ],
    review: 'draft',
  },
]

export const week: TrackWeek = {
  number: 2,
  title: 'Requests and questions at work and school',
  outcome: 'By the end of this week you can ask for things, ask for permission and ask clear questions at work or in class.',
  canSay: [
    { text: 'Could you send me a copy, please?', gloss: 'a polite request to a colleague' },
    { text: 'Would you mind printing this for me?', gloss: 'a very polite request' },
    { text: 'May I ask a question?', gloss: 'asking permission to speak' },
    { text: 'Is it okay if I leave early today?', gloss: 'asking permission to go early' },
    { text: 'Where does Mrs Bisi sit?', gloss: 'a question with “does” in the right place' },
    { text: 'What time does the meeting start?', gloss: 'asking when a meeting begins' },
    { text: 'Sorry, I didn’t catch that. Could you say that again?', gloss: 'asking someone to repeat' },
    { text: 'Let me check. I’ll get back to you.', gloss: 'promising an answer later' },
    { text: 'I’m afraid I can’t.', gloss: 'saying no to a request politely' },
  ],
  status: 'ready',
  days: [
    {
      id: 'english-w2-d1', day: 1, title: 'Could you … please?', outcome: 'Make polite requests with could, would and can, and lend or borrow things the right way', minutes: 12, kind: 'learn',
      newItemIds: ['en-could-you-please', 'en-would-you-mind', 'en-can-i-have', 'en-send', 'en-lend', 'en-borrow', 'en-copy', 'en-print'],
      sentenceIds: ['en-s-send-me-a-copy', 'en-s-lend-me-your-charger', 'en-s-borrow-your-pen', 'en-s-mind-printing-this', 'en-s-can-i-have-a-copy'],
      dialogueIds: [],
    },
    {
      id: 'english-w2-d2', day: 2, title: 'Asking permission', outcome: 'Ask permission with may I and is it okay if, and answer yes or no politely', minutes: 12, kind: 'learn',
      newItemIds: ['en-may-i', 'en-is-it-okay-if', 'en-of-course', 'en-go-ahead', 'en-im-sorry-but', 'en-sign', 'en-submit', 'en-document'],
      sentenceIds: ['en-s-may-i-ask-a-question', 'en-s-okay-if-i-leave-early', 'en-s-of-course-go-ahead', 'en-s-sorry-but-sign-first', 'en-s-may-i-submit-friday'],
      dialogueIds: [],
    },
    {
      id: 'english-w2-d3', day: 3, title: 'Who, what, when, where', outcome: 'Ask clear questions about people, things, times, places and numbers, with does in the right place', minutes: 13, kind: 'learn',
      newItemIds: ['en-who', 'en-what', 'en-when', 'en-where', 'en-which', 'en-how-much', 'en-how-many', 'en-what-time-start'],
      sentenceIds: ['en-s-where-does-bisi-sit', 'en-s-what-do-you-study', 'en-s-when-does-class-start', 'en-s-how-many-copies', 'en-s-which-document-sign'],
      dialogueIds: [],
    },
    {
      id: 'english-w2-d4', day: 4, title: 'When you didn’t understand', outcome: 'Ask why and how, and ask someone to repeat, slow down or spell a word', minutes: 13, kind: 'learn',
      newItemIds: ['en-why', 'en-how', 'en-how-long', 'en-say-that-again', 'en-speak-more-slowly', 'en-what-does-mean', 'en-how-do-you-spell', 'en-didnt-catch'],
      sentenceIds: ['en-s-didnt-catch-say-again', 'en-s-speak-more-slowly-sir', 'en-s-what-does-submit-mean', 'en-s-how-do-you-spell-that', 'en-s-why-do-you-need-it', 'en-s-how-long-does-it-take'],
      dialogueIds: [],
    },
    {
      id: 'english-w2-d5', day: 5, title: 'Saying yes and no at work', outcome: 'Agree to a request, promise an answer or say no politely', minutes: 14, kind: 'learn',
      newItemIds: ['en-let-me-check', 'en-get-back-to-you', 'en-no-problem', 'en-afraid-i-cant', 'en-meeting', 'en-deadline', 'en-schedule', 'en-file'],
      sentenceIds: ['en-s-let-me-check-schedule', 'en-s-no-problem-send-file', 'en-s-afraid-i-cant-meeting', 'en-s-when-is-the-deadline', 'en-s-get-back-after-meeting'],
      dialogueIds: ['en-d-bisi-copies'],
    },
    {
      id: 'english-w2-d6', day: 6, title: 'Review: questions that sound polite', outcome: 'Say the week’s requests with a polite rising tune and a clear th in this, that and there', minutes: 12, kind: 'review',
      newItemIds: [],
      sentenceIds: ['en-s-this-there', 'en-s-mind-printing-this', 'en-s-may-i-ask-a-question', 'en-s-where-does-bisi-sit', 'en-s-how-do-you-spell-that', 'en-s-didnt-catch-say-again', 'en-s-afraid-i-cant-meeting', 'en-s-send-me-a-copy'],
      dialogueIds: [],
    },
    {
      id: 'english-w2-d7', day: 7, title: 'Conversation: a busy morning', outcome: 'Handle requests from Mrs Bisi and questions from Tunde', minutes: 14, kind: 'conversation',
      newItemIds: [],
      sentenceIds: ['en-s-may-i-ask-a-question', 'en-s-when-does-class-start', 'en-s-speak-more-slowly-sir'],
      dialogueIds: ['en-d-bisi-busy-morning', 'en-d-tunde-seminar'],
    },
  ],
}
