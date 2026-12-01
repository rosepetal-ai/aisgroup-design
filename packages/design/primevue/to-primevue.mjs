// Our example, written for the PrimeVue kit. A page built with the package's shadcn-vue components is written for a
// PrimeVue app by renaming, and nothing else: every component and block keeps its props, slots, events and variants.
//
//   import { Button } from '@aisgroup/design/ui/button'          → import { AisButton } from '@aisgroup/design/primevue'
//   import TopBar from '@aisgroup/design/blocks/TopBar.vue'       → import { AisTopBar } from '@aisgroup/design/primevue'
//   import { PlusIcon } from '@lucide/vue'                        → const PlusIcon = lucide('plus')   (an <i class="li li-plus">)
//   import { toast } from 'vue-sonner'                            → import { toast } from '@aisgroup/design/primevue'
//   class="text-muted-foreground bg-page"                         → class="text-ais-muted-foreground bg-ais-page"
//
// The guide shows each example this way next to ours, and the parity check (scripts/check-primevue-parity.mjs) renders
// both and compares them. toPrimeVue(source) returns the PrimeVue source.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const KIT = '@aisgroup/design/primevue'

/** The colour roles of the kit (bg-ais-<role>), read from the generated tokens. */
const ROLES = [...fs.readFileSync(path.join(HERE, 'theme/tokens.css'), 'utf8').matchAll(/--color-ais-([\w-]+):/g)]
  .map((m) => m[1])
  .sort((a, b) => b.length - a.length)
const UTILITY = '(?:bg|text|border(?:-[trblxy])?|ring|ring-offset|outline|fill|stroke|divide|from|via|to|placeholder|decoration|caret|accent|shadow)'
const COLOUR = new RegExp(`(?<=^|[\\s"'\`:!\\[(,])(-?${UTILITY})-(${ROLES.join('|')})(?=$|[\\s"'\`/\\]):,])`, 'g')

/** lucide-static's icon files by their @lucide/vue name (PascalCase), as ais-icons.mjs migrate reads them. */
let files = null
function lucideFiles() {
  if (files) return files
  files = new Map()
  for (const from of [path.join(HERE, '..'), process.cwd()]) {
    try {
      const pkg = createRequire(path.join(from, 'package.json')).resolve('lucide-static/package.json')
      for (const f of fs.readdirSync(path.join(path.dirname(pkg), 'icons'))) {
        if (!f.endsWith('.svg')) continue
        const name = f.slice(0, -4)
        const pascal = name.split('-').map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join('')
        if (!files.has(pascal)) files.set(pascal, name)
      }
      break
    } catch {
      // not installed here: try the next folder, then the naming rule
    }
  }
  return files
}

/** `PlusIcon` → `plus`, `Trash2Icon` → `trash-2`, `Grid3x3Icon` → `grid-3x3`: lucide-static's file name. */
export const lucideName = (exportName) =>
  lucideFiles().get(exportName.replace(/Icon$/, '')) ??
  exportName
    .replace(/Icon$/, '')
    .replace(/([a-z])([A-Z0-9])/g, '$1-$2')
    .replace(/([0-9])([A-Za-z])/g, '$1-$2')
    .replace(/([0-9])([0-9])/g, '$1-$2')
    .toLowerCase()
    .replace(/(\d)-x(\d)/g, '$1x$2') // Grid3x3 → grid-3x3

/** A class list of ours with the kit's colour utilities. */
export const toAisClasses = (classes) => classes.replace(COLOUR, '$1-ais-$2')

