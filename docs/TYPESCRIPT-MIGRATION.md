# TypeScript migration

Bloom now uses strict TypeScript from `main.ts` through its Vue screens, course and catalog domain, research and generation validators, Goalmatic runtime adapters, marketplace, ratings, retention, and persistence store. This is a local source migration of the existing App. It does not change or prove the published App.

## Compiler contract

- TypeScript `5.9.3`, Vue TSC `3.3.7`, and `tsx` `4.20.6` are exact development dependencies under the existing npm `11.11.0` and Node `>=22.12.0` contract.
- `tsconfig.json` enables `strict`, `noUncheckedIndexedAccess`, `strictTemplates`, and `skipLibCheck: false`, with the Builder-compatible `@/*` mapping to `src/*`.
- `npm run build` runs the real Vue TypeScript compiler before Vite. The source and export gates invoke the installed `vue-tsc` binary directly as well.
- Every scripted Vue file declares `lang="ts"`. Handwritten application modules are `.ts`; build and export tooling remains `.mjs`.
- The source gate parses TypeScript syntax to reject explicit `any` and rejects TypeScript suppression directives without mistaking lesson prose for source syntax.

## Domain and runtime boundaries

Platform, storage, cache, search, page-capture, AI, marketplace, ratings, and collaboration responses remain `unknown` until structural validation produces the exported domain contracts. The migration retains Bloom's existing user/account generation fences, complete-read requirements, record revisions, idempotency keys, uncertain-write states, credit disclosure, marketplace currency and entitlement validation, source provenance, and citation quote checks.

Research and course generation continue to transmit bounded source snapshots and require exact quotes from those snapshots. Marketplace course imports continue to reject extra or identity-bearing fields, unsafe links, unlisted media references, malformed prices, and mismatched entitlements. Retention pins remain scoped to the full account/user identity and keep the original SDK cache receiver when its methods are called.

## Portable source

`npm run export:source` validates and includes the TypeScript entry, domain/runtime modules, Vue files, declarations, configuration, package manifest, npm lockfile, Goalmatic manifests, and migration note. `.ts` and `.d.ts` files retain the platform's generic `javascript` source type.

Binary files are excluded from the text candidate. The exporter validates and records their paths, MIME types, sizes, and SHA-256 hashes in `.audit/source-assets.json` for the platform binary descriptor flow. It performs no upload, source sync, publication, or deployment.

## Local proof and limits

On 2026-10-26, with Node `24.14.1`, all of these local gates passed:

- `npm run typecheck`: zero diagnostics across 136 TypeScript files and 72 Vue files.
- `npm run check:source`: strict compiler, source-policy, entrypoint, package-manager, lockfile, manifest, and exact-tool-version checks passed across 627 local files.
- `npm run build`: Vite `8.3.5` transformed 299 modules and produced the production bundle. The pre-existing advisory remains: the main minified chunk is larger than 500 kB.
- `npm run export:source`: 238 text descriptors, including 136 generic-`javascript` TypeScript descriptors and 72 Vue descriptors; 22 binary asset records covering 6,980,570 bytes. The generated receipt records the candidate SHA-256.
- Isolated no-provider probes accepted valid research, captured-page, citation, course, retention-pin, and marketplace payload paths. They rejected unsafe search URLs, fabricated quotes, identity-bearing marketplace fields, and unsafe marketplace links. A receiver-sensitive cache stub confirmed that retention calls SDK cache methods with their original receiver.

The pre-migration checkpoint SHA-256 was `15ac0017d773062cf032cc928a4c7d45dbf3e6dd620145e735b49e917f295900`. No existing test file was changed, and Bloom has no canonical test script to claim. No browser or visual QA, installed Live session, authenticated SDK operation, AI/provider call, credit spend, marketplace transaction, remote source sync, hosted compiled preview, Store release, deployment, or production verification was performed.
