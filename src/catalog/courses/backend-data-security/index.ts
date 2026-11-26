import { referenceSources } from '../../references.js'
import sqlModelling from './m1-sql-modelling.js'
import queriesIndexes from './m2-queries-indexes.js'
import authSessions from './m3-auth-sessions.js'
import inputSafety from './m4-input-safety.js'
import configTestingDeploy from './m5-config-testing-deploy.js'
import capstone from './m6-capstone.js'

// Original lessons written for Bloom. The linked references are metadata only: nothing from them is copied or adapted here.
// Lesson and module IDs are permanent. Change a lesson’s wording freely, but never reuse or rename an ID; bump the revision in the manifest.
export default {
  catalogId: 'be-data-security',
  title: 'Data & Security',
  subject: 'Backend development',
  goal: 'Build a PostgreSQL-backed notes API with owner-scoped queries and explain where real sign-in must be integrated.',
  pathName: 'Backend pathway',
  color: 'lilac',
  modules: [
    { id: 'sql-modelling', title: 'SQL & data modelling', summary: 'Tables, keys, relationships and basic queries.' },
    { id: 'queries-indexes', title: 'Queries & indexes', summary: 'Joins, grouping and why indexes help.' },
    { id: 'auth-sessions', title: 'Auth & sessions', summary: 'Passwords, sessions, tokens and permissions.' },
    { id: 'input-safety', title: 'Input safety', summary: 'Injection, escaping and trusting nothing from the client.' },
    { id: 'config-testing-deploy', title: 'Config, testing & deployment', summary: 'Secrets, environments, tests and releases as concepts.' },
    { id: 'capstone-notes-api', title: 'Capstone: notes API with ownership', summary: 'Build a PostgreSQL notes API where every query is scoped to the owner, using a labelled stand-in for sign-in, and test it with two users.' },
  ],
  lessons: [...sqlModelling, ...queriesIndexes, ...authSessions, ...inputSafety, ...configTestingDeploy, ...capstone],
  sources: referenceSources(['postgresql-tutorial', 'postgresql-sql', 'nodejs-learn']),
}
