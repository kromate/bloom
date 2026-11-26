import { CITABLE_KINDS, quoteInExcerpt, validateGenerated } from './courseValidation.js'
import type { Course, CourseSource, Lesson } from './domain.js'

export const VETTING_DISCLAIMER = 'These checks look at structure, which pages are cited, and whether quoted text appears in the captured page. They do not verify that anything is true, and they do not make a source reliable.'

export interface AgeLabel { text: string; stale: boolean }
export interface VettingCheck { ok: boolean; text: string }
export interface VettedQuote { lesson: number; sourceRef: string; quote: string; found: boolean }
export interface VettedCapture extends AgeLabel { id: string; title: string; cached: boolean; warnings: string[] }
export interface SourceDiversity { items: string[]; summary: string }
export interface DraftVetting {
  structure: VettingCheck
  refCheck: VettingCheck
  quoteCheck: { total: number; found: number; items: VettedQuote[] }
  captures: VettedCapture[]
  diversity: SourceDiversity
}

export function ageLabel(fetchedAt: string | undefined, now = Date.now()): AgeLabel {
  const time = Date.parse(fetchedAt || '')
  if (!Number.isFinite(time)) return { text: 'Capture time unknown', stale: true }
  const minutes = Math.max(0, Math.round((now - time) / 60000))
  if (minutes < 1) return { text: 'Captured just now', stale: false }
  if (minutes < 60) return { text: `Captured ${minutes} min ago`, stale: false }
  const hours = Math.round(minutes / 60)
  return { text: `Captured ${hours} ${hours === 1 ? 'hour' : 'hours'} ago`, stale: hours >= 24 }
}

export function vetDraft(draft: Course, now = Date.now()): DraftVetting {
  const sources = draft.sources
  const byId = new Map(sources.map(source => [source.id, source]))
  let structure: VettingCheck
  try {
    validateGenerated({ title: draft.title, subject: draft.subject, goal: draft.goal, pathName: draft.pathName, color: draft.color, ...(draft.expectations ? { expectations: draft.expectations } : {}), lessons: draft.lessons, sources: [] }, sources)
    structure = { ok: true, text: 'Structure passes: every lesson has the required fields, a valid answer key, bounded text and no web addresses the captured pages did not supply.' }
  } catch (cause) {
    structure = { ok: false, text: cause instanceof Error ? cause.message : 'The draft structure did not pass.' }
  }
  const allowed = new Set(sources.filter(source => CITABLE_KINDS.includes(source.kind)).map(source => source.id))
  const refs = draft.lessons.flatMap(lesson => lesson.sourceRefs)
  const badRefs = refs.filter(ref => !allowed.has(ref))
  const refCheck = badRefs.length
    ? { ok: false, text: `${badRefs.length} cited ${badRefs.length === 1 ? 'reference is' : 'references are'} not in the material supplied with this draft.` }
    : { ok: true, text: refs.length ? `All ${refs.length} cited ${refs.length === 1 ? 'reference matches' : 'references match'} material supplied with this draft.` : 'No lesson cites supplied material. This is a general draft.' }
  const quotes: VettedQuote[] = draft.lessons.flatMap((lesson, index) => (lesson.evidence || []).map(item => ({ lesson: index + 1, ...item, found: quoteInExcerpt(byId.get(item.sourceRef)?.excerpt, item.quote) })))
  const quoteCheck = { total: quotes.length, found: quotes.filter(item => item.found).length, items: quotes }
  const captures: VettedCapture[] = sources.filter(source => source.kind === 'captured-page').map(source => ({ id: source.id, title: source.title, cached: Boolean(source.cached), warnings: source.warnings || [], ...ageLabel(source.fetchedAt, now) }))
  return { structure, refCheck, quoteCheck, captures, diversity: sourceDiversity(draft.lessons, sources) }
}

const siteOf = (source: CourseSource): string => { try { return new URL(source.finalUrl || source.url).hostname.toLowerCase().replace(/^www\./, '') } catch { return '' } }

// Informational only: how many distinct captured pages and sites the lessons lean on. It says nothing about whether any of them is right.
export function sourceDiversity(lessons: Lesson[], sources: CourseSource[]): SourceDiversity {
  const captured = sources.filter(source => source.kind === 'captured-page')
  if (!captured.length) return { items: [], summary: '' }
  const ids = new Set(captured.map(source => source.id))
  const citing = lessons.filter(lesson => lesson.sourceRefs.some(ref => ids.has(ref)))
  const cited = new Set(lessons.flatMap(lesson => lesson.sourceRefs.filter(ref => ids.has(ref))))
  const sites = new Map<string, number>()
  captured.forEach(source => { const site = siteOf(source); if (site) sites.set(site, (sites.get(site) || 0) + 1) })
  const citedSites = new Set(captured.filter(source => cited.has(source.id)).map(siteOf).filter(Boolean))
  const items: string[] = []
  if (!cited.size) items.push('No lesson cites a captured page, so these pages did not shape the lessons Bloom can point to.')
  else if (cited.size === 1) items.push(captured.length > 1 ? 'Cited lessons rely on one captured page; the other pages you read are not cited.' : 'Cited lessons rely on one captured page. Another source would show whether others say the same.')
  const repeated = [...sites].filter(([, count]) => count > 1)
  if (repeated.length) items.push(repeated.map(([site, count]) => `${count} captured pages come from ${site}`).join('; ') + '. Pages from one site are not independent of each other.')
  else if (cited.size > 1 && citedSites.size === 1) items.push('All cited pages come from one site.')
  return { items, summary: `${citing.length} of ${lessons.length} lessons cite captured pages · ${cited.size} of ${captured.length} captured ${captured.length === 1 ? 'page' : 'pages'} cited · ${sites.size} ${sites.size === 1 ? 'site' : 'sites'} captured` }
}
