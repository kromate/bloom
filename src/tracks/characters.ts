// Original Bloom cast. Art lives in public/characters/<id>.svg (one neutral bust per character, ~1:1, transparent background).
// Mood changes (happy/thinking) are CSS motion on the same image, so no extra art is needed.

export interface BloomCharacter {
  id: string
  name: string
  /** One-line role shown in dialogues and on the landing page. */
  role: string
  /** Track ids this character appears in. Pip appears everywhere. */
  trackIds: string[]
  /** Accent colour used for their chat bubble edge and name label (must pass 4.5:1 on white for text). */
  color: string
}

export const CHARACTERS: BloomCharacter[] = [
  { id: 'pip', name: 'Pip', role: 'Your Bloom guide', trackIds: [], color: '#1f5f8b' },
  { id: 'tola', name: 'Mama Tola', role: 'Runs a fabric stall in Ibadan', trackIds: ['yoruba'], color: '#9a3b12' },
  { id: 'tunde', name: 'Tunde', role: 'University student in Lagos', trackIds: ['yoruba', 'english'], color: '#1d6b52' },
  { id: 'chidi', name: 'Chidi', role: 'Runs a phone repair shop in Enugu', trackIds: ['igbo'], color: '#6b3fa0' },
  { id: 'ada', name: 'Ada', role: "Chidi's younger sister, studying nursing", trackIds: ['igbo'], color: '#a3335b' },
  { id: 'aisha', name: 'Aisha', role: 'Tailor in Kano', trackIds: ['hausa'], color: '#0f6e78' },
  { id: 'musa', name: 'Malam Musa', role: 'Retired teacher in Zaria', trackIds: ['hausa'], color: '#7a5a12' },
  { id: 'ekaette', name: 'Ekaette', role: 'Nurse in Uyo', trackIds: ['ibibio'], color: '#b02e2e' },
  { id: 'baraka', name: 'Baraka', role: 'Tour guide in Mombasa', trackIds: ['swahili'], color: '#0b6b8a' },
  { id: 'neema', name: 'Neema', role: 'Runs a café in Dar es Salaam', trackIds: ['swahili'], color: '#8a4b0b' },
  { id: 'bisi', name: 'Mrs Bisi', role: 'Office manager in Abuja', trackIds: ['english'], color: '#3a4f9a' },
]

export function characterById(id: string): BloomCharacter | undefined {
  return CHARACTERS.find(item => item.id === id)
}
