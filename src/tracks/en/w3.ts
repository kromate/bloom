// English Week 3 — Phone calls and messages (Level 1, A2 into B1).
// Sources:
// - English Wiktionary, read through the MediaWiki API on 2026-11-26 (https://en.wiktionary.org/w/api.php, page and
//   "English lemmas" category check). Found as English entries with this exact spelling: missed call, voicemail, extension,
//   available, urgent, as soon as possible, at, dot, underscore, hyphen, capital letter, reply, forward, dear, attachment,
//   kind regards, best wishes. Those items are 'source-checked'.
// - Not found there as entries (so 'draft'): subject line, speak soon, just a moment, take a message, and the whole phone and
//   email formulae (this is … speaking, I’ll put you through, You’re breaking up, Please find attached …), written for this
//   course from SCOPE-en.md.
// Usage notes describe common Nigerian usage and the formal or international alternative; they need a Nigerian teacher of English.
// All sentences and dialogues are 'draft'.
import type { Dialogue, LangItem, LangSentence, TrackWeek } from '../types.js'

/** Sentence helper: tokens and gloss tiles are split on single spaces, so they always join back exactly. */
const s = (id: string, text: string, gloss: string, itemIds: string[]): LangSentence => ({
  id, tokens: text.split(' '), gloss, glossTokens: gloss.split(' '), itemIds, review: 'draft',
})

