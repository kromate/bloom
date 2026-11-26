import type { CourseColor } from '../domain.js'
import type { AudioManifest, LanguageCode, TrackContent } from './types.js'

export interface TrackSummary {
  trackId: string
  language: LanguageCode
  name: string
  nativeName: string
  /** Name shown in the UI (BRAND.md §1): Yorùbá, Igbo, Hausa, Kiswahili, Ibibio, English. */
  displayName: string
  /** Two-letter badge code: Yo, Ig, Ha, Sw, Ib, En. */
  code: string
  /** True when Week 1 has audio (no voice exists for Ibibio yet). */
  audio: boolean
  pitch: string
  spokenIn: string
  speakers: string
  /** Accent colour for cards and headers (text-safe on white). */
  accent: string
  /** Soft tint used behind cards. */
  tint: string
  color: CourseColor
  /** Weeks with full lessons (1–4 in most tracks; Ibibio has Week 1 until a speaker can write more). */
  readyWeeks: number
  /** Short status for pickers, e.g. "Weeks 1–4 ready". */
  status: string
}

export const TRACKS: TrackSummary[] = [
  { trackId: 'yoruba', language: 'yo', name: 'Yoruba', displayName: 'Yorùbá', code: 'Yo', audio: true, nativeName: 'Yorùbá', pitch: 'The language of Lagos, Ibadan and Ife, with three tones that give every word its music.', spokenIn: 'South-west Nigeria, Benin and the diaspora', speakers: '50 million', accent: '#8a4a00', tint: '#fff3cf', color: 'sun', readyWeeks: 4, status: 'Weeks 1–4 ready' },
  { trackId: 'igbo', language: 'ig', name: 'Igbo', displayName: 'Igbo', code: 'Ig', audio: true, nativeName: 'Asụsụ Igbo', pitch: 'Greet like you belong in Enugu, Onitsha or Owerri, and understand the proverbs your elders use.', spokenIn: 'South-east Nigeria', speakers: '34 million', accent: '#3D6212', tint: '#EDF6D3', color: 'leaf', readyWeeks: 4, status: 'Weeks 1–4 ready' },
  { trackId: 'hausa', language: 'ha', name: 'Hausa', displayName: 'Hausa', code: 'Ha', audio: true, nativeName: 'Harshen Hausa', pitch: 'Northern Nigeria’s great trading language, heard from Kano to Niamey to Accra.', spokenIn: 'Northern Nigeria, Niger and across West Africa', speakers: '90 million', accent: '#0f5f86', tint: '#e3f3fc', color: 'sky', readyWeeks: 4, status: 'Weeks 1–4 ready' },
  { trackId: 'swahili', language: 'sw', name: 'Swahili', displayName: 'Kiswahili', code: 'Sw', audio: true, nativeName: 'Kiswahili', pitch: 'East Africa’s common language, from Mombasa to Dar es Salaam to Kinshasa.', spokenIn: 'Kenya, Tanzania, Uganda, DR Congo and beyond', speakers: '200 million', accent: '#9c3b22', tint: '#ffe8df', color: 'coral', readyWeeks: 4, status: 'Weeks 1–4 ready' },
  { trackId: 'ibibio', language: 'ibb', name: 'Ibibio', displayName: 'Ibibio', code: 'Ib', audio: false, nativeName: 'Ibibio', pitch: 'The heart language of Akwa Ibom, close kin to Efik and Annang.', spokenIn: 'Akwa Ibom, Nigeria', speakers: '6 million', accent: '#5b3d9e', tint: '#efe8fd', color: 'lilac', readyWeeks: 1, status: 'Week 1 ready' },
  { trackId: 'english', language: 'en', name: 'English', displayName: 'English', code: 'En', audio: true, nativeName: 'English', pitch: 'Confident everyday and workplace English, from greetings to phone calls.', spokenIn: 'Nigeria and worldwide', speakers: '1.5 billion', accent: '#9B2A5B', tint: '#FCE8F0', color: 'leaf', readyWeeks: 4, status: 'Weeks 1–4 ready' },
]

export const WEEKS_PER_TRACK = 4
export const DAYS_PER_WEEK = 7

export function trackSummary(trackId: string): TrackSummary | undefined {
  return TRACKS.find(track => track.trackId === trackId)
}

export function dayId(trackId: string, week: number, day: number): string {
  return `${trackId}-w${week}-d${day}`
}

export function parseDayId(value: string): { trackId: string; week: number; day: number } | null {
  const match = /^([a-z]+)-w(\d+)-d([1-7])$/.exec(value)
  if (!match || !match[1] || !match[2] || !match[3]) return null
  return { trackId: match[1], week: Number(match[2]), day: Number(match[3]) }
}

const CODE_BY_TRACK: Record<string, LanguageCode> = Object.fromEntries(TRACKS.map(track => [track.trackId, track.language]))

type ContentModule = { default: TrackContent }
type AudioModule = { default: AudioManifest }
const contentModules = import.meta.glob<ContentModule>('./*/content.ts')
const audioModules = import.meta.glob<AudioModule>('./*/audio-w*.ts')
const contentCache = new Map<string, Promise<TrackContent>>()

export function loadTrack(trackId: string): Promise<TrackContent> {
  const cached = contentCache.get(trackId)
  if (cached) return cached
  const code = CODE_BY_TRACK[trackId]
  const loader = code ? contentModules[`./${code}/content.ts`] : undefined
  if (!loader) return Promise.reject(new Error('This language is not available yet.'))
  const promise = loader().then(module => module.default)
  promise.catch(() => contentCache.delete(trackId))
  contentCache.set(trackId, promise)
  return promise
}

export const EMPTY_AUDIO: AudioManifest = { src: '', origin: 'ai', reviewed: false, voice: '', clips: {} }

export async function loadAudio(trackId: string, week: number): Promise<AudioManifest> {
  const code = CODE_BY_TRACK[trackId]
  const loader = code ? audioModules[`./${code}/audio-w${week}.ts`] : undefined
  if (!loader) return EMPTY_AUDIO
  try { return (await loader()).default } catch { return EMPTY_AUDIO }
}
