#!/usr/bin/env node
// Lists every {{PLACEHOLDER: ...}} and [DUMMY] left in src/config and content (PRD 4.3a, US-14).
//   node scripts/check-placeholders.mjs           list them
//   node scripts/check-placeholders.mjs --built   also scan the built HTML in dist/client; on a production build
//                                                 (Netlify CONTEXT=production) a placeholder there fails the build
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs'
import { join, relative } from 'node:path'

const root = process.cwd()
const walk = (dir, exts) => existsSync(dir)
  ? readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? walk(p, exts) : exts.some((e) => p.endsWith(e)) ? [p] : [] })
  : []

const hits = []
for (const file of [...walk(join(root, 'src/config'), ['.ts']), ...walk(join(root, 'content'), ['.ts', '.json', '.mdx'])]) {
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    const m = line.match(/\{\{PLACEHOLDER:[^}]*\}\}|\[DUMMY\]/g)
    if (m) m.forEach((t) => hits.push(`${relative(root, file)}:${i + 1}  ${t}`))
  })
}
console.log(hits.length ? `placeholders and dummies left (${hits.length}):\n  ${hits.join('\n  ')}` : 'no placeholders left')

if (process.argv.includes('--built')) {
  const built = walk(join(root, 'dist/client'), ['.html']).filter((f) => readFileSync(f, 'utf8').includes('{{PLACEHOLDER'))
  if (built.length) {
    console.error(`rendered placeholders in:\n  ${built.map((f) => relative(root, f)).join('\n  ')}`)
    if (process.env.CONTEXT === 'production') process.exit(1)
  }
}