export function toPrimeVue(source) {
  const kit = new Set()
  const renamed = new Map()
  const icons = []
  let out = source
    // components of ours: { A, B as C } from '@aisgroup/design/ui/<id>'
    .replace(/import\s*\{([^}]*)\}\s*from\s*['"]@aisgroup\/design\/ui\/[\w-]+['"];?/g, (_, names) => {
      for (const part of names.split(',').map((s) => s.trim()).filter(Boolean)) {
        const [name, local = name] = part.split(/\s+as\s+/).map((s) => s.trim())
        const component = /^[A-Z]/.test(name)
        const to = component ? `Ais${name}` : name
        kit.add(local === name ? to : `${to} as ${local}`)
        if (component && local === name) renamed.set(name, to)
      }
      return ''
    })
    // blocks: default imports of '@aisgroup/design/blocks/<Name>.vue' and the confirm composable
    .replace(/import\s+(\w+)\s+from\s*['"]@aisgroup\/design\/blocks\/(\w+)\.vue['"];?/g, (_, local, name) => {
      kit.add(local === name ? `Ais${name}` : `Ais${name} as ${local}`)
      if (local === name) renamed.set(name, `Ais${name}`)
      return ''
    })
    .replace(/import\s*\{([^}]*)\}\s*from\s*['"]@aisgroup\/design\/blocks\/[\w.]+['"];?/g, (_, names) => {
      for (const part of names.split(',').map((s) => s.trim()).filter(Boolean)) kit.add(part)
      return ''
    })
    // Lucide components: the kit's icon of the same name
    .replace(/import\s*\{([^}]*)\}\s*from\s*['"]@lucide\/vue['"];?/g, (_, names) => {
      for (const part of names.split(',').map((s) => s.trim()).filter(Boolean)) {
        const [name, local = name] = part.split(/\s+as\s+/).map((s) => s.trim())
        icons.push(`${local} = lucide('${lucideName(name)}')`)
      }
      kit.add('lucide')
      return ''
    })
    .replace(/import\s*\{([^}]*)\}\s*from\s*['"]vue-sonner['"];?/g, (_, names) => {
      for (const part of names.split(',').map((s) => s.trim()).filter(Boolean)) kit.add(part)
      return ''
    })

  // the kit's import and the icons, where the first import was
  const head = [kit.size ? `import { ${[...kit].sort().join(', ')} } from '${KIT}';` : '', icons.length ? `const ${icons.join(', ')};` : '']
    .filter(Boolean)
    .join('\n')
  out = out.replace(/(<script[^>]*>\n?)/, `$1${head}\n`)

  // tags: <Button …> → <AisButton …>, in the template only
  out = out.replace(/(<template>[\s\S]*<\/template>)/, (template) => {
    for (const [from, to] of renamed) template = template.replace(new RegExp(`(</?)${from}(?=[\\s/>.])`, 'g'), `$1${to}`)
    return template
  })
  // colour utilities, wherever a class list can be (attributes, :class, strings in the script)
  return toAisClasses(out).replace(/\n{3,}/g, '\n\n')
}

