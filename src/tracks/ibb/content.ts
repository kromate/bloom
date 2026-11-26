// Ibibio (Akwa Ibom) — Week 1 content, Weeks 2–4 outlines.
// Sources (read 2026-11-25; an item is 'source-checked' only when its exact spelling appeared in at least one of these):
// - https://en.wikivoyage.org/wiki/Ibibio_phrasebook — Amesiere (response: Amesiere nde), Mmekòm, Esiere o, Sòsòngò, Amedi, Ekere die?,
//   Nkere Martha, Idem mfo?, Ado inemesit mmi, keenam o, amenam eti eti, mma (mother), Di mi !
// - http://speakibibio.blogspot.com/2015/04/ibibio-greetingsetiquette.html — Amesiere/Emesiere, Asiere/Esiere (good night), Asiere Nde,
//   Idem mfo?, idem asóng, sósóngó, sósóngó eti eti, Amedi/Emedi, mbók, Suk tie, Mfina ibagha.
// - https://pencillors.wordpress.com/2013/09/22/learn-to-speak-and-write-ibibio-language/ — Amesiere/Emesiere, Mmekòm o, sòsòñò, amedi/emedi,
//   kaa di (plural ekaya edi), keenam o, amenam eti eti, kpe (sorry).
// - https://pencillors.wordpress.com/2014/08/01/a-typical-conversation-in-ibibio-language-for-foreigners/ — Mmekom o / Mmekom nde,
//   Abadie?, Asong, Afon, Mbok, mfina ibaha, Sosongo eti eti, Ado inemesit mmi, Iyo, Afo akere die?, Nkere Eno. Afo o?, Ami nkere Dayo,
//   Esit annem ndi ukit fien, Ami nko, Kaadi, eka ye ete.
// - https://langmaps.com/en/wordmap/ibb — sọsọñọ (thank you), ami, afo, eka, ete, ufọk.
// - https://en.wikipedia.org/wiki/Ibibio_language — alphabet (ị, ọ, ʌ, n̄; earlier ñ) and five phonemic tones; no tone marking in the orthography table.
// - Uyo–Bielefeld Ibibio Dictionary (Urua, Ekpenyong, Gibbon 2004), via Bloom's page-checked record in
//   src/catalog/courses/ibibio-foundations/source-metadata.ts: ete "father; respectful address to a man", mma "mother; respectful address
//   to a woman", and the Week 2–4 outline words (keet, iba, ita, duop, afere, adeesi, udua, abio, usen).
// Orthography decision: learner sources write Ibibio without tone marks, so tonal is false and no tone keys are offered. Special letters
// follow the Essien-based spelling that LangMaps uses (ọ, ñ); forms are only given underdots where a source printed them. Respellings
// ignore tone and are rough guides. Every sentence and dialogue was composed for this course from the attested phrases and is 'draft'.
// Sources are learner blogs and phrasebooks, not a reviewed course: everything here needs an Ibibio speaker's review before launch.
import type { TrackContent } from '../types.js'

