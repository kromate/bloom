// Builds one lesson session (a list of exercises) from a track day. Pure and deterministic for a given seed.
import type { Dialogue, Exercise, LangItem, LangSentence, TrackContent, TrackDay, TrackWeek } from '../types.js'
import { normaliseAnswer, tokenParts } from './grade.js'

export interface GenerateInput {
  content: TrackContent
  dayId: string
  weakItemIds?: string[]
  hasAudio: (clipId: string) => boolean
  seed?: number
}

// ---- Seeded randomness -------------------------------------------------------------------------------------------
type Rng = () => number
function hashString(value: string): number {
  let h = 2166136261
  for (const char of value) { h ^= char.codePointAt(0) ?? 0; h = Math.imul(h, 16777619) }
  return h >>> 0
}
function mulberry32(seed: number): Rng {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
function shuffle<T>(list: readonly T[], rng: Rng): T[] {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1))
    const a = out[i], b = out[j]
    if (a !== undefined && b !== undefined) { out[i] = b; out[j] = a }
  }
  return out
}
function insertAtRandom<T>(list: T[], value: T, rng: Rng): T[] {
  const index = Math.floor(rng() * (list.length + 1))
  return [...list.slice(0, index), value, ...list.slice(index)]
}
const unique = <T>(list: T[]): T[] => [...new Set(list)]

// ---- Content lookups ---------------------------------------------------------------------------------------------
export interface TrackIndex {
  items: Map<string, LangItem>
  sentences: Map<string, LangSentence>
  dialogues: Map<string, Dialogue>
}
export function indexTrack(content: TrackContent): TrackIndex {
  return {
    items: new Map(content.items.map(item => [item.id, item])),
    sentences: new Map(content.sentences.map(sentence => [sentence.id, sentence])),
    dialogues: new Map(content.dialogues.map(dialogue => [dialogue.id, dialogue])),
  }
}
export function findDay(content: TrackContent, dayId: string): { week: TrackWeek; day: TrackDay } | null {
  for (const week of content.weeks) {
    const day = week.days.find(item => item.id === dayId)
    if (day) return { week, day }
  }
  return null
}
/** All days of the track in order (ready weeks only). */
export function orderedDays(content: TrackContent): Array<{ week: TrackWeek; day: TrackDay }> {
  return [...content.weeks]
    .filter(week => week.status === 'ready')
    .sort((a, b) => a.number - b.number)
    .flatMap(week => [...week.days].sort((a, b) => a.day - b.day).map(day => ({ week, day })))
}
/** Item ids of a dialogue line's text (an item, or the items of a sentence). */
export function lineItemIds(index: TrackIndex, textId: string): string[] {
  if (index.items.has(textId)) return [textId]
  return index.sentences.get(textId)?.itemIds ?? []
}
/** Item ids practised by an exercise (used for practisedItemIds and missedItemIds). */
export function exerciseItemIds(index: TrackIndex, exercise: Exercise): string[] {
  switch (exercise.kind) {
    case 'teach': case 'listen-tap': case 'meaning': return [exercise.itemId]
    case 'word-bank': case 'fill-blank': return index.sentences.get(exercise.sentenceId)?.itemIds ?? []
    case 'dictation': case 'speak':
      if (exercise.itemId) return [exercise.itemId]
      return exercise.sentenceId ? index.sentences.get(exercise.sentenceId)?.itemIds ?? [] : []
    case 'match-pairs': return exercise.itemIds
    case 'dialogue': {
      const dialogue = index.dialogues.get(exercise.dialogueId)
      return dialogue ? unique(dialogue.lines.flatMap(line => lineItemIds(index, line.textId))) : []
    }
  }
}

// ---- Generator ---------------------------------------------------------------------------------------------------
const MAX_LEARN = 16
/** Minimum non-teach exercises on a learn day. */
const MIN_LEARN = 12

