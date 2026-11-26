// Helpers for the special-letter / tone-mark keyboard. Pure string functions; the component handles focus and caret.

export interface EditResult { value: string; caret: number }

const TONE_MARKS = ['̀', '́', '̄']
/** Base letters a tone mark can sit on: vowels (incl. open vowels) and syllabic nasals. */
const TONE_BEARING = /[aeiouɛɔʌəɨʉmnAEIOUƐƆƜMN]/

/** Inserts `text` at the selection, replacing any selected text. */
export function insertText(value: string, start: number, end: number, text: string): EditResult {
  const before = value.slice(0, start)
  const after = value.slice(end)
  const next = (before + text).normalize('NFC')
  return { value: next + after, caret: next.length }
}

/**
 * Applies a combining tone mark to the nearest tone-bearing letter before the caret (within the current word).
 * Replaces an existing tone mark on that letter; pressing the same mark again removes it. Result is NFC.
 */
export function applyToneMark(value: string, caretAt: number, mark: string): EditResult {
  // Never split a letter from its marks: move the caret past any combining marks that follow it.
  let caret = Math.max(0, Math.min(caretAt, value.length))
  while (caret < value.length && /\p{M}/u.test(value.charAt(caret))) caret += 1
  const before = value.slice(0, caret).normalize('NFD')
  const after = value.slice(caret)
  const chars = Array.from(before)
  for (let index = chars.length - 1; index >= 0; index -= 1) {
    const char = chars[index] ?? ''
    if (/\s/.test(char)) break
    if (/\p{M}/u.test(char)) continue
    if (!TONE_BEARING.test(char)) continue
    // Collect the combining marks that follow this base letter.
    let end = index + 1
    while (end < chars.length && /\p{M}/u.test(chars[end] ?? '')) end += 1
    const marks = chars.slice(index + 1, end)
    const had = marks.includes(mark)
    const kept = marks.filter(item => !TONE_MARKS.includes(item))
    const cluster = char + kept.join('') + (had ? '' : mark)
    const next = (chars.slice(0, index).join('') + cluster + chars.slice(end).join('')).normalize('NFC')
    return { value: next + after, caret: next.length }
  }
  return { value, caret }
}

/** Removes the last character (whole letter with its marks) before the caret. */
export function backspace(value: string, start: number, end: number): EditResult {
  if (start !== end) return insertText(value, start, end, '')
  const before = value.slice(0, start).normalize('NFD')
  const chars = Array.from(before)
  while (chars.length && /\p{M}/u.test(chars[chars.length - 1] ?? '')) chars.pop()
  chars.pop()
  const next = chars.join('').normalize('NFC')
  return { value: next + value.slice(end), caret: next.length }
}

/** Upper- or lower-case form of a special letter, keeping its marks. */
export function letterCase(letter: string, upper: boolean): string {
  return (upper ? letter.toLocaleUpperCase() : letter.toLocaleLowerCase()).normalize('NFC')
}

export interface ToneKeyInfo { mark: string; preview: string; name: string }

/** Display information for a combining tone mark key. */
export function toneKeyInfo(mark: string): ToneKeyInfo {
  if (mark === '́') return { mark, preview: 'á', name: 'High tone' }
  if (mark === '̀') return { mark, preview: 'à', name: 'Low tone' }
  if (mark === '̄') return { mark, preview: 'ā', name: 'Mid tone' }
  return { mark, preview: `a${mark}`.normalize('NFC'), name: 'Tone mark' }
}
