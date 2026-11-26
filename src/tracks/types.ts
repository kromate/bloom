// Shared contract for Bloom's language tracks (Duolingo-style courses).
// Content files (src/tracks/<lang>/content.ts), the lesson engine (src/tracks/engine/*,
// src/components/track/*) and the app shell all code against these types. Change only with the coordinator.

export type LanguageCode = 'yo' | 'ig' | 'ha' | 'sw' | 'ibb' | 'en'

/** How far a piece of content has been checked. Only 'native-reviewed' content is unlabelled in the UI. */
export type ReviewState = 'draft' | 'source-checked' | 'native-reviewed'

export type PartOfSpeech = 'phrase' | 'noun' | 'verb' | 'pronoun' | 'number' | 'particle' | 'adjective' | 'adverb' | 'question'

/** One word or fixed phrase the learner is taught. `text` is NFC-normalised with full standard orthography (tone marks, underdots, hooked letters). */
export interface LangItem {
  id: string
  text: string
  /** Short English meaning used for choices, e.g. "good morning". Must be unique within a language. */
  gloss: string
  pos: PartOfSpeech
  /** Word-for-word meaning when it differs from the gloss, e.g. "you (respectful) greet morning". */
  literal?: string
  /** Simple respelling to help English speakers, e.g. "eh kah-ah-roh". */
  sayItLike?: string
  /** Other spellings accepted as fully correct when typing (e.g. variant spellings). Never list tone-less forms here. */
  accept?: string[]
  example?: { text: string; gloss: string }
  /** One-line usage tip shown on the teach card, e.g. "Say Ẹ to elders, O to friends." */
  note?: string
  register?: 'respectful' | 'casual'
  review: ReviewState
}

/** A sentence built from known items. `tokens` join with a single space to make the sentence text. */
export interface LangSentence {
  id: string
  tokens: string[]
  /** Natural English translation. */
  gloss: string
  /** The English translation split into word-bank tiles (punctuation attached to words). */
  glossTokens: string[]
  /** Items this sentence practises (ids from the same language). */
  itemIds: string[]
  review: ReviewState
}

export interface DialogueLine {
  /** Character id from src/tracks/characters.ts, or 'learner' for the learner's own line. */
  speaker: string
  /** Sentence spoken on this line (id of a LangSentence or LangItem in the same language). */
  textId: string
  /** For learner lines: ids of wrong replies offered as choices (sentences or items). */
  distractorIds?: string[]
}

export interface Dialogue {
  id: string
  /** One-line scene setter shown above the chat, e.g. "Mama Tola is opening her stall at the market." */
  scene: string
  lines: DialogueLine[]
  review: ReviewState
}

export type DayKind = 'learn' | 'review' | 'conversation'

export interface TrackDay {
  /** Stable id, also used as the lesson id: `${trackId}-w${week}-d${day}`. */
  id: string
  day: 1 | 2 | 3 | 4 | 5 | 6 | 7
  title: string
  /** What the learner can do after this day, starting with a verb: "Greet anyone from morning to night". */
  outcome: string
  minutes: number
  kind: DayKind
  /** Items introduced today (learn days). Review/conversation days introduce none. */
  newItemIds: string[]
  /** Sentences practised today. */
  sentenceIds: string[]
  /** Dialogues played today (conversation days, optionally the last learn day). */
  dialogueIds: string[]
}

export interface TrackWeek {
  number: number
  title: string
  /** "By the end of this week you can …" sentence. */
  outcome: string
  /** Real phrases the learner can say after the week (target-language text, shown with their gloss). */
  canSay: Array<{ text: string; gloss: string }>
  /** 'ready' weeks have full days and content; 'planned' weeks show titles and outcomes only. */
  status: 'ready' | 'planned'
  days: TrackDay[]
}

