import { safeMediaUrl } from './lessonExperience.js'
import { isRecord, type RuntimeIdentity } from './domain.js'

export interface NarrationItem { locale: string; transcript: string }
export interface NarrationInput { mode: 'quote'; action: 'voice'; text: string; voiceName: string; stylePrompt: string; durationSeconds: number }
export type NarrationRequest = { error: string; input?: never } | { input: NarrationInput; error?: never }
export interface NarrationQuote { quoteId: string; maximumCredits: number; costVersion?: string | number; expiresAt: string }
export interface NarrationJob { quoteId: string; maximumCredits: number; idempotencyKey: string }
export interface NarrationOutput { kind: 'voice'; url: string; mimeType: 'audio/wav'; durationSeconds: number; creditsUsed: number | null }
export interface NarrationRecord { fingerprint: string; quote?: NarrationQuote | null; job?: NarrationJob | null; output?: NarrationOutput | null; savedAt?: number }

export const NARRATION_VOICE = 'Kore'
export const NARRATION_STYLE = 'Read naturally and clearly, with warm conversational pacing and gentle pauses between speakers. Do not add words or sound effects.'
const PREFIX = 'bloom:lesson-narration:v1:'
const MAX_ENTRIES = 30

export function narrationRequest(item: NarrationItem): NarrationRequest {
  const locale = String(item.locale || '').replace(/_/g, '-').toLowerCase()
  if (locale.split('-')[0] !== 'en') return { error: 'AI narration is currently available only for English. Use a same-language device voice or read the transcript.' }
  const text = String(item.transcript || '').trim()
  if (!text || text.length > 2000) return { error: 'AI narration needs a transcript of 1–2,000 characters. The text will not be shortened automatically.' }
  const words = text.split(/\s+/u).length
  const characters = Array.from(text).length
  const durationSeconds = Math.max(15, Math.ceil(words / 2.5), Math.ceil(characters / 12))
  if (durationSeconds > 60) return { error: 'This transcript needs more than 60 seconds of AI narration. Shorten it before generating; Bloom will not omit any words.' }
  return { input: { mode: 'quote', action: 'voice', text, voiceName: NARRATION_VOICE, stylePrompt: NARRATION_STYLE, durationSeconds } }
}

export async function narrationFingerprint(item: NarrationItem, input: NarrationInput): Promise<string> {
  const material = JSON.stringify([item.locale, item.transcript, 'gemini-3.1-flash-tts-preview', input.voiceName, input.stylePrompt, input.durationSeconds])
  const bytes = new TextEncoder().encode(material)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('')
}

const storageKey = (identity: RuntimeIdentity): string => PREFIX + encodeURIComponent(identity.key)
function validRecord(value: unknown): value is NarrationRecord {
  if (!isRecord(value) || typeof value.fingerprint !== 'string' || !/^[a-f0-9]{64}$/.test(value.fingerprint)) return false
  if (value.quote !== undefined && value.quote !== null && (!isRecord(value.quote) || typeof value.quote.quoteId !== 'string' || !Number.isSafeInteger(value.quote.maximumCredits) || Number(value.quote.maximumCredits) < 0 || typeof value.quote.expiresAt !== 'string')) return false
  if (value.job !== undefined && value.job !== null && (!isRecord(value.job) || typeof value.job.quoteId !== 'string' || !Number.isSafeInteger(value.job.maximumCredits) || Number(value.job.maximumCredits) < 0 || value.job.idempotencyKey !== `bloom-voice:${value.job.quoteId}`)) return false
  if (value.output !== undefined && value.output !== null && (!isRecord(value.output) || value.output.mimeType !== 'audio/wav' || !safeMediaUrl(value.output.url) || value.output.kind !== 'voice'
    || !Number.isFinite(value.output.durationSeconds) || Number(value.output.durationSeconds) <= 0
    || (value.output.creditsUsed !== null && (!Number.isSafeInteger(value.output.creditsUsed) || Number(value.output.creditsUsed) < 0)))) return false
  return true
}
function readAll(identity: RuntimeIdentity): NarrationRecord[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(storageKey(identity)) || '[]')
    return Array.isArray(value) ? value.filter(validRecord).slice(-MAX_ENTRIES) : []
  } catch { return [] }
}
export function readNarration(identity: RuntimeIdentity, fingerprint: string): NarrationRecord | null {
  return readAll(identity).find(entry => entry.fingerprint === fingerprint) || null
}
export function saveNarration(identity: RuntimeIdentity, record: NarrationRecord): boolean {
  if (!validRecord(record)) return false
  try {
    const entries = readAll(identity).filter(entry => entry.fingerprint !== record.fingerprint)
    entries.push({ ...record, savedAt: Date.now() })
    localStorage.setItem(storageKey(identity), JSON.stringify(entries.slice(-MAX_ENTRIES)))
    return true
  } catch { return false }
}
export function validNarrationOutput(value: unknown): boolean {
  if (!isRecord(value) || !isRecord(value.output)) return false
  const output = value.output
  return value.status === 'completed' && output.kind === 'voice' && output.mimeType === 'audio/wav'
    && Boolean(safeMediaUrl(output.url)) && Number.isFinite(output.durationSeconds) && Number(output.durationSeconds) > 0
    && Number.isSafeInteger(value.creditsUsed) && Number(value.creditsUsed) >= 0
}
