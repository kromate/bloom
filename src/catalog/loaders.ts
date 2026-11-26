import { enrichCatalogCourse } from './enrichment.js'
import { getCatalogEntry, isAvailable } from './manifest.js'
import { deepFreeze, validateCatalogCourse } from './validate.js'
import type { CatalogCourse } from '../domain.js'

// One lazy chunk per course: opening a preview or enrolling imports that course only. The manifest never imports lesson content.
const loaders: Record<string, () => Promise<{ default: unknown }>> = {
  'ielts-academic-practice': () => import('./courses/ielts-academic/index.js'),
  'ielts-general-practice': () => import('./courses/ielts-general/index.js'),
  'js-core': () => import('./courses/core-javascript/index.js'),
  'js-modern-async': () => import('./courses/modern-async-javascript/index.js'),
  'fe-html-css': () => import('./courses/frontend-html-css/index.js'),
  'fe-interactive': () => import('./courses/frontend-interactive/index.js'),
  'be-foundations': () => import('./courses/backend-foundations/index.js'),
  'be-data-security': () => import('./courses/backend-data-security/index.js'),
  'en-foundations': () => import('./courses/english-foundations/index.js'),
  'en-work-study': () => import('./courses/english-work-study/index.js'),
  'hausa-foundations': () => import('./courses/hausa-foundations/index.js'),
  'igbo-foundations': () => import('./courses/igbo-foundations/index.js'),
  'yoruba-foundations': () => import('./courses/yoruba-foundations/index.js'),
  'ibibio-foundations': () => import('./courses/ibibio-foundations/index.js'),
}

// One entry per course at most, and failures are not remembered so a retry can succeed.
const loaded = new Map<string, Promise<CatalogCourse>>()

export const hasContent = (catalogId: string): boolean => Object.hasOwn(loaders, catalogId)

export function loadCatalogCourse(catalogId: string): Promise<CatalogCourse> {
  const entry = getCatalogEntry(catalogId)
  if (!isAvailable(entry)) return Promise.reject(new Error('This course is not open yet.'))
  const loader = loaders[entry.catalogId]
  if (!loader) return Promise.reject(new Error('This course is not open yet.'))
  if (!loaded.has(entry.catalogId)) {
    loaded.set(entry.catalogId, loader()
      .then(module => deepFreeze(validateCatalogCourse(enrichCatalogCourse(module.default), entry)))
      .catch(cause => { loaded.delete(entry.catalogId); throw cause instanceof Error && /could not be opened/.test(cause.message) ? cause : new Error(`${entry.title} could not be opened right now. Check your connection and try again.`) }))
  }
  const course = loaded.get(entry.catalogId)
  if (!course) return Promise.reject(new Error(`${entry.title} could not be opened right now. Check your connection and try again.`))
  return course
}
