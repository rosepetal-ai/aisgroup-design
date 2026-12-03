#!/usr/bin/env node
// The AIS Group guide's Lucide icons for PrimeVue apps (Node 18 or later). Run it from the app's folder: it reads the
// app's own lucide-static, whose version should match the map's.
//
//   node ais-icons.mjs build <paths…> --out <file.css>
//     Writes the CSS of every icon the given files and folders use (`li li-<name>`, `li-<name>`, `--li-<name>`), of
//     the icons this kit's components use, and of PrimeVue's internal icons, which it replaces with Lucide ones.
//     Each icon is a CSS mask of the Lucide SVG as distributed (2 px stroke on a 24 px grid), so it also works in
//     PrimeVue's icon props: `<i class="li li-bell" />`, `icon="li li-bell"`. The size follows `--p-icon-size`,
//     like PrimeVue's icons; `li-spin` turns it. Run it again after adding an icon.
//   node ais-icons.mjs migrate <paths…>
//     Rewrites `pi pi-<x>` as `li li-<lucide>` with primeicons-to-lucide.json; brand logos (null in the map) stay
//     on PrimeIcons, since Lucide has none.
//   node ais-icons.mjs glyphs <paths…>
//     In .vue templates, text nodes only (never attributes, `{{ }}`, comments or the script): a middle dot (U+00B7) that separates
//     items becomes an `ais-separator` and a typed arrow becomes its Lucide icon. Punctuation and texts in code or
//     translation files are content and stay.
//
// Folders are scanned for .vue .ts .tsx .js .jsx .mjs .html .css files, skipping node_modules, dist and hidden
// folders and this script; build also skips i18n and locales folders (texts carry no icons, and some Catalan words
// read like an li- class).
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const SELF = fileURLToPath(import.meta.url)
const HERE = path.dirname(SELF)
const MAP_FILE = path.join(HERE, 'primeicons-to-lucide.json')
// The kit's own components and preset use icons too, and they live outside the app's sources
const KIT = [path.join(HERE, '../components'), path.join(HERE, '../theme/preset.ts')]
const SOURCE_EXT = new Set(['.vue', '.ts', '.tsx', '.js', '.jsx', '.mjs', '.html', '.css'])
const TEXT_DIRS = new Set(['i18n', 'locales'])

let lucideCache = null
/** The app's lucide-static (resolved from the current folder, not from this package): icons folder and version. */
function lucide() {
  if (lucideCache) return lucideCache
  const require = createRequire(path.join(process.cwd(), 'package.json'))
  let pkg
  try {
    pkg = require.resolve('lucide-static/package.json')
  } catch {
    throw new Error(`lucide-static is not installed in ${process.cwd()}: add it as a dev dependency, same version as the map`)
  }
  lucideCache = { dir: path.join(path.dirname(pkg), 'icons'), version: JSON.parse(fs.readFileSync(pkg, 'utf8')).version }
  return lucideCache
}

function files(targets, skipDirs = new Set()) {
  const out = []
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name.startsWith('.')) continue
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) {
        if (!skipDirs.has(entry.name)) walk(full)
      } else if (SOURCE_EXT.has(path.extname(entry.name)) && path.resolve(full) !== SELF) out.push(full)
    }
  }
  for (const target of targets) {
    if (!fs.existsSync(target)) throw new Error(`no such file or folder: ${target}`)
    if (fs.statSync(target).isDirectory()) walk(target)
    else out.push(target)
  }
  return out
}

