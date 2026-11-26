// Answer normalisation and grading for typed answers (dictation) and word-bank sentences.
// Pure functions, no DOM. Three outcomes: correct, almost (counts as correct, but the item is noted as missed), wrong.

export type GradeResult = 'correct' | 'almost' | 'wrong'
export interface Grade { result: GradeResult; note?: string }
export interface GradeOptions { tonal: boolean }

/** Combining tone marks the grader treats as "tone": grave, acute, macron. */
const TONE_MARK_RE = /[̀́̄]/g
/** Any combining mark (tone, underdot, dot above, tilde, …). */
const COMBINING_RE = /[̀-ͯ]/g
const APOSTROPHES_RE = /[‘’ʼʻ`´]/g
/** Letters that are not "letter + combining mark" in Unicode, mapped to their plain look-alikes. */
const PLAIN_LETTERS: Record<string, string> = {
  'ɓ': 'b', 'ɗ': 'd', 'ƙ': 'k', 'ƴ': 'y', 'ŋ': 'n', 'ɛ': 'e', 'ɔ': 'o', 'ʌ': 'a', 'ə': 'e', 'ɨ': 'i', 'ʉ': 'u', 'ß': 'ss',
}
const HOOKED = new Set(['ɓ', 'ɗ', 'ƙ', 'ƴ'])
/** Punctuation that may surround a word (apostrophes inside words, e.g. Swahili ng'ombe, are kept). */
const EDGE_PUNCT_RE = /^[\p{P}\p{S}]+|[\p{P}\p{S}]+$/gu

function stripEdges(token: string): string {
  // Keep a leading/trailing apostrophe only when it is part of the word (rare); otherwise strip edge punctuation.
  return token.replace(EDGE_PUNCT_RE, '')
}

/** NFC, lower-case, unify apostrophes, trim, collapse whitespace and drop punctuation around each word. */
export function normaliseAnswer(text: string): string {
  return text
    .normalize('NFC')
    .toLocaleLowerCase()
    .replace(APOSTROPHES_RE, "'")
    .trim()
    .split(/\s+/)
    .map(stripEdges)
    .filter(Boolean)
    .join(' ')
}

/** Removes combining grave/acute/macron (keeps underdots and other letter-forming marks). */
export function stripToneMarks(text: string): string {
  return text.normalize('NFD').replace(TONE_MARK_RE, '').normalize('NFC')
}

/** Maps every special letter to a plain one: drops all combining marks and maps hooked/open letters. */
export function plainLetters(text: string): string {
  const stripped = text.normalize('NFD').replace(COMBINING_RE, '')
  let out = ''
  for (const char of stripped) out += PLAIN_LETTERS[char] ?? PLAIN_LETTERS[char.toLowerCase()] ?? char
  return out.normalize('NFC')
}

/** Like plainLetters, but keeps tone marks, so two answers can be compared on tone alone. */
function plainKeepTones(text: string): string {
  const stripped = text.normalize('NFD').replace(/[\u0302\u0303\u0305-\u036f]/g, '')
  let out = ''
  for (const char of stripped) out += PLAIN_LETTERS[char] ?? char
  return out.normalize('NFC')
}

/** Special letters (after removing tone marks) in `text`, e.g. ['ẹ', 'ṣ'] — in order of first appearance. */
export function specialLetters(text: string): string[] {
  const seen: string[] = []
  for (const char of stripToneMarks(text.normalize('NFC')).toLocaleLowerCase()) {
    if (!/\p{L}/u.test(char)) continue
    if (plainLetters(char) !== char && !seen.includes(char)) seen.push(char)
  }
  return seen
}

function letterNote(correct: string): string {
  const letters = specialLetters(correct)
  if (!letters.length) return `Watch the spelling: ${correct}`
  const hooked = letters.every(letter => HOOKED.has(letter))
  const dotted = letters.every(letter => /[̣̇]/.test(letter.normalize('NFD')))
  const kind = hooked ? 'hooked letters' : dotted ? 'dotted letters' : 'special letters'
  return `Watch the ${kind}: ${letters.join(' ')} — ${correct}`
}

/**
 * Grades a typed answer. `expected[0]` is the canonical answer shown in notes; the rest are accepted variants.
 * Non-tonal tracks ignore tone marks entirely.
 */
export function gradeTyped(answer: string, expected: string[], options: GradeOptions): Grade {
  const canonical = expected[0] ?? ''
  const given = normaliseAnswer(answer)
  if (!given) return { result: 'wrong' }
  const targets = expected.map(normaliseAnswer).filter(Boolean)
  const toneFree = (value: string) => (options.tonal ? value : stripToneMarks(value))
  if (targets.some(target => toneFree(target) === toneFree(given))) return { result: 'correct' }
  if (options.tonal && targets.some(target => stripToneMarks(target) === stripToneMarks(given))) {
    return { result: 'almost', note: `Watch the tone marks: ${canonical}` }
  }
  if (targets.some(target => plainLetters(target) === plainLetters(given))) {
    const toneToo = options.tonal && !targets.some(target => plainKeepTones(target) === plainKeepTones(given))
    const note = letterNote(canonical)
    return { result: 'almost', note: toneToo ? `${note} (and the tone marks)` : note }
  }
  return { result: 'wrong' }
}

/** Grades a word-bank answer (sequence of tiles) against the expected token sequence with the same normalisation. */
export function gradeTokens(tokens: string[], expected: string[], options: GradeOptions): Grade {
  return gradeTyped(tokens.join(' '), [expected.join(' ')], options)
}

/** Splits a sentence token into leading punctuation, the word itself and trailing punctuation ("ọ̀rẹ́?" → ["", "ọ̀rẹ́", "?"]). */
export function tokenParts(token: string): { lead: string; core: string; trail: string } {
  const lead = /^[\p{P}\p{S}]*/u.exec(token)?.[0] ?? ''
  const rest = token.slice(lead.length)
  const trail = /[\p{P}\p{S}]*$/u.exec(rest)?.[0] ?? ''
  return { lead, core: rest.slice(0, rest.length - trail.length), trail }
}

/** Text of a sentence from its tokens. */
export function sentenceText(tokens: string[]): string {
  return tokens.join(' ')
}
