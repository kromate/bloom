import { referenceSources } from '../../references.js'
import httpApis from './m1-http-apis.js'
import nodeBasics from './m2-node-basics.js'
import routingJson from './m3-routing-json.js'
import validationErrors from './m4-validation-errors.js'
import restDesign from './m5-rest-design.js'
import capstone from './m6-capstone.js'

// Original lessons written for Bloom. The linked references are metadata only: nothing from them is copied or adapted here.
// Lesson and module IDs are permanent. Change a lesson’s wording freely, but never reuse or rename an ID; bump the revision in the manifest.
export default {
  catalogId: 'be-foundations',
  title: 'Backend Foundations',
  subject: 'Backend development',
  goal: 'Build and test a small JSON web API and say how each request travels through it.',
  pathName: 'Backend pathway',
  color: 'lilac',
  modules: [
    { id: 'http-apis', title: 'HTTP & APIs', summary: 'Requests, responses, methods, status codes and headers.' },
    { id: 'node-basics', title: 'Node.js basics', summary: 'Running JavaScript outside the browser.' },
    { id: 'routing-json', title: 'Routing & JSON', summary: 'Mapping requests to handlers and returning data.' },
    { id: 'validation-errors', title: 'Validation & errors', summary: 'Checking input and failing clearly.' },
    { id: 'rest-design', title: 'REST design', summary: 'Naming resources and choosing methods and codes.' },
    { id: 'capstone-api-spec', title: 'Capstone: runnable notes API', summary: 'Build a small JSON API with Node’s standard library, run it and check it with curl.' },
  ],
  lessons: [...httpApis, ...nodeBasics, ...routingJson, ...validationErrors, ...restDesign, ...capstone],
  sources: referenceSources(['nodejs-learn', 'nodejs-introduction']),
}