// --- The kit's copies of the package's markup components
// A component of ours that needs no behaviour library (reka-ui, vue-sonner…) is the same component in the kit: its
// source with the kit's colours, icons and names, generated into components/<id>/ like the tokens. One that does, and
// any file that the kit writes itself, is never overwritten: a hand-written file has no «Generated» header.
const UI = path.join(HERE, '../ui')
const OUT = path.join(HERE, 'components')
const BEHAVIOUR = /from\s+['"](?:reka-ui|vue-sonner|embla-carousel-vue|@tanstack\/[\w-]+|@unovis\/[\w-]+|@internationalized\/date)['"]/
const header = (file, ts) =>
  ts
    ? `// Generated by node packages/design/primevue/to-primevue.mjs --components from packages/design/ui/${file}: do not edit.\n`
    : `<!-- Generated by node packages/design/primevue/to-primevue.mjs --components from packages/design/ui/${file}: do not edit. -->\n`
const isGenerated = (file) => !fs.existsSync(file) || /^(?:\/\/|<!--) Generated by node packages\/design\/primevue\/to-primevue\.mjs/.test(fs.readFileSync(file, 'utf8'))
const aisFile = (name) => name.replace(/^([A-Z]\w*)\.vue$/, 'Ais$1.vue')

/** Icons in a component: `[&_svg]:size-4` also sizes the kit's <i class="li"> icons. */
const svgSelectors = (code) =>
  code
    .replace(/\[(&?[_>]?)svg(?=[\]:])/g, '[$1:is(svg,.li)')
    .replace(/\*:\[svg/g, '*:[:is(svg,.li)')
    .replace(/has-\[>svg\]/g, 'has-[>:is(svg,.li)]')

export function toAisComponent(source, file) {
  const ts = file.endsWith('.ts')
  const icons = []
  let out = source
    .replace(/(['"])\.\.\/\.\.\/lib\/utils\1/g, "'../../../lib/utils'")
    .replace(/from\s+['"]reka-ui['"]/g, (m) => m) // checked below
    .replace(/import\s+(type\s+)?\{([^}]*)\}\s*from\s*['"]reka-ui['"]/g, (all, type, names) => {
      const list = names.split(',').map((n) => n.trim()).filter(Boolean)
      return list.every((n) => /^(?:type\s+)?(?:Primitive(?:Props)?|createContext)$/.test(n)) ? `import ${type ?? ''}{ ${list.join(', ')} } from '../primitive'` : all
    })
    .replace(/import\s*\{([^}]*)\}\s*from\s*['"]@lucide\/vue['"]/g, (_, names) => {
      for (const n of names.split(',').map((x) => x.trim()).filter(Boolean)) {
        const [name, local = name] = n.split(/\s+as\s+/).map((x) => x.trim())
        icons.push(`const ${local} = lucide('${lucideName(name)}')`)
      }
      return "import { lucide } from '../lucide'"
    })
    // another component of ours: its Ais counterpart under the same local name
    .replace(/import\s*\{([^}]*)\}\s*from\s*(['"])\.\.\/(?!primitive\2|lucide\2)([\w-]+)\2/g, (_, names, q, id) => {
      const list = names.split(',').map((n) => n.trim()).filter(Boolean).map((n) => {
        if (/^type\s/.test(n)) return n
        const [name, local = name] = n.split(/\s+as\s+/).map((x) => x.trim())
        return /^[A-Z]/.test(name) && !/(?:Variants|Props)$/.test(name) ? `Ais${name} as ${local}` : n
      })
      return `import { ${list.join(', ')} } from ${q}../${id}${q}`
    })
    .replace(/(from\s+['"]\.\/)([A-Z]\w*)\.vue(['"])/g, '$1Ais$2.vue$3')
    .replace(/export\s*\{\s*default as (\w+)\s*\}\s*from\s*(['"])\.\/Ais(\w+)\.vue\2/g, 'export { default as Ais$1 } from $2./Ais$3.vue$2')
  if (icons.length) out = out.replace(/(import \{ lucide \} from '\.\.\/lucide'\n)/, `$1${icons.join('\n')}\n`)
  return header(file, ts) + svgSelectors(toAisClasses(out))
}

export function generateComponents({ check = false } = {}) {
  const written = []
  const skipped = []
  const stale = []
  // the kit's own flat components (AisEmpty.vue, AisStatusLabel.vue…) stand for ours of the same name
  const flat = new Set(fs.readdirSync(OUT).filter((f) => /^Ais\w+\.vue$/.test(f)))
  for (const id of fs.readdirSync(UI).sort()) {
    const dir = path.join(UI, id)
    const files = fs.readdirSync(dir).filter((f) => /\.(vue|ts)$/.test(f) && f !== 'index.ts')
    const done = new Set()
    // until nothing changes: a file is generated when what it imports from beside it is in the kit
    for (let again = true; again; ) {
      again = false
      for (const f of files) {
        if (done.has(f)) continue
        const dest = path.join(OUT, id, f.endsWith('.vue') ? aisFile(f) : f)
        if (flat.has(aisFile(f)) || !isGenerated(dest)) {
          done.add(f)
          continue
        }
        const code = toAisComponent(fs.readFileSync(path.join(dir, f), 'utf8'), `${id}/${f}`)
        const locals = [...code.matchAll(/from\s+['"]\.\/([\w-]+(?:\.vue)?)['"]/g)].map((m) => m[1])
        const ready = locals.every((l) => fs.existsSync(path.join(OUT, id, l.endsWith('.vue') ? l : `${l}.ts`)) || [...done].some((d) => d === l || d === `${l}.ts`))
        if (BEHAVIOUR.test(code) || /from\s+['"]reka-ui['"]/.test(code) || !ready) continue
        done.add(f)
        again = true
        if (check) {
          if (!fs.existsSync(dest) || fs.readFileSync(dest, 'utf8') !== code) stale.push(path.relative(HERE, dest))
        } else {
          fs.mkdirSync(path.dirname(dest), { recursive: true })
          fs.writeFileSync(dest, code)
          written.push(path.relative(HERE, dest))
        }
      }
    }
    for (const f of files) if (!done.has(f) && !fs.existsSync(path.join(OUT, id, f.endsWith('.vue') ? aisFile(f) : f))) skipped.push(`${id}/${f}`)
    // the folder's index: ours renamed, listing what the kit has
    const indexDest = path.join(OUT, id, 'index.ts')
    if (!fs.existsSync(path.join(OUT, id)) || !isGenerated(indexDest)) continue
    let index = toAisComponent(fs.readFileSync(path.join(dir, 'index.ts'), 'utf8'), `${id}/index.ts`)
    index = index.replace(/export\s*\{\s*default as (\w+)\s*\}\s*from\s*['"]\.\/(\w+)\.vue['"]\n?/g, (all, name, file) => {
      if (flat.has(`${file}.vue`)) return `export { default as ${name} } from '../${file}.vue'\n`
      return fs.existsSync(path.join(OUT, id, `${file}.vue`)) || written.includes(path.join('components', id, `${file}.vue`)) ? all : ''
    })
    if (/from\s+['"]reka-ui['"]/.test(index)) index = index.replace(/^export[^\n]*from\s+['"]reka-ui['"]\n?/gm, '')
    if (check) {
      if (!fs.existsSync(indexDest) || fs.readFileSync(indexDest, 'utf8') !== index) stale.push(path.relative(HERE, indexDest))
    } else fs.writeFileSync(indexDest, index)
  }
  return { written, skipped, stale }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv[2] === '--components') {
    const check = process.argv.includes('--check')
    const { written, skipped, stale } = generateComponents({ check })
    if (check && stale.length) {
      console.error(`Stale PrimeVue kit components (run node packages/design/primevue/to-primevue.mjs --components): ${stale.join(', ')}`)
      process.exit(1)
    }
    console.log(check ? 'PrimeVue kit components checked.' : `${written.length} kit components generated; written by hand or missing: ${skipped.join(', ') || 'none'}`)
  } else if (process.argv[2]) process.stdout.write(toPrimeVue(fs.readFileSync(process.argv[2], 'utf8')))
  else {
    console.error('usage: node to-primevue.mjs <Example.vue>   (prints it for the PrimeVue kit)\n       node to-primevue.mjs --components [--check]')
    process.exit(2)
  }
}
