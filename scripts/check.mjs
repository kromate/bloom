import { spawnSync } from 'node:child_process'
import { access, lstat, readFile, readdir } from 'node:fs/promises'
import { extname, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'

const APPLICATION_ROOTS = new Set(['App.vue', 'main.ts', 'src', 'pages'])

function assertStrictSource(local, source, extension) {
  if (/@ts-(?:ignore|expect-error|nocheck)/.test(source)) throw new Error(`Type suppressions are not allowed: ${local}`)
  const scripts = extension === '.vue' ? [...source.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)].map(match => match[1]) : [source]
  for (const script of scripts) {
    const tree = ts.createSourceFile(local, script, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS)
    let explicitAny = false
    const visit = (node) => {
      if (node.kind === ts.SyntaxKind.AnyKeyword) explicitAny = true
      if (!explicitAny) ts.forEachChild(node, visit)
    }
    visit(tree)
    if (explicitAny) throw new Error(`Explicit any is not allowed: ${local}`)
  }
}

export async function check(root) {
  const json = async (path) => JSON.parse(await readFile(resolve(root, path), 'utf8'))
  const pkg = await json('package.json')
  const manifest = await json('.goalmatic/app.json')
  const tsconfig = await json('tsconfig.json')

  if (pkg.packageManager !== 'npm@11.11.0' || pkg.engines?.node !== '>=22.12.0') throw new Error('Keep Bloom on npm 11.11.0 and its existing Node >=22.12.0 engine contract.')
  if (pkg.devDependencies?.typescript !== '5.9.3' || pkg.devDependencies?.['vue-tsc'] !== '3.3.7' || pkg.devDependencies?.tsx !== '4.20.6') throw new Error('Keep TypeScript 5.9.3, vue-tsc 3.3.7, and tsx 4.20.6 pinned exactly.')
  if (pkg.scripts?.typecheck !== 'vue-tsc --noEmit --project tsconfig.json' || pkg.scripts?.build !== 'npm run typecheck && vite build') throw new Error('Build must gate Vite behind the strict Vue TypeScript check.')
  if (tsconfig.compilerOptions?.strict !== true || tsconfig.compilerOptions?.noUncheckedIndexedAccess !== true || tsconfig.compilerOptions?.skipLibCheck !== false || tsconfig.vueCompilerOptions?.strictTemplates !== true) throw new Error('Keep strict, noUncheckedIndexedAccess, strictTemplates, and skipLibCheck false.')
  if (tsconfig.compilerOptions?.baseUrl !== '.' || tsconfig.compilerOptions?.paths?.['@/*']?.[0] !== 'src/*') throw new Error('Keep the Builder-compatible @/* TypeScript path mapping.')
  if (!manifest.siteId || !manifest.packageId || manifest.name !== 'Bloom' || manifest.slug !== 'bloom-31f39281') throw new Error('Bloom App identity is incomplete or inconsistent.')
  if (!(await readFile(resolve(root, 'index.html'), 'utf8')).includes('src="/main.ts"')) throw new Error('index.html must load /main.ts.')
  for (const path of ['env.d.ts', 'main.ts', 'vite.config.ts', 'package-lock.json']) await access(resolve(root, path))
  for (const conflict of ['yarn.lock', 'pnpm-lock.yaml', 'bun.lock', 'bun.lockb']) {
    try { await access(resolve(root, conflict)) } catch { continue }
    throw new Error('Keep exactly one package-manager lockfile.')
  }

  const files = []
  async function walk(dir) {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      if (['node_modules', 'dist', '.audit', '.git'].includes(entry.name)) continue
      if (relative(root, dir) === '.goalmatic' && entry.name === 'local') continue
      const path = resolve(dir, entry.name)
      if ((await lstat(path)).isSymbolicLink()) throw new Error(`Source symlinks are unsupported: ${relative(root, path)}`)
      if (entry.isDirectory()) await walk(path)
      else files.push(path)
    }
  }
  await walk(root)

  for (const path of files) {
    const local = relative(root, path)
    const extension = extname(path)
    const top = local.split('/')[0]
    const application = APPLICATION_ROOTS.has(local) || APPLICATION_ROOTS.has(top)
    if (application && (extension === '.js' || extension === '.mjs')) throw new Error(`Canonical application modules must use TypeScript: ${local}`)
    if (extension === '.vue') {
      const source = await readFile(path, 'utf8')
      for (const match of source.matchAll(/<script\b([^>]*)>/g)) if (!/\blang=["']ts["']/.test(match[1])) throw new Error(`Vue scripts must declare lang="ts": ${local}`)
    }
    if (application && (extension === '.ts' || extension === '.vue')) {
      const source = await readFile(path, 'utf8')
      assertStrictSource(local, source, extension)
    }
    if (extension === '.js' || extension === '.mjs') {
      const syntax = spawnSync(process.execPath, ['--check', path], { encoding: 'utf8' })
      if (syntax.status !== 0) throw new Error(syntax.stderr)
    }
  }

  const command = [resolve(root, 'node_modules/vue-tsc/bin/vue-tsc.js'), '--noEmit', '--project', resolve(root, 'tsconfig.json')]
  const types = spawnSync(process.execPath, command, { cwd: root, encoding: 'utf8' })
  if (types.status !== 0) throw new Error(`Strict Vue TypeScript check failed.\n${types.stdout}${types.stderr}`)
  return {
    files: files.length,
    canonicalTypeScriptModules: files.filter(path => extname(path) === '.ts').length,
    vueFiles: files.filter(path => extname(path) === '.vue').length,
    typecheck: { passed: true, command: `${process.execPath} ${command.join(' ')}` },
    scope: 'Local source and compiler checks only; no hosted, provider, browser, visual, marketplace, credit, or production proof.',
    remoteChanges: false,
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) console.log(await check(resolve('.')))
