import { referenceSources } from '../../references.js'
import howPagesWork from './m1-how-pages-work.js'
import semanticHtml from './m2-semantic-html.js'
import cssFundamentals from './m3-css-fundamentals.js'
import layout from './m4-layout.js'
import responsiveAccessible from './m5-responsive-accessible.js'
import capstone from './m6-capstone.js'

// Original lessons written for Bloom. The linked references are metadata only: nothing from them is copied or adapted here.
// Lesson and module IDs are permanent. Change a lesson’s wording freely, but never reuse or rename an ID; bump the revision in the manifest.
export default {
  catalogId: 'fe-html-css',
  title: 'HTML & CSS',
  subject: 'Web development',
  goal: 'Build a responsive, accessible page from a blank file.',
  pathName: 'Frontend pathway',
  color: 'sky',
  modules: [
    { id: 'how-pages-work', title: 'How a page works', summary: 'Browsers, files, documents and the element tree.' },
    { id: 'semantic-html', title: 'Semantic HTML & forms', summary: 'Headings, landmarks, lists, links and labelled form controls.' },
    { id: 'css-fundamentals', title: 'CSS fundamentals', summary: 'Selectors, the cascade, the box model and typography.' },
    { id: 'layout', title: 'Layout with flexbox & grid', summary: 'Arranging content in one and two dimensions.' },
    { id: 'responsive-accessible', title: 'Responsive & accessible', summary: 'Flexible layouts, media queries, contrast and keyboard use.' },
    { id: 'capstone-landing-page', title: 'Capstone: responsive landing page', summary: 'Plan and build a one-page site, then check it against your own list.' },
  ],
  lessons: [...howPagesWork, ...semanticHtml, ...cssFundamentals, ...layout, ...responsiveAccessible, ...capstone],
  sources: referenceSources(['mdn-learn-web-development', 'mdn-accessibility', 'w3c-wai-forms']),
}