export function generateSession(input: GenerateInput): Exercise[] {
  const { content, dayId } = input
  const found = findDay(content, dayId)
  if (!found) return []
  const { week, day } = found
  const rng = mulberry32(input.seed ?? hashString(dayId))
  const index = indexTrack(content)
  const english = content.language === 'en'
  const audioOk = (clipId: string) => english || input.hasAudio(clipId)
  const weak = unique(input.weakItemIds ?? []).filter(id => index.items.has(id))

  // Items taught before today (this week first, then earlier weeks), and today's new items.
  const days = orderedDays(content)
  const position = days.findIndex(entry => entry.day.id === dayId)
  const before = position >= 0 ? days.slice(0, position) : []
  const thisWeekEarlier = before.filter(entry => entry.week.number === week.number)
  const earlierWeeks = before.filter(entry => entry.week.number !== week.number)
  const earlierWeekItems = unique(thisWeekEarlier.flatMap(entry => entry.day.newItemIds)).filter(id => index.items.has(id))
  const olderItems = unique(earlierWeeks.flatMap(entry => entry.day.newItemIds)).filter(id => index.items.has(id) && !earlierWeekItems.includes(id))
  const earlierWeekSentences = unique(thisWeekEarlier.flatMap(entry => entry.day.sentenceIds)).filter(id => index.sentences.has(id))
  const newItems = day.newItemIds.filter(id => index.items.has(id))
  const taught = new Set([...olderItems, ...earlierWeekItems, ...newItems])

  // -- Choice helpers --------------------------------------------------------------------------------------------
  const pool = content.items
  const distractorItems = (target: LangItem, count: number, key: 'text' | 'gloss'): LangItem[] => {
    const seen = new Set([normaliseAnswer(target[key])])
    const candidates = pool.filter(item => item.id !== target.id && normaliseAnswer(item.gloss) !== normaliseAnswer(target.gloss) && normaliseAnswer(item.text) !== normaliseAnswer(target.text))
    const rank = (item: LangItem) => (item.pos === target.pos ? 0 : 2) + (taught.has(item.id) ? 0 : 1) + rng() * 1.5
    const ranked = candidates.map(item => ({ item, score: rank(item) })).sort((a, b) => a.score - b.score).map(entry => entry.item)
    const out: LangItem[] = []
    for (const item of ranked) {
      const value = normaliseAnswer(item[key])
      if (seen.has(value)) continue
      seen.add(value); out.push(item)
      if (out.length >= count) break
    }
    return out
  }
  const choiceCount = () => (rng() < 0.6 ? 3 : 2) // distractors: 3–4 options in total
  const itemChoices = (item: LangItem, key: 'text' | 'gloss'): string[] | null => {
    const distractors = distractorItems(item, choiceCount(), key)
    if (distractors.length < 2) return null
    return insertAtRandom(shuffle(distractors.map(entry => entry.id), rng), item.id, rng)
  }

  // -- Exercise builders (return null when content can't support the type) ---------------------------------------
  const listenTap = (itemId: string): Exercise | null => {
    const item = index.items.get(itemId)
    if (!item || !audioOk(itemId)) return null
    const choiceIds = itemChoices(item, 'text')
    return choiceIds ? { kind: 'listen-tap', itemId, choiceIds } : null
  }
  const meaning = (itemId: string, direction: 'to-en' | 'from-en'): Exercise | null => {
    const item = index.items.get(itemId)
    if (!item) return null
    const choiceIds = itemChoices(item, direction === 'to-en' ? 'gloss' : 'text')
    return choiceIds ? { kind: 'meaning', itemId, direction, choiceIds } : null
  }
  const dictationItem = (itemId: string, allowWithoutAudio = false): Exercise | null =>
    index.items.has(itemId) && (allowWithoutAudio || audioOk(itemId)) ? { kind: 'dictation', itemId } : null
  const dictationSentence = (sentenceId: string, allowWithoutAudio = false): Exercise | null =>
    index.sentences.has(sentenceId) && (allowWithoutAudio || audioOk(sentenceId)) ? { kind: 'dictation', sentenceId } : null
  const wordBank = (sentenceId: string, direction: 'to-en' | 'from-en'): Exercise | null => {
    if (english) return null
    const sentence = index.sentences.get(sentenceId)
    if (!sentence) return null
    const correct = direction === 'to-en' ? sentence.glossTokens : sentence.tokens
    if (correct.length < 2) return null
    const used = new Set(correct.map(normaliseAnswer))
    const others = shuffle(content.sentences.filter(other => other.id !== sentenceId), rng)
      .flatMap(other => (direction === 'to-en' ? other.glossTokens : other.tokens))
    const extra: string[] = []
    const want = 2 + Math.floor(rng() * 3)
    for (const token of others) {
      const value = normaliseAnswer(token)
      if (!value || used.has(value)) continue
      used.add(value); extra.push(token)
      if (extra.length >= want) break
    }
    if (extra.length < 2) {
      // Fall back to single-word items for distractor tiles.
      for (const item of shuffle(pool, rng)) {
        const token = direction === 'to-en' ? item.gloss : item.text
        if (token.includes(' ')) continue
        const value = normaliseAnswer(token)
        if (!value || used.has(value)) continue
        used.add(value); extra.push(token)
        if (extra.length >= 2) break
      }
    }
    if (extra.length < 2) return null
    return { kind: 'word-bank', sentenceId, direction, tiles: shuffle([...correct, ...extra], rng) }
  }
  const fillBlank = (sentenceId: string): Exercise | null => {
    const sentence = index.sentences.get(sentenceId)
    if (!sentence || sentence.tokens.length < 2) return null
    const itemTexts = new Set(sentence.itemIds.map(id => normaliseAnswer(index.items.get(id)?.text ?? '')))
    const positions = sentence.tokens
      .map((token, position) => ({ position, core: tokenParts(token).core }))
      .filter(entry => entry.core.length > 1 || itemTexts.has(normaliseAnswer(entry.core)))
    if (!positions.length) return null
    const preferred = positions.filter(entry => itemTexts.has(normaliseAnswer(entry.core)))
    const pickFrom = preferred.length ? preferred : positions
    const blank = pickFrom[Math.floor(rng() * pickFrom.length)]
    if (!blank) return null
    const answer = blank.core
    const capital = answer.charAt(0) !== answer.charAt(0).toLocaleLowerCase()
    const matchCase = (value: string) => (capital ? value.charAt(0).toLocaleUpperCase() + value.slice(1) : value.charAt(0).toLocaleLowerCase() + value.slice(1))
    const inSentence = new Set(sentence.tokens.map(token => normaliseAnswer(tokenParts(token).core)))
    const seen = new Set([normaliseAnswer(answer)])
    const candidates = shuffle([
      ...content.items.filter(item => !item.text.includes(' ')).map(item => item.text),
      ...content.sentences.filter(other => other.id !== sentenceId).flatMap(other => other.tokens.map(token => tokenParts(token).core)),
    ], rng)
    const distractors: string[] = []
    const want = choiceCount()
    for (const candidate of candidates) {
      const value = normaliseAnswer(candidate)
      if (!value || seen.has(value) || inSentence.has(value) || candidate.length < 2) continue
      // Don't lower-case names (or sentence-initial words) to fit a lower-case gap.
      if (!capital && candidate.charAt(0) !== candidate.charAt(0).toLocaleLowerCase()) continue
      seen.add(value); distractors.push(matchCase(candidate))
      if (distractors.length >= want) break
    }
    if (distractors.length < 2) return null
    return { kind: 'fill-blank', sentenceId, blankIndex: blank.position, choices: insertAtRandom(distractors, answer, rng) }
  }
  const matchPairs = (ids: string[]): Exercise | null => {
    const texts = new Set<string>(); const glosses = new Set<string>(); const chosen: string[] = []
    for (const id of ids) {
      const item = index.items.get(id)
      if (!item) continue
      const text = normaliseAnswer(item.text), gloss = normaliseAnswer(item.gloss)
      if (texts.has(text) || glosses.has(gloss)) continue
      texts.add(text); glosses.add(gloss); chosen.push(id)
      if (chosen.length >= 5) break
    }
    return chosen.length >= 3 ? { kind: 'match-pairs', itemIds: chosen } : null
  }
  const speakItem = (itemId: string): Exercise | null => (index.items.has(itemId) ? { kind: 'speak', itemId } : null)
  const speakSentence = (sentenceId: string): Exercise | null => (index.sentences.has(sentenceId) ? { kind: 'speak', sentenceId } : null)

  const recognition = (itemId: string): Exercise | null => listenTap(itemId) ?? meaning(itemId, 'to-en')
  /** Rotating production types for an item; `turn` picks where in the rotation to start. */
  const production = (itemId: string, turn: number): Exercise | null => {
    const sentenceWithItem = content.sentences.find(sentence => sentence.itemIds.includes(itemId) && sentence.itemIds.every(id => taught.has(id)))
    const options: Array<() => Exercise | null> = [
      () => meaning(itemId, 'from-en'),
      () => dictationItem(itemId),
      () => (sentenceWithItem ? fillBlank(sentenceWithItem.id) : null),
      () => (english ? meaning(itemId, 'to-en') : null),
    ]
    for (let step = 0; step < options.length; step += 1) {
      const build = options[(turn + step) % options.length]
      const made = build?.()
      if (made) return made
    }
    return null
  }
  const sentenceExercise = (sentenceId: string, turn: number, allowTypedWithoutAudio = false): Exercise | null => {
    const options: Array<() => Exercise | null> = english
      ? [() => fillBlank(sentenceId), () => dictationSentence(sentenceId, allowTypedWithoutAudio)]
      : [() => wordBank(sentenceId, 'to-en'), () => fillBlank(sentenceId), () => wordBank(sentenceId, 'from-en'), () => dictationSentence(sentenceId, allowTypedWithoutAudio)]
    for (let step = 0; step < options.length; step += 1) {
      const made = options[(turn + step) % options.length]?.()
      if (made) return made
    }
    return null
  }
  /** Mixed practice on an earlier item: any recognition or production type. */
  const mixedItem = (itemId: string, turn: number): Exercise | null => {
    const options: Array<() => Exercise | null> = [
      () => meaning(itemId, 'from-en'),
      () => listenTap(itemId),
      () => dictationItem(itemId),
      () => meaning(itemId, 'to-en'),
    ]
    for (let step = 0; step < options.length; step += 1) {
      const made = options[(turn + step) % options.length]?.()
      if (made) return made
    }
    return null
  }

  /** Earlier items ordered for review: weak first, then this week's, then older weeks. */
  const reviewOrder = (candidates: string[]): string[] => {
    const set = new Set(candidates)
    const weakFirst = weak.filter(id => set.has(id))
    const rest = shuffle(candidates.filter(id => !weakFirst.includes(id)), rng)
    return [...weakFirst, ...rest]
  }

  const exercises = day.kind === 'learn'
    ? learnDay()
    : day.kind === 'review' ? reviewDay() : conversationDay()
  return spreadKinds(dedupe(exercises), rng)

  // ---- Learn day -------------------------------------------------------------------------------------------------
  function learnDay(): Exercise[] {
    const teach: Exercise[] = newItems.map(itemId => ({ kind: 'teach', itemId }))
    // Non-teach exercises: 14, or 16 on days that introduce many items. Teach cards come on top.
    const slots = newItems.length >= 6 ? MAX_LEARN : 14
    const dialogues = day.dialogueIds.filter(id => index.dialogues.has(id)).slice(0, 1)
    const dialogue: Exercise[] = dialogues.map(dialogueId => ({ kind: 'dialogue', dialogueId }))
    const earlierPool = reviewOrder([...earlierWeekItems, ...olderItems.slice(0, 12)])
    // Every new item gets a recognition check soon after its teach card on small days; on big days about 60% do,
    // and the rest are covered first by the match game.
    const recogCount = newItems.length <= 5 ? newItems.length : Math.ceil(newItems.length * 0.6)
    const recogIds = new Set(shuffle(newItems, rng).slice(0, recogCount))
    const recog: Array<Exercise | null> = newItems.map(id => (recogIds.has(id) ? recognition(id) : null))
    const unrecognised = newItems.filter((id, at) => !recog[at])
    const matchSource = unique([...unrecognised, ...shuffle(newItems, rng), ...earlierPool])
    const match = matchPairs(matchSource.length >= 3 ? matchSource : newItems)
    const speakTargets = [
      ...day.sentenceIds.filter(id => index.sentences.has(id)).map(id => () => speakSentence(id)),
      ...newItems.map(id => () => speakItem(id)),
    ]
    const speaks: Exercise[] = []
    for (const build of shuffle(speakTargets, rng)) {
      const made = build()
      if (made) speaks.push(made)
      if (speaks.length >= 2) break
    }
    let remaining = Math.max(0, slots - dialogue.length - (match ? 1 : 0) - Math.min(1, speaks.length) - recog.filter(Boolean).length)
    const secondSpeak = remaining > 4 ? speaks[1] : undefined
    if (secondSpeak) remaining -= 1
    const reuseTarget = earlierPool.length || earlierWeekSentences.length ? Math.min(Math.round(slots * 0.3), Math.floor(remaining / 2)) : 0
    const productionQueue: Exercise[] = []
    newItems.forEach((id, turn) => { const made = production(id, turn + Math.floor(rng() * 3)); if (made) productionQueue.push(made) })
    const sentenceQueue: Exercise[] = []
    day.sentenceIds.forEach((id, turn) => { const made = sentenceExercise(id, turn + Math.floor(rng() * 4)); if (made) sentenceQueue.push(made) })
    const reuseQueue: Exercise[] = []
    const reuseSentences = shuffle(earlierWeekSentences, rng)
    earlierPool.forEach((id, turn) => {
      if (reuseQueue.length >= reuseTarget + 2) return
      if (turn % 3 === 2 && reuseSentences.length) {
        const sentenceId = reuseSentences.shift()
        const made = sentenceId ? sentenceExercise(sentenceId, turn) : null
        if (made) { reuseQueue.push(made); return }
      }
      const made = mixedItem(id, turn + Math.floor(rng() * 4))
      if (made) reuseQueue.push(made)
    })

    // Fill the remaining slots round-robin: sentences, item production, reuse (capped at about a third), second speak.
    const extra: Exercise[] = []
    let reuseUsed = 0
    let guard = 0
    while (remaining > 0 && guard < 64) {
      guard += 1
      let added = false
      const sentence = sentenceQueue.shift()
      if (sentence && remaining > 0) { extra.push(sentence); remaining -= 1; added = true }
      const prod = productionQueue.shift()
      if (prod && remaining > 0) { extra.push(prod); remaining -= 1; added = true }
      if (reuseUsed < reuseTarget && remaining > 0) {
        const reuse = reuseQueue.shift()
        if (reuse) { extra.push(reuse); reuseUsed += 1; remaining -= 1; added = true }
      }
      if (!added) break
    }
    // Keep sessions at a useful length: top up with leftover reuse, then second-direction practice on new items.
    let total = recog.filter(Boolean).length + extra.length + dialogue.length + (match ? 1 : 0) + (speaks[0] ? 1 : 0) + (secondSpeak ? 1 : 0)
    while (total < MIN_LEARN && reuseQueue.length) { const next = reuseQueue.shift(); if (next) { extra.push(next); total += 1 } }
    let turn = 0
    while (total < MIN_LEARN && turn < newItems.length * 3) {
      const id = newItems[turn % newItems.length]
      const made = id ? mixedItem(id, turn + 1) : null
      if (made && !extra.some(entry => sameExercise(entry, made))) { extra.push(made); total += 1 }
      turn += 1
    }

    // Order: teach → recognition, interleaving one practice item after each new item from the second onward.
    const head: Exercise[] = []
    const tailPool = [...extra]
    newItems.forEach((id, position) => {
      const teachCard = teach[position]
      if (teachCard) head.push(teachCard)
      const recogCard = recog[position]
      if (recogCard) head.push(recogCard)
      if (position >= 1) {
        // Prefer an exercise whose items have all been taught by now.
        const taughtSoFar = new Set([...olderItems, ...earlierWeekItems, ...newItems.slice(0, position + 1)])
        const ready = tailPool.findIndex(entry => exerciseItemIds(index, entry).every(item => taughtSoFar.has(item)))
        if (ready >= 0) { const [picked] = tailPool.splice(ready, 1); if (picked) head.push(picked) }
      }
    })
    if (match) head.push(match)
    let tail = shuffle(tailPool, rng)
    const firstSpeak = speaks[0]
    if (firstSpeak) tail = insertAtRandom(tail, firstSpeak, rng)
    if (secondSpeak) tail = [...tail, secondSpeak]
    return [...head, ...tail, ...dialogue]
  }

  // ---- Review day ------------------------------------------------------------------------------------------------
  function reviewDay(): Exercise[] {
    const weekItems = reviewOrder([...earlierWeekItems, ...newItems])
    const itemsPool = weekItems.length ? weekItems : reviewOrder(olderItems)
    const sentencePool = shuffle(unique([...earlierWeekSentences, ...day.sentenceIds]).filter(id => index.sentences.has(id)), rng)
    const target = 15
    const out: Exercise[] = []
    // Spelling: at least three typed answers (audio dictation, or "write it" when there's no audio).
    const typed: Exercise[] = []
    for (const id of itemsPool) {
      if (typed.length >= 3) break
      const made = dictationItem(id, true)
      if (made) typed.push(made)
    }
    const typedSentence = sentencePool[0] ? dictationSentence(sentencePool[0], true) : null
    if (typedSentence) typed.push(typedSentence)
    out.push(...typed)
    const match = matchPairs(itemsPool.slice(0, 8))
    if (match) out.push(match)
    const speakTarget = sentencePool[1] ? speakSentence(sentencePool[1]) : itemsPool[0] ? speakItem(itemsPool[0]) : null
    if (speakTarget) out.push(speakTarget)
    let turn = 0
    const sentences = sentencePool.slice(1)
    let cursor = 0
    while (out.length < target && turn < 60) {
      if (turn % 3 === 1 && sentences.length) {
        const sentenceId = sentences[(turn / 3 | 0) % sentences.length]
        const made = sentenceId ? sentenceExercise(sentenceId, turn) : null
        if (made && !out.some(entry => sameExercise(entry, made))) out.push(made)
      } else if (itemsPool.length) {
        const id = itemsPool[cursor % itemsPool.length]
        cursor += 1
        const made = id ? mixedItem(id, turn) : null
        if (made && !out.some(entry => sameExercise(entry, made))) out.push(made)
      }
      turn += 1
    }
    // Weak items lead; the rest is shuffled, with the match game in the middle.
    const [first, ...rest] = out
    return first ? [first, ...shuffle(rest, rng)] : []
  }

  // ---- Conversation day ------------------------------------------------------------------------------------------
  function conversationDay(): Exercise[] {
    const out: Exercise[] = []
    const dialogues = day.dialogueIds.map(id => index.dialogues.get(id)).filter((entry): entry is Dialogue => Boolean(entry))
    const allItems = unique(dialogues.flatMap(dialogue => dialogue.lines.flatMap(line => lineItemIds(index, line.textId)))).filter(id => index.items.has(id))
    // Warm-up match game over the conversation's words when there is room.
    const match = matchPairs(reviewOrder(allItems))
    if (match && dialogues.length < 3) out.push(match)
    dialogues.forEach((dialogue, position) => {
      const textIds = unique(dialogue.lines.map(line => line.textId))
      const warm: Exercise[] = []
      const warmCount = dialogues.length > 2 ? 2 : 3
      for (const [turn, textId] of shuffle(textIds, rng).entries()) {
        if (warm.length >= warmCount) break
        const made = index.items.has(textId)
          ? recognition(textId)
          : english ? fillBlank(textId) : (wordBank(textId, 'to-en') ?? fillBlank(textId))
        if (made) warm.push(made)
        else if (turn > textIds.length) break
      }
      out.push(...warm, { kind: 'dialogue', dialogueId: dialogue.id })
      const learnerLines = unique(dialogue.lines.filter(line => line.speaker === 'learner').map(line => line.textId))
      const perDialogue = dialogues.length > 1 ? 1 : 2
      const keyLines = (learnerLines.length > 2 ? [learnerLines[learnerLines.length - 1], learnerLines[0]] : [...learnerLines].reverse()).slice(0, perDialogue)
      for (const textId of keyLines) {
        if (!textId) continue
        const made = index.items.has(textId) ? speakItem(textId) : speakSentence(textId)
        if (made) out.push(made)
      }
      if (position === 0 && dialogues.length === 1 && out.length < 10) {
        // A single short dialogue: add a little typed and listening practice before the speaking.
        const extra = reviewOrder(allItems).slice(0, 10 - out.length)
        extra.forEach((id, turn) => { const made = mixedItem(id, turn + 1); if (made) out.splice(Math.min(out.length, 1 + turn), 0, made) })
      }
    })
    if (!dialogues.length) return reviewDay()
    // Sentence practice before the first conversation (today's sentences, then this week's), so a
    // conversation day is a full session of about 12 to 18 steps and not just two dialogues.
    const dialogueTexts = new Set(dialogues.flatMap(dialogue => dialogue.lines.map(line => line.textId)))
    const outside = (ids: string[]) => ids.filter(id => index.sentences.has(id) && !dialogueTexts.has(id))
    const todays = outside(unique(day.sentenceIds))
    const practice = unique([...shuffle(todays, rng), ...shuffle(outside(earlierWeekSentences), rng)])
    const room = Math.max(0, Math.min(practice.length, 15 - out.length, 6))
    const sentenceSteps: Exercise[] = []
    const offset = Math.floor(rng() * 4)
    for (const [turn, sentenceId] of practice.entries()) {
      if (sentenceSteps.length >= room) break
      const made = sentenceExercise(sentenceId, turn + offset)
      if (made && !out.some(entry => sameExercise(entry, made)) && !sentenceSteps.some(entry => sameExercise(entry, made))) sentenceSteps.push(made)
    }
    const firstDialogue = out.findIndex(entry => entry.kind === 'dialogue')
    const warmEnd = firstDialogue >= 0 ? Math.max(0, firstDialogue - (dialogues.length > 2 ? 2 : 3)) : 0
    out.splice(warmEnd, 0, ...sentenceSteps)
    return out
  }
}

