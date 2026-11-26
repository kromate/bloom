// Content checks for a track. Pure function, no DOM. Returns human-readable problems (empty = fine).
import type { TrackContent } from '../types.js'
import { characterById } from '../characters.js'

export function validateTrack(content: TrackContent): string[] {
  const problems: string[] = []
  const add = (message: string) => problems.push(message)
  const where = `${content.trackId || content.language}`

  // -- Duplicate ids and glosses -----------------------------------------------------------------------------------
  const duplicates = (label: string, ids: string[]) => {
    const seen = new Set<string>()
    for (const id of ids) {
      if (!id) add(`${where}: a ${label} has an empty id.`)
      else if (seen.has(id)) add(`${where}: duplicate ${label} id "${id}".`)
      seen.add(id)
    }
  }
  duplicates('item', content.items.map(item => item.id))
  duplicates('sentence', content.sentences.map(sentence => sentence.id))
  duplicates('dialogue', content.dialogues.map(dialogue => dialogue.id))
  const itemIds = new Set(content.items.map(item => item.id))
  const sentenceIds = new Set(content.sentences.map(sentence => sentence.id))
  const dialogueIds = new Set(content.dialogues.map(dialogue => dialogue.id))
  for (const id of sentenceIds) if (itemIds.has(id)) add(`${where}: id "${id}" is used by both an item and a sentence (audio clips need unique ids).`)

  const glossKey = (gloss: string) => gloss.trim().toLocaleLowerCase()
  const glossOwner = new Map<string, string>()
  for (const item of content.items) {
    const key = glossKey(item.gloss)
    if (!key) { add(`${where}: item "${item.id}" has an empty gloss.`); continue }
    const owner = glossOwner.get(key)
    if (owner) add(`${where}: items "${owner}" and "${item.id}" share the gloss "${item.gloss}" (glosses must be unique for choices).`)
    else glossOwner.set(key, item.id)
  }

  // -- NFC and text shape ------------------------------------------------------------------------------------------
  const nfc = (label: string, text: string | undefined) => {
    if (text !== undefined && text !== text.normalize('NFC')) add(`${where}: ${label} is not NFC-normalised: "${text}".`)
  }
  nfc('nativeName', content.nativeName)
  content.letters.forEach(letter => nfc(`keyboard letter`, letter))
  for (const item of content.items) {
    if (!item.text.trim()) add(`${where}: item "${item.id}" has empty text.`)
    nfc(`item "${item.id}" text`, item.text)
    item.accept?.forEach(value => nfc(`item "${item.id}" accepted spelling`, value))
    nfc(`item "${item.id}" example`, item.example?.text)
  }
  for (const sentence of content.sentences) {
    if (!sentence.tokens.length) add(`${where}: sentence "${sentence.id}" has no tokens.`)
    sentence.tokens.forEach(token => {
      nfc(`sentence "${sentence.id}" token`, token)
      if (!token.trim() || /\s/.test(token)) add(`${where}: sentence "${sentence.id}" has a token with spaces or nothing in it: "${token}".`)
    })
    if (!sentence.glossTokens.length) add(`${where}: sentence "${sentence.id}" has no glossTokens.`)
    else if (sentence.glossTokens.join(' ') !== sentence.gloss) add(`${where}: sentence "${sentence.id}" glossTokens do not join to its gloss ("${sentence.glossTokens.join(' ')}" vs "${sentence.gloss}").`)
    for (const id of sentence.itemIds) if (!itemIds.has(id)) add(`${where}: sentence "${sentence.id}" references unknown item "${id}".`)
  }
  for (const week of content.weeks) week.canSay.forEach(entry => nfc(`week ${week.number} "can say" text`, entry.text))

  // -- Characters --------------------------------------------------------------------------------------------------
  for (const id of content.characterIds) if (!characterById(id)) add(`${where}: unknown character "${id}" in characterIds.`)

  // -- Dialogues ---------------------------------------------------------------------------------------------------
  const textExists = (id: string) => itemIds.has(id) || sentenceIds.has(id)
  for (const dialogue of content.dialogues) {
    if (!dialogue.lines.length) add(`${where}: dialogue "${dialogue.id}" has no lines.`)
    dialogue.lines.forEach((line, position) => {
      const label = `dialogue "${dialogue.id}" line ${position + 1}`
      if (line.speaker !== 'learner' && !characterById(line.speaker)) add(`${where}: ${label} has unknown speaker "${line.speaker}".`)
      if (!textExists(line.textId)) add(`${where}: ${label} references unknown text "${line.textId}".`)
      for (const id of line.distractorIds ?? []) if (!textExists(id)) add(`${where}: ${label} references unknown distractor "${id}".`)
      if (line.speaker === 'learner') {
        const count = line.distractorIds?.length ?? 0
        if (count !== 2) add(`${where}: ${label} (learner) needs exactly 2 distractors, has ${count}.`)
        if (line.distractorIds?.includes(line.textId)) add(`${where}: ${label} (learner) lists its own answer as a distractor.`)
      }
    })
  }

  // -- Weeks and days ----------------------------------------------------------------------------------------------
  const weekNumbers = new Set<number>()
  const dayIdsSeen = new Set<string>()
  const taught = new Set<string>()
  const sortedWeeks = [...content.weeks].sort((a, b) => a.number - b.number)
  for (const week of sortedWeeks) {
    if (weekNumbers.has(week.number)) add(`${where}: duplicate week number ${week.number}.`)
    weekNumbers.add(week.number)
    if (week.status === 'ready' && week.days.length !== 7) add(`${where}: week ${week.number} is ready but has ${week.days.length} days (needs 7).`)
    const dayNumbers = new Set<number>()
    for (const day of [...week.days].sort((a, b) => a.day - b.day)) {
      const label = `week ${week.number} day ${day.day} ("${day.id}")`
      if (dayNumbers.has(day.day)) add(`${where}: week ${week.number} has two days numbered ${day.day}.`)
      dayNumbers.add(day.day)
      if (dayIdsSeen.has(day.id)) add(`${where}: duplicate day id "${day.id}".`)
      dayIdsSeen.add(day.id)
      const expectedId = `${content.trackId}-w${week.number}-d${day.day}`
      if (day.id !== expectedId) add(`${where}: ${label} should have id "${expectedId}".`)
      if (day.kind !== 'learn' && day.newItemIds.length) add(`${where}: ${label} is a ${day.kind} day but introduces new items.`)
      for (const id of day.newItemIds) {
        if (!itemIds.has(id)) add(`${where}: ${label} introduces unknown item "${id}".`)
        else if (taught.has(id)) add(`${where}: ${label} introduces item "${id}" that was already taught.`)
      }
      day.newItemIds.forEach(id => taught.add(id))
      for (const id of day.sentenceIds) {
        const sentence = content.sentences.find(entry => entry.id === id)
        if (!sentence) { add(`${where}: ${label} references unknown sentence "${id}".`); continue }
        const missing = sentence.itemIds.filter(item => itemIds.has(item) && !taught.has(item))
        if (missing.length) add(`${where}: ${label} uses sentence "${id}" before teaching ${missing.map(item => `"${item}"`).join(', ')}.`)
      }
      for (const id of day.dialogueIds) {
        if (!dialogueIds.has(id)) { add(`${where}: ${label} references unknown dialogue "${id}".`); continue }
        const dialogue = content.dialogues.find(entry => entry.id === id)
        const lineItems = new Set<string>()
        for (const line of dialogue?.lines ?? []) {
          if (itemIds.has(line.textId)) lineItems.add(line.textId)
          else content.sentences.find(entry => entry.id === line.textId)?.itemIds.forEach(item => lineItems.add(item))
        }
        const missing = [...lineItems].filter(item => itemIds.has(item) && !taught.has(item))
        if (missing.length) add(`${where}: ${label} plays dialogue "${id}" before teaching ${missing.map(item => `"${item}"`).join(', ')}.`)
      }
    }
  }
  return problems
}