export const items: LangItem[] = [
  // Day 1 — answering the phone
  { id: 'en-this-is-speaking', text: 'Good afternoon, this is … speaking.', gloss: 'answers a work phone with a greeting and your name', pos: 'phrase', note: 'On the phone, say “This is Ngozi”, not “I am Ngozi”. Change the greeting to the time of day.', review: 'draft' },
  { id: 'en-whos-calling', text: 'Who’s calling, please?', gloss: 'politely asks the caller’s name', pos: 'question', accept: ["Who's calling, please?"], review: 'draft' },
  { id: 'en-just-a-moment', text: 'Just a moment, please.', gloss: 'asks someone to wait briefly', pos: 'phrase', note: 'To step away for a minute, say “I’ll be right back”, not “I’m coming”.', review: 'draft' },
  { id: 'en-put-you-through', text: 'I’ll put you through.', gloss: 'says you will connect the caller to someone', pos: 'phrase', accept: ["I'll put you through."], review: 'draft' },
  { id: 'en-extension', text: 'extension', gloss: 'a short inside number for one office phone', pos: 'noun', review: 'source-checked' },
  { id: 'en-available', text: 'available', gloss: 'free to talk or meet now', pos: 'adjective', sayItLike: 'uh-VAY-luh-bl', review: 'source-checked' },
  { id: 'en-missed-call', text: 'missed call', gloss: 'a call that rang but was not answered', pos: 'noun', note: 'At home you will hear “Flash me.” In formal English, say “Give me a missed call.”', review: 'source-checked' },
  { id: 'en-voicemail', text: 'voicemail', gloss: 'a recorded message left on a phone', pos: 'noun', note: 'You “answer” a call; “pick my call” is heard at home. Say “Sorry I couldn’t answer your call.”', review: 'source-checked' },

  // Day 2 — asking for someone
  { id: 'en-may-i-speak-to', text: 'May I speak to …, please?', gloss: 'asks for a person on the phone', pos: 'question', register: 'respectful', review: 'draft' },
  { id: 'en-not-available', text: 'She’s not available at the moment.', gloss: 'says politely that she cannot come to the phone', pos: 'phrase', accept: ["She's not available at the moment."], review: 'draft' },
  { id: 'en-on-another-call', text: 'on another call', gloss: 'busy talking on a different line', pos: 'phrase', note: 'At home you will hear “I am on call.” Say “Sorry, I’m on another call.”', review: 'draft' },
  { id: 'en-take-a-message', text: 'Can I take a message?', gloss: 'offers to write down a message', pos: 'question', review: 'draft' },
  { id: 'en-leave-a-message', text: 'Would you like to leave a message?', gloss: 'a more formal offer to pass on a message', pos: 'question', register: 'respectful', review: 'draft' },
  { id: 'en-tell-her-i-called', text: 'Could you tell her I called?', gloss: 'asks someone to say that you phoned', pos: 'question', review: 'draft' },
  { id: 'en-urgent', text: 'urgent', gloss: 'needs attention straight away', pos: 'adjective', sayItLike: 'UR-jent', review: 'source-checked' },
  { id: 'en-asap', text: 'as soon as possible', gloss: 'at the first chance you get', pos: 'adverb', note: 'Written “ASAP” in quick notes. Spell it out in a formal email.', review: 'source-checked' },

  // Day 3 — taking a message and promising a call-back
  { id: 'en-read-that-back', text: 'Let me read that back to you.', gloss: 'offers to repeat details so the caller can check them', pos: 'phrase', review: 'draft' },
  { id: 'en-repeat-that', text: 'Could you repeat that?', gloss: 'asks for details such as a number to be said again', pos: 'question', review: 'draft' },
  { id: 'en-at-sign', text: 'at', gloss: 'the word you say for @ in an email address', pos: 'noun', note: 'Read an address in parts: “ngozi dot okon at abc dot com”.', review: 'source-checked' },
  { id: 'en-dot', text: 'dot', gloss: 'the word you say for the full stop in an address', pos: 'noun', review: 'source-checked' },
  { id: 'en-underscore', text: 'underscore', gloss: 'the word for _, a low line between words', pos: 'noun', sayItLike: 'UN-der-skor', review: 'source-checked' },
  { id: 'en-hyphen', text: 'hyphen', gloss: 'the word for -, a short line joining words', pos: 'noun', sayItLike: 'HY-fen', note: 'Many people also say “dash”. Check which one the caller means.', review: 'source-checked' },
  { id: 'en-capital-letter', text: 'capital letter', gloss: 'a big letter such as A rather than a', pos: 'noun', note: 'When you spell a name, say “capital O” for the first letter: capital O, k, o, n.', review: 'source-checked' },
  { id: 'en-call-you-back', text: 'I’ll call you back.', gloss: 'promises to return a call later', pos: 'phrase', accept: ["I'll call you back."], note: 'Use “I’ll” (I will) for a promise or offer you make as you speak. Not “I am calling you back”.', review: 'draft' },

  // Day 4 — bad lines, call-backs and texts
  { id: 'en-line-is-bad', text: 'The line is bad.', gloss: 'says the phone sound is poor', pos: 'phrase', review: 'draft' },
  { id: 'en-breaking-up', text: 'You’re breaking up.', gloss: 'says the caller’s voice keeps cutting out', pos: 'phrase', accept: ["You're breaking up."], review: 'draft' },
  { id: 'en-by-friday', text: 'by Friday', gloss: 'no later than Friday', pos: 'phrase', note: '“By Friday” means on or before Friday. “Until Friday” means all the time up to Friday.', review: 'draft' },
  { id: 'en-speak-soon', text: 'Speak soon.', gloss: 'a friendly goodbye at the end of a call or text', pos: 'phrase', register: 'casual', review: 'draft' },
  { id: 'en-reply', text: 'reply', gloss: 'answer a message or an email', pos: 'verb', sayItLike: 'ri-PLY', review: 'source-checked' },
  { id: 'en-forward', text: 'forward', gloss: 'send a message you received on to someone else', pos: 'verb', review: 'source-checked' },
  { id: 'en-hi-name', text: 'Hi …,', gloss: 'a friendly opening for a text or a colleague’s email', pos: 'phrase', register: 'casual', note: 'Fine for colleagues you know. For a first email or someone senior, use “Dear …,”.', review: 'draft' },
  { id: 'en-thanks-for-message', text: 'Thanks for your message.', gloss: 'a polite first line when you answer someone', pos: 'phrase', review: 'draft' },

  // Day 5 — short emails
  { id: 'en-dear', text: 'Dear …,', gloss: 'the formal opening of an email or letter', pos: 'phrase', register: 'respectful', note: 'Use the name: “Dear Mrs Bisi,”. Keep “Dear Sir or Madam,” for when you don’t know the name.', review: 'source-checked' },
  { id: 'en-im-writing-to', text: 'I’m writing to …', gloss: 'says why you are sending an email', pos: 'phrase', accept: ["I'm writing to …"], note: 'Go straight to the point: “I’m writing to ask about …”. No need for “I wish to humbly state”.', review: 'draft' },
  { id: 'en-please-find-attached', text: 'Please find attached …', gloss: 'a formal line that points to a file you added', pos: 'phrase', note: 'A friendlier version is “I’ve attached the schedule.” Check that the file is really attached.', review: 'draft' },
  { id: 'en-attachment', text: 'attachment', gloss: 'a file sent with an email', pos: 'noun', review: 'source-checked' },
  { id: 'en-subject-line', text: 'subject line', gloss: 'the short title of an email', pos: 'noun', note: 'Make it specific: “Meeting notes, Monday” is better than “Hello”.', review: 'draft' },
  { id: 'en-let-me-know-if', text: 'Let me know if …', gloss: 'invites the reader to tell you something', pos: 'phrase', review: 'draft' },
  { id: 'en-kind-regards', text: 'Kind regards,', gloss: 'the standard polite ending of a work email', pos: 'phrase', note: 'Put your name on the next line. “Kindly revert” is heard at home; write “Please reply” or “Let me know”.', review: 'source-checked' },
  { id: 'en-best-wishes', text: 'Best wishes,', gloss: 'a warm ending for a friendly email', pos: 'phrase', review: 'source-checked' },
]

