import { reactive } from 'vue'
import type { Course, CourseSource } from './domain.js'
import { isRecord } from './domain.js'

export const LIMITS = { question: 1000, noteExcerpt: 6000, results: 10, selected: 3, pageExcerpt: 6000, coursePrompt: 12000, answerPrompt: 12000, answer: 4000, pagesAnswer: 2000, quote: 300, citations: 3 } as const

export interface SearchResult { id: string; title: string; url: string; summary: string; confidence: number | null }
export interface CaptureLink { url: string; title: string }
export interface ResearchCapture {
  key: string
  requestedUrl: string
  url: string
  finalUrl: string
  title: string
  siteName: string
  fetchedAt: string
  cached: boolean
  warnings: string[]
  sources: CaptureLink[]
  excerpt: string
  truncated: boolean
  textHash: string
}
export interface ResearchState { generation: number; scopeKey: string; query: string; results: SearchResult[]; skipped: number; captures: ResearchCapture[] }
export interface CourseHandoff { draft: Course; generation: number; scopeKey: string }

// Memory-only research session. It is discarded whenever the workspace generation or scope changes.
export const research = reactive<ResearchState>({ generation: -1, scopeKey: '', query: '', results: [], skipped: 0, captures: [] })
let handoff: CourseHandoff | null = null

export function syncResearch(generation: number, scopeKey: string): void {
  if (research.generation === generation && research.scopeKey === scopeKey) return
  Object.assign(research, { generation, scopeKey, query: '', results: [], skipped: 0, captures: [] })
  handoff = null
}
export function setHandoff(value: CourseHandoff): void { handoff = value }
export function peekHandoff(generation: number, scopeKey: string): CourseHandoff | null { return handoff?.generation === generation && handoff.scopeKey === scopeKey ? handoff : null }
export function clearHandoff(): void { handoff = null }

const clean = (value: unknown, max: number): string => typeof value === 'string' ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').slice(0, max) : ''

export function safeHttpsUrl(value: unknown): string {
  if (typeof value !== 'string' || !value || value.length > 2048) return ''
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : ''
  } catch { return '' }
}

export function validateSearchResponse(data: unknown): { results: SearchResult[]; skipped: number } {
  if (!isRecord(data) || data.success !== true || !Array.isArray(data.results)) throw new Error('The search returned a result Bloom could not open. Your question is still here.')
  if (data.results.length > LIMITS.results) throw new Error('The search returned more results than Bloom accepts. Your question is still here.')
  const seen = new Set<string>()
  const results: SearchResult[] = []
  let skipped = 0
  data.results.forEach((item: unknown) => {
    if (!isRecord(item)) { skipped++; return }
    const title = clean(item.title, 200).trim()
    const url = safeHttpsUrl(item.url)
    if (!title || !url || seen.has(url)) { skipped++; return }
    seen.add(url)
    const confidence = typeof item.confidence === 'number' && Number.isFinite(item.confidence) ? Math.min(1, Math.max(0, item.confidence)) : null
    results.push({ id: `result-${results.length + 1}`, title, url, summary: clean(item.summary, 500).trim(), confidence })
  })
  return { results, skipped }
}

export function validateEvidenceResponse(data: unknown, result: Pick<SearchResult, 'url'>): ResearchCapture {
  const bad = (): Error => new Error('The page capture returned data Bloom could not open. Nothing was attached.')
  if (!isRecord(data) || data.version !== 1) throw bad()
  const url = safeHttpsUrl(data.sourceUrl)
  const finalUrl = safeHttpsUrl(data.finalUrl)
  if (!url || !finalUrl || typeof data.fetchedAt !== 'string' || data.fetchedAt.length > 40 || !Number.isFinite(Date.parse(data.fetchedAt)) || typeof data.cached !== 'boolean') throw bad()
  const requested = safeHttpsUrl(result.url)
  if (!requested) throw bad()
  const requestedUrl = new URL(requested)
  const capturedUrl = new URL(url)
  requestedUrl.hash = ''
  capturedUrl.hash = ''
  if (requestedUrl.href !== capturedUrl.href) throw new Error('This capture does not match the page you selected. Nothing was attached.')
  if (typeof data.title !== 'string' || typeof data.siteName !== 'string' || typeof data.text !== 'string' || data.text.length > 16000) throw bad()
  if (!Array.isArray(data.warnings) || data.warnings.length > 16 || data.warnings.some(item => typeof item !== 'string' || item.length > 300)) throw bad()
  if (!Array.isArray(data.sources) || data.sources.length > 2) throw bad()
  const excerpt = clean(data.text, 16000).trim().slice(0, 6000)
  if (!excerpt) throw new Error('Bloom could not read any text on this page. Choose another result.')
  const host = new URL(finalUrl).hostname
  const warnings = data.warnings.filter((item): item is string => typeof item === 'string').map(item => clean(item, 300))
  const sources = data.sources.flatMap((item: unknown): CaptureLink[] => {
    if (!isRecord(item)) return []
    const link = safeHttpsUrl(item.url)
    return link ? [{ url: link, title: clean(item.title, 160) }] : []
  })
  return {
    key: crypto.randomUUID(), requestedUrl: result.url, url, finalUrl,
    title: clean(data.title, 160).trim() || clean(data.siteName, 160).trim() || host,
    siteName: clean(data.siteName, 120).trim() || host,
    fetchedAt: data.fetchedAt, cached: data.cached, warnings, sources,
    excerpt, truncated: data.text.trim().length > excerpt.length, textHash: '',
  }
}

export async function hashText(text: string): Promise<string> {
  try {
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
    return [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, '0')).join('')
  } catch { return '' }
}

// A captured page becomes a course source of kind captured-page. It is never a reference link.
export function toCourseSource(capture: ResearchCapture, id: string): CourseSource {
  return {
    id, kind: 'captured-page', title: capture.title.slice(0, 160), owner: `Captured page · ${capture.siteName}`.slice(0, 120),
    url: capture.finalUrl, finalUrl: capture.finalUrl, fetchedAt: capture.fetchedAt, cached: capture.cached,
    warnings: [...capture.warnings], textHash: capture.textHash, excerpt: capture.excerpt,
    summary: `Captured ${capture.fetchedAt}${capture.cached ? ' (saved copy)' : ''}. Bloom keeps the excerpt it read.`,
  }
}
