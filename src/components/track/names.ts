import { TRACKS } from '../../tracks/registry.js'
import type { TrackContent } from '../../tracks/types.js'

/** The one display name for a track's language (BRAND.md §1): Yorùbá, Igbo, Hausa, Kiswahili, Ibibio, English. */
export function displayNameOf(content: Pick<TrackContent, 'language' | 'name'>): string {
  return TRACKS.find(track => track.language === content.language)?.displayName ?? content.name
}

/** Each language's lead character, used when a lesson has no dialogue speaker of its own (BRAND.md §9 rule 5). */
export const LEAD_CHARACTER: Record<string, string> = {
  yoruba: 'tola', igbo: 'chidi', hausa: 'aisha', swahili: 'baraka', ibibio: 'ekaette', english: 'bisi',
}
