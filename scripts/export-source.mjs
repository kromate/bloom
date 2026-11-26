import { createHash } from 'node:crypto'
import { lstat, mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { extname, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { check } from './check.mjs'

const BINARY_MIME = new Map([
  ['.png', 'image/png'],
  ['.ttf', 'font/ttf'],
  ['.mov', 'video/quicktime'],
  ['.webm', 'video/webm'],
  ['.mp3', 'audio/mpeg'],
  ['.woff2', 'font/woff2'],
])

export async function exportSource(root) {
  await check(root)
  const roots = [
    'App.vue', 'env.d.ts', 'goalmatic.json', 'goalmatic.seo.json', 'goalmatic/store-listing.json',
    'index.html', 'main.ts', 'package.json', 'package-lock.json', 'pages', 'public', 'src',
    'scripts/check.mjs', 'scripts/export-source.mjs', 'tsconfig.json', 'vite.config.ts',
    'docs/TYPESCRIPT-MIGRATION.md', '.goalmatic/app.json',
  ]
  const files = []
  const assets = []
  async function add(path) {
    let stat
    try { stat = await lstat(path) } catch (error) { if (error?.code === 'ENOENT') return; throw error }
    if (stat.isSymbolicLink()) throw new Error(`Refusing a source symlink: ${path}`)
    if (stat.isDirectory()) {
      for (const entry of (await readdir(path)).sort()) await add(resolve(path, entry))
      return
    }
    const local = relative(root, path)
    const extension = extname(local).toLowerCase()
    const mimeType = BINARY_MIME.get(extension)
    const bytes = await readFile(path)
    if (mimeType) {
      if (!local.startsWith('public/')) throw new Error(`Binary assets must live under public/: ${local}`)
      if (bytes.length > 10 * 1024 * 1024) throw new Error(`Binary asset exceeds 10 MiB: ${local}`)
      assets.push({ path: local, mimeType, size: bytes.length, sha256: createHash('sha256').update(bytes).digest('hex'), requiresBinaryDescriptor: true })
      return
    }
    if (!/\.(vue|css|m?js|ts|json|html|svg|txt|lock|md)$/.test(local)) throw new Error(`Unsupported source file: ${local}`)
    if (bytes.includes(0) || bytes.length > 1024 * 1024) throw new Error(`Binary or oversized source: ${local}`)
    const content = bytes.toString('utf8')
    if (/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|(?:sk_live_|sk_test_)[a-zA-Z0-9]{12,}/.test(content)) throw new Error(`Potential secret in ${local}`)
    const type = extension === '.vue' ? 'vue' : extension === '.css' ? 'css' : ['.ts', '.mjs', '.js'].includes(extension) ? 'javascript' : extension === '.html' ? 'html' : 'text'
    files.push({ path: local, type, content })
  }
  for (const path of roots) await add(resolve(root, path))
  files.sort((left, right) => left.path.localeCompare(right.path))
  assets.sort((left, right) => left.path.localeCompare(right.path))
  const payload = `${JSON.stringify(files, null, 2)}\n`
  if (Buffer.byteLength(payload) > 20 * 1024 * 1024) throw new Error('Source export exceeds 20 MiB.')
  const audit = resolve(root, '.audit')
  await mkdir(audit, { recursive: true })
  await writeFile(resolve(audit, 'source-candidate.json'), payload)
  await writeFile(resolve(audit, 'source-assets.json'), `${JSON.stringify(assets, null, 2)}\n`)
  const manifest = JSON.parse(await readFile(resolve(root, '.goalmatic/app.json'), 'utf8'))
  const receipt = {
    files: files.length,
    sha256: createHash('sha256').update(payload).digest('hex'),
    typescriptFiles: files.filter(file => file.path.endsWith('.ts')).length,
    vueFiles: files.filter(file => file.type === 'vue').length,
    binaryAssets: assets.length,
    binaryAssetBytes: assets.reduce((total, asset) => total + asset.size, 0),
    binaryAssetState: assets.length ? 'validated in source-assets.json; attach through the platform binary descriptor flow' : 'none',
    siteId: manifest.siteId,
    packageId: manifest.packageId,
    remoteChanges: false,
  }
  await writeFile(resolve(audit, 'source-receipt.json'), `${JSON.stringify(receipt, null, 2)}\n`)
  return receipt
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) console.log(await exportSource(resolve('.')))
