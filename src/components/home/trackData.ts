// Shared helpers for screens that show language-track content (home, week plan, onboarding).
import { shallowRef, watch } from 'vue'
import { loadTrack } from '../../tracks/registry.js'
import type { TrackContent, TrackDay, TrackWeek } from '../../tracks/types.js'

export interface ShownWord { id: string; text: string; gloss: string }

/** Loads track content for every id the getter returns (each once), keeping results in a shallow record. */
export function useTrackContents(ids: () => string[]) {
  const contents = shallowRef<Record<string, TrackContent>>({})
  const errors = shallowRef<Record<string, string>>({})
  const pending = new Set<string>()
  watch(ids, list => {
    for (const id of list) {
      if (contents.value[id] || pending.has(id)) continue
      pending.add(id)
      loadTrack(id)
        .then(content => { contents.value = { ...contents.value, [id]: content } })
        .catch((cause: unknown) => { errors.value = { ...errors.value, [id]: cause instanceof Error ? cause.message : 'This language could not be loaded.' } })
        .finally(() => pending.delete(id))
    }
  }, { immediate: true })
  return { contents, errors }
}

export function findDay(content: TrackContent | undefined, dayId: string | null | undefined): { week: TrackWeek; day: TrackDay } | null {
  if (!content || !dayId) return null
  for (const week of content.weeks) { const day = week.days.find(item => item.id === dayId); if (day) return { week, day } }
  return null
}

/** The real words a day teaches; review and conversation days show the sentences they practise instead. */
export function dayWords(content: TrackContent | undefined, day: TrackDay | undefined): ShownWord[] {
  if (!content || !day) return []
  const items = day.newItemIds.map(id => content.items.find(item => item.id === id)).filter((item): item is NonNullable<typeof item> => item !== undefined).map(item => ({ id: item.id, text: item.text, gloss: item.gloss }))
  if (items.length) return items
  return day.sentenceIds.map(id => content.sentences.find(sentence => sentence.id === id)).filter((sentence): sentence is NonNullable<typeof sentence> => sentence !== undefined).map(sentence => ({ id: sentence.id, text: sentence.tokens.join(' '), gloss: sentence.gloss }))
}

export const dayKindLabel = (kind: TrackDay['kind']): string => kind === 'review' ? 'Review day' : kind === 'conversation' ? 'Conversation' : 'New words'
export const dayPath = (trackId: string, dayId: string): string => `/learn/${encodeURIComponent(trackId)}/${encodeURIComponent(dayId)}`

/** Each language's lead character (BRAND.md §9): the face shown on its surfaces. */
const LEAD_CHARACTERS: Record<string, string> = { yoruba: 'tola', igbo: 'chidi', hausa: 'aisha', swahili: 'baraka', ibibio: 'ekaette', english: 'bisi' }
export const leadCharacter = (trackId: string): string => LEAD_CHARACTERS[trackId] ?? 'pip'