export interface TrackContent {
  language: LanguageCode
  /** Stable id, e.g. 'yoruba'. */
  trackId: string
  /** English name, e.g. 'Yoruba'. */
  name: string
  /** Name in the language itself with correct orthography, e.g. 'Yorùbá'. */
  nativeName: string
  /** BCP-47 tag for audio/recording hints, e.g. 'yo-NG'. */
  locale: string
  /** Where it's spoken, one short line, e.g. 'South-west Nigeria, Benin and the diaspora'. */
  spokenIn: string
  /** Approximate number of speakers, written for display, e.g. '45 million'. */
  speakers: string
  /** One sentence pitch for the language picker. */
  pitch: string
  /** Character ids (src/tracks/characters.ts) who appear in this track. */
  characterIds: string[]
  /** Special letters for the typing keyboard (lower case; the engine adds upper case). */
  letters: string[]
  /** Combining tone marks the keyboard offers to add to the previous vowel, e.g. ['́', '̀', '̄']. */
  toneMarks: string[]
  /** True when the language marks tone in writing and dictation should check tone marks. */
  tonal: boolean
  /** Overall review state of the track's content (lowest state of its items). */
  review: ReviewState
  items: LangItem[]
  sentences: LangSentence[]
  dialogues: Dialogue[]
  weeks: TrackWeek[]
}

/** Lightweight, synchronously available summary of a track (for pickers, landing, onboarding, stub lessons). */
export interface TrackOutline {
  language: LanguageCode
  trackId: string
  name: string
  nativeName: string
  spokenIn: string
  speakers: string
  pitch: string
  review: ReviewState
  weeks: Array<Omit<TrackWeek, 'days'> & { days: Array<Pick<TrackDay, 'id' | 'day' | 'title' | 'outcome' | 'minutes' | 'kind'>> }>
}

/** Stored on the learner's `courses` record (Course.track) when they start a language. */
export interface TrackEnrollment {
  schemaVersion: 1
  trackId: string
  language: LanguageCode
  enrolledAt: string
  reason: 'family' | 'travel' | 'work' | 'heritage' | 'friends' | 'curiosity'
  goalMinutes: 5 | 10 | 15 | 20
  startWeek: number
}

/** Result of one finished lesson session, stored on an `attempts` record (CourseAttempt.session). */
export interface SessionResult {
  schemaVersion: 1
  xp: number
  exercises: number
  firstTryCorrect: number
  seconds: number
  /** Item ids the learner got wrong at least once (for review weighting). */
  missedItemIds: string[]
  /** Item ids practised in this session. */
  practisedItemIds: string[]
  spoke: number
}

/** Exercise instances generated for one session. */
export type Exercise =
  | { kind: 'teach'; itemId: string }
  | { kind: 'listen-tap'; itemId: string; choiceIds: string[] }
  | { kind: 'meaning'; itemId: string; direction: 'to-en' | 'from-en'; choiceIds: string[] }
  | { kind: 'word-bank'; sentenceId: string; direction: 'to-en' | 'from-en'; tiles: string[] }
  | { kind: 'fill-blank'; sentenceId: string; blankIndex: number; choices: string[] }
  | { kind: 'dictation'; itemId?: string; sentenceId?: string }
  | { kind: 'match-pairs'; itemIds: string[] }
  | { kind: 'speak'; itemId?: string; sentenceId?: string }
  | { kind: 'dialogue'; dialogueId: string }

/** Audio clip lookup, generated by scripts/audio into src/tracks/<lang>/audio.ts. */
export interface AudioManifest {
  /** Same-origin URL of the sprite file, e.g. '/audio/yo-w1.mp3'. Empty string when no audio exists yet. */
  src: string
  /** 'ai' clips show an "AI voice · not yet checked by a speaker" label until reviewed. */
  origin: 'ai' | 'human'
  reviewed: boolean
  voice: string
  /** clip id (item or sentence id) -> [startSeconds, endSeconds] in the sprite. */
  clips: Record<string, [number, number]>
}