/** PrimeVue's internal icons (SVGs of @primevue/icons) → the Lucide icon for each context. */
const INTERNAL = [
  ['svg.p-select-dropdown-icon, svg.p-multiselect-dropdown-icon, .p-autocomplete-dropdown svg.p-icon', 'chevron-down'],
  ['.p-datepicker-dropdown svg.p-icon, svg.p-datepicker-input-icon', 'calendar'],
  ['.p-datepicker-prev-button svg.p-icon', 'chevron-left'],
  ['.p-datepicker-next-button svg.p-icon', 'chevron-right'],
  ['.p-datepicker-increment-button svg.p-icon', 'chevron-up'],
  ['.p-datepicker-decrement-button svg.p-icon', 'chevron-down'],
  [
    'svg.p-select-clear-icon, svg.p-multiselect-clear-icon, svg.p-datepicker-clear-icon, svg.p-autocomplete-clear-icon, ' +
      'svg.p-inputnumber-clear-icon, svg.p-password-clear-icon, svg.p-multiselect-chip-icon, svg.p-autocomplete-chip-icon, ' +
      'svg.p-chip-remove-icon, .p-dialog-close-button svg.p-icon, .p-drawer-close-button svg.p-icon, ' +
      'svg.p-toast-close-icon, svg.p-message-close-icon',
    'x',
  ],
  ['svg.p-select-option-check-icon, svg.p-listbox-option-check-icon, .p-checkbox-checked svg.p-checkbox-icon', 'check'],
  ['.p-checkbox-indeterminate svg.p-checkbox-icon', 'minus'],
  ['svg.p-paginator-first-icon', 'chevrons-left'],
  ['svg.p-paginator-prev-icon', 'chevron-left'],
  ['svg.p-paginator-next-icon', 'chevron-right'],
  ['svg.p-paginator-last-icon', 'chevrons-right'],
  // The sort icons are the map's pi-sort-alt, pi-sort-amount-up-alt and pi-sort-amount-down
  ['svg.p-datatable-sort-icon, svg.p-treetable-sort-icon', 'arrow-up-down'],
  ['[aria-sort="ascending"] svg.p-datatable-sort-icon, [aria-sort="ascending"] svg.p-treetable-sort-icon', 'arrow-up-narrow-wide'],
  ['[aria-sort="descending"] svg.p-datatable-sort-icon, [aria-sort="descending"] svg.p-treetable-sort-icon', 'arrow-down-wide-narrow'],
  [
    'svg.p-datatable-loading-icon, svg.p-treetable-loading-icon, svg.p-tree-loading-icon, svg.p-select-loading-icon, ' +
      'svg.p-multiselect-loading-icon, svg.p-button-loading-icon',
    'loader-circle',
  ],
  ['.p-toast-message-success svg.p-toast-message-icon', 'circle-check'],
  ['.p-toast-message-info svg.p-toast-message-icon, .p-toast-message-secondary svg.p-toast-message-icon, .p-toast-message-contrast svg.p-toast-message-icon', 'info'],
  ['.p-toast-message-warn svg.p-toast-message-icon', 'triangle-alert'],
  ['.p-toast-message-error svg.p-toast-message-icon', 'circle-x'],
  ['.p-message-success svg.p-message-icon', 'circle-check'],
  ['.p-message-info svg.p-message-icon, .p-message-secondary svg.p-message-icon, .p-message-contrast svg.p-message-icon', 'info'],
  ['.p-message-warn svg.p-message-icon', 'triangle-alert'],
  ['.p-message-error svg.p-message-icon', 'circle-x'],
  // Navigation: breadcrumb, menus, tabs
  ['svg.p-breadcrumb-separator-icon, svg.p-tieredmenu-submenu-icon, svg.p-contextmenu-submenu-icon, svg.p-menubar-submenu-icon, svg.p-megamenu-submenu-icon, svg.p-panelmenu-submenu-icon, svg.p-panelmenu-header-icon, svg.p-cascadeselect-group-icon', 'chevron-right'],
  ['.p-menubar-root-list > .p-menubar-item > .p-menubar-item-content svg.p-menubar-submenu-icon, .p-megamenu-root-list > .p-megamenu-item > .p-megamenu-item-content svg.p-megamenu-submenu-icon, .p-panelmenu-item-content[aria-expanded="true"] svg.p-panelmenu-submenu-icon, .p-panelmenu-header-content[aria-expanded="true"] svg.p-panelmenu-header-icon, .p-panelmenu-header[aria-expanded="true"] svg.p-panelmenu-header-icon', 'chevron-down'],
  ['.p-menubar-button svg.p-icon, .p-megamenu-button svg.p-icon', 'menu'],
  ['.p-tablist-prev-button svg.p-icon, svg.p-carousel-prev-icon, .p-galleria-prev-button svg.p-icon', 'chevron-left'],
  ['.p-tablist-next-button svg.p-icon, svg.p-carousel-next-icon, .p-galleria-next-button svg.p-icon', 'chevron-right'],
  // Disclosure: tree and tree table togglers, accordion, panel and fieldset, the data table's row toggler
  ['svg.p-tree-node-toggle-icon, svg.p-treetable-node-toggle-icon, svg.p-datatable-row-toggle-icon', 'chevron-right'],
  ['[aria-expanded="true"] > .p-tree-node-content svg.p-tree-node-toggle-icon, [aria-expanded="true"] svg.p-treetable-node-toggle-icon, [aria-expanded="true"] > svg.p-datatable-row-toggle-icon, .p-datatable-row-toggle-button[aria-expanded="true"] svg.p-icon', 'chevron-down'],
  ['svg.p-accordionheader-toggle-icon', 'chevron-down'],
  ['.p-accordionpanel-active svg.p-accordionheader-toggle-icon', 'chevron-up'],
  ['.p-panel-toggle-button svg.p-icon, .p-fieldset-toggle-icon', 'plus'],
  ['.p-panel-toggle-button[aria-expanded="true"] svg.p-icon, [aria-expanded="true"] .p-fieldset-toggle-icon', 'minus'],
  // Fields: password, number steps, filters, tree and cascade selects
  ['svg[data-pc-section="unmaskicon"]', 'eye'],
  ['svg[data-pc-section="maskicon"]', 'eye-off'],
  ['.p-inputnumber-increment-button svg.p-icon', 'chevron-up'],
  ['.p-inputnumber-decrement-button svg.p-icon', 'chevron-down'],
  ['.p-inputnumber-horizontal .p-inputnumber-increment-button svg.p-icon', 'plus'],
  ['.p-inputnumber-horizontal .p-inputnumber-decrement-button svg.p-icon', 'minus'],
  ['svg.p-treeselect-dropdown-icon, svg.p-cascadeselect-dropdown-icon', 'chevron-down'],
  ['svg.p-select-filter-icon, svg.p-multiselect-filter-icon, svg.p-listbox-filter-icon, svg.p-tree-filter-icon, svg.p-autocomplete-search-icon', 'search'],
  ['.p-datatable-column-filter-button svg.p-icon, .p-treetable-column-filter-button svg.p-icon', 'funnel'],
  ['.p-datatable-column-filter-clear-button svg.p-icon, .p-datatable-filter-remove-rule-button svg.p-icon', 'funnel-x'],
  ['.p-datatable-filter-add-rule-button svg.p-icon, .p-fileupload-choose-button svg.p-icon, .p-speeddial-button svg.p-icon', 'plus'],
  ['svg.p-datatable-reorderable-row-handle, .p-datatable-reorderable-row-handle svg.p-icon', 'grip-vertical'],
  ['.p-datatable-row-editor-init svg.p-icon', 'pencil'],
  ['.p-datatable-row-editor-save svg.p-icon', 'check'],
  ['.p-datatable-row-editor-cancel svg.p-icon, .p-fileupload-file-remove-button svg.p-icon', 'x'],
  ['.p-fileupload-upload-button svg.p-icon, svg.p-fileupload-upload-icon', 'upload'],
  ['.p-dialog-maximize-button svg.p-icon', 'maximize-2'],
  ['.p-dialog-maximized .p-dialog-maximize-button svg.p-icon', 'minimize-2'],
  ['svg.p-scrolltop-icon', 'arrow-up'],
  ['svg.p-rating-icon', 'star'],
  ['svg.p-rating-cancel-icon', 'circle-off'],
]

