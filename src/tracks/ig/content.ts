// Igbo track content: Week 1 in full here; Weeks 2–4 in w2.ts, w3.ts and w4.ts.
// Standard orthography with dotted vowels (ị ọ ụ) and ṅ; tones are not marked.
// Sources:
//   https://elias.unix.fas.harvard.edu/index.php/node/275 (Harvard ELIAS beginning Igbo: greetings and responses)
//   https://elias.unix.fas.harvard.edu/index.php/node/276 (ELIAS unit 3: greetings)
//   https://elias.unix.fas.harvard.edu/index.php/node/274 (ELIAS unit 4: introducing self and others)
//   https://elias.unix.fas.harvard.edu/languages/igbo/beginning/5/numbers
//   https://elias.unix.fas.harvard.edu/languages/igbo/beginning/8/igbo-family-system
//   https://elias.unix.fas.harvard.edu/languages/igbo/beginning/20/buying-and-selling
//   https://omniglot.com/language/phrases/igbo.php
//   https://okwuid.com/5-essential-greetings-in-igbo/
//   https://www.igbostudy.com/blog/learn-igbo-phrases
//   https://en.wikivoyage.org/wiki/Igbo_phrasebook (Nsogbu adịghị is written there with tone marks; checked with tones removed)
//   https://en.wiktionary.org/wiki/daalụ
//   https://en.wikipedia.org/wiki/Igbo_language (speaker numbers, citing Ethnologue)
// Review: every item starts as 'draft'; 'source-checked' only where the exact spelling was confirmed in a source above.

import type { TrackContent } from '../types.js'
import * as w2 from './w2.js'
import * as w3 from './w3.js'
import * as w4 from './w4.js'

const T = 'igbo'