// ---- Helpers -----------------------------------------------------------------------------------------------------
function sameExercise(a: Exercise, b: Exercise): boolean {
  return JSON.stringify(exerciseKey(a)) === JSON.stringify(exerciseKey(b))
}
function exerciseKey(exercise: Exercise): string {
  switch (exercise.kind) {
    case 'teach': return `teach:${exercise.itemId}`
    case 'listen-tap': return `listen:${exercise.itemId}`
    case 'meaning': return `meaning:${exercise.direction}:${exercise.itemId}`
    case 'word-bank': return `wb:${exercise.direction}:${exercise.sentenceId}`
    case 'fill-blank': return `fill:${exercise.sentenceId}`
    case 'dictation': return `dict:${exercise.itemId ?? ''}:${exercise.sentenceId ?? ''}`
    case 'match-pairs': return `match:${exercise.itemIds.join(',')}`
    case 'speak': return `speak:${exercise.itemId ?? ''}:${exercise.sentenceId ?? ''}`
    case 'dialogue': return `dialogue:${exercise.dialogueId}`
  }
}
function dedupe(list: Exercise[]): Exercise[] {
  const seen = new Set<string>()
  return list.filter(entry => { const key = exerciseKey(entry); if (seen.has(key)) return false; seen.add(key); return true })
}
/** Avoid two identical non-teach kinds in a row where a later swap fixes it; teach order and the final dialogue stay put. */
function spreadKinds(list: Exercise[], _rng: Rng): Exercise[] {
  const out = [...list]
  for (let i = 1; i < out.length - 1; i += 1) {
    const prev = out[i - 1], cur = out[i]
    if (!prev || !cur || cur.kind === 'teach' || prev.kind !== cur.kind || cur.kind === 'dialogue') continue
    // Swap with the next later exercise of a different kind that isn't a teach card or dialogue, keeping teach-before-test.
    for (let j = i + 1; j < out.length; j += 1) {
      const candidate = out[j]
      if (!candidate || candidate.kind === 'teach' || candidate.kind === 'dialogue' || candidate.kind === cur.kind) continue
      if (out.slice(i, j).some(entry => entry.kind === 'teach')) break
      out[i] = candidate; out[j] = cur
      break
    }
  }
  return out
}