function svgDataUri(name) {
  const svg = fs
    .readFileSync(path.join(lucide().dir, `${name}.svg`), 'utf8')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\sclass="[^"]*"/, '')
    .replace(/stroke="currentColor"/, 'stroke="#000"')
    .replace(/\s+/g, ' ')
    .replace(/>\s+</g, '><')
    .trim()
  const encoded = svg.replace(/"/g, "'").replace(/%/g, '%25').replace(/#/g, '%23').replace(/</g, '%3C').replace(/>/g, '%3E')
  return `url("data:image/svg+xml,${encoded}")`
}

function build(targets, outFile) {
  const out = path.resolve(outFile)
  const used = new Map()
  for (const file of files([...targets, ...KIT.filter((p) => fs.existsSync(p))], TEXT_DIRS)) {
    if (path.resolve(file) === out) continue
    const text = fs.readFileSync(file, 'utf8')
    for (const m of text.matchAll(/(?<![\w])(?:--)?li-([a-z0-9]+(?:-[a-z0-9]+)*)/g)) {
      if (m[1] !== 'spin' && !used.has(m[1])) used.set(m[1], file)
    }
    // An icon as a component, for an `icon` prop or <component :is>: `const PlusIcon = lucide('plus')`
    for (const m of text.matchAll(/(?<![\w])lucide\(\s*['"]([a-z0-9]+(?:-[a-z0-9]+)*)['"]\s*\)/g)) {
      if (!used.has(m[1])) used.set(m[1], file)
    }
  }
  for (const [, name] of INTERNAL) if (!used.has(name)) used.set(name, 'PrimeVue')
  const names = [...used.keys()].sort()
  const missing = names.filter((n) => !fs.existsSync(path.join(lucide().dir, `${n}.svg`)))
  if (missing.length) {
    throw new Error(`li-* classes with no Lucide ${lucide().version} icon: ${missing.map((n) => `${n} (${used.get(n)})`).join(', ')}`)
  }

  const lines = [
    '/* Generated by `node ais-icons.mjs build`: do not edit by hand. */',
    `/* The AIS Group guide's icons: Lucide ${lucide().version} (lucide-static, ISC) as distributed, as CSS masks so they`,
    '   also work in PrimeVue\'s icon props: `<i class="li li-bell" />`, `icon="li li-bell"`. */',
    '',
    ':root {',
    ...names.map((n) => `  --li-${n}: ${svgDataUri(n)};`),
    '}',
    '',
    '/* In Tailwind\'s components layer, so a utility on the icon (size-5, text-ais-success) or on its parent wins; a block,\n   as Tailwind\'s preflight makes an SVG */',
    '@layer components {',
    '.li {',
    '  display: block;',
    '  flex-shrink: 0;',
    '  width: 1em;',
    '  height: 1em;',
    '  font-size: var(--p-icon-size, 1rem);',
    '  line-height: 1;',
    '  vertical-align: middle;',
    '  background-color: currentColor;',
    '  -webkit-mask: var(--li) center / contain no-repeat;',
    '  mask: var(--li) center / contain no-repeat;',
    '}',
    '.li-spin {',
    '  animation: li-spin 1s linear infinite;',
    '}',
    '@media (prefers-reduced-motion: reduce) {',
    '  .li-spin {',
    '    animation-duration: 3s;',
    '  }',
    '}',
    '@keyframes li-spin {',
    '  to {',
    '    transform: rotate(360deg);',
    '  }',
    '}',
    ...names.map((n) => `.li-${n} { --li: var(--li-${n}); }`),
    '}',
    '',
    '/* PrimeVue\'s internal icons (SVGs of @primevue/icons): the SVG paints the Lucide icon as a mask */',
    `:root :is(${INTERNAL.map(([s]) => s).join(', ')}) {`,
    '  background-color: currentColor;',
    '  -webkit-mask: var(--li) center / contain no-repeat;',
    '  mask: var(--li) center / contain no-repeat;',
    '}',
    `:root :is(${INTERNAL.map(([s]) => s).join(', ')}) > * {`,
    '  visibility: hidden;',
    '}',
    ...INTERNAL.map(([s, n]) => `:root :is(${s}) { --li: var(--li-${n}); }`),
    '',
  ]
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, lines.join('\n'))
  return `${outFile}: ${names.length} icons`
}

function migrate(targets) {
  if (!fs.existsSync(MAP_FILE)) throw new Error(`missing ${MAP_FILE}`)
  const map = JSON.parse(fs.readFileSync(MAP_FILE, 'utf8'))
  // Reverse index of Lucide: the @lucide/vue export name (PascalCase) → its kebab-case file
  const pascal = new Map(
    fs
      .readdirSync(lucide().dir)
      .filter((f) => f.endsWith('.svg'))
      .map((f) => f.slice(0, -4))
      .map((name) => [name.split('-').map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(''), name]),
  )
  const missing = new Set()
  /** `Trash2Icon` → `trash-2`, `Grid3x3Icon` → `grid-3x3`, `ArrowUp01Icon` → `arrow-up-0-1`; null if Lucide lacks it. */
  const kebab = (exportName) => {
    const name = pascal.get(exportName.replace(/Icon$/, ''))
    if (!name) missing.add(exportName)
    return name ?? null
  }

  let changed = 0
  let icons = 0
  const kept = new Set()
  const unknown = new Set()
  for (const file of files(targets)) {
    const before = fs.readFileSync(file, 'utf8')
    let after = before.replace(/(?<![\w-])pi pi-([a-z0-9-]+)/g, (whole, name) => {
      if (name === 'spin') return 'li li-spin'
      const to = map.icons[`pi-${name}`]
      if (to === undefined) {
        unknown.add(`pi-${name}`)
        return whole
      }
      if (to === null) {
        kept.add(`pi-${name}`)
        return whole
      }
      const lucideName = kebab(to)
      if (!lucideName) return whole
      icons++
      return `li li-${lucideName}`
    })
    // Selectors and bare names (tests, CSS): `.pi.pi-x`, `.pi-x`, `pi-spin`
    after = after.replace(/\.pi\.pi-([a-z0-9-]+)/g, (whole, name) => {
      const to = map.icons[`pi-${name}`]
      const lucideName = to ? kebab(to) : null
      return lucideName ? `.li.li-${lucideName}` : whole
    })
    after = after.replace(/(?<![\w-])pi-([a-z0-9-]+)/g, (whole, name) => {
      if (name === 'spin') return 'li-spin'
      const to = map.icons[`pi-${name}`]
      const lucideName = to ? kebab(to) : null
      if (!lucideName) return whole
      icons++
      return `li-${lucideName}`
    })
    if (after !== before) {
      fs.writeFileSync(file, after)
      changed++
    }
  }
  const summary =
    `migrated ${icons} icons in ${changed} files; brands kept on PrimeIcons: ${[...kept].join(', ') || 'none'}` +
    (unknown.size ? `; left as is (not PrimeIcons): ${[...unknown].join(', ')}` : '')
  if (missing.size) throw new Error(`${summary}; Lucide ${lucide().version} has no ${[...missing].join(', ')}: those stay unchanged`)
  return summary
}

/** Typed arrows → Lucide icon (guide: «Use a Lucide icon rather than a Unicode arrow»). */
const ARROWS = {
  '→': 'arrow-right',
  '←': 'arrow-left',
  '↑': 'arrow-up',
  '↓': 'arrow-down',
  '↗': 'arrow-up-right',
  '↘': 'arrow-down-right',
  '↔': 'arrow-left-right',
  '⇄': 'arrow-right-left',
}
const SEPARATOR = '<span class="ais-separator" aria-hidden="true"></span>'

/** Walks a template and changes ONLY the text nodes (outside tags, `{{ }}` and comments). */
function transformTemplate(tpl, stats) {
  let out = ''
  let inTag = false
  let quote = null
  let inMustache = false
  let inComment = false
  for (let i = 0; i < tpl.length; ) {
    const c = tpl[i]
    if (inComment) {
      if (tpl.startsWith('-->', i)) {
        out += '-->'
        i += 3
        inComment = false
      } else {
        out += c
        i++
      }
      continue
    }
    if (inTag) {
      out += c
      if (quote) {
        if (c === quote) quote = null
      } else if (c === '"' || c === "'") quote = c
      else if (c === '>') inTag = false
      i++
      continue
    }
    if (inMustache) {
      if (tpl.startsWith('}}', i)) {
        out += '}}'
        i += 2
        inMustache = false
      } else {
        out += c
        i++
      }
      continue
    }
    if (tpl.startsWith('<!--', i)) {
      out += '<!--'
      i += 4
      inComment = true
      continue
    }
    if (c === '<' && /[a-zA-Z/!]/.test(tpl[i + 1] ?? '')) {
      // Raw-text elements and literal content are copied whole, untouched
      // (so is screen-reader text in `sr-only`, which keeps the typed arrow)
      const raw = /^<(pre|code|kbd|textarea|option|title|svg|script|style)\b/i.exec(tpl.slice(i)) ??
        /^<(span) class="sr-only"/.exec(tpl.slice(i))
      if (raw) {
        const end = tpl.indexOf(`</${raw[1]}`, i)
        const stop = end < 0 ? tpl.length : tpl.indexOf('>', end) + 1
        out += tpl.slice(i, stop)
        i = stop
        continue
      }
      inTag = true
      out += c
      i++
      continue
    }
    if (tpl.startsWith('{{', i)) {
      out += '{{'
      i += 2
      inMustache = true
      continue
    }
    // Only a middle dot between spaces or at the edge of a node separates items; between letters it is content (the
    // Catalan geminated l, kW\u00B7h)
    if (c === '\u00B7' && !(/\S/.test(tpl[i - 1] ?? ' ') && /\S/.test(tpl[i + 1] ?? ' '))) {
      out += SEPARATOR
      stats.separators++
      i++
      continue
    }
    if (ARROWS[c]) {
      // The icon is decorative; screen readers and `textContent` keep the arrow
      out += `<i class="li li-${ARROWS[c]}" aria-hidden="true"></i><span class="sr-only">${c}</span>`
      stats.arrows++
      i++
      continue
    }
    out += c
    i++
  }
  return out
}

function glyphs(targets) {
  const stats = { files: 0, separators: 0, arrows: 0 }
  for (const file of files(targets).filter((f) => f.endsWith('.vue'))) {
    const text = fs.readFileSync(file, 'utf8')
    const open = text.search(/^<template[\s>]/m)
    const close = text.lastIndexOf('</template>')
    if (open < 0 || close < open) continue
    const start = text.indexOf('>', open) + 1
    const body = transformTemplate(text.slice(start, close), stats)
    const next = text.slice(0, start) + body + text.slice(close)
    if (next !== text) {
      fs.writeFileSync(file, next)
      stats.files++
    }
  }
  return `separators: ${stats.separators}, arrows: ${stats.arrows}, in ${stats.files} templates`
}

const USAGE = 'usage: node ais-icons.mjs build <paths…> --out <file.css> | migrate <paths…> | glyphs <paths…>'
const [cmd, ...args] = process.argv.slice(2)
let outFile = null
const targets = []
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--out') outFile = args[++i] ?? null
  else if (args[i].startsWith('--out=')) outFile = args[i].slice(6)
  else targets.push(args[i])
}
const commands = { build: () => build(targets, outFile), migrate: () => migrate(targets), glyphs: () => glyphs(targets) }
if (!commands[cmd] || !targets.length || (cmd === 'build' ? !outFile : outFile)) {
  console.error(USAGE)
  process.exit(1)
}
try {
  console.log(commands[cmd]())
} catch (error) {
  console.error(`ais-icons ${cmd}: ${error.message}`)
  process.exit(1)
}
