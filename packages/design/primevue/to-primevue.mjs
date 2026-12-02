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
const VAR = new RegExp(`var\\(--(${ROLES.join('|')})\\)`, 'g')
// ring-inset is Tailwind's inset ring, not the colour role `inset`
export const toAisClasses = (classes) => classes.replace(COLOUR, (all, u, role) => (/ring$/.test(u) && role === 'inset' ? all : `${u}-ais-${role}`)).replace(VAR, 'var(--ais-$1)').replace(/(?<=[(,]\s*|var\()--radius(-modal)?(?=[),\s])/g, '--ais-radius$1')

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
// The data libraries ours exposes in its API (TanStack's table, Unovis' charts, Embla's carousel, dates from
// @internationalized/date) stay: their objects are the props and slots, so a kit component takes the same ones.
// reka-ui and vue-sonner are what PrimeVue replaces.
const BEHAVIOUR = /from\s+['"](?:reka-ui|vue-sonner)['"]/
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
    // a PrimeVue control is a box around its input, so it shows disabled as data-disabled, not :disabled
    .replace(/(?<=[\s'"`])([\w-]*:)?peer-disabled:([^\s'"`]+)/g, (all, pre = '') => `${all} ${pre}peer-data-disabled:${all.slice(all.indexOf('peer-disabled:') + 14)}`)

// reka-ui's helpers and parts that have a kit or Vue counterpart, and where it is
const REKA = { Primitive: '../primitive', PrimitiveProps: '../primitive', createContext: '../primitive', useId: '../primitive', useForwardProps: '../primitive', useForwardPropsEmits: '../primitive', Separator: '../primitive', TooltipProvider: '../tooltip', ...Object.fromEntries(['ListboxRoot', 'ListboxContent', 'ListboxItem', 'ListboxGroup', 'ListboxGroupLabel', 'ListboxFilter', 'useFilter', ...'Anchor Cancel Content Empty Group Input Item ItemIndicator Label Portal Root Separator Trigger Viewport'.split(' ').map((p) => `Combobox${p}`)].map((n) => [n, '../listbox'])), ...Object.fromEntries(['Root', 'Header', 'Heading', 'Grid', 'GridHead', 'GridBody', 'GridRow', 'HeadCell', 'Cell', 'CellTrigger', 'Prev', 'Next'].flatMap((p) => [`Calendar${p}`, `RangeCalendar${p}`]).map((n) => [n, '../calendar-primitives'])), ...Object.fromEntries('Root List Item Trigger Content Link Viewport Indicator'.split(' ').map((p) => [`NavigationMenu${p}`, '../navigation-menu-primitives'])), RadioGroupRoot: '../radio-group-primitives', RadioGroupItem: '../radio-group-primitives', RadioGroupIndicator: '../radio-group-primitives', ToggleGroupRoot: '../toggle-group-primitives', ToggleGroupItem: '../toggle-group-primitives', TabsRoot: '../tabs-primitives', TabsList: '../tabs-primitives', TabsTrigger: '../tabs-primitives', TabsContent: '../tabs-primitives', CheckboxRoot: '../checkbox-primitives', CheckboxIndicator: '../checkbox-primitives' }

export function toAisComponent(source, file) {
  const ts = file.endsWith('.ts')
  const icons = []
  let out = source
    .replace(/(['"])\.\.\/\.\.\/lib\/utils\1/g, "'../../../lib/utils'")
    .replace(/from\s+['"]reka-ui['"]/g, (m) => m) // checked below
    .replace(/import\s+(type\s+)?\{([^}]*)\}\s*from\s*['"]reka-ui['"]/g, (all, type, names) => {
      // reka-ui's helpers have a kit or Vue counterpart: the kit's Primitive and createContext, Vue's useId, the kit's
      // TooltipProvider; a file that takes anything else from reka-ui is written by hand
      const list = names.split(',').map((n) => n.trim()).filter(Boolean)
      const from = REKA
      const name = (n) => n.replace(/^type\s+/, '')
      if (type || !list.every((n) => from[name(n)])) return list.every((n) => from[name(n)]) ? `import type { ${list.join(', ')} } from '../primitive'` : all
      return [...new Set(list.map((n) => from[name(n)]))]
        .map((f) => `import { ${list.filter((n) => from[name(n)] === f).join(', ')} } from '${f}'`)
        .join('\n')
    })
    .replace(/import\s*\{([^}]*)\}\s*from\s*['"]@lucide\/vue['"]/g, (_, names) => {
      for (const n of names.split(',').map((x) => x.trim()).filter(Boolean)) {
        const [name, local = name] = n.split(/\s+as\s+/).map((x) => x.trim())
        icons.push(`const ${local} = lucide('${lucideName(name)}')`)
      }
      return "import { lucide } from '../lucide'"
    })
    // another component of ours, or one of its folder's index ('.'): its Ais counterpart under the same local name
    .replace(/import\s*\{([^}]*)\}\s*from\s*(['"])(\.|\.\.\/(?!(?:primitive|lucide|listbox|[\w-]+-primitives)['"])[\w-]+)\2/g, (_, names, q, spec) => {
      const list = names.split(',').map((n) => n.trim()).filter(Boolean).map((n) => {
        if (/^type\s/.test(n)) return n
        const [name, local = name] = n.split(/\s+as\s+/).map((x) => x.trim())
        return /^[A-Z]/.test(name) && !/(?:Variants|Props)$/.test(name) && (spec !== '.' || /^[A-Z][a-z]/.test(name)) ? `Ais${name} as ${local}` : n
      })
      return `import { ${list.join(', ')} } from ${q}${spec}${q}`
    })
    .replace(/(from\s+['"]\.\/)([A-Z]\w*)\.vue(['"])/g, '$1Ais$2.vue$3')
    .replace(/(from\s+['"]\.\.\/[\w-]+\/)([A-Z]\w*)\.vue(['"])/g, '$1Ais$2.vue$3')
    .replace(/export\s*\{\s*default as (\w+)\s*\}\s*from\s*(['"])\.\/Ais(\w+)\.vue\2/g, 'export { default as Ais$1 } from $2./Ais$3.vue$2')
  // the icons after the last import: a generic <script setup> (DataTable's) takes only imports before its code
  if (icons.length) {
    const last = [...out.matchAll(/^import\s[\s\S]*?\sfrom\s+['"][^'"]+['"];?\n|^import\s+['"][^'"]+['"];?\n/gm)].pop()
    out = out.slice(0, last.index + last[0].length) + icons.join('\n') + '\n' + out.slice(last.index + last[0].length)
  }
  return header(file, ts) + svgSelectors(toAisClasses(out))
}

export function generateComponents({ check = false } = {}) {
  const written = []
  const stale = []
  // the kit's own flat components (AisEmpty.vue, AisStatusLabel.vue…) stand for ours of the same name
  const flat = new Set(fs.readdirSync(OUT).filter((f) => /^Ais\w+\.vue$/.test(f)))
  const dest = (id, f) => path.join(OUT, id, f.endsWith('.vue') ? aisFile(f) : f)
  // what the kit has: its files on disk plus what this run generates
  const have = new Set()
  for (const id of fs.readdirSync(OUT)) if (fs.statSync(path.join(OUT, id)).isDirectory()) for (const f of fs.readdirSync(path.join(OUT, id))) have.add(`${id}/${f}`)
  const handWritten = (file) => fs.existsSync(file) && !isGenerated(file)
  const resolves = (id, code) =>
    [...code.matchAll(/import\s+(?:type\s+)?(?:\{([^}]*)\}|\w+)\s*from\s*['"](\.{1,2}\/[^'"]*)['"]/g)].every(([, names = '', spec]) => {
      if (spec === '.' || spec === '../../../lib/utils' || spec === '../primitive' || spec === '../lucide') return true
      let m
      if ((m = spec.match(/^\.\/([\w-]+\.vue)$/))) return have.has(`${id}/${m[1]}`)
      if ((m = spec.match(/^\.\/([\w-]+)$/))) return have.has(`${id}/${m[1]}.ts`)
      if ((m = spec.match(/^\.\.\/([\w-]+)\/([\w-]+\.vue)$/))) return have.has(`${m[1]}/${m[2]}`)
      if ((m = spec.match(/^\.\.\/([\w-]+)$/)))
        return names.split(',').map((n) => n.trim().split(/\s+as\s+/)[0]).filter((n) => /^Ais/.test(n)).every((n) => have.has(`${m[1]}/${n}.vue`) || flat.has(`${n}.vue`))
      return false
    })
  const ids = fs.readdirSync(UI).sort()
  const done = new Set()
  for (let again = true; again; ) {
    again = false
    for (const id of ids) {
      for (const f of fs.readdirSync(path.join(UI, id)).filter((f) => /\.(vue|ts)$/.test(f) && f !== 'index.ts')) {
        const key = `${id}/${f}`
        if (done.has(key)) continue
        const file = dest(id, f)
        if (flat.has(aisFile(f)) || handWritten(file)) {
          done.add(key)
          continue
        }
        const code = toAisComponent(fs.readFileSync(path.join(UI, id, f), 'utf8'), key)
        // a type from reka-ui is erased in the build (the package depends on reka-ui for its types)
        const runtime = code.replace(/^import\s+type\s[^\n]*\n/gm, '')
        if (BEHAVIOUR.test(runtime) || !resolves(id, code)) continue
        done.add(key)
        have.add(`${id}/${path.basename(file)}`)
        again = true
        if (check) {
          if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== code) stale.push(path.relative(HERE, file))
        } else {
          fs.mkdirSync(path.dirname(file), { recursive: true })
          fs.writeFileSync(file, code)
          written.push(path.relative(HERE, file))
        }
      }
    }
  }
  // a generated file this run did not write is one whose component now needs the kit's own: it goes
  const produced = new Set([...done].map((k) => { const [id, f] = k.split('/'); return path.join(id, f.endsWith('.vue') ? aisFile(f) : f) }))
  for (const id of fs.readdirSync(OUT).filter((d) => fs.statSync(path.join(OUT, d)).isDirectory())) {
    for (const f of fs.readdirSync(path.join(OUT, id))) {
      const file = path.join(OUT, id, f)
      if (f === 'index.ts' || produced.has(path.join(id, f)) || !isGenerated(file)) continue
      have.delete(`${id}/${f}`)
      if (check) stale.push(path.relative(HERE, file))
      else fs.rmSync(file)
    }
  }
  const skipped = ids.flatMap((id) => fs.readdirSync(path.join(UI, id)).filter((f) => /\.(vue|ts)$/.test(f) && f !== 'index.ts' && !done.has(`${id}/${f}`)).map((f) => `${id}/${f}`))
  // each folder's index: ours renamed, listing what the kit has
  for (const id of ids) {
    const indexDest = path.join(OUT, id, 'index.ts')
    if (![...have].some((h) => h.startsWith(`${id}/`)) || handWritten(indexDest)) continue
    let index = toAisComponent(fs.readFileSync(path.join(UI, id, 'index.ts'), 'utf8'), `${id}/index.ts`)
    index = index
      .replace(/export\s*\{\s*default as (\w+)\s*\}\s*from\s*['"]\.\/(\w+)\.vue['"]\n?/g, (all, name, file) => {
        if (flat.has(`${file}.vue`)) return `export { default as ${name} } from '../${file}.vue'\n`
        return have.has(`${id}/${file}.vue`) ? all : ''
      })
      // a part ours takes straight from reka-ui (DropdownMenuPortal, ComboboxCancel): the kit's file of that name
      .replace(/^export\s*\{([^}]*)\}\s*from\s+['"]reka-ui['"]\n?/gm, (_, names) =>
        names.split(',').map((n) => n.trim()).filter((n) => have.has(`${id}/Ais${n}.vue`) || REKA[n] === '../listbox').map((n) => (have.has(`${id}/Ais${n}.vue`) ? `export { default as Ais${n} } from './Ais${n}.vue'\n` : `export { ${n} as Ais${n} } from '../listbox'\n`)).join(''))
      .replace(/^export[^\n]*from\s+['"]\.\/([\w-]+)['"]\n?/gm, (all, file) => (have.has(`${id}/${file}.ts`) ? all : ''))
    if (check) {
      if (!fs.existsSync(indexDest) || fs.readFileSync(indexDest, 'utf8') !== index) stale.push(path.relative(HERE, indexDest))
    } else {
      fs.mkdirSync(path.dirname(indexDest), { recursive: true })
      fs.writeFileSync(indexDest, index)
    }
  }
  // the kit's barrel of these folders
  const barrel = `// Generated by node packages/design/primevue/to-primevue.mjs --components: do not edit.\n// Every component of the kit that stands for one of the package's, by folder.\n${fs
    .readdirSync(OUT)
    .filter((d) => fs.existsSync(path.join(OUT, d, 'index.ts')))
    .sort()
    .map((d) => `export * from './${d}'`)
    .join('\n')}\n`
  const barrelFile = path.join(OUT, 'ui.ts')
  if (check) {
    if (!fs.existsSync(barrelFile) || fs.readFileSync(barrelFile, 'utf8') !== barrel) stale.push(path.relative(HERE, barrelFile))
  } else fs.writeFileSync(barrelFile, barrel)
  // the class lists of the components the kit writes itself, as ours has them, for those to use: classes['dialog/DialogContent'][0]
  const lists = {}
  const generated = new Set([...done].filter((k) => { const [id, f] = k.split('/'); const file = dest(id, f); return !flat.has(aisFile(f)) && !handWritten(file) }))
  for (const key of ids.flatMap((id) => fs.readdirSync(path.join(UI, id)).filter((f) => f.endsWith('.vue')).map((f) => `${id}/${f}`)).filter((k) => !generated.has(k))) {
    const code = fs.readFileSync(path.join(UI, key), 'utf8')
    // every string in each cn(…) call (a conditional class too) and every static class="…", in order
    const found = []
    for (const m of code.matchAll(/\bcn\(|(?<![:\w-])class="([^"]*)"/g)) {
      if (m[1] !== undefined) {
        found.push(m[1])
        continue
      }
      let depth = 0
      let i = m.index + 2
      for (; i < code.length; i++) {
        if (code[i] === '(') depth++
        else if (code[i] === ')' && --depth === 0) break
      }
      for (const lit of code.slice(m.index, i).matchAll(/'([^'\n]*)'/g)) if (/[\s:-]/.test(lit[1])) found.push(lit[1])
    }
    if (found.length) lists[key.replace(/\.vue$/, '')] = found.map((c) => svgSelectors(toAisClasses(c)))
  }
  const classesFile = path.join(OUT, 'classes.ts')
  const classes = `// Generated by node packages/design/primevue/to-primevue.mjs --components from packages/design/ui: do not edit.
// The class lists of the package's components that the kit writes on PrimeVue, in their order in each file, with the
// kit's colours: the kit's component takes them from here, so a change in ours reaches it (and --check flags it).
export const classes: Record<string, string[]> = ${JSON.stringify(lists, null, 2).replace(/"([^"]+)": \[/g, "'$1': [")}
`
  if (check) {
    if (!fs.existsSync(classesFile) || fs.readFileSync(classesFile, 'utf8') !== classes) stale.push(path.relative(HERE, classesFile))
  } else fs.writeFileSync(classesFile, classes)
  return { written, skipped, stale }
}

// --- The kit's copies of the package's blocks
// A block of ours (PageLayout, ConfirmDialog, LogTerminal…) is the same block in the kit, made of the kit's components:
// its source with the kit's names, colours and icons, as components/Ais<Block>.vue beside the kit's own blocks. A block
// the kit writes itself (no «Generated» header) is never overwritten.
const BLOCKS = path.join(HERE, '../blocks')
const ROLE_NAME = new RegExp(`(['"])--(${ROLES.join('|')})\\1`, 'g')

export function toAisBlock(source, file) {
  return toAisComponent(source.replace(/(['"])\.\.\/ui\/([\w-]+)\1/g, "'../$2'"), file)
    .replace(/^(\/\/|<!--) Generated by (.*?) from packages\/design\/ui\//, '$1 Generated by $2 from packages/design/blocks/')
    // the kit's components and helpers sit beside the block, ours' files (the logos) stay where they are
    .replace(/(from\s+)(['"])\.\.\/([\w-]+)\2/g, '$1$2./$3$2')
    .replace(/(['"])\.\.\/lib\/utils\1/g, "'../../lib/utils'")
    .replace(/(from\s+)(['"])\.\/([\w-]+\.svg)\2/g, '$1$2../../blocks/$3$2')
    // a role a block reads from the page (getPropertyValue('--brand-muted'))
    .replace(ROLE_NAME, '$1--ais-$2$1')
}

export function generateBlocks({ check = false } = {}) {
  const written = []
  const stale = []
  for (const f of fs.readdirSync(BLOCKS).filter((f) => /\.(vue|ts)$/.test(f)).sort()) {
    const file = path.join(OUT, f.endsWith('.vue') ? aisFile(f) : f)
    if (fs.existsSync(file) && !isGenerated(file)) continue
    const code = toAisBlock(fs.readFileSync(path.join(BLOCKS, f), 'utf8'), f)
    if (BEHAVIOUR.test(code.replace(/^import\s+type\s[^\n]*\n/gm, ''))) continue
    if (check) {
      if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== code) stale.push(path.relative(HERE, file))
    } else {
      fs.writeFileSync(file, code)
      written.push(path.relative(HERE, file))
    }
  }
  return { written, stale }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv[2] === '--components') {
    const check = process.argv.includes('--check')
    const { written, skipped, stale } = generateComponents({ check })
    const blocks = generateBlocks({ check })
    written.push(...blocks.written)
    stale.push(...blocks.stale)
    if (check && stale.length) {
      console.error(`Stale PrimeVue kit components (run node packages/design/primevue/to-primevue.mjs --components): ${stale.join(', ')}`)
      process.exit(1)
    }
    console.log(check ? 'PrimeVue kit components checked.' : `${written.length} kit components and blocks generated; written by hand or missing: ${skipped.join(', ') || 'none'}`)
  } else if (process.argv[2]) process.stdout.write(toPrimeVue(fs.readFileSync(process.argv[2], 'utf8')))
  else {
    console.error('usage: node to-primevue.mjs <Example.vue>   (prints it for the PrimeVue kit)\n       node to-primevue.mjs --components [--check]')
    process.exit(2)
  }
}
