#!/usr/bin/env node
// The PrimeVue kit is made of PrimeVue: no file of packages/design/primevue imports reka-ui (types included) or the
// kit's old copies of reka-ui's parts, unless the kit's README lists it under «reka-ui left» with its reason. And the
// migration map (packages/vue-themes/migration/primevue.json) names, on each PrimeVue component's entry, the kit's
// components built on it (`kit`): read from the kit's imports, written with --write.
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
const stale = [...allowed].filter((f) => !fs.existsSync(path.join(KIT, f)) || !REKA.test(fs.readFileSync(path.join(KIT, f), 'utf8'))).map((f) => `${f} is listed under «reka-ui left» but no longer imports it`)
// PrimeVue's component → the kit's components built on it (each folder's main export, or the flat Ais<Block>.vue)
const MAP = path.resolve(KIT, '../../vue-themes/migration/primevue.json')
const kitOf = {}
const pascal = (id) => id.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase())
const COMPONENTS = path.join(KIT, 'components')
const texts = (id) => files(path.join(COMPONENTS, id)).map((f) => fs.readFileSync(f, 'utf8'))
const direct = (list) => [...new Set(list.flatMap((t) => [...t.matchAll(/^import\s+([A-Z]\w*)\s+from\s+['"]primevue\/\w+['"]/gm)].map((m) => m[1]).filter((n) => !/EventBus$/.test(n))))]
// a folder with no PrimeVue import of its own is a layer over the kit's folders whose files it imports (ContextMenu over
// DropdownMenu's parts, the date pickers over Calendar's): it is built on theirs
const baseOf = (id, seen = new Set([id])) => {
  const own = direct(texts(id))
  if (own.length) return own
  const used = [...new Set(texts(id).flatMap((t) => [...t.matchAll(/from\s+['"]\.\.\/([\w-]+)\/[^'"]+['"]/g)].map((m) => m[1])))].filter((u) => !seen.has(u) && fs.existsSync(path.join(COMPONENTS, u)) && fs.statSync(path.join(COMPONENTS, u)).isDirectory())
  used.forEach((u) => seen.add(u))
  return [...new Set(used.flatMap((u) => baseOf(u, seen)))]
}
for (const id of fs.readdirSync(COMPONENTS).filter((d) => fs.statSync(path.join(COMPONENTS, d)).isDirectory())) {
  const index = path.join(COMPONENTS, id, 'index.ts')
  const names = fs.existsSync(index) ? [...fs.readFileSync(index, 'utf8').matchAll(/as (Ais\w+)/g)].map((m) => m[1]) : []
  const name = names.find((n) => n === `Ais${pascal(id)}`) ?? names[0]
  if (name) for (const prime of baseOf(id)) (kitOf[prime] ??= new Set()).add(name)
}
const map = JSON.parse(fs.readFileSync(MAP, 'utf8'))
const entryName = (e) => e.from.replace(/\s*\(.*\)$/, '')
for (const e of map.entries) {
  const want = [...(kitOf[entryName(e)] ?? [])].sort()
  if (want.length) e.kit = want
  else delete e.kit
}
const text = JSON.stringify(map, null, 1) + '\n'
const noEntry = Object.keys(kitOf).filter((n) => !map.entries.some((e) => entryName(e) === n))
if (process.argv.includes('--write')) fs.writeFileSync(MAP, text)
else if (fs.readFileSync(MAP, 'utf8') !== text) stale.push('the migration map\'s `kit` lists (node scripts/check-primevue-kit.mjs --write)')
if (noEntry.length) stale.push(`PrimeVue components the kit uses with no entry in the migration map: ${noEntry.join(', ')}`)

if (bad.length || stale.length) {
  if (bad.length) console.error(`check-primevue-kit: these kit files import reka-ui or the kit's copies of its parts; build them on PrimeVue or list them under «reka-ui left» in packages/design/primevue/README.md with the reason:\n${bad.map((f) => `  ${f}`).join('\n')}`)
  if (stale.length) console.error(`check-primevue-kit: out of step: ${stale.join('; ')}`)
  process.exit(1)
}
console.log(`check-primevue-kit: no kit file on reka-ui${allowed.size ? ` beyond the ${allowed.size} listed` : ''}`)