export const sentences: LangSentence[] = [
  // Day 1
  s('en-s-this-is-ngozi-speaking', 'Good afternoon, this is Ngozi speaking.', 'Answering a work call with a greeting and your name.', ['en-good-afternoon', 'en-this-is-speaking']),
  s('en-s-whos-calling-sir', 'Thank you, sir. Who’s calling, please?', 'Thanking a man, then asking for his name.', ['en-thank-you', 'en-sir', 'en-whos-calling']),
  s('en-s-moment-put-through', 'Just a moment, please. I’ll put you through.', 'Please wait a little; I will connect you.', ['en-just-a-moment', 'en-put-you-through']),
  s('en-s-her-extension', 'Her extension is two-one-five.', 'Her inside office number is 215.', ['en-extension']),
  s('en-s-sorry-missed-call', 'Sorry, I saw a missed call from you.', 'Apologising because you did not answer when they rang.', ['en-sorry', 'en-missed-call']),
  // Day 2
  s('en-s-may-i-speak-bisi', 'Good morning. May I speak to Mrs Bisi, please?', 'Hello. Asking politely for Mrs Bisi on the phone.', ['en-good-morning', 'en-may-i-speak-to']),
  s('en-s-sorry-on-another-call', 'I’m sorry, but she’s on another call.', 'Sorry, she is talking on a different line.', ['en-im-sorry-but', 'en-on-another-call']),
  s('en-s-not-available-take-message', 'She’s not available at the moment. Can I take a message?', 'She can’t come to the phone now. Shall I write down a message?', ['en-not-available', 'en-take-a-message']),
  s('en-s-tell-her-i-called', 'Yes, please. Could you tell her I called?', 'Yes. Please let her know I phoned.', ['en-yes-please', 'en-tell-her-i-called']),
  s('en-s-urgent-asap', 'It’s urgent. Could she call me as soon as possible?', 'It can’t wait. Please ask her to phone me very soon.', ['en-urgent', 'en-asap']),
  // Day 3
  s('en-s-read-that-back', 'Let me read that back to you. Is that right?', 'I will repeat the details so you can check them.', ['en-read-that-back']),
  s('en-s-email-dot-at', 'My email is ngozi dot okon at abc dot com.', 'Saying the email address ngozi.okon@abc.com aloud.', ['en-dot', 'en-at-sign']),
  s('en-s-capital-o', 'That’s Okon with a capital O.', 'The name Okon starts with a big O.', ['en-capital-letter']),
  s('en-s-hyphen-or-underscore', 'Is that a hyphen or an underscore?', 'Checking whether it is a short dash or a low line.', ['en-hyphen', 'en-underscore']),
  s('en-s-call-back-ten-minutes', 'I’ll call you back in ten minutes.', 'I will phone you again in a short while.', ['en-call-you-back']),
  // Day 4
  s('en-s-line-bad-breaking-up', 'Sorry, the line is bad. You’re breaking up.', 'Apologising because the sound is poor and the voice keeps cutting out.', ['en-sorry', 'en-line-is-bad', 'en-breaking-up']),
  s('en-s-line-bad-call-back', 'The line is bad. I’ll call you back.', 'The sound is poor, so I will phone again.', ['en-line-is-bad', 'en-call-you-back']),
  s('en-s-reply-by-friday', 'Could you reply by Friday, please?', 'Please answer on or before Friday.', ['en-could-you-please', 'en-reply', 'en-by-friday', 'en-please']),
  s('en-s-forward-file-tunde', 'Could you forward the file to Tunde?', 'Please send the file you got on to Tunde.', ['en-could-you-please', 'en-forward', 'en-file']),
  s('en-s-hi-tunde-thanks-message', 'Hi Tunde, thanks for your message. Speak soon.', 'A friendly text: hello Tunde, thank you for writing, talk later.', ['en-hi-name', 'en-thanks-for-message', 'en-speak-soon']),
  // Day 5
  s('en-s-dear-bisi-thank-you', 'Dear Mrs Bisi, thank you for your email.', 'A formal email opening that thanks her for writing.', ['en-dear', 'en-thank-you']),
  s('en-s-writing-to-ask-meeting', 'I’m writing to ask about the meeting on Friday.', 'The reason for this email is a question about Friday’s meeting.', ['en-im-writing-to', 'en-meeting']),
  s('en-s-please-find-attached-schedule', 'Please find attached the schedule for next week.', 'The plan for next week is added to this email.', ['en-please-find-attached', 'en-schedule']),
  s('en-s-let-me-know-questions', 'Let me know if you have any questions.', 'Tell me if anything is not clear.', ['en-let-me-know-if']),
  s('en-s-kind-regards-ngozi', 'Kind regards, Ngozi', 'A polite work email ending, signed Ngozi.', ['en-kind-regards']),
  s('en-s-clear-subject-line', 'Please write a clear subject line.', 'Give the email a clear, short title.', ['en-please', 'en-subject-line']),
  // Day 6 — numbers, names and spelling aloud
  s('en-s-fifteen-or-fifty', 'Sorry, could you repeat that? Is it fifteen or fifty?', 'Asking again because 15 and 50 sound alike.', ['en-sorry', 'en-repeat-that']),
  s('en-s-thirteen-not-thirty', 'Her extension is thirteen, one-three, not thirty.', 'Making clear her inside number is 13, not 30.', ['en-extension']),
  s('en-s-spell-okon', 'Okon: capital O, k, o, n.', 'Spelling the name Okon letter by letter.', ['en-capital-letter']),

  // Dialogue lines
  s('en-s-dl-tunde-may-i-speak', 'Good afternoon. May I speak to Mrs Bisi, please?', 'Hello this afternoon. Asking politely for Mrs Bisi.', ['en-good-afternoon', 'en-may-i-speak-to']),
  s('en-s-dl-tunde-tell-her-urgent', 'Yes, please. Could you tell her Tunde called? It’s urgent.', 'Yes. Please let her know I phoned. It can’t wait.', ['en-yes-please', 'en-tell-her-i-called', 'en-urgent']),
  s('en-s-dl-of-course-your-number', 'Of course. What’s your number, please?', 'Sure. What is your phone number?', ['en-of-course', 'en-please']),
  s('en-s-dl-tunde-number', 'It’s oh-eight-oh-three, four-five-six, seven-eight-nine-oh.', 'His number is 0803 456 7890.', []),
  s('en-s-dl-thanks-read-back', 'Thank you. Let me read that back to you.', 'Thanks. I will repeat it so you can check.', ['en-thank-you', 'en-read-that-back']),
  s('en-s-dl-bisi-this-is-bisi', 'Good afternoon, this is Bisi speaking.', 'Mrs Bisi answers the phone with a greeting and her name.', ['en-good-afternoon', 'en-this-is-speaking']),
  s('en-s-dl-this-is-ngozi-madam', 'Good afternoon, madam. This is Ngozi.', 'A respectful phone greeting that gives your name.', ['en-good-afternoon', 'en-madam', 'en-this-is']),
  s('en-s-dl-bisi-line-bad-whos-calling', 'Sorry, the line is bad. Who’s calling, please?', 'Sorry, the sound is poor. Who is this?', ['en-sorry', 'en-line-is-bad', 'en-whos-calling']),
  s('en-s-dl-this-is-ngozi-okon', 'This is Ngozi Okon, from the office.', 'Giving your full name and where you work.', ['en-this-is']),
  s('en-s-dl-bisi-breaking-up', 'Ngozi? You’re breaking up.', 'Ngozi? Your voice keeps cutting out.', ['en-breaking-up']),
  s('en-s-dl-bisi-is-it-urgent', 'Okay. Is it urgent?', 'Fine. Does it need attention now?', ['en-urgent']),
  s('en-s-dl-yes-sign-asap', 'Yes. Could you sign the document as soon as possible?', 'Yes. Please put your name on the paper very soon.', ['en-could-you-please', 'en-sign', 'en-document', 'en-asap']),
  s('en-s-dl-bisi-call-back-ten', 'Of course. I’ll call you back in ten minutes.', 'Sure. I will phone you again shortly.', ['en-of-course', 'en-call-you-back']),
  s('en-s-dl-thank-you-speak-soon', 'Thank you, madam. Speak soon.', 'Polite thanks to a woman, then a friendly goodbye.', ['en-thank-you', 'en-madam', 'en-speak-soon']),
  s('en-s-dl-tunde-check-my-email', 'Hi. Could you check my email to Mrs Bisi, please?', 'Hello. Please read my email to Mrs Bisi before I send it.', ['en-hi', 'en-could-you-please', 'en-please']),
  s('en-s-dl-sure-subject-line', 'Sure. What’s the subject line?', 'Yes. What is the email’s title?', ['en-sure', 'en-subject-line']),
  s('en-s-dl-tunde-hi-or-dear', 'It’s about my internship form. Do I start with “Hi” or “Dear”?', 'It is about his internship form. He asks which opening to use.', ['en-hi-name', 'en-dear']),
  s('en-s-dl-dear-first-email', '“Dear Mrs Bisi” is better for a first email.', 'The formal opening suits a first email to her.', ['en-dear']),
  s('en-s-dl-tunde-how-add-form', 'Okay. How do I add the form?', 'Fine. In what way do I include the form?', ['en-how']),
  s('en-s-dl-attach-please-find', 'Add it as an attachment and write “Please find attached my form.”', 'Attach the file and write a line that points to it.', ['en-attachment', 'en-please-find-attached']),
  s('en-s-dl-tunde-how-end', 'Thanks a lot. How do I end it?', 'Many thanks. What should the last line be?', ['en-thanks-a-lot', 'en-how']),
  s('en-s-dl-end-kind-regards', 'End with “Kind regards,” and your name.', 'Close with the standard work sign-off and your name.', ['en-kind-regards']),
]