const content: TrackContent = {
  language: 'ibb',
  trackId: 'ibibio',
  name: 'Ibibio',
  nativeName: 'Ibibio',
  locale: 'ibb-NG',
  spokenIn: 'Akwa Ibom State in south-south Nigeria',
  speakers: '6 million',
  pitch: 'The language of Akwa Ibom: start with the greetings, thanks and welcomes you will hear every day in Uyo.',
  characterIds: ['pip', 'ekaette'],
  letters: ['ọ', 'ị', 'ʌ', 'ñ'],
  toneMarks: [],
  tonal: false,
  review: 'draft',
  items: [
    // Day 1 — morning greetings and respect
    { id: 'ibb-amesiere', text: 'Amesiere', gloss: 'good morning (to one person)', pos: 'phrase', sayItLike: 'ah-meh-see-eh-reh', note: 'Say Emesiere to more than one person.', review: 'source-checked' },
    { id: 'ibb-emesiere', text: 'Emesiere', gloss: 'good morning (to a group)', pos: 'phrase', sayItLike: 'eh-meh-see-eh-reh', review: 'source-checked' },
    { id: 'ibb-amesiere-nde', text: 'Amesiere nde', gloss: 'reply to good morning', pos: 'phrase', sayItLike: 'ah-meh-see-eh-reh n-deh', note: 'Nde turns a greeting back to the speaker, like “you too”.', review: 'source-checked' },
    { id: 'ibb-mmekom-o', text: 'Mmekom o', gloss: 'I greet you', pos: 'phrase', sayItLike: 'm-meh-kom oh', note: 'A greeting for any time of day; one source gives it as the usual afternoon greeting.', review: 'source-checked' },
    { id: 'ibb-mmekom-nde', text: 'Mmekom nde', gloss: 'I greet you too (reply)', pos: 'phrase', sayItLike: 'm-meh-kom n-deh', review: 'source-checked' },
    { id: 'ibb-ete', text: 'ete', gloss: 'father; sir (to a man you respect)', pos: 'noun', sayItLike: 'eh-teh', note: 'Used politely to address an older man, not only your own father.', register: 'respectful', review: 'source-checked' },
    { id: 'ibb-mma', text: 'mma', gloss: 'mother; madam (to a woman you respect)', pos: 'noun', sayItLike: 'm-mah', note: 'Used politely to address an older woman, not only your own mother.', register: 'respectful', review: 'source-checked' },

    // Day 2 — how are you?
    { id: 'ibb-idem-mfo', text: 'Idem mfo?', gloss: 'how are you?', pos: 'question', literal: 'your body?', sayItLike: 'ee-dem m-foh', note: 'It asks after your health and wellbeing.', review: 'source-checked' },
    { id: 'ibb-abadie', text: 'Abadie?', gloss: 'how are you? (another way)', pos: 'question', sayItLike: 'ah-bah-dee-eh', review: 'source-checked' },
    { id: 'ibb-asong', text: 'Asong', gloss: 'I am fine', pos: 'phrase', sayItLike: 'ah-song', note: 'One source gives the fuller reply idem asong.', review: 'source-checked' },
    { id: 'ibb-afon', text: 'Afon', gloss: 'good; that is good', pos: 'adjective', sayItLike: 'ah-fon', review: 'source-checked' },
    { id: 'ibb-ami', text: 'ami', gloss: 'I, me', pos: 'pronoun', sayItLike: 'ah-mee', review: 'source-checked' },
    { id: 'ibb-afo', text: 'afo', gloss: 'you (one person)', pos: 'pronoun', sayItLike: 'ah-foh', review: 'source-checked' },
    { id: 'ibb-ami-nko', text: 'Ami nko', gloss: 'me too', pos: 'phrase', sayItLike: 'ah-mee n-koh', review: 'source-checked' },

    // Day 3 — thanks, please, welcome
    { id: 'ibb-sosongo', text: 'Sọsọñọ', gloss: 'thank you', pos: 'phrase', sayItLike: 'saw-saw-ngaw', accept: ['Sosongo'], note: 'Often written sosongo. The ọ sounds like the aw in “saw”, and ñ like the ng in “sing”.', review: 'source-checked' },
    { id: 'ibb-sosongo-eti-eti', text: 'Sọsọñọ eti eti', gloss: 'thank you very much', pos: 'phrase', sayItLike: 'saw-saw-ngaw eh-tee eh-tee', accept: ['Sosongo eti eti'], review: 'draft' },
    { id: 'ibb-mbok', text: 'Mbok', gloss: 'please', pos: 'particle', sayItLike: 'm-bok', review: 'source-checked' },
    { id: 'ibb-amedi', text: 'Amedi', gloss: 'welcome (to one person)', pos: 'phrase', sayItLike: 'ah-meh-dee', note: 'Say Emedi to more than one person. It welcomes a guest; it is not a reply to thanks.', review: 'source-checked' },
    { id: 'ibb-emedi', text: 'Emedi', gloss: 'welcome (to a group)', pos: 'phrase', sayItLike: 'eh-meh-dee', review: 'source-checked' },
    { id: 'ibb-kpe', text: 'Kpe', gloss: 'sorry', pos: 'phrase', sayItLike: 'kpeh', note: 'Say k and p together in one quick sound.', review: 'source-checked' },
    { id: 'ibb-ado-inemesit-mmi', text: 'Ado inemesit mmi', gloss: 'it is my pleasure', pos: 'phrase', sayItLike: 'ah-doh ee-neh-meh-seet m-mee', note: 'A warm reply when someone thanks you.', review: 'source-checked' },

    // Day 4 — names
    { id: 'ibb-afo-akere-die', text: 'Afo akere die?', gloss: 'what is your name?', pos: 'question', sayItLike: 'ah-foh ah-keh-reh dee-eh', review: 'source-checked' },
    { id: 'ibb-nkere', text: 'Nkere …', gloss: 'my name is …', pos: 'phrase', sayItLike: 'n-keh-reh', note: 'Put your name straight after it: Nkere Ekaette.', review: 'source-checked' },
    { id: 'ibb-afo-o', text: 'Afo o?', gloss: 'and you?', pos: 'question', sayItLike: 'ah-foh oh', review: 'source-checked' },
    { id: 'ibb-esit-annem-ndi-ukit-fien', text: 'Esit annem ndi ukit fien', gloss: 'I am happy to meet you', pos: 'phrase', sayItLike: 'eh-seet ahn-nem n-dee oo-keet fyen', review: 'source-checked' },
    { id: 'ibb-suk-tie', text: 'Suk tie', gloss: 'sit down', pos: 'phrase', sayItLike: 'sook tee-eh', note: 'A kind invitation to a guest to take a seat.', review: 'source-checked' },
    { id: 'ibb-mfina-ibaha', text: 'Mfina ibaha', gloss: 'no problem', pos: 'phrase', sayItLike: 'm-fee-nah ee-bah-hah', accept: ['Mfina ibagha'], review: 'source-checked' },

    // Day 5 — no, goodbye, good night, well done
    { id: 'ibb-iyo', text: 'Iyo', gloss: 'no', pos: 'particle', sayItLike: 'ee-yoh', review: 'source-checked' },
    { id: 'ibb-kaa-di', text: 'Kaa di', gloss: 'goodbye (to one person)', pos: 'phrase', literal: 'go and come', sayItLike: 'kaa dee', accept: ['Kaadi'], note: 'Say Ekaya edi to more than one person.', review: 'source-checked' },
    { id: 'ibb-ekaya-edi', text: 'Ekaya edi', gloss: 'goodbye (to a group)', pos: 'phrase', sayItLike: 'eh-kah-yah eh-dee', review: 'source-checked' },
    { id: 'ibb-asiere', text: 'Asiere', gloss: 'good night (to one person)', pos: 'phrase', sayItLike: 'ah-see-eh-reh', note: 'Say Esiere to more than one person.', review: 'source-checked' },
    { id: 'ibb-esiere', text: 'Esiere', gloss: 'good night (to a group)', pos: 'phrase', sayItLike: 'eh-see-eh-reh', review: 'source-checked' },
    { id: 'ibb-asiere-nde', text: 'Asiere nde', gloss: 'reply to good night', pos: 'phrase', sayItLike: 'ah-see-eh-reh n-deh', review: 'source-checked' },
    { id: 'ibb-keenam-o', text: 'Keenam o', gloss: 'well done', pos: 'phrase', sayItLike: 'keh-eh-nahm oh', note: 'Said to someone at work or who has just finished a task.', review: 'source-checked' },
    { id: 'ibb-amenam-eti-eti', text: 'Amenam eti eti', gloss: 'you have done well', pos: 'phrase', sayItLike: 'ah-meh-nahm eh-tee eh-tee', review: 'source-checked' },
  ],
  sentences: [
    // Day 1
    { id: 'ibb-s-amesiere-ete', tokens: ['Amesiere,', 'ete.'], gloss: 'Good morning, sir.', glossTokens: ['Good', 'morning,', 'sir.'], itemIds: ['ibb-amesiere', 'ibb-ete'], review: 'draft' },
    { id: 'ibb-s-amesiere-mma', tokens: ['Amesiere,', 'mma.'], gloss: 'Good morning, madam.', glossTokens: ['Good', 'morning,', 'madam.'], itemIds: ['ibb-amesiere', 'ibb-mma'], review: 'draft' },
    { id: 'ibb-s-amesiere-ekaette', tokens: ['Amesiere,', 'Ekaette.'], gloss: 'Good morning, Ekaette.', glossTokens: ['Good', 'morning,', 'Ekaette.'], itemIds: ['ibb-amesiere'], review: 'draft' },
    // Day 2
    { id: 'ibb-s-mmekom-o-abadie', tokens: ['Mmekom', 'o.', 'Abadie?'], gloss: 'I greet you. How are you?', glossTokens: ['I', 'greet', 'you.', 'How', 'are', 'you?'], itemIds: ['ibb-mmekom-o', 'ibb-abadie'], review: 'draft' },
    { id: 'ibb-s-amesiere-ete-idem-mfo', tokens: ['Amesiere,', 'ete.', 'Idem', 'mfo?'], gloss: 'Good morning, sir. How are you?', glossTokens: ['Good', 'morning,', 'sir.', 'How', 'are', 'you?'], itemIds: ['ibb-amesiere', 'ibb-ete', 'ibb-idem-mfo'], review: 'draft' },
    { id: 'ibb-s-asong-mma', tokens: ['Asong,', 'mma.'], gloss: 'I am fine, madam.', glossTokens: ['I', 'am', 'fine,', 'madam.'], itemIds: ['ibb-asong', 'ibb-mma'], review: 'draft' },
    // Day 3
    { id: 'ibb-s-sosongo-mma', tokens: ['Sọsọñọ,', 'mma.'], gloss: 'Thank you, madam.', glossTokens: ['Thank', 'you,', 'madam.'], itemIds: ['ibb-sosongo', 'ibb-mma'], review: 'draft' },
    { id: 'ibb-s-amedi-ete', tokens: ['Amedi,', 'ete.'], gloss: 'Welcome, sir.', glossTokens: ['Welcome,', 'sir.'], itemIds: ['ibb-amedi', 'ibb-ete'], review: 'draft' },
    { id: 'ibb-s-kpe-ekaette', tokens: ['Kpe,', 'Ekaette.'], gloss: 'Sorry, Ekaette.', glossTokens: ['Sorry,', 'Ekaette.'], itemIds: ['ibb-kpe'], review: 'draft' },
    // Day 4
    { id: 'ibb-s-nkere-ekaette', tokens: ['Nkere', 'Ekaette.'], gloss: 'My name is Ekaette.', glossTokens: ['My', 'name', 'is', 'Ekaette.'], itemIds: ['ibb-nkere'], review: 'draft' },
    { id: 'ibb-s-nkere-ngozi-afo-o', tokens: ['Nkere', 'Ngozi.', 'Afo', 'o?'], gloss: 'My name is Ngozi. And you?', glossTokens: ['My', 'name', 'is', 'Ngozi.', 'And', 'you?'], itemIds: ['ibb-nkere', 'ibb-afo-o'], review: 'draft' },
    { id: 'ibb-s-ami-nkere-ngozi', tokens: ['Ami', 'nkere', 'Ngozi.'], gloss: 'Me, my name is Ngozi.', glossTokens: ['Me,', 'my', 'name', 'is', 'Ngozi.'], itemIds: ['ibb-ami', 'ibb-nkere'], review: 'draft' },
    { id: 'ibb-s-sosongo-esit-annem', tokens: ['Sọsọñọ.', 'Esit', 'annem', 'ndi', 'ukit', 'fien.'], gloss: 'Thank you. I am happy to meet you.', glossTokens: ['Thank', 'you.', 'I', 'am', 'happy', 'to', 'meet', 'you.'], itemIds: ['ibb-sosongo', 'ibb-esit-annem-ndi-ukit-fien'], review: 'draft' },
    // Day 5
    { id: 'ibb-s-kaa-di-ekaette', tokens: ['Kaa', 'di,', 'Ekaette.'], gloss: 'Goodbye, Ekaette.', glossTokens: ['Goodbye,', 'Ekaette.'], itemIds: ['ibb-kaa-di'], review: 'draft' },
    { id: 'ibb-s-iyo-mfina-ibaha', tokens: ['Iyo.', 'Mfina', 'ibaha.'], gloss: 'No. No problem.', glossTokens: ['No.', 'No', 'problem.'], itemIds: ['ibb-iyo', 'ibb-mfina-ibaha'], review: 'draft' },
    { id: 'ibb-s-asiere-mma', tokens: ['Asiere,', 'mma.'], gloss: 'Good night, madam.', glossTokens: ['Good', 'night,', 'madam.'], itemIds: ['ibb-asiere', 'ibb-mma'], review: 'draft' },
    { id: 'ibb-s-sosongo-kaa-di', tokens: ['Sọsọñọ.', 'Kaa', 'di.'], gloss: 'Thank you. Goodbye.', glossTokens: ['Thank', 'you.', 'Goodbye.'], itemIds: ['ibb-sosongo', 'ibb-kaa-di'], review: 'draft' },

    // Dialogue lines
    { id: 'ibb-s-dl-asong-afo-o', tokens: ['Asong.', 'Afo', 'o?'], gloss: 'I am fine. And you?', glossTokens: ['I', 'am', 'fine.', 'And', 'you?'], itemIds: ['ibb-asong', 'ibb-afo-o'], review: 'draft' },
    { id: 'ibb-s-dl-asong-amedi-suk-tie', tokens: ['Asong.', 'Amedi.', 'Suk', 'tie.'], gloss: 'I am fine. Welcome. Sit down.', glossTokens: ['I', 'am', 'fine.', 'Welcome.', 'Sit', 'down.'], itemIds: ['ibb-asong', 'ibb-amedi', 'ibb-suk-tie'], review: 'draft' },
    { id: 'ibb-s-dl-ado-afo-akere-die', tokens: ['Ado', 'inemesit', 'mmi.', 'Afo', 'akere', 'die?'], gloss: 'It is my pleasure. What is your name?', glossTokens: ['It', 'is', 'my', 'pleasure.', 'What', 'is', 'your', 'name?'], itemIds: ['ibb-ado-inemesit-mmi', 'ibb-afo-akere-die'], review: 'draft' },
    { id: 'ibb-s-dl-nkere-ngozi', tokens: ['Nkere', 'Ngozi.'], gloss: 'My name is Ngozi.', glossTokens: ['My', 'name', 'is', 'Ngozi.'], itemIds: ['ibb-nkere'], review: 'draft' },
    { id: 'ibb-s-dl-keenam-o-sosongo', tokens: ['Keenam', 'o.', 'Sọsọñọ', 'eti', 'eti.'], gloss: 'Well done. Thank you very much.', glossTokens: ['Well', 'done.', 'Thank', 'you', 'very', 'much.'], itemIds: ['ibb-keenam-o', 'ibb-sosongo-eti-eti'], review: 'draft' },
    { id: 'ibb-s-dl-asiere-nde-kaa-di', tokens: ['Asiere', 'nde.', 'Kaa', 'di.'], gloss: 'Good night to you too. Goodbye.', glossTokens: ['Good', 'night', 'to', 'you', 'too.', 'Goodbye.'], itemIds: ['ibb-asiere-nde', 'ibb-kaa-di'], review: 'draft' },
  ],
  dialogues: [
    {
      id: 'ibb-d-ekaette-morning',
      scene: 'Ekaette, a nurse, greets you at the front desk of her clinic in Uyo one morning.',
      lines: [
        { speaker: 'ekaette', textId: 'ibb-amesiere' },
        { speaker: 'learner', textId: 'ibb-amesiere-nde', distractorIds: ['ibb-asiere-nde', 'ibb-kaa-di'] },
        { speaker: 'ekaette', textId: 'ibb-idem-mfo' },
        { speaker: 'learner', textId: 'ibb-s-dl-asong-afo-o', distractorIds: ['ibb-s-iyo-mfina-ibaha', 'ibb-emedi'] },
        { speaker: 'ekaette', textId: 'ibb-s-dl-asong-amedi-suk-tie' },
        { speaker: 'learner', textId: 'ibb-sosongo-eti-eti', distractorIds: ['ibb-kpe', 'ibb-amesiere'] },
        { speaker: 'ekaette', textId: 'ibb-s-dl-ado-afo-akere-die' },
        { speaker: 'learner', textId: 'ibb-s-dl-nkere-ngozi', distractorIds: ['ibb-s-kaa-di-ekaette', 'ibb-s-amedi-ete'] },
      ],
      review: 'draft',
    },
    {
      id: 'ibb-d-ekaette-evening',
      scene: 'You have helped Ekaette carry supplies into the clinic in Uyo, and her shift is ending for the night.',
      lines: [
        { speaker: 'ekaette', textId: 'ibb-mmekom-o' },
        { speaker: 'learner', textId: 'ibb-mmekom-nde', distractorIds: ['ibb-asiere-nde', 'ibb-sosongo'] },
        { speaker: 'ekaette', textId: 'ibb-abadie' },
        { speaker: 'learner', textId: 'ibb-asong', distractorIds: ['ibb-iyo', 'ibb-emedi'] },
        { speaker: 'ekaette', textId: 'ibb-s-dl-keenam-o-sosongo' },
        { speaker: 'learner', textId: 'ibb-ado-inemesit-mmi', distractorIds: ['ibb-mbok', 'ibb-amesiere'] },
        { speaker: 'ekaette', textId: 'ibb-asiere' },
        { speaker: 'learner', textId: 'ibb-s-dl-asiere-nde-kaa-di', distractorIds: ['ibb-amesiere-nde', 'ibb-s-amedi-ete'] },
      ],
      review: 'draft',
    },
  ],
  weeks: [
    {
      number: 1,
      title: 'Greetings and thanks',
      outcome: 'By the end of this week you can greet people morning and night, ask how they are, thank and welcome them, give your name and say goodbye in Ibibio.',
      canSay: [
        { text: 'Amesiere, ete.', gloss: 'good morning, sir' },
        { text: 'Amesiere nde.', gloss: 'reply to good morning' },
        { text: 'Idem mfo? — Asong.', gloss: 'how are you? — I am fine' },
        { text: 'Sọsọñọ eti eti.', gloss: 'thank you very much' },
        { text: 'Ado inemesit mmi.', gloss: 'it is my pleasure' },
        { text: 'Amedi. Suk tie.', gloss: 'welcome, sit down' },
        { text: 'Nkere Ngozi. Afo o?', gloss: 'my name is Ngozi, and you?' },
        { text: 'Asiere nde. Kaa di.', gloss: 'good night to you too, goodbye' },
      ],
      status: 'ready',
      days: [
        {
          id: 'ibibio-w1-d1', day: 1, title: 'Good morning, sir and madam', outcome: 'Greet one person or a group in the morning, and greet an elder respectfully', minutes: 8, kind: 'learn',
          newItemIds: ['ibb-amesiere', 'ibb-emesiere', 'ibb-amesiere-nde', 'ibb-mmekom-o', 'ibb-mmekom-nde', 'ibb-ete', 'ibb-mma'],
          sentenceIds: ['ibb-s-amesiere-ete', 'ibb-s-amesiere-mma', 'ibb-s-amesiere-ekaette'],
          dialogueIds: [],
        },
        {
          id: 'ibibio-w1-d2', day: 2, title: 'How are you?', outcome: 'Ask how someone is two ways and answer that you are fine', minutes: 8, kind: 'learn',
          newItemIds: ['ibb-idem-mfo', 'ibb-abadie', 'ibb-asong', 'ibb-afon', 'ibb-ami', 'ibb-afo', 'ibb-ami-nko'],
          sentenceIds: ['ibb-s-mmekom-o-abadie', 'ibb-s-amesiere-ete-idem-mfo', 'ibb-s-asong-mma'],
          dialogueIds: [],
        },
        {
          id: 'ibibio-w1-d3', day: 3, title: 'Sọsọñọ: thanks and welcome', outcome: 'Thank someone, ask politely, say sorry and welcome a guest', minutes: 9, kind: 'learn',
          newItemIds: ['ibb-sosongo', 'ibb-sosongo-eti-eti', 'ibb-mbok', 'ibb-amedi', 'ibb-emedi', 'ibb-kpe', 'ibb-ado-inemesit-mmi'],
          sentenceIds: ['ibb-s-sosongo-mma', 'ibb-s-amedi-ete', 'ibb-s-kpe-ekaette'],
          dialogueIds: [],
        },
        {
          id: 'ibibio-w1-d4', day: 4, title: 'Names and meeting people', outcome: 'Ask someone’s name, give yours and say you are happy to meet them', minutes: 9, kind: 'learn',
          newItemIds: ['ibb-afo-akere-die', 'ibb-nkere', 'ibb-afo-o', 'ibb-esit-annem-ndi-ukit-fien', 'ibb-suk-tie', 'ibb-mfina-ibaha'],
          sentenceIds: ['ibb-s-nkere-ekaette', 'ibb-s-nkere-ngozi-afo-o', 'ibb-s-ami-nkere-ngozi', 'ibb-s-sosongo-esit-annem'],
          dialogueIds: [],
        },
        {
          id: 'ibibio-w1-d5', day: 5, title: 'No, goodbye and good night', outcome: 'Say no kindly, say goodbye and good night, and praise good work', minutes: 10, kind: 'learn',
          newItemIds: ['ibb-iyo', 'ibb-kaa-di', 'ibb-ekaya-edi', 'ibb-asiere', 'ibb-esiere', 'ibb-asiere-nde', 'ibb-keenam-o', 'ibb-amenam-eti-eti'],
          sentenceIds: ['ibb-s-kaa-di-ekaette', 'ibb-s-iyo-mfina-ibaha', 'ibb-s-asiere-mma', 'ibb-s-sosongo-kaa-di'],
          dialogueIds: [],
        },
        {
          id: 'ibibio-w1-d6', day: 6, title: 'Review: ọ, ñ and doubled letters', outcome: 'Spell the week’s phrases, including ọ and ñ in Sọsọñọ and the doubled mm in Mmekom', minutes: 9, kind: 'review',
          newItemIds: [],
          sentenceIds: ['ibb-s-amesiere-ete', 'ibb-s-mmekom-o-abadie', 'ibb-s-sosongo-mma', 'ibb-s-amedi-ete', 'ibb-s-nkere-ngozi-afo-o', 'ibb-s-sosongo-kaa-di'],
          dialogueIds: [],
        },
        {
          id: 'ibibio-w1-d7', day: 7, title: 'Conversation: a day at Ekaette’s clinic', outcome: 'Hold a morning and an evening greeting conversation with Ekaette', minutes: 10, kind: 'conversation',
          newItemIds: [],
          sentenceIds: ['ibb-s-amesiere-ete-idem-mfo', 'ibb-s-sosongo-esit-annem'],
          dialogueIds: ['ibb-d-ekaette-morning', 'ibb-d-ekaette-evening'],
        },
      ],
    },
    {
      number: 2,
      title: 'Family and numbers',
      outcome: 'By the end of this week you can name close family members and count from one to ten.',
      canSay: [
        { text: 'eka', gloss: 'mother' },
        { text: 'ete', gloss: 'father' },
        { text: 'keet, iba, ita', gloss: 'one, two, three' },
        { text: 'duop', gloss: 'ten' },
      ],
      status: 'planned',
      days: [
        { id: 'ibibio-w2-d1', day: 1, title: 'Mother and father', outcome: 'Name your parents and grandparents', minutes: 9, kind: 'learn', newItemIds: [], sentenceIds: [], dialogueIds: [] },
        { id: 'ibibio-w2-d2', day: 2, title: 'Brothers, sisters and children', outcome: 'Name the people in your family', minutes: 9, kind: 'learn', newItemIds: [], sentenceIds: [], dialogueIds: [] },
        { id: 'ibibio-w2-d3', day: 3, title: 'One to five', outcome: 'Count from one to five', minutes: 9, kind: 'learn', newItemIds: [], sentenceIds: [], dialogueIds: [] },
        { id: 'ibibio-w2-d4', day: 4, title: 'Six to ten', outcome: 'Count from six to ten', minutes: 9, kind: 'learn', newItemIds: [], sentenceIds: [], dialogueIds: [] },
        { id: 'ibibio-w2-d5', day: 5, title: 'I am, I have', outcome: 'Say who you are and how many brothers and sisters you have', minutes: 10, kind: 'learn', newItemIds: [], sentenceIds: [], dialogueIds: [] },
        { id: 'ibibio-w2-d6', day: 6, title: 'Review: family and numbers', outcome: 'Spell the week’s family words and numbers', minutes: 9, kind: 'review', newItemIds: [], sentenceIds: [], dialogueIds: [] },
        { id: 'ibibio-w2-d7', day: 7, title: 'Conversation: Ekaette’s family', outcome: 'Talk with Ekaette about her family and yours', minutes: 10, kind: 'conversation', newItemIds: [], sentenceIds: [], dialogueIds: [] },
      ],
    },
    {
      number: 3,
      title: 'Food and the market',
      outcome: 'By the end of this week you can name everyday foods and ask about prices at the market.',
      canSay: [
        { text: 'afere', gloss: 'stew or soup' },
        { text: 'adeesi', gloss: 'rice' },
        { text: 'udua', gloss: 'market' },
      ],
      status: 'planned',
      days: [
        { id: 'ibibio-w3-d1', day: 1, title: 'Soups and stews', outcome: 'Name the soups and stews Akwa Ibom is known for', minutes: 9, kind: 'learn', newItemIds: [], sentenceIds: [], dialogueIds: [] },
        { id: 'ibibio-w3-d2', day: 2, title: 'Everyday food', outcome: 'Name everyday foods and say what you want', minutes: 9, kind: 'learn', newItemIds: [], sentenceIds: [], dialogueIds: [] },
        { id: 'ibibio-w3-d3', day: 3, title: 'At the market', outcome: 'Name the market and the things you buy there', minutes: 9, kind: 'learn', newItemIds: [], sentenceIds: [], dialogueIds: [] },
        { id: 'ibibio-w3-d4', day: 4, title: 'Buying and selling', outcome: 'Say you want to buy or sell something', minutes: 9, kind: 'learn', newItemIds: [], sentenceIds: [], dialogueIds: [] },
        { id: 'ibibio-w3-d5', day: 5, title: 'How much is it?', outcome: 'Ask a price and answer with a number', minutes: 10, kind: 'learn', newItemIds: [], sentenceIds: [], dialogueIds: [] },
        { id: 'ibibio-w3-d6', day: 6, title: 'Review: food words', outcome: 'Spell the week’s food and market words', minutes: 9, kind: 'review', newItemIds: [], sentenceIds: [], dialogueIds: [] },
        { id: 'ibibio-w3-d7', day: 7, title: 'Conversation: market day in Uyo', outcome: 'Buy food at the market with Ekaette', minutes: 10, kind: 'conversation', newItemIds: [], sentenceIds: [], dialogueIds: [] },
      ],
    },
    {
      number: 4,
      title: 'Home and getting around',
      outcome: 'By the end of this week you can talk about home and town, ask the way and talk about days and time.',
      canSay: [
        { text: 'ufọk', gloss: 'house, home' },
        { text: 'abio', gloss: 'town or village' },
        { text: 'usen', gloss: 'day' },
      ],
      status: 'planned',
      days: [
        { id: 'ibibio-w4-d1', day: 1, title: 'Home and town', outcome: 'Name your home, your town and your village', minutes: 9, kind: 'learn', newItemIds: [], sentenceIds: [], dialogueIds: [] },
        { id: 'ibibio-w4-d2', day: 2, title: 'Come here, go there', outcome: 'Ask someone to come, go, sit or stand', minutes: 9, kind: 'learn', newItemIds: [], sentenceIds: [], dialogueIds: [] },
        { id: 'ibibio-w4-d3', day: 3, title: 'Where is it?', outcome: 'Ask the way to a place in town', minutes: 9, kind: 'learn', newItemIds: [], sentenceIds: [], dialogueIds: [] },
        { id: 'ibibio-w4-d4', day: 4, title: 'Day and night', outcome: 'Talk about today, tomorrow and the night', minutes: 9, kind: 'learn', newItemIds: [], sentenceIds: [], dialogueIds: [] },
        { id: 'ibibio-w4-d5', day: 5, title: 'Time', outcome: 'Ask and say when something happens', minutes: 10, kind: 'learn', newItemIds: [], sentenceIds: [], dialogueIds: [] },
        { id: 'ibibio-w4-d6', day: 6, title: 'Review: places and time', outcome: 'Spell the week’s place and time words', minutes: 9, kind: 'review', newItemIds: [], sentenceIds: [], dialogueIds: [] },
        { id: 'ibibio-w4-d7', day: 7, title: 'Conversation: visiting Ekaette at home', outcome: 'Find your way to Ekaette’s house and greet her family', minutes: 10, kind: 'conversation', newItemIds: [], sentenceIds: [], dialogueIds: [] },
      ],
    },
  ],
}

export default content
