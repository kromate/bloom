import { safeMediaUrl } from '../lessonExperience.js'

export interface BundledNarration { locale: string; transcript: string; url: string; voiceName: string; accent?: string }
export interface BuiltInNarration { url: string; voiceName: string; accent: string }

// Publisher-owned English practice clips. Each entry must contain the exact lesson transcript and locale.
// A URL is shown only for that exact pair, so revised lesson text cannot play an older recording.
export const bundledNarrations: BundledNarration[] = [
  {
    "locale": "en-GB",
    "transcript": "Receptionist: River House, how can I help? Caller: I would like a room for Friday the eighteenth of July. Receptionist: We have a single room at eighty pounds. Breakfast begins at seven, and your workshop starts at nine thirty. Caller: Good. Is the deposit eighteen pounds? Receptionist: It is forty-eight pounds. Caller: Forty-eight, understood. Please book it under the name Kemi Adebayo.",
    "url": "https://firebasestorage.googleapis.com/v0/b/goalmatics-prod.firebasestorage.app/o/accounts%2FtcGHgY62tebsnRr4AMqNRu0XVCo1%2Fcreative-generations%2F02011e7b-30b8-40e3-ba49-d007b6f0d7f3%2Fmedia?alt=media&token=092b86b4-48b4-4561-aad1-c080966f63b9",
    "voiceName": "Kore"
  },
  {
    "locale": "en-GB",
    "transcript": "Mara: We could compare bicycle use before and after the new lane opened. Dev: I like that, but the travel office cannot send its data until next month. Our presentation is in two weeks. Mara: Then perhaps café prices? Dev: That gives us numbers, but not enough to discuss. What about library attendance? The library already publishes hourly counts. Mara: Yes. Let us study library attendance and compare mornings with evenings. I will download the counts today, and you can draft the chart.",
    "url": "https://firebasestorage.googleapis.com/v0/b/goalmatics-prod.firebasestorage.app/o/accounts%2FtcGHgY62tebsnRr4AMqNRu0XVCo1%2Fcreative-generations%2Fafe872bb-21fb-4024-9c17-6448dcff5f10%2Fmedia?alt=media&token=789af83f-4b2e-468b-bc8c-ae9e63d42dc4",
    "voiceName": "Kore"
  },
  {
    "locale": "en-GB",
    "transcript": "Our pilot compares three roofs during the hottest month. Small sensors record surface temperatures every ten minutes. The first roof is dark metal, the second has a pale reflective coating, and the third is shaded by lightweight panels. The shaded roof sits above the campus library. We also record indoor temperature, but energy use is not part of this first study. At the end of August, the team will compare midday peaks rather than daily averages.",
    "url": "https://firebasestorage.googleapis.com/v0/b/goalmatics-prod.firebasestorage.app/o/accounts%2FtcGHgY62tebsnRr4AMqNRu0XVCo1%2Fcreative-generations%2F46813f6d-f2b2-4de7-b3e7-b6b0de235227%2Fmedia?alt=media&token=60d91806-a30c-4196-8912-58f3784e991c",
    "voiceName": "Kore"
  },
  {
    "locale": "en-GB",
    "transcript": "Welcome to the Field Research Centre. From the entrance, walk straight through reception and enter the central corridor. The café is the second door on your right. Directly opposite it is the archive. Do not enter the archive today. Continue past the café and turn left when you reach the stairs. The equipment desk is at the top of those stairs. The seminar room is farther along the ground-floor corridor, beyond the archive.",
    "url": "https://firebasestorage.googleapis.com/v0/b/goalmatics-prod.firebasestorage.app/o/accounts%2FtcGHgY62tebsnRr4AMqNRu0XVCo1%2Fcreative-generations%2F0c23af93-5553-4d1d-8028-11acaab5e9e2%2Fmedia?alt=media&token=5f7df64b-1ba8-41bd-9a9e-57f3b7577177",
    "voiceName": "Kore"
  },
  {
    "locale": "en-GB",
    "transcript": "I usually study early in the morning because I can concentrate before messages start arriving. If I have a difficult reading assignment, I begin around seven and keep the evening for simpler review.",
    "url": "https://firebasestorage.googleapis.com/v0/b/goalmatics-prod.firebasestorage.app/o/accounts%2FtcGHgY62tebsnRr4AMqNRu0XVCo1%2Fcreative-generations%2F77874e99-9f4c-4627-bfe8-78889e9a2f59%2Fmedia?alt=media&token=555fa204-ea40-4013-8496-c3272fcc7f6a",
    "voiceName": "Kore"
  },
  {
    "locale": "en-GB",
    "transcript": "I would encourage it, but I would not make the same requirement for every subject. Field observation can make environmental science concrete, whereas some mathematics courses may gain more from a problem workshop. The principle should be meaningful application, with the form chosen by the course rather than by a universal rule.",
    "url": "https://firebasestorage.googleapis.com/v0/b/goalmatics-prod.firebasestorage.app/o/accounts%2FtcGHgY62tebsnRr4AMqNRu0XVCo1%2Fcreative-generations%2F33f9efde-4321-4cbd-adee-4d29a9c79475%2Fmedia?alt=media&token=29425619-01a5-44e4-8f34-c9d68914c0a2",
    "voiceName": "Kore"
  },
  {
    "locale": "en-GB",
    "transcript": "Assistant: Greenway Community Centre. Caller: Hello, I am Amara Okeke. I wanted the Tuesday photography class. Assistant: That class is full, but pottery has a place on Thursday evening. Caller: Thursday pottery sounds good. Assistant: The monthly fee is thirty-six pounds, including materials for the first session. Caller: Please book that. My surname is O K E K E.",
    "url": "https://firebasestorage.googleapis.com/v0/b/goalmatics-prod.firebasestorage.app/o/accounts%2FtcGHgY62tebsnRr4AMqNRu0XVCo1%2Fcreative-generations%2Fbba9576a-df57-44c5-9f4c-93200bc8552b%2Fmedia?alt=media&token=c510070d-e6a4-4354-b70c-4567b922872d",
    "voiceName": "Kore"
  },
  {
    "locale": "en-GB",
    "transcript": "Attention, please. The escalator to platform four is closed this morning. From the station entrance, continue through the ticket hall and take the left-hand passage. Cross the footbridge, then use the lift immediately on your right. The stairs beside platform two do not lead to platform four. The café and help desk remain open as usual.",
    "url": "https://firebasestorage.googleapis.com/v0/b/goalmatics-prod.firebasestorage.app/o/accounts%2FtcGHgY62tebsnRr4AMqNRu0XVCo1%2Fcreative-generations%2F1c368756-1d67-417a-8518-12f5d5fd85b5%2Fmedia?alt=media&token=b25052c2-1fd9-4fa8-a319-91d272bfc732",
    "voiceName": "Kore"
  },
  {
    "locale": "en-GB",
    "transcript": "Lina: The safety session is booked for Monday morning, but that is when the weekly deliveries arrive. Half the warehouse team may miss it. Sam: I chose the morning because people concentrate better before the late shift. Lina: Could we use Friday afternoon instead? No deliveries are scheduled then. Sam: How about a compromise? We hold it Friday afternoon and send a short follow-up guide for anyone who needs to review the steps. Lina: Agreed. I will confirm the room.",
    "url": "https://firebasestorage.googleapis.com/v0/b/goalmatics-prod.firebasestorage.app/o/accounts%2FtcGHgY62tebsnRr4AMqNRu0XVCo1%2Fcreative-generations%2F5326259f-f111-4f1e-a284-755f15e7a5df%2Fmedia?alt=media&token=41f5737f-70a7-47a1-8b93-cf6a2a9d84ef",
    "voiceName": "Kore"
  },
  {
    "locale": "en-GB",
    "transcript": "First, collect the blue recycling bags from each floor at closing time. Before you weigh them, remove any food scraps and place those scraps in the green bin. Glass must never go into the blue bags. Once a bag is clean, weigh it and enter the figure on the tablet. Finally, move the labelled bag to the locked store beside the loading bay. The collection driver arrives every Wednesday morning.",
    "url": "https://firebasestorage.googleapis.com/v0/b/goalmatics-prod.firebasestorage.app/o/accounts%2FtcGHgY62tebsnRr4AMqNRu0XVCo1%2Fcreative-generations%2F19f8e430-aabc-4de7-8cc5-8297e57273eb%2Fmedia?alt=media&token=7f518287-2254-4304-bed7-42ff763341cd",
    "voiceName": "Kore"
  },
  {
    "locale": "en-GB",
    "transcript": "I use buses about three times a week, mainly for journeys into the city centre where parking is difficult. I would use them more often if evening services were more predictable, because I sometimes finish work after the last frequent bus.",
    "url": "https://firebasestorage.googleapis.com/v0/b/goalmatics-prod.firebasestorage.app/o/accounts%2FtcGHgY62tebsnRr4AMqNRu0XVCo1%2Fcreative-generations%2F0fd5d7e3-1f20-40df-ae56-3b35c580b539%2Fmedia?alt=media&token=d68b24e0-b4fc-4df5-88b7-b7930634dd7b",
    "voiceName": "Kore"
  },
  {
    "locale": "en-GB",
    "transcript": "People probably ask neighbours less often for technical information because a tutorial is immediately available online. However, local advice remains valuable when the problem depends on the building or area, such as a water supply interruption. The balance may therefore depend on whether the knowledge is general or tied to a particular place.",
    "url": "https://firebasestorage.googleapis.com/v0/b/goalmatics-prod.firebasestorage.app/o/accounts%2FtcGHgY62tebsnRr4AMqNRu0XVCo1%2Fcreative-generations%2Fb50add30-c641-4ebe-88a7-f87334e7222a%2Fmedia?alt=media&token=6ec184a6-6136-468f-8e7b-3d659749c741",
    "voiceName": "Kore"
  },
  {
    "locale": "en-GB",
    "transcript": "A: Hello. I'm Kemi. What's your name?\nB: My name is Tomas. Nice to meet you.\nA: Nice to meet you, too. Where are you from, Tomas?\nB: I'm from Poland, but I live in Leeds now. How do you spell your name?\nA: K-E-M-I.",
    "url": "https://firebasestorage.googleapis.com/v0/b/goalmatics-prod.firebasestorage.app/o/accounts%2FtcGHgY62tebsnRr4AMqNRu0XVCo1%2Fcreative-generations%2Fdc4135b3-bb64-4d2a-bb8c-20491d01a74c%2Fmedia?alt=media&token=357a158d-e8d1-4ce9-ab1b-3b304b5f8d51",
    "voiceName": "Kore"
  }
]

const keyed = new Map(bundledNarrations.map(entry => [JSON.stringify([entry.locale, entry.transcript]), entry]))

export function builtInNarration(item: { locale: string; transcript: string }): BuiltInNarration | null {
  const entry = keyed.get(JSON.stringify([item.locale, item.transcript]))
  const url = safeMediaUrl(entry?.url)
  if (!entry || !url || !/^en(?:-|$)/i.test(String(item.locale || ''))) return null
  return { url, voiceName: entry.voiceName || 'AI voice', accent: entry.accent || 'English' }
}