export const dialogues: Dialogue[] = [
  {
    id: 'en-d-tunde-message',
    scene: 'You answer the office phone. Tunde is calling from Lagos for Mrs Bisi.',
    lines: [
      { speaker: 'tunde', textId: 'en-s-dl-tunde-may-i-speak' },
      { speaker: 'learner', textId: 'en-s-not-available-take-message', distractorIds: ['en-s-dear-bisi-thank-you', 'en-s-hyphen-or-underscore'] },
      { speaker: 'tunde', textId: 'en-s-dl-tunde-tell-her-urgent' },
      { speaker: 'learner', textId: 'en-s-dl-of-course-your-number', distractorIds: ['en-s-line-bad-breaking-up', 'en-s-kind-regards-ngozi'] },
      { speaker: 'tunde', textId: 'en-s-dl-tunde-number' },
      { speaker: 'learner', textId: 'en-s-dl-thanks-read-back', distractorIds: ['en-s-moment-put-through', 'en-s-please-find-attached-schedule'] },
    ],
    review: 'draft',
  },
  {
    id: 'en-d-bisi-bad-line',
    scene: 'You call Mrs Bisi, who is out of the office, because a document needs her signature.',
    lines: [
      { speaker: 'bisi', textId: 'en-s-dl-bisi-this-is-bisi' },
      { speaker: 'learner', textId: 'en-s-dl-this-is-ngozi-madam', distractorIds: ['en-s-dl-im-ngozi-nice', 'en-s-whos-calling-sir'] },
      { speaker: 'bisi', textId: 'en-s-dl-bisi-line-bad-whos-calling' },
      { speaker: 'learner', textId: 'en-s-dl-this-is-ngozi-okon', distractorIds: ['en-s-may-i-speak-bisi', 'en-s-kind-regards-ngozi'] },
      { speaker: 'bisi', textId: 'en-s-dl-bisi-breaking-up' },
      { speaker: 'learner', textId: 'en-s-line-bad-call-back', distractorIds: ['en-s-hi-tunde-thanks-message', 'en-s-reply-by-friday'] },
      { speaker: 'bisi', textId: 'en-s-dl-bisi-is-it-urgent' },
      { speaker: 'learner', textId: 'en-s-dl-yes-sign-asap', distractorIds: ['en-s-dl-thanks-read-back', 'en-s-her-extension'] },
      { speaker: 'bisi', textId: 'en-s-dl-bisi-call-back-ten' },
      { speaker: 'learner', textId: 'en-s-dl-thank-you-speak-soon', distractorIds: ['en-s-dl-good-night-madam', 'en-s-hi-tunde'] },
    ],
    review: 'draft',
  },
  {
    id: 'en-d-tunde-first-email',
    scene: 'Tunde is starting an internship at the Abuja office and asks you to check his first email to Mrs Bisi.',
    lines: [
      { speaker: 'tunde', textId: 'en-s-dl-tunde-check-my-email' },
      { speaker: 'learner', textId: 'en-s-dl-sure-subject-line', distractorIds: ['en-s-line-bad-breaking-up', 'en-s-moment-put-through'] },
      { speaker: 'tunde', textId: 'en-s-dl-tunde-hi-or-dear' },
      { speaker: 'learner', textId: 'en-s-dl-dear-first-email', distractorIds: ['en-s-hi-tunde-thanks-message', 'en-s-kind-regards-ngozi'] },
      { speaker: 'tunde', textId: 'en-s-dl-tunde-how-add-form' },
      { speaker: 'learner', textId: 'en-s-dl-attach-please-find', distractorIds: ['en-s-forward-file-tunde', 'en-s-moment-put-through'] },
      { speaker: 'tunde', textId: 'en-s-dl-tunde-how-end' },
      { speaker: 'learner', textId: 'en-s-dl-end-kind-regards', distractorIds: ['en-s-line-bad-call-back', 'en-s-whos-calling-sir'] },
    ],
    review: 'draft',
  },
]

