// Shared types and helpers for the lesson player and its exercise components.
import type { LangItem, LangSentence, Dialogue, TrackContent } from '../types.js'
import type { TrackAudio } from './audio.js'
import { indexTrack } from './generate.js'
import { sentenceText } from './grade.js'

/** What an exercise reports when it is checked or finishes on its own. */
export interface Outcome {
  /** neutral = not graded (teach cards, speaking, skips). almost counts as correct. */
  result: 'correct' | 'almost' | 'wrong' | 'neutral'
  /** Text of the right answer, shown on the feedback sheet. */
  answer?: string
  gloss?: string
  note?: string
  /** Clip to replay from the feedback sheet. */
  replayId?: string
  /** Item ids to count as missed (wrong or almost). */
  missedItemIds: string[]
  /** 1 when the learner recorded themselves. */
  spoke?: number
  /** Speak "Try again later": queue once more at the end. */
  requeue?: boolean
  /** Advance immediately without showing the feedback sheet. */
  skipFeedback?: boolean
  /** One line on why an answer was wrong (or almost), when the content allows it. */
  why?: string
}

/** Answers in a row that get a milestone moment (sound, chip, heading): 3, 5, 10, then every 5. No XP is attached. */
export function comboMilestone(count: number): 0 | 3 | 5 | 10 {
  if (count === 3) return 3
  if (count === 5) return 5
  if (count === 10) return 10
  if (count > 10 && count % 5 === 0) return 5
  return 0
}
/** The sheet heading for a combo milestone. */
export function comboHeading(count: number): string {
  const words: Record<number, string> = { 3: 'Three', 5: 'Five', 10: 'Ten' }
  return `${words[count] ?? count} in a row.`
}
/** Where a lesson's XP came from (PLAN §3): effort counts, speed and combos do not. */
export interface XpBreakdown { lesson: number; firstTry: number; fixed: number; speaking: number; perfect: number }
export function xpBreakdown(input: { firstTry: number; fixed: number; spoke: number; perfect: boolean }): XpBreakdown {
  return { lesson: 10, firstTry: input.firstTry, fixed: input.fixed, speaking: 2 * Math.min(Math.max(0, input.spoke), 3), perfect: input.perfect ? 5 : 0 }
}
export const xpTotal = (parts: XpBreakdown) => parts.lesson + parts.firstTry + parts.fixed + parts.speaking + parts.perfect

/** Why a correct item is said the way it is, from the content (word-for-word meaning or the writer's note). */
export function whyFromItem(item: LangItem | undefined): string | undefined {
  if (!item) return undefined
  if (item.literal) return `Word for word: ${item.literal}.`
  return item.note || undefined
}

/** Methods every exercise component exposes to the player. */
export interface ExerciseApi {
  check: () => Outcome | null
  pick?: (position: number) => void
  replay?: () => void
  backspace?: () => void
}
export function isExerciseApi(value: unknown): value is ExerciseApi {
  return typeof value === 'object' && value !== null && typeof Reflect.get(value, 'check') === 'function'
}

export interface LessonKit {
  content: TrackContent
  audio: TrackAudio
  item: (id: string) => LangItem | undefined
  sentence: (id: string) => LangSentence | undefined
  dialogue: (id: string) => Dialogue | undefined
  /** Target-language text of an item or sentence. */
  textOf: (id: string) => string
  /** English meaning of an item or sentence. */
  glossOf: (id: string) => string
  /** False after "Can't listen now": audio is not auto-played and listening exercises are skipped. */
  listening: boolean
  english: boolean
}

export function createKit(content: TrackContent, audio: TrackAudio): LessonKit {
  const index = indexTrack(content)
  return {
    content,
    audio,
    item: id => index.items.get(id),
    sentence: id => index.sentences.get(id),
    dialogue: id => index.dialogues.get(id),
    textOf: id => index.items.get(id)?.text ?? (index.sentences.get(id) ? sentenceText(index.sentences.get(id)?.tokens ?? []) : ''),
    glossOf: id => index.items.get(id)?.gloss ?? index.sentences.get(id)?.gloss ?? '',
    listening: true,
    english: content.language === 'en',
  }
}

/** Seeded shuffle for display order inside components. */
export function seededOrder(count: number, seed: string): number[] {
  let h = 2166136261
  for (const char of seed) { h ^= char.codePointAt(0) ?? 0; h = Math.imul(h, 16777619) }
  const random = () => { h = (h + 0x6d2b79f5) >>> 0; let t = h; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
  const out = [...Array(count).keys()]
  for (let i = count - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1))
    const a = out[i], b = out[j]
    if (a !== undefined && b !== undefined) { out[i] = b; out[j] = a }
  }
  return out
}

/** A phrase shown on the summary screen. `id` is its clip id (item or sentence). */
export interface SummaryPhrase { id: string; text: string; gloss: string }

export const PRAISE = ['Nice.', "That's it.", 'Exactly.', 'Well heard.', 'Spot on.', 'Lovely.', 'Yes.']
