#!/usr/bin/env node
// The PrimeVue kit is made of PrimeVue: no file of packages/design/primevue imports reka-ui (types included) or the
// kit's old copies of reka-ui's parts, unless the kit's README lists it under «reka-ui left» with its reason.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const KIT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../packages/design/primevue')
const README = fs.readFileSync(path.join(KIT, 'README.md'), 'utf8')
const section = README.split(/^### reka-ui left$/m)[1]?.split(/^#{1,3} /m)[0] ?? ''
const allowed = new Set([...section.matchAll(/^\| `([^`]+)` \|/gm)].map((m) => m[1]))
const REKA = /from\s+['"](?:reka-ui(?:\/[^'"]*)?|[./]*[\w-]+-primitives(?:\/[^'"]*)?|\.\.?\/roving)['"]/

const files = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.name === 'node_modules' ? [] : e.isDirectory() ? files(path.join(dir, e.name)) : /\.(vue|ts|mjs)$/.test(e.name) ? [path.join(dir, e.name)] : []))
const bad = files(KIT)
  .map((f) => path.relative(KIT, f))
  .filter((f) => REKA.test(fs.readFileSync(path.join(KIT, f), 'utf8')) && !allowed.has(f))
const stale = [...allowed].filter((f) => !fs.existsSync(path.join(KIT, f)) || !REKA.test(fs.readFileSync(path.join(KIT, f), 'utf8')))
if (bad.length || stale.length) {
  if (bad.length) console.error(`check-primevue-kit: these kit files import reka-ui or the kit's copies of its parts; build them on PrimeVue or list them under «reka-ui left» in packages/design/primevue/README.md with the reason:\n${bad.map((f) => `  ${f}`).join('\n')}`)
  if (stale.length) console.error(`check-primevue-kit: listed under «reka-ui left» but no longer importing it: ${stale.join(', ')}`)
  process.exit(1)
}
console.log(`check-primevue-kit: no kit file on reka-ui${allowed.size ? ` beyond the ${allowed.size} listed` : ''}`)