const content: TrackContent = {
  language: 'ig',
  trackId: T,
  name: 'Igbo',
  nativeName: 'Asụsụ Igbo',
  locale: 'ig-NG',
  spokenIn: 'South-east Nigeria and Igbo communities worldwide',
  speakers: '34 million',
  pitch: 'Start with Ndewo and Kedụ, the words that open every visit, shop and phone call in south-east Nigeria.',
  characterIds: ['pip', 'chidi', 'ada'],
  letters: ['ị', 'ọ', 'ụ', 'ṅ'],
  toneMarks: [],
  tonal: false,
  review: 'draft',
  items: [
    // Day 1 — greetings by time of day
    { id: 'ig-ndewo', text: 'Ndewo', gloss: 'hello', pos: 'phrase', sayItLike: 'n-DEH-woh', note: 'Works at any time of day. Add Nne or Nna to show respect to an older woman or man.', review: 'source-checked' },
    { id: 'ig-nnoo', text: 'Nnọọ', gloss: 'welcome', pos: 'phrase', sayItLike: 'n-NAW-aw', note: 'Said to someone arriving at your home, shop or office.', review: 'source-checked' },
    { id: 'ig-ututu-oma', text: 'Ụtụtụ ọma', gloss: 'good morning', pos: 'phrase', literal: 'good morning', sayItLike: 'oo-too-too AW-mah', review: 'source-checked' },
    { id: 'ig-ehihie-oma', text: 'Ehihie ọma', gloss: 'good afternoon', pos: 'phrase', literal: 'good afternoon', sayItLike: 'eh-hee-hee-eh AW-mah', review: 'source-checked' },
    { id: 'ig-mgbede-oma', text: 'Mgbede ọma', gloss: 'good evening', pos: 'phrase', literal: 'good evening', sayItLike: 'm-gbeh-deh AW-mah', review: 'draft' },
    { id: 'ig-ka-chi-foo', text: 'Ka chi foo', gloss: 'good night', pos: 'phrase', literal: 'until day breaks', sayItLike: 'kah chee FOH-oh', review: 'source-checked' },
    { id: 'ig-nne', text: 'Nne', gloss: 'mother (to an older woman)', pos: 'noun', sayItLike: 'n-neh', register: 'respectful', note: 'Igbo shows respect by calling an older woman Nne and an older man Nna.', review: 'source-checked' },
    { id: 'ig-nna', text: 'Nna', gloss: 'father (to an older man)', pos: 'noun', sayItLike: 'n-nah', register: 'respectful', review: 'source-checked' },

    // Day 2 — how are you
    { id: 'ig-kedu', text: 'Kedụ?', accept: ['Kedu?'], gloss: 'how are you?', pos: 'question', sayItLike: 'keh-DOO', note: 'The everyday Igbo greeting, to friends and elders alike.', review: 'source-checked' },
    { id: 'ig-kedu-ka-i-mere', text: 'Kedụ ka ị mere?', accept: ['Kedu ka ị mere?'], gloss: 'how are you doing?', pos: 'question', literal: 'how did you do?', sayItLike: 'keh-doo kah ih meh-reh', review: 'source-checked' },
    { id: 'ig-adi-m-mma', text: 'Adị m mma', gloss: "I'm fine", pos: 'phrase', literal: 'I am well', sayItLike: 'ah-dih m m-MAH', review: 'source-checked' },
    { id: 'ig-o-di-mma', text: 'Ọ dị mma', gloss: "it's fine", pos: 'phrase', literal: 'it is good', sayItLike: 'aw dih m-MAH', note: 'Also means "okay" or "that\'s good".', review: 'source-checked' },
    { id: 'ig-gi-kwanu', text: 'Gị kwanụ?', gloss: 'and you?', pos: 'question', literal: 'you, what about?', sayItLike: 'gih kwah-NOO', review: 'draft' },
    { id: 'ig-kedunu', text: 'Kedụnụ?', gloss: 'how are you all?', pos: 'question', sayItLike: 'keh-DOO-noo', note: 'Adding -nụ greets more than one person. To greet an elder, use the singular and add Nne or Nna.', review: 'source-checked' },
    { id: 'ig-chidi', text: 'Chidi', gloss: 'Chidi (a name)', pos: 'noun', sayItLike: 'CHEE-dee', note: 'Short for names like Chidiebere, "God is merciful".', review: 'draft' },
    { id: 'ig-ada', text: 'Ada', gloss: 'Ada (a name)', pos: 'noun', sayItLike: 'AH-dah', note: 'A common name for a first daughter.', review: 'draft' },

    // Day 3 — thanks, please, sorry
    { id: 'ig-daalu', text: 'Daalụ', gloss: 'thank you', pos: 'phrase', sayItLike: 'DAH-ah-loo', review: 'source-checked' },
    { id: 'ig-daalu-nke-ukwuu', text: 'Daalụ nke ukwuu', gloss: 'thank you very much', pos: 'phrase', literal: 'thanks, a great deal', sayItLike: 'DAH-ah-loo n-keh oo-KWOO-oo', review: 'draft' },
    { id: 'ig-imeela', text: 'Ị meela', accept: ['Imeela'], gloss: 'thank you for what you did', pos: 'phrase', literal: 'you have done (well)', sayItLike: 'ih meh-EH-lah', note: 'Thanks someone for a favour or a job done.', review: 'source-checked' },
    { id: 'ig-biko', text: 'Biko', gloss: 'please', pos: 'particle', sayItLike: 'BEE-koh', review: 'source-checked' },
    { id: 'ig-ndo', text: 'Ndo', gloss: 'sorry (sympathy)', pos: 'phrase', sayItLike: 'n-DOH', note: 'Say Ndo when someone is hurt or having a hard time. It shows sympathy, not blame.', review: 'source-checked' },
    { id: 'ig-gbaghara-m', text: 'Gbaghara m', gloss: 'forgive me', pos: 'phrase', sayItLike: 'gbah-GHAH-rah m', note: 'Use it to apologise for something you did, or to say "excuse me".', review: 'source-checked' },
    { id: 'ig-nsogbu-adighi', text: 'Nsogbu adịghị', gloss: 'no problem', pos: 'phrase', literal: 'trouble is not there', sayItLike: 'n-SOH-gboo ah-dih-ghih', review: 'source-checked' },

    // Day 4 — names
    { id: 'ig-kedu-aha-gi', text: 'Kedụ aha gị?', accept: ['Kedu aha gị?'], gloss: 'what is your name?', pos: 'question', literal: 'how is your name?', sayItLike: 'keh-doo AH-hah gih', review: 'source-checked' },
    { id: 'ig-aha-m-bu', text: 'Aha m bụ', gloss: 'my name is', pos: 'phrase', literal: 'name my is', sayItLike: 'AH-hah m boo', example: { text: 'Aha m bụ Chidi.', gloss: 'My name is Chidi.' }, review: 'source-checked' },
    { id: 'ig-aha', text: 'aha', gloss: 'name', pos: 'noun', sayItLike: 'AH-hah', review: 'source-checked' },
    { id: 'ig-m-bu', text: 'M bụ', gloss: 'I am', pos: 'phrase', sayItLike: 'm boo', example: { text: 'M bụ enyi Chidi.', gloss: "I am Chidi's friend." }, review: 'source-checked' },
    { id: 'ig-bu', text: 'bụ', gloss: 'is', pos: 'verb', sayItLike: 'boo', note: 'Links two names or things: Ada bụ nwanne m, "Ada is my sister".', review: 'source-checked' },
    { id: 'ig-enyi', text: 'enyi', gloss: 'friend', pos: 'noun', sayItLike: 'EH-nyee', review: 'source-checked' },
    { id: 'ig-nwanne-m', text: 'nwanne m', gloss: 'my brother or sister', pos: 'noun', literal: 'child of my mother', sayItLike: 'nwah-n-neh m', note: 'Nwanne covers both brothers and sisters.', review: 'source-checked' },
    { id: 'ig-obi-di-m-uto', text: 'Obi dị m ụtọ ịhụ gị', gloss: 'nice to meet you', pos: 'phrase', literal: 'my heart is sweet to see you', sayItLike: 'OH-bee dih m oo-TAW ih-HOO gih', review: 'draft' },

    // Day 5 — yes, no, goodbye
    { id: 'ig-ee', text: 'Ee', gloss: 'yes', pos: 'particle', sayItLike: 'EH-eh', review: 'source-checked' },
    { id: 'ig-mba', text: 'Mba', gloss: 'no', pos: 'particle', sayItLike: 'm-BAH', review: 'source-checked' },
    { id: 'ig-ka-o-di', text: 'Ka ọ dị', gloss: 'goodbye', pos: 'phrase', literal: 'let it be so', sayItLike: 'kah aw DIH', review: 'source-checked' },
    { id: 'ig-ka-emesia', text: 'Ka emesịa', accept: ['Ka e mesịa'], gloss: 'see you later', pos: 'phrase', literal: 'until later', sayItLike: 'kah eh-meh-SIH-ah', review: 'source-checked' },
    { id: 'ig-ka-o-di-echi', text: 'Ka ọ dị echi', gloss: 'see you tomorrow', pos: 'phrase', literal: 'let it be till tomorrow', sayItLike: 'kah aw dih EH-chee', review: 'source-checked' },
    { id: 'ig-jisie-ike', text: 'Jisie ike', accept: ['Jisi ike'], gloss: 'keep it up', pos: 'phrase', literal: 'hold strength firmly', sayItLike: 'jee-see-eh EE-keh', note: 'Encourages someone who is working hard. You will hear it at every shop and stall.', review: 'draft' },
    { id: 'ig-ije-oma', text: 'Ije ọma', accept: ['Ijeọma'], gloss: 'safe journey', pos: 'phrase', literal: 'good journey', sayItLike: 'EE-jeh AW-mah', review: 'draft' },
    ...w2.items,
    ...w3.items,
    ...w4.items,
  ],
  sentences: [
    // Day 1
    { id: 'ig-s-ndewo-nne', tokens: ['Ndewo,', 'Nne.'], gloss: 'Hello, ma.', glossTokens: ['Hello,', 'ma.'], itemIds: ['ig-ndewo', 'ig-nne'], review: 'draft' },
    { id: 'ig-s-ututu-oma-nna', tokens: ['Ụtụtụ', 'ọma,', 'Nna.'], gloss: 'Good morning, sir.', glossTokens: ['Good', 'morning,', 'sir.'], itemIds: ['ig-ututu-oma', 'ig-nna'], review: 'draft' },
    { id: 'ig-s-mgbede-oma-nne', tokens: ['Mgbede', 'ọma,', 'Nne.'], gloss: 'Good evening, ma.', glossTokens: ['Good', 'evening,', 'ma.'], itemIds: ['ig-mgbede-oma', 'ig-nne'], review: 'draft' },
    { id: 'ig-s-ka-chi-foo-nna', tokens: ['Ka', 'chi', 'foo,', 'Nna.'], gloss: 'Good night, sir.', glossTokens: ['Good', 'night,', 'sir.'], itemIds: ['ig-ka-chi-foo', 'ig-nna'], review: 'draft' },
    // Day 2
    { id: 'ig-s-kedu-ada', tokens: ['Kedụ,', 'Ada?'], gloss: 'How are you, Ada?', glossTokens: ['How', 'are', 'you,', 'Ada?'], itemIds: ['ig-kedu', 'ig-ada'], review: 'draft' },
    { id: 'ig-s-adi-m-mma-gi-kwanu', tokens: ['Adị', 'm', 'mma.', 'Gị', 'kwanụ?'], gloss: "I'm fine. And you?", glossTokens: ["I'm", 'fine.', 'And', 'you?'], itemIds: ['ig-adi-m-mma', 'ig-gi-kwanu'], review: 'draft' },
    { id: 'ig-s-ndewo-chidi-kedu-ka-i-mere', tokens: ['Ndewo,', 'Chidi.', 'Kedụ', 'ka', 'ị', 'mere?'], gloss: 'Hello, Chidi. How are you doing?', glossTokens: ['Hello,', 'Chidi.', 'How', 'are', 'you', 'doing?'], itemIds: ['ig-ndewo', 'ig-chidi', 'ig-kedu-ka-i-mere'], review: 'draft' },
    { id: 'ig-s-ndewo-kedunu', tokens: ['Ndewo.', 'Kedụnụ?'], gloss: 'Hello. How are you all?', glossTokens: ['Hello.', 'How', 'are', 'you', 'all?'], itemIds: ['ig-ndewo', 'ig-kedunu'], review: 'draft' },
    // Day 3
    { id: 'ig-s-daalu-nne', tokens: ['Daalụ,', 'Nne.'], gloss: 'Thank you, ma.', glossTokens: ['Thank', 'you,', 'ma.'], itemIds: ['ig-daalu', 'ig-nne'], review: 'draft' },
    { id: 'ig-s-daalu-nke-ukwuu-chidi', tokens: ['Daalụ', 'nke', 'ukwuu,', 'Chidi.'], gloss: 'Thank you very much, Chidi.', glossTokens: ['Thank', 'you', 'very', 'much,', 'Chidi.'], itemIds: ['ig-daalu-nke-ukwuu', 'ig-chidi'], review: 'draft' },
    { id: 'ig-s-ndo-ada', tokens: ['Ndo,', 'Ada.'], gloss: 'Sorry, Ada.', glossTokens: ['Sorry,', 'Ada.'], itemIds: ['ig-ndo', 'ig-ada'], review: 'draft' },
    { id: 'ig-s-gbaghara-m-nna', tokens: ['Gbaghara', 'm,', 'Nna.'], gloss: 'Forgive me, sir.', glossTokens: ['Forgive', 'me,', 'sir.'], itemIds: ['ig-gbaghara-m', 'ig-nna'], review: 'draft' },
    // Day 4
    { id: 'ig-s-aha-m-bu-chidi', tokens: ['Aha', 'm', 'bụ', 'Chidi.'], gloss: 'My name is Chidi.', glossTokens: ['My', 'name', 'is', 'Chidi.'], itemIds: ['ig-aha-m-bu', 'ig-aha', 'ig-chidi'], review: 'draft' },
    { id: 'ig-s-ndewo-kedu-aha-gi', tokens: ['Ndewo.', 'Kedụ', 'aha', 'gị?'], gloss: 'Hello. What is your name?', glossTokens: ['Hello.', 'What', 'is', 'your', 'name?'], itemIds: ['ig-ndewo', 'ig-kedu-aha-gi', 'ig-aha'], review: 'draft' },
    { id: 'ig-s-ada-bu-nwanne-m', tokens: ['Ada', 'bụ', 'nwanne', 'm.'], gloss: 'Ada is my sister.', glossTokens: ['Ada', 'is', 'my', 'sister.'], itemIds: ['ig-ada', 'ig-bu', 'ig-nwanne-m'], review: 'draft' },
    { id: 'ig-s-m-bu-enyi-chidi', tokens: ['M', 'bụ', 'enyi', 'Chidi.'], gloss: "I am Chidi's friend.", glossTokens: ['I', 'am', "Chidi's", 'friend.'], itemIds: ['ig-m-bu', 'ig-enyi', 'ig-chidi'], review: 'draft' },
    // Day 5
    { id: 'ig-s-ee-nne', tokens: ['Ee,', 'Nne.'], gloss: 'Yes, ma.', glossTokens: ['Yes,', 'ma.'], itemIds: ['ig-ee', 'ig-nne'], review: 'draft' },
    { id: 'ig-s-mba-nsogbu-adighi', tokens: ['Mba.', 'Nsogbu', 'adịghị.'], gloss: "No. There's no problem.", glossTokens: ['No.', "There's", 'no', 'problem.'], itemIds: ['ig-mba', 'ig-nsogbu-adighi'], review: 'draft' },
    { id: 'ig-s-jisie-ike-chidi', tokens: ['Jisie', 'ike,', 'Chidi.'], gloss: 'Keep it up, Chidi.', glossTokens: ['Keep', 'it', 'up,', 'Chidi.'], itemIds: ['ig-jisie-ike', 'ig-chidi'], review: 'draft' },
    { id: 'ig-s-ka-o-di-echi-chidi', tokens: ['Ka', 'ọ', 'dị', 'echi,', 'Chidi.'], gloss: 'See you tomorrow, Chidi.', glossTokens: ['See', 'you', 'tomorrow,', 'Chidi.'], itemIds: ['ig-ka-o-di-echi', 'ig-chidi'], review: 'draft' },
    { id: 'ig-s-daalu-ije-oma', tokens: ['Daalụ.', 'Ije', 'ọma.'], gloss: 'Thank you. Safe journey.', glossTokens: ['Thank', 'you.', 'Safe', 'journey.'], itemIds: ['ig-daalu', 'ig-ije-oma'], review: 'draft' },
    // Day 7 (conversation)
    { id: 'ig-s-ututu-oma-nnoo', tokens: ['Ụtụtụ', 'ọma.', 'Nnọọ.'], gloss: 'Good morning. Welcome.', glossTokens: ['Good', 'morning.', 'Welcome.'], itemIds: ['ig-ututu-oma', 'ig-nnoo'], review: 'draft' },
    { id: 'ig-s-ututu-oma-chidi', tokens: ['Ụtụtụ', 'ọma,', 'Chidi.'], gloss: 'Good morning, Chidi.', glossTokens: ['Good', 'morning,', 'Chidi.'], itemIds: ['ig-ututu-oma', 'ig-chidi'], review: 'draft' },
    { id: 'ig-s-ndewo-aha-m-bu-ada', tokens: ['Ndewo.', 'Aha', 'm', 'bụ', 'Ada.'], gloss: 'Hello. My name is Ada.', glossTokens: ['Hello.', 'My', 'name', 'is', 'Ada.'], itemIds: ['ig-ndewo', 'ig-aha-m-bu', 'ig-ada'], review: 'draft' },
    { id: 'ig-s-obi-di-m-uto-ada', tokens: ['Obi', 'dị', 'm', 'ụtọ', 'ịhụ', 'gị,', 'Ada.'], gloss: 'Nice to meet you, Ada.', glossTokens: ['Nice', 'to', 'meet', 'you,', 'Ada.'], itemIds: ['ig-obi-di-m-uto', 'ig-ada'], review: 'draft' },
    { id: 'ig-s-chidi-bu-nwanne-m', tokens: ['Chidi', 'bụ', 'nwanne', 'm.'], gloss: 'Chidi is my brother.', glossTokens: ['Chidi', 'is', 'my', 'brother.'], itemIds: ['ig-chidi', 'ig-bu', 'ig-nwanne-m'], review: 'draft' },
    { id: 'ig-s-o-di-mma-kedu-ka-i-mere', tokens: ['Ọ', 'dị', 'mma.', 'Kedụ', 'ka', 'ị', 'mere?'], gloss: "That's good. How are you doing?", glossTokens: ["That's", 'good.', 'How', 'are', 'you', 'doing?'], itemIds: ['ig-o-di-mma', 'ig-kedu-ka-i-mere'], review: 'draft' },
    { id: 'ig-s-adi-m-mma-daalu', tokens: ['Adị', 'm', 'mma.', 'Daalụ.'], gloss: "I'm fine. Thank you.", glossTokens: ["I'm", 'fine.', 'Thank', 'you.'], itemIds: ['ig-adi-m-mma', 'ig-daalu'], review: 'draft' },
    { id: 'ig-s-ka-emesia-ada', tokens: ['Ka', 'emesịa,', 'Ada.'], gloss: 'See you later, Ada.', glossTokens: ['See', 'you', 'later,', 'Ada.'], itemIds: ['ig-ka-emesia', 'ig-ada'], review: 'draft' },
    ...w2.sentences,
    ...w3.sentences,
    ...w4.sentences,
  ],
  dialogues: [
    {
      id: 'ig-d-chidis-shop',
      scene: 'Chidi is opening his phone repair shop in Enugu one morning as you come to collect your phone.',
      lines: [
        { speaker: 'chidi', textId: 'ig-s-ututu-oma-nnoo' },
        { speaker: 'learner', textId: 'ig-s-ututu-oma-chidi', distractorIds: ['ig-mgbede-oma', 'ig-ka-chi-foo'] },
        { speaker: 'chidi', textId: 'ig-kedu-ka-i-mere' },
        { speaker: 'learner', textId: 'ig-s-adi-m-mma-gi-kwanu', distractorIds: ['ig-s-mba-nsogbu-adighi', 'ig-ka-o-di'] },
        { speaker: 'chidi', textId: 'ig-adi-m-mma' },
        { speaker: 'learner', textId: 'ig-s-jisie-ike-chidi', distractorIds: ['ig-ndo', 'ig-ka-o-di-echi'] },
        { speaker: 'chidi', textId: 'ig-s-daalu-ije-oma' },
        { speaker: 'learner', textId: 'ig-s-ka-o-di-echi-chidi', distractorIds: ['ig-nnoo', 'ig-s-ndewo-kedu-aha-gi'] },
      ],
      review: 'draft',
    },
    {
      id: 'ig-d-meeting-ada',
      scene: 'Ada, Chidi’s younger sister, drops by his shop in the afternoon after her nursing class.',
      lines: [
        { speaker: 'ada', textId: 'ig-s-ndewo-aha-m-bu-ada' },
        { speaker: 'learner', textId: 'ig-s-obi-di-m-uto-ada', distractorIds: ['ig-s-ndo-ada', 'ig-s-ka-emesia-ada'] },
        { speaker: 'ada', textId: 'ig-s-chidi-bu-nwanne-m' },
        { speaker: 'learner', textId: 'ig-s-m-bu-enyi-chidi', distractorIds: ['ig-s-aha-m-bu-chidi', 'ig-s-ada-bu-nwanne-m'] },
        { speaker: 'ada', textId: 'ig-s-o-di-mma-kedu-ka-i-mere' },
        { speaker: 'learner', textId: 'ig-s-adi-m-mma-gi-kwanu', distractorIds: ['ig-s-ndewo-kedunu', 'ig-mba'] },
        { speaker: 'ada', textId: 'ig-s-adi-m-mma-daalu' },
        { speaker: 'learner', textId: 'ig-s-ka-emesia-ada', distractorIds: ['ig-ututu-oma', 'ig-nnoo'] },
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
      outcome: 'By the end of this week you can greet people at any time of day, ask how they are, thank them, introduce yourself and say goodbye.',
      canSay: [
        { text: 'Ndewo', gloss: 'hello' },
        { text: 'Ụtụtụ ọma', gloss: 'good morning' },
        { text: 'Kedụ?', gloss: 'how are you?' },
        { text: 'Adị m mma', gloss: "I'm fine" },
        { text: 'Daalụ', gloss: 'thank you' },
        { text: 'Biko', gloss: 'please' },
        { text: 'Kedụ aha gị?', gloss: 'what is your name?' },
        { text: 'Aha m bụ …', gloss: 'my name is …' },
        { text: 'Ka ọ dị', gloss: 'goodbye' },
      ],
      status: 'ready',
      days: [
        {
          id: `${T}-w1-d1`, day: 1, title: 'Good morning, Nne', outcome: 'Greet people from morning to night, and welcome a visitor.', minutes: 8, kind: 'learn',
          newItemIds: ['ig-ndewo', 'ig-nnoo', 'ig-ututu-oma', 'ig-ehihie-oma', 'ig-mgbede-oma', 'ig-ka-chi-foo', 'ig-nne', 'ig-nna'],
          sentenceIds: ['ig-s-ndewo-nne', 'ig-s-ututu-oma-nna', 'ig-s-mgbede-oma-nne', 'ig-s-ka-chi-foo-nna'],
          dialogueIds: [],
        },
        {
          id: `${T}-w1-d2`, day: 2, title: 'Kedụ, Ada?', outcome: "Ask how someone is, say you're fine and ask them back.", minutes: 10, kind: 'learn',
          newItemIds: ['ig-kedu', 'ig-kedu-ka-i-mere', 'ig-adi-m-mma', 'ig-o-di-mma', 'ig-gi-kwanu', 'ig-kedunu', 'ig-chidi', 'ig-ada'],
          sentenceIds: ['ig-s-kedu-ada', 'ig-s-adi-m-mma-gi-kwanu', 'ig-s-ndewo-chidi-kedu-ka-i-mere', 'ig-s-ndewo-kedunu'],
          dialogueIds: [],
        },
        {
          id: `${T}-w1-d3`, day: 3, title: 'Thank you, please, sorry', outcome: 'Thank people, ask politely and choose the right kind of sorry.', minutes: 10, kind: 'learn',
          newItemIds: ['ig-daalu', 'ig-daalu-nke-ukwuu', 'ig-imeela', 'ig-biko', 'ig-ndo', 'ig-gbaghara-m', 'ig-nsogbu-adighi'],
          sentenceIds: ['ig-s-daalu-nne', 'ig-s-daalu-nke-ukwuu-chidi', 'ig-s-ndo-ada', 'ig-s-gbaghara-m-nna'],
          dialogueIds: [],
        },
        {
          id: `${T}-w1-d4`, day: 4, title: 'My name is Chidi', outcome: 'Ask someone’s name, say yours and introduce family and friends.', minutes: 10, kind: 'learn',
          newItemIds: ['ig-kedu-aha-gi', 'ig-aha-m-bu', 'ig-aha', 'ig-m-bu', 'ig-bu', 'ig-enyi', 'ig-nwanne-m', 'ig-obi-di-m-uto'],
          sentenceIds: ['ig-s-aha-m-bu-chidi', 'ig-s-ndewo-kedu-aha-gi', 'ig-s-ada-bu-nwanne-m', 'ig-s-m-bu-enyi-chidi'],
          dialogueIds: [],
        },
        {
          id: `${T}-w1-d5`, day: 5, title: 'Yes, no, see you tomorrow', outcome: 'Answer yes or no, cheer someone on and say goodbye.', minutes: 10, kind: 'learn',
          newItemIds: ['ig-ee', 'ig-mba', 'ig-ka-o-di', 'ig-ka-emesia', 'ig-ka-o-di-echi', 'ig-jisie-ike', 'ig-ije-oma'],
          sentenceIds: ['ig-s-ee-nne', 'ig-s-mba-nsogbu-adighi', 'ig-s-jisie-ike-chidi', 'ig-s-ka-o-di-echi-chidi', 'ig-s-daalu-ije-oma'],
          dialogueIds: [],
        },
        {
          id: `${T}-w1-d6`, day: 6, title: 'Review: the dotted vowels ị, ọ, ụ', outcome: 'Hear and spell the dotted vowels in the week’s phrases, and meet the letter ṅ.', minutes: 8, kind: 'review',
          newItemIds: [],
          sentenceIds: ['ig-s-ututu-oma-nna', 'ig-s-ka-chi-foo-nna', 'ig-s-adi-m-mma-gi-kwanu', 'ig-s-ndewo-chidi-kedu-ka-i-mere', 'ig-s-daalu-nne', 'ig-s-mba-nsogbu-adighi', 'ig-s-aha-m-bu-chidi', 'ig-s-m-bu-enyi-chidi', 'ig-s-ka-o-di-echi-chidi'],
          dialogueIds: [],
        },
        {
          id: `${T}-w1-d7`, day: 7, title: 'Conversation: Chidi’s shop', outcome: 'Greet Chidi at his shop, meet his sister Ada and say goodbye.', minutes: 10, kind: 'conversation',
          newItemIds: [],
          sentenceIds: ['ig-s-ututu-oma-nnoo', 'ig-s-ututu-oma-chidi', 'ig-s-ndewo-aha-m-bu-ada', 'ig-s-obi-di-m-uto-ada', 'ig-s-chidi-bu-nwanne-m', 'ig-s-o-di-mma-kedu-ka-i-mere', 'ig-s-adi-m-mma-daalu', 'ig-s-ka-emesia-ada'],
          dialogueIds: ['ig-d-chidis-shop', 'ig-d-meeting-ada'],
        },
      ],
    },
    w2.week,
    w3.week,
    w4.week,
  ],
}

export default content