export const week: TrackWeek = {
  number: 3,
  title: 'Phone calls and messages',
  outcome: 'By the end of this week you can answer and make a work call, take a message and write a short, clear text or email.',
  canSay: [
    { text: 'Good afternoon, this is Ngozi speaking.', gloss: 'answering a work call' },
    { text: 'May I speak to Mrs Bisi, please?', gloss: 'asking for someone on the phone' },
    { text: 'Who’s calling, please?', gloss: 'asking the caller’s name' },
    { text: 'She’s not available at the moment. Can I take a message?', gloss: 'offering to pass on a message' },
    { text: 'Let me read that back to you.', gloss: 'checking the details you wrote down' },
    { text: 'Sorry, the line is bad. I’ll call you back.', gloss: 'handling a bad line' },
    { text: 'My email is ngozi dot okon at abc dot com.', gloss: 'saying an email address aloud' },
    { text: 'Please find attached the schedule.', gloss: 'pointing to a file in an email' },
    { text: 'Kind regards, Ngozi', gloss: 'ending a work email' },
  ],
  status: 'ready',
  days: [
    {
      id: 'english-w3-d1', day: 1, title: 'Answering the phone', outcome: 'Answer a work call with a greeting and your name, and connect the caller', minutes: 12, kind: 'learn',
      newItemIds: ['en-this-is-speaking', 'en-whos-calling', 'en-just-a-moment', 'en-put-you-through', 'en-extension', 'en-available', 'en-missed-call', 'en-voicemail'],
      sentenceIds: ['en-s-this-is-ngozi-speaking', 'en-s-whos-calling-sir', 'en-s-moment-put-through', 'en-s-her-extension', 'en-s-sorry-missed-call'],
      dialogueIds: [],
    },
    {
      id: 'english-w3-d2', day: 2, title: 'Asking for someone', outcome: 'Ask for a person, explain that someone is busy and offer to take a message', minutes: 12, kind: 'learn',
      newItemIds: ['en-may-i-speak-to', 'en-not-available', 'en-on-another-call', 'en-take-a-message', 'en-leave-a-message', 'en-tell-her-i-called', 'en-urgent', 'en-asap'],
      sentenceIds: ['en-s-may-i-speak-bisi', 'en-s-sorry-on-another-call', 'en-s-not-available-take-message', 'en-s-tell-her-i-called', 'en-s-urgent-asap'],
      dialogueIds: [],
    },
    {
      id: 'english-w3-d3', day: 3, title: 'Taking a message', outcome: 'Take down an email address, read it back and promise to call back', minutes: 13, kind: 'learn',
      newItemIds: ['en-read-that-back', 'en-repeat-that', 'en-at-sign', 'en-dot', 'en-underscore', 'en-hyphen', 'en-capital-letter', 'en-call-you-back'],
      sentenceIds: ['en-s-read-that-back', 'en-s-email-dot-at', 'en-s-capital-o', 'en-s-hyphen-or-underscore', 'en-s-call-back-ten-minutes'],
      dialogueIds: [],
    },
    {
      id: 'english-w3-d4', day: 4, title: 'Bad lines and quick texts', outcome: 'Deal with a bad line, set a reply date and send a short friendly text', minutes: 13, kind: 'learn',
      newItemIds: ['en-line-is-bad', 'en-breaking-up', 'en-by-friday', 'en-speak-soon', 'en-reply', 'en-forward', 'en-hi-name', 'en-thanks-for-message'],
      sentenceIds: ['en-s-line-bad-breaking-up', 'en-s-line-bad-call-back', 'en-s-reply-by-friday', 'en-s-forward-file-tunde', 'en-s-hi-tunde-thanks-message'],
      dialogueIds: [],
    },
    {
      id: 'english-w3-d5', day: 5, title: 'Short, clear emails', outcome: 'Write a polite three-line email with a clear subject, an attachment and the right ending', minutes: 14, kind: 'learn',
      newItemIds: ['en-dear', 'en-im-writing-to', 'en-please-find-attached', 'en-attachment', 'en-subject-line', 'en-let-me-know-if', 'en-kind-regards', 'en-best-wishes'],
      sentenceIds: ['en-s-dear-bisi-thank-you', 'en-s-writing-to-ask-meeting', 'en-s-please-find-attached-schedule', 'en-s-let-me-know-questions', 'en-s-kind-regards-ngozi', 'en-s-clear-subject-line'],
      dialogueIds: ['en-d-tunde-message'],
    },
    {
      id: 'english-w3-d6', day: 6, title: 'Review: numbers, names and spelling', outcome: 'Spell names aloud and say fifteen and fifty, thirteen and thirty so nobody mixes them up', minutes: 12, kind: 'review',
      newItemIds: [],
      sentenceIds: ['en-s-fifteen-or-fifty', 'en-s-thirteen-not-thirty', 'en-s-spell-okon', 'en-s-email-dot-at', 'en-s-capital-o', 'en-s-hyphen-or-underscore', 'en-s-her-extension', 'en-s-reply-by-friday'],
      dialogueIds: [],
    },
    {
      id: 'english-w3-d7', day: 7, title: 'Conversation: calling the office', outcome: 'Make and take a full work call, and help a colleague with an email', minutes: 15, kind: 'conversation',
      newItemIds: [],
      sentenceIds: ['en-s-this-is-ngozi-speaking', 'en-s-may-i-speak-bisi', 'en-s-let-me-know-questions'],
      dialogueIds: ['en-d-bisi-bad-line', 'en-d-tunde-first-email'],
    },
  ],
}
