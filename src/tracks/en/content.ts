// English for everyday Nigeria and work — Weeks 1–4 content (Weeks 2–4 in w2.ts–w4.ts).
// Sources:
// - https://learnenglish.britishcouncil.org/free-resources/listening/a1/meeting-new-team-member (British Council LearnEnglish, read 2026-11-25:
//   transcript uses "What's your name?", "it's nice to meet you", "It's nice to meet you too.")
// Items are standard English; usage notes reflect common Nigerian workplace practice and were written for this course.
// Items marked 'source-checked' were seen with that exact wording in the source above; everything else is 'draft' until a reviewer reads it.
import type { TrackContent } from '../types.js'
import * as w2 from './w2.js'
import * as w3 from './w3.js'
import * as w4 from './w4.js'

const content: TrackContent = {
  language: 'en',
  trackId: 'english',
  name: 'English',
  nativeName: 'English',
  locale: 'en-NG',
  spokenIn: 'Nigeria’s official language, and the language of work across the world',
  speakers: '1.5 billion',
  pitch: 'Sound clear and confident in English at work, at school and on the phone, from the first “Good morning” to the last “Take care”.',
  characterIds: ['pip', 'tunde', 'bisi'],
  letters: [],
  toneMarks: [],
  tonal: false,
  review: 'draft',
  items: [
    // Day 1 — greetings through the day, formal and casual
    { id: 'en-good-morning', text: 'Good morning.', gloss: 'hello until about noon', pos: 'phrase', note: 'Use it with anyone before midday. Add “sir” or “madam” for someone senior.', review: 'draft' },
    { id: 'en-good-afternoon', text: 'Good afternoon.', gloss: 'hello from noon until about 5 pm', pos: 'phrase', register: 'respectful', review: 'draft' },
    { id: 'en-good-evening', text: 'Good evening.', gloss: 'hello when you arrive in the evening', pos: 'phrase', sayItLike: 'good EEV-ning', note: '“Evening” has two beats: EEV-ning.', register: 'respectful', review: 'draft' },
    { id: 'en-good-night', text: 'Good night.', gloss: 'goodbye late at night or before bed', pos: 'phrase', note: 'Only for leaving or going to bed. When you arrive at night, say “Good evening”.', review: 'draft' },
    { id: 'en-hi', text: 'Hi.', gloss: 'a casual hello for friends and classmates', pos: 'phrase', register: 'casual', review: 'draft' },
    { id: 'en-how-do-you-do', text: 'How do you do?', gloss: 'a formal hello on first meeting', pos: 'phrase', note: 'It is not a real question. The reply is “How do you do?” or “Pleased to meet you.”', register: 'respectful', review: 'draft' },
    { id: 'en-sir', text: 'sir', gloss: 'polite word for a man you respect', pos: 'noun', register: 'respectful', review: 'draft' },
    { id: 'en-madam', text: 'madam', gloss: 'polite word for a woman you respect', pos: 'noun', note: 'In Nigeria you will often hear “ma”. In emails and abroad, “madam” or her name (Mrs Bisi) is safer.', register: 'respectful', review: 'draft' },

    // Day 2 — how are you
    { id: 'en-how-are-you', text: 'How are you?', gloss: 'asks how someone is', pos: 'question', review: 'draft' },
    { id: 'en-im-fine-thank-you', text: 'I’m fine, thank you.', gloss: 'the standard reply that you are well', pos: 'phrase', accept: ["I'm fine, thank you."], review: 'draft' },
    { id: 'en-and-you', text: 'And you?', gloss: 'turns the same question back', pos: 'question', review: 'draft' },
    { id: 'en-im-very-well', text: 'I’m very well, thank you.', gloss: 'a more formal way to say you are well', pos: 'phrase', accept: ["I'm very well, thank you."], register: 'respectful', review: 'draft' },
    { id: 'en-not-bad', text: 'Not bad.', gloss: 'casual: things are okay', pos: 'phrase', register: 'casual', review: 'draft' },
    { id: 'en-hows-it-going', text: 'How’s it going?', gloss: 'a casual “how are you?” for friends', pos: 'question', accept: ["How's it going?"], register: 'casual', review: 'draft' },
    { id: 'en-good-to-see-you', text: 'Good to see you.', gloss: 'a warm hello to someone you know', pos: 'phrase', review: 'draft' },

    // Day 3 — please, thank you, sorry
    { id: 'en-please', text: 'please', gloss: 'makes a request polite', pos: 'particle', note: 'Put it at the end of a request: “Could you help me, please?”', review: 'draft' },
    { id: 'en-thank-you', text: 'Thank you.', gloss: 'the standard way to thank someone', pos: 'phrase', sayItLike: 'THANK yoo', note: 'Start “th” with your tongue lightly between your teeth, so it does not sound like “tank”.', review: 'draft' },
    { id: 'en-thanks-a-lot', text: 'Thanks a lot.', gloss: 'warm, casual thanks', pos: 'phrase', register: 'casual', review: 'draft' },
    { id: 'en-youre-welcome', text: 'You’re welcome.', gloss: 'the reply when someone thanks you', pos: 'phrase', accept: ["You're welcome."], review: 'draft' },
    { id: 'en-sorry', text: 'Sorry.', gloss: 'apologises for something you did', pos: 'phrase', note: 'In Nigeria “sorry” also shows sympathy when someone is hurt. In formal writing, use it for your own mistakes.', review: 'draft' },
    { id: 'en-excuse-me', text: 'Excuse me.', gloss: 'gets attention or asks to pass', pos: 'phrase', note: 'Say it before you interrupt or ask a stranger something, not after.', review: 'draft' },
    { id: 'en-pardon', text: 'Pardon?', gloss: 'asks someone politely to say it again', pos: 'question', note: 'Kinder than “What?” or “Come again?” in a formal setting.', register: 'respectful', review: 'draft' },
    { id: 'en-could-you-help-me', text: 'Could you help me, please?', gloss: 'a polite request for help', pos: 'question', review: 'draft' },

    // Day 4 — names and introductions
    { id: 'en-my-name-is', text: 'My name is …', gloss: 'gives your full name', pos: 'phrase', note: 'At work, say your first name and surname: “My name is Ngozi Okon.”', review: 'draft' },
    { id: 'en-whats-your-name', text: 'What’s your name?', gloss: 'asks someone’s name', pos: 'question', accept: ["What's your name?"], review: 'source-checked' },
    { id: 'en-may-i-have-your-name', text: 'May I have your name, please?', gloss: 'asks a name politely, often on the phone', pos: 'question', register: 'respectful', review: 'draft' },
    { id: 'en-nice-to-meet-you', text: 'Nice to meet you.', gloss: 'said the first time you meet someone', pos: 'phrase', review: 'source-checked' },
    { id: 'en-nice-to-meet-you-too', text: 'Nice to meet you too.', gloss: 'the reply to “nice to meet you”', pos: 'phrase', review: 'source-checked' },
    { id: 'en-pleased-to-meet-you', text: 'Pleased to meet you.', gloss: 'a more formal “nice to meet you”', pos: 'phrase', register: 'respectful', review: 'draft' },
    { id: 'en-this-is', text: 'This is …', gloss: 'introduces another person', pos: 'phrase', note: 'Introduce the junior person to the senior one: “Mrs Bisi, this is Tunde.”', review: 'draft' },
    { id: 'en-colleague', text: 'colleague', gloss: 'someone you work with', pos: 'noun', sayItLike: 'KOL-eeg', note: 'Two beats, stress on the first: KOL-eeg, not “co-league”.', review: 'draft' },

    // Day 5 — yes, no, goodbye
    { id: 'en-yes-please', text: 'Yes, please.', gloss: 'accepts an offer', pos: 'phrase', review: 'draft' },
    { id: 'en-no-thank-you', text: 'No, thank you.', gloss: 'turns down an offer politely', pos: 'phrase', review: 'draft' },
    { id: 'en-sure', text: 'Sure.', gloss: 'a friendly yes to a request', pos: 'phrase', sayItLike: 'shor', register: 'casual', review: 'draft' },
    { id: 'en-im-afraid-not', text: 'I’m afraid not.', gloss: 'a soft, polite no', pos: 'phrase', accept: ["I'm afraid not."], note: 'It does not mean you are scared. It softens “no”.', register: 'respectful', review: 'draft' },
    { id: 'en-goodbye', text: 'Goodbye.', gloss: 'a full goodbye for anyone', pos: 'phrase', review: 'draft' },
    { id: 'en-see-you-tomorrow', text: 'See you tomorrow.', gloss: 'goodbye when you meet again the next day', pos: 'phrase', review: 'draft' },
    { id: 'en-have-a-nice-day', text: 'Have a nice day.', gloss: 'a friendly wish as you leave', pos: 'phrase', review: 'draft' },
    { id: 'en-take-care', text: 'Take care.', gloss: 'a warm goodbye to friends', pos: 'phrase', register: 'casual', review: 'draft' },
    ...w2.items,
    ...w3.items,
    ...w4.items,
  ],
  sentences: [
    // Day 1
    { id: 'en-s-good-morning-sir', tokens: ['Good', 'morning,', 'sir.'], gloss: 'A respectful morning hello to a man.', glossTokens: ['A', 'respectful', 'morning', 'hello', 'to', 'a', 'man.'], itemIds: ['en-good-morning', 'en-sir'], review: 'draft' },
    { id: 'en-s-good-evening-madam', tokens: ['Good', 'evening,', 'madam.'], gloss: 'A respectful evening hello to a woman.', glossTokens: ['A', 'respectful', 'evening', 'hello', 'to', 'a', 'woman.'], itemIds: ['en-good-evening', 'en-madam'], review: 'draft' },
    { id: 'en-s-hi-tunde', tokens: ['Hi,', 'Tunde.'], gloss: 'A casual hello to Tunde.', glossTokens: ['A', 'casual', 'hello', 'to', 'Tunde.'], itemIds: ['en-hi'], review: 'draft' },
    { id: 'en-s-good-night-sir', tokens: ['Good', 'night,', 'sir.'], gloss: 'A respectful goodbye to a man at night.', glossTokens: ['A', 'respectful', 'goodbye', 'to', 'a', 'man', 'at', 'night.'], itemIds: ['en-good-night', 'en-sir'], review: 'draft' },
    // Day 2
    { id: 'en-s-good-afternoon-how-are-you', tokens: ['Good', 'afternoon,', 'sir.', 'How', 'are', 'you?'], gloss: 'A respectful afternoon hello that asks how he is.', glossTokens: ["A", "respectful", "afternoon", "hello", "that", "asks", "how", "he", "is."], itemIds: ['en-good-afternoon', 'en-sir', 'en-how-are-you'], review: 'draft' },
    { id: 'en-s-fine-and-you', tokens: ['I’m', 'fine,', 'thank', 'you.', 'And', 'you?'], gloss: 'I am well. How about you?', glossTokens: ['I', 'am', 'well.', 'How', 'about', 'you?'], itemIds: ['en-im-fine-thank-you', 'en-and-you'], review: 'draft' },
    { id: 'en-s-hi-hows-it-going', tokens: ['Hi.', 'How’s', 'it', 'going?'], gloss: 'Hello, how are things?', glossTokens: ['Hello,', 'how', 'are', 'things?'], itemIds: ['en-hi', 'en-hows-it-going'], review: 'draft' },
    { id: 'en-s-good-to-see-you', tokens: ['Good', 'to', 'see', 'you.', 'How', 'are', 'you?'], gloss: 'I am glad we meet again. How are you?', glossTokens: ["I", "am", "glad", "we", "meet", "again.", "How", "are", "you?"], itemIds: ['en-good-to-see-you', 'en-how-are-you'], review: 'draft' },
    // Day 3
    { id: 'en-s-excuse-me-help', tokens: ['Excuse', 'me,', 'sir.', 'Could', 'you', 'help', 'me,', 'please?'], gloss: 'Getting a man’s attention to ask for help politely.', glossTokens: ["Getting", "a", "man’s", "attention", "to", "ask", "for", "help", "politely."], itemIds: ['en-excuse-me', 'en-sir', 'en-could-you-help-me', 'en-please'], review: 'draft' },
    { id: 'en-s-thank-you-madam', tokens: ['Thank', 'you,', 'madam.'], gloss: 'Polite thanks to a woman.', glossTokens: ['Polite', 'thanks', 'to', 'a', 'woman.'], itemIds: ['en-thank-you', 'en-madam'], review: 'draft' },
    { id: 'en-s-thanks-a-lot-tunde', tokens: ['Thanks', 'a', 'lot,', 'Tunde.'], gloss: 'Warm, casual thanks to Tunde.', glossTokens: ['Warm,', 'casual', 'thanks', 'to', 'Tunde.'], itemIds: ['en-thanks-a-lot'], review: 'draft' },
    { id: 'en-s-sorry-pardon', tokens: ['Sorry,', 'pardon?'], gloss: 'Sorry, could you say that again?', glossTokens: ['Sorry,', 'could', 'you', 'say', 'that', 'again?'], itemIds: ['en-sorry', 'en-pardon'], review: 'draft' },
    // Day 4
    { id: 'en-s-my-name-is-ngozi', tokens: ['Good', 'morning.', 'My', 'name', 'is', 'Ngozi', 'Okon.'], gloss: 'Hello this morning. I am called Ngozi Okon.', glossTokens: ['Hello', 'this', 'morning.', 'I', 'am', 'called', 'Ngozi', 'Okon.'], itemIds: ['en-good-morning', 'en-my-name-is'], review: 'draft' },
    { id: 'en-s-hi-whats-your-name', tokens: ['Hi.', 'What’s', 'your', 'name?'], gloss: 'Hello. What are you called?', glossTokens: ['Hello.', 'What', 'are', 'you', 'called?'], itemIds: ['en-hi', 'en-whats-your-name'], review: 'draft' },
    { id: 'en-s-nice-to-meet-you-tunde', tokens: ['Nice', 'to', 'meet', 'you,', 'Tunde.'], gloss: 'I am happy to meet you for the first time, Tunde.', glossTokens: ['I', 'am', 'happy', 'to', 'meet', 'you', 'for', 'the', 'first', 'time,', 'Tunde.'], itemIds: ['en-nice-to-meet-you'], review: 'draft' },
    { id: 'en-s-this-is-my-colleague', tokens: ['Mrs', 'Bisi,', 'this', 'is', 'my', 'colleague,', 'Tunde.'], gloss: 'Mrs Bisi, let me introduce Tunde, who works with me.', glossTokens: ["Mrs", "Bisi,", "let", "me", "introduce", "Tunde,", "who", "works", "with", "me."], itemIds: ['en-this-is', 'en-colleague'], review: 'draft' },
    { id: 'en-s-pleased-to-meet-you-madam', tokens: ['Pleased', 'to', 'meet', 'you,', 'madam.'], gloss: 'A formal “nice to meet you” to a woman.', glossTokens: ["A", "formal", "“nice", "to", "meet", "you”", "to", "a", "woman."], itemIds: ['en-pleased-to-meet-you', 'en-madam'], review: 'draft' },
    // Day 5
    { id: 'en-s-no-thank-you-im-fine', tokens: ['No,', 'thank', 'you.', 'I’m', 'fine.'], gloss: 'No, I don’t need it. I’m okay.', glossTokens: ['No,', 'I', 'don’t', 'need', 'it.', 'I’m', 'okay.'], itemIds: ['en-no-thank-you', 'en-im-fine-thank-you'], review: 'draft' },
    { id: 'en-s-goodbye-nice-day', tokens: ['Goodbye,', 'sir.', 'Have', 'a', 'nice', 'day.'], gloss: 'A polite goodbye that wishes him a good day.', glossTokens: ["A", "polite", "goodbye", "that", "wishes", "him", "a", "good", "day."], itemIds: ['en-goodbye', 'en-sir', 'en-have-a-nice-day'], review: 'draft' },
    { id: 'en-s-see-you-tomorrow-bisi', tokens: ['See', 'you', 'tomorrow,', 'Mrs', 'Bisi.'], gloss: 'Goodbye until tomorrow, Mrs Bisi.', glossTokens: ['Goodbye', 'until', 'tomorrow,', 'Mrs', 'Bisi.'], itemIds: ['en-see-you-tomorrow'], review: 'draft' },
    { id: 'en-s-yes-please-thank-you', tokens: ['Yes,', 'please.', 'Thank', 'you.'], gloss: 'I would like that. Thanks.', glossTokens: ['I', 'would', 'like', 'that.', 'Thanks.'], itemIds: ['en-yes-please', 'en-thank-you'], review: 'draft' },

    // Dialogue lines
    { id: 'en-s-dl-bisi-tea', tokens: ['Would', 'you', 'like', 'some', 'tea?'], gloss: 'Do you want tea?', glossTokens: ['Do', 'you', 'want', 'tea?'], itemIds: [], review: 'draft' },
    { id: 'en-s-dl-bisi-okay-see-you', tokens: ['Okay.', 'See', 'you', 'tomorrow.'], gloss: 'Fine. Goodbye until tomorrow.', glossTokens: ['Fine.', 'Goodbye', 'until', 'tomorrow.'], itemIds: ['en-see-you-tomorrow'], review: 'draft' },
    { id: 'en-s-dl-goodbye-madam-nice-day', tokens: ['Goodbye,', 'madam.', 'Have', 'a', 'nice', 'day.'], gloss: 'A polite goodbye that wishes her a good day.', glossTokens: ["A", "polite", "goodbye", "that", "wishes", "her", "a", "good", "day."], itemIds: ['en-goodbye', 'en-madam', 'en-have-a-nice-day'], review: 'draft' },
    { id: 'en-s-dl-bisi-im-mrs-bisi', tokens: ['Good', 'morning.', 'I’m', 'Mrs', 'Bisi,', 'the', 'office', 'manager.'], gloss: 'Hello. I am Mrs Bisi, and I run the office.', glossTokens: ['Hello.', 'I', 'am', 'Mrs', 'Bisi,', 'and', 'I', 'run', 'the', 'office.'], itemIds: ['en-good-morning'], review: 'draft' },
    { id: 'en-s-dl-good-morning-madam-pleased', tokens: ['Good', 'morning,', 'madam.', 'Pleased', 'to', 'meet', 'you.'], gloss: 'A respectful hello to a woman you are meeting for the first time.', glossTokens: ["A", "respectful", "hello", "to", "a", "woman", "you", "are", "meeting", "for", "the", "first", "time."], itemIds: ['en-good-morning', 'en-madam', 'en-pleased-to-meet-you'], review: 'draft' },
    { id: 'en-s-dl-good-night-madam', tokens: ['Good', 'night,', 'madam.'], gloss: 'A respectful goodbye to a woman at night.', glossTokens: ['A', 'respectful', 'goodbye', 'to', 'a', 'woman', 'at', 'night.'], itemIds: ['en-good-night', 'en-madam'], review: 'draft' },
    { id: 'en-s-dl-bisi-whats-your-name', tokens: ['Pleased', 'to', 'meet', 'you', 'too.', 'What’s', 'your', 'name?'], gloss: 'Happy to meet you too. What are you called?', glossTokens: ['Happy', 'to', 'meet', 'you', 'too.', 'What', 'are', 'you', 'called?'], itemIds: ['en-pleased-to-meet-you', 'en-whats-your-name'], review: 'draft' },
    { id: 'en-s-dl-my-name-is-ngozi', tokens: ['My', 'name', 'is', 'Ngozi', 'Okon.'], gloss: 'I am called Ngozi Okon.', glossTokens: ['I', 'am', 'called', 'Ngozi', 'Okon.'], itemIds: ['en-my-name-is'], review: 'draft' },
    { id: 'en-s-dl-bisi-welcome-how-are-you', tokens: ['Welcome', 'to', 'the', 'team.', 'How', 'are', 'you', 'today?'], gloss: 'We are glad you have joined us. How are you today?', glossTokens: ["We", "are", "glad", "you", "have", "joined", "us.", "How", "are", "you", "today?"], itemIds: ['en-how-are-you'], review: 'draft' },
    { id: 'en-s-dl-very-well-and-you', tokens: ['I’m', 'very', 'well,', 'thank', 'you.', 'And', 'you?'], gloss: 'I am well, thanks. How about you?', glossTokens: ['I', 'am', 'well,', 'thanks.', 'How', 'about', 'you?'], itemIds: ['en-im-very-well', 'en-and-you'], review: 'draft' },
    { id: 'en-s-dl-bisi-fine-meet-colleague', tokens: ['I’m', 'fine,', 'thank', 'you.', 'This', 'is', 'your', 'colleague,', 'Tunde.'], gloss: 'I am well, thanks. Meet Tunde, who will work with you.', glossTokens: ["I", "am", "well,", "thanks.", "Meet", "Tunde,", "who", "will", "work", "with", "you."], itemIds: ['en-im-fine-thank-you', 'en-this-is', 'en-colleague'], review: 'draft' },
    { id: 'en-s-dl-hi-tunde-nice-to-meet-you', tokens: ['Hi,', 'Tunde.', 'Nice', 'to', 'meet', 'you.'], gloss: 'Hello Tunde, happy to meet you.', glossTokens: ['Hello', 'Tunde,', 'happy', 'to', 'meet', 'you.'], itemIds: ['en-hi', 'en-nice-to-meet-you'], review: 'draft' },
    { id: 'en-s-dl-not-bad-and-you', tokens: ['Not', 'bad,', 'thanks.', 'And', 'you?'], gloss: 'I am okay, thanks. How about you?', glossTokens: ['I', 'am', 'okay,', 'thanks.', 'How', 'about', 'you?'], itemIds: ['en-not-bad', 'en-and-you'], review: 'draft' },
    { id: 'en-s-dl-tunde-im-tunde', tokens: ['I’m', 'fine.', 'I’m', 'Tunde.', 'What’s', 'your', 'name?'], gloss: 'I am well. I am Tunde. What are you called?', glossTokens: ['I', 'am', 'well.', 'I', 'am', 'Tunde.', 'What', 'are', 'you', 'called?'], itemIds: ['en-whats-your-name'], review: 'draft' },
    { id: 'en-s-dl-im-ngozi-nice', tokens: ['I’m', 'Ngozi.', 'Nice', 'to', 'meet', 'you.'], gloss: 'I am Ngozi. Happy to meet you.', glossTokens: ['I', 'am', 'Ngozi.', 'Happy', 'to', 'meet', 'you.'], itemIds: ['en-nice-to-meet-you'], review: 'draft' },
    { id: 'en-s-dl-tunde-water', tokens: ['Nice', 'to', 'meet', 'you', 'too.', 'Would', 'you', 'like', 'some', 'water?'], gloss: 'Happy to meet you too. Do you want water?', glossTokens: ['Happy', 'to', 'meet', 'you', 'too.', 'Do', 'you', 'want', 'water?'], itemIds: ['en-nice-to-meet-you-too'], review: 'draft' },
    { id: 'en-s-dl-tunde-okay-bye', tokens: ['Okay.', 'I', 'have', 'a', 'class', 'now.', 'See', 'you', 'tomorrow.'], gloss: 'Fine. I have to go to class. Goodbye until tomorrow.', glossTokens: ["Fine.", "I", "have", "to", "go", "to", "class.", "Goodbye", "until", "tomorrow."], itemIds: ['en-see-you-tomorrow'], review: 'draft' },
    { id: 'en-s-dl-bye-take-care', tokens: ['See', 'you', 'tomorrow.', 'Take', 'care.'], gloss: 'Goodbye until tomorrow. Look after yourself.', glossTokens: ['Goodbye', 'until', 'tomorrow.', 'Look', 'after', 'yourself.'], itemIds: ['en-see-you-tomorrow', 'en-take-care'], review: 'draft' },
    ...w2.sentences,
    ...w3.sentences,
    ...w4.sentences,
  ],
  dialogues: [
    {
      id: 'en-d-bisi-end-of-day',
      scene: 'It is the end of the day at the Abuja office, and Mrs Bisi is making tea.',
      lines: [
        { speaker: 'bisi', textId: 'en-s-dl-bisi-tea' },
        { speaker: 'learner', textId: 'en-s-no-thank-you-im-fine', distractorIds: ['en-s-good-evening-madam', 'en-s-sorry-pardon'] },
        { speaker: 'bisi', textId: 'en-s-dl-bisi-okay-see-you' },
        { speaker: 'learner', textId: 'en-s-dl-goodbye-madam-nice-day', distractorIds: ['en-s-hi-hows-it-going', 'en-s-dl-my-name-is-ngozi'] },
      ],
      review: 'draft',
    },
    {
      id: 'en-d-bisi-first-day',
      scene: 'It is your first morning at the Abuja office, and Mrs Bisi, the office manager, comes to meet you.',
      lines: [
        { speaker: 'bisi', textId: 'en-s-dl-bisi-im-mrs-bisi' },
        { speaker: 'learner', textId: 'en-s-dl-good-morning-madam-pleased', distractorIds: ['en-s-dl-good-night-madam', 'en-s-hi-hows-it-going'] },
        { speaker: 'bisi', textId: 'en-s-dl-bisi-whats-your-name' },
        { speaker: 'learner', textId: 'en-s-dl-my-name-is-ngozi', distractorIds: ['en-s-this-is-my-colleague', 'en-s-see-you-tomorrow-bisi'] },
        { speaker: 'bisi', textId: 'en-s-dl-bisi-welcome-how-are-you' },
        { speaker: 'learner', textId: 'en-s-dl-very-well-and-you', distractorIds: ['en-youre-welcome', 'en-goodbye'] },
        { speaker: 'bisi', textId: 'en-s-dl-bisi-fine-meet-colleague' },
        { speaker: 'learner', textId: 'en-s-dl-hi-tunde-nice-to-meet-you', distractorIds: ['en-s-good-night-sir', 'en-im-afraid-not'] },
      ],
      review: 'draft',
    },
    {
      id: 'en-d-tunde-campus',
      scene: 'Tunde, a student, sits next to you before a lecture at the university.',
      lines: [
        { speaker: 'tunde', textId: 'en-s-hi-hows-it-going' },
        { speaker: 'learner', textId: 'en-s-dl-not-bad-and-you', distractorIds: ['en-how-do-you-do', 'en-s-good-night-sir'] },
        { speaker: 'tunde', textId: 'en-s-dl-tunde-im-tunde' },
        { speaker: 'learner', textId: 'en-s-dl-im-ngozi-nice', distractorIds: ['en-youre-welcome', 'en-im-afraid-not'] },
        { speaker: 'tunde', textId: 'en-s-dl-tunde-water' },
        { speaker: 'learner', textId: 'en-s-yes-please-thank-you', distractorIds: ['en-excuse-me', 'en-s-dl-good-night-madam'] },
        { speaker: 'tunde', textId: 'en-s-dl-tunde-okay-bye' },
        { speaker: 'learner', textId: 'en-s-dl-bye-take-care', distractorIds: ['en-how-do-you-do', 'en-s-good-morning-sir'] },
      ],
      review: 'draft',
    },
    ...w2.dialogues,
    ...w3.dialogues,
    ...w4.dialogues,
  ],
  weeks: [
    {
      number: 1,
      title: 'Greetings and introductions',
      outcome: 'By the end of this week you can greet anyone at the right level of formality, introduce yourself at work, and ask, thank and say goodbye politely.',
      canSay: [
        { text: 'Good morning, sir.', gloss: 'a respectful morning hello to a man' },
        { text: 'How do you do?', gloss: 'a formal hello on first meeting' },
        { text: 'I’m fine, thank you. And you?', gloss: 'I am well. How about you?' },
        { text: 'Excuse me. Could you help me, please?', gloss: 'a polite way to ask for help' },
        { text: 'My name is Ngozi Okon.', gloss: 'giving your full name' },
        { text: 'This is my colleague, Tunde.', gloss: 'introducing someone you work with' },
        { text: 'Nice to meet you too.', gloss: 'the reply to “nice to meet you”' },
        { text: 'No, thank you.', gloss: 'turning down an offer politely' },
        { text: 'See you tomorrow. Take care.', gloss: 'a warm goodbye until tomorrow' },
      ],
      status: 'ready',
      days: [
        {
          id: 'english-w1-d1', day: 1, title: 'Good morning to good night', outcome: 'Greet anyone at the right time of day, formally or casually', minutes: 8, kind: 'learn',
          newItemIds: ['en-good-morning', 'en-good-afternoon', 'en-good-evening', 'en-good-night', 'en-hi', 'en-how-do-you-do', 'en-sir', 'en-madam'],
          sentenceIds: ['en-s-good-morning-sir', 'en-s-good-evening-madam', 'en-s-hi-tunde', 'en-s-good-night-sir'],
          dialogueIds: [],
        },
        {
          id: 'english-w1-d2', day: 2, title: 'How are you?', outcome: 'Ask how someone is and answer naturally, at work or with friends', minutes: 8, kind: 'learn',
          newItemIds: ['en-how-are-you', 'en-im-fine-thank-you', 'en-and-you', 'en-im-very-well', 'en-not-bad', 'en-hows-it-going', 'en-good-to-see-you'],
          sentenceIds: ['en-s-good-afternoon-how-are-you', 'en-s-fine-and-you', 'en-s-hi-hows-it-going', 'en-s-good-to-see-you'],
          dialogueIds: [],
        },
        {
          id: 'english-w1-d3', day: 3, title: 'Please, thank you, sorry', outcome: 'Ask for help politely, thank people and apologise', minutes: 9, kind: 'learn',
          newItemIds: ['en-please', 'en-thank-you', 'en-thanks-a-lot', 'en-youre-welcome', 'en-sorry', 'en-excuse-me', 'en-pardon', 'en-could-you-help-me'],
          sentenceIds: ['en-s-excuse-me-help', 'en-s-thank-you-madam', 'en-s-thanks-a-lot-tunde', 'en-s-sorry-pardon'],
          dialogueIds: [],
        },
        {
          id: 'english-w1-d4', day: 4, title: 'Introducing yourself at work', outcome: 'Introduce yourself and a colleague, and ask someone’s name politely', minutes: 9, kind: 'learn',
          newItemIds: ['en-my-name-is', 'en-whats-your-name', 'en-may-i-have-your-name', 'en-nice-to-meet-you', 'en-nice-to-meet-you-too', 'en-pleased-to-meet-you', 'en-this-is', 'en-colleague'],
          sentenceIds: ['en-s-my-name-is-ngozi', 'en-s-hi-whats-your-name', 'en-s-nice-to-meet-you-tunde', 'en-s-this-is-my-colleague', 'en-s-pleased-to-meet-you-madam'],
          dialogueIds: [],
        },
        {
          id: 'english-w1-d5', day: 5, title: 'Yes, no and goodbye', outcome: 'Accept or decline politely and say goodbye the right way', minutes: 10, kind: 'learn',
          newItemIds: ['en-yes-please', 'en-no-thank-you', 'en-sure', 'en-im-afraid-not', 'en-goodbye', 'en-see-you-tomorrow', 'en-have-a-nice-day', 'en-take-care'],
          sentenceIds: ['en-s-no-thank-you-im-fine', 'en-s-goodbye-nice-day', 'en-s-see-you-tomorrow-bisi', 'en-s-yes-please-thank-you'],
          dialogueIds: ['en-d-bisi-end-of-day'],
        },
        {
          id: 'english-w1-d6', day: 6, title: 'Review: say it clearly', outcome: 'Spell and say the week’s phrases clearly, including evening, thank you and colleague', minutes: 9, kind: 'review',
          newItemIds: [],
          sentenceIds: ['en-s-good-evening-madam', 'en-s-fine-and-you', 'en-s-thank-you-madam', 'en-s-this-is-my-colleague', 'en-s-sorry-pardon', 'en-s-goodbye-nice-day', 'en-s-my-name-is-ngozi'],
          dialogueIds: [],
        },
        {
          id: 'english-w1-d7', day: 7, title: 'Conversation: first day at work', outcome: 'Hold a polite first conversation at work and a relaxed one on campus', minutes: 10, kind: 'conversation',
          newItemIds: [],
          sentenceIds: ['en-s-nice-to-meet-you-tunde', 'en-s-see-you-tomorrow-bisi'],
          dialogueIds: ['en-d-bisi-first-day', 'en-d-tunde-campus'],
        },
      ],
    },
    w2.week,
    w3.week,
    w4.week,
  ],
}

export default content
