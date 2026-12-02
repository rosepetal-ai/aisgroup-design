#!/usr/bin/env node
// The PrimeVue kit looks like our components: every example of packages/design/examples is rendered with ours and, written
// for the kit by packages/design/primevue/to-primevue.mjs (a rename, nothing else), with the kit. Each element with a
// data-slot is measured in both (box, padding, corners, borders, type, colours resolved to hex, shadow, focus outline,
// its icon) and paired by example, slot and order. Also measured: hover and keyboard focus of the controls, and every
// overlay an example opens from its trigger (data-slot="…-trigger"). In light and dark, at 1440 × 900 and 390 × 844.
// Fails on any measure beyond the tolerance: 1 px for boxes, the same hex for colours.
//   node scripts/check-primevue-parity.mjs [--only <id>[,<id>…]] [--report] [--json out.json] [--sheets <dir>] [--quick]
//   --report   prints the table and exits 0     --quick   light at 1440 only, no overlays at 390
// Heavy (a Vite build and Chromium): run it through the render lock when the machine is short of memory.
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { parseArgs } from 'node:util'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const FIXTURE = path.join(ROOT, 'scripts/primevue-parity')
const DESIGN = path.join(ROOT, 'packages/design')
const { values: args } = parseArgs({
  options: {
    only: { type: 'string' },
    report: { type: 'boolean' },
    json: { type: 'string' },
    sheets: { type: 'string' },
    quick: { type: 'boolean' },
    keep: { type: 'string' },
  },
})
const only = args.only ? new Set(args.only.split(',')) : null

// Controls whose hover and keyboard focus are measured too
const INTERACTIVE = new Set(['button', 'input', 'textarea', 'select-trigger', 'checkbox', 'switch', 'radio-group-item', 'tabs-trigger', 'toggle', 'toggle-group-item', 'badge', 'pagination-link', 'breadcrumb-link', 'combobox-input', 'input-group', 'dropdown-menu-item', 'select-item', 'command-item', 'item', 'sidebar-menu-button', 'slider-thumb', 'number-field-input', 'pin-input-slot', 'tags-input'])
const TRIGGER = '[data-slot$="-trigger"]:not([data-slot="sidebar-trigger"]):not([data-slot="collapsible-trigger"]):not([data-slot="accordion-trigger"]):not([data-slot="tabs-trigger"]):not([data-slot="stepper-trigger"])'

// 1. The examples for the kit, and the icons they use
function prepare() {
  const { toPrimeVue } = toPrimeVueModule
  const out = path.join(FIXTURE, 'prime-examples')
  fs.rmSync(out, { recursive: true, force: true })
  for (const id of fs.readdirSync(path.join(DESIGN, 'examples'))) {
    for (const file of fs.readdirSync(path.join(DESIGN, 'examples', id)).filter((f) => f.endsWith('.vue'))) {
      fs.mkdirSync(path.join(out, id), { recursive: true })
      fs.writeFileSync(path.join(out, id, file), toPrimeVue(fs.readFileSync(path.join(DESIGN, 'examples', id, file), 'utf8')))
    }
  }
  // ais-icons.mjs reads lucide-static from the folder it runs in
  execFileSync(process.execPath, [path.join(DESIGN, 'primevue/icons/ais-icons.mjs'), 'build', out, '--out', path.join(out, 'ais-icons.css')], { cwd: DESIGN, stdio: 'pipe' })
}
let toPrimeVueModule

async function build(outDir) {
  const { build } = await import('vite')
  await build({ configFile: path.join(FIXTURE, 'vite.config.mjs'), build: { outDir } })
}

function serve(dir) {
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png' }
  const server = http.createServer((req, res) => {
    const file = path.join(dir, decodeURIComponent(new URL(req.url, 'http://x').pathname))
    if (!file.startsWith(dir) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) return res.writeHead(404).end()
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] ?? 'application/octet-stream' })
    fs.createReadStream(file).pipe(res)
  })
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server)))
}

// Runs in the page: the measures of one element, colours as hex
function probe(el) {
  const cv = document.createElement('canvas')
  cv.width = cv.height = 1
  const ctx = cv.getContext('2d', { willReadFrequently: true })
  const hex = (c) => {
    if (!c || c === 'none') return '-'
    ctx.clearRect(0, 0, 1, 1)
    ctx.fillStyle = '#000'
    ctx.fillStyle = c
    ctx.fillRect(0, 0, 1, 1)
    const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data
    if (a === 0) return 'transparent'
    const h = '#' + [r, g, b].map((x) => x.toString(16).padStart(2, '0')).join('').toUpperCase()
    return a === 255 ? h : `${h}/${Math.round(a / 2.55)}`
  }
  const colours = (s) => s.replace(/(?:rgba?|color|oklab|oklch|lab|lch|hsla?|color-mix)\((?:[^()]|\([^()]*\))*\)|#[0-9a-fA-F]{3,8}\b/g, (c) => hex(c))
  const s = getComputedStyle(el)
  const r = el.getBoundingClientRect()
  // the first icon in the element or its children; a wrapper with display: contents counts as not there
  const kids = (e) => [...e.children].flatMap((c) => (getComputedStyle(c).display === 'contents' ? kids(c) : [c]))
  const isIcon = (e) => e.matches('svg, .li')
  const icon = isIcon(el) ? el : kids(el).find(isIcon) ?? kids(el).flatMap(kids).find(isIcon) ?? null
  let ic = null
  if (icon) {
    const is = getComputedStyle(icon)
    const ib = icon.getBoundingClientRect()
    ic = { w: +ib.width.toFixed(1), h: +ib.height.toFixed(1), color: hex(icon.tagName === 'svg' && is.stroke !== 'none' && is.stroke !== '' ? (icon.getAttribute('stroke') === 'currentColor' ? is.color : is.stroke) : is.color) }
  }
  const side = (k) => (s[`border${k}Style`] === 'none' ? 0 : parseFloat(s[`border${k}Width`]))
  const radius = Math.min(parseFloat(s.borderTopLeftRadius) || 0, r.height / 2, r.width / 2)
  return {
    h: +r.height.toFixed(1),
    w: +r.width.toFixed(1),
    pad: [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map((x) => +parseFloat(x).toFixed(1)),
    radius: +radius.toFixed(1),
    borders: ['Top', 'Right', 'Bottom', 'Left'].map(side),
    borderColor: side('Top') ? hex(s.borderTopColor) : side('Bottom') ? hex(s.borderBottomColor) : side('Left') ? hex(s.borderLeftColor) : '-',
    size: parseFloat(s.fontSize),
    lh: s.lineHeight === 'normal' ? 'normal' : +parseFloat(s.lineHeight).toFixed(1),
    weight: s.fontWeight,
    family: s.fontFamily.split(',')[0].replace(/["']/g, '').trim(),
    bg: hex(s.backgroundColor),
    color: hex(s.color),
    opacity: +(+s.opacity).toFixed(2),
    shadow: s.boxShadow === 'none' ? '-' : colours(s.boxShadow),
    outline: s.outlineStyle === 'none' || parseFloat(s.outlineWidth) === 0 ? '-' : `${parseFloat(s.outlineWidth)} ${hex(s.outlineColor)} ${parseFloat(s.outlineOffset)}`,
    visible: r.width > 0 && r.height > 0 && s.visibility !== 'hidden',
    icon: ic,
  }
}

// Runs in the page: every data-slot element of a scope, as { slot: [measures…] } in document order
function collect({ scope, outside }) {
  const root = scope ? document.querySelector(scope) : document.body
  if (!root) return {}
  const main = document.querySelector('main')
  const out = {}
  for (const el of root.querySelectorAll('[data-slot]')) {
    if (outside && main.contains(el)) continue
    const slot = el.getAttribute('data-slot')
    ;(out[slot] ??= []).push(window.__probe(el))
  }
  return out
}

const FREEZE = '*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}'

async function page(browser, base, kit, { width = 1440, ex }) {
  const context = await browser.newContext({ viewport: { width, height: width === 390 ? 844 : 900 }, reducedMotion: 'reduce' })
  const p = await context.newPage()
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  await p.goto(`${base}/${kit}.html?ex=${encodeURIComponent(ex)}`)
  await p.addStyleTag({ content: FREEZE })
  await p.evaluate(`window.__probe = ${probe.toString()}`)
  await p.evaluate(() => document.fonts.ready)
  await p.waitForTimeout(250)
  return { p, context, errors }
}
const setTheme = (p, theme) => p.evaluate((dark) => document.documentElement.classList.toggle('dark', dark), theme === 'dark')
const setWidth = (p, width) => p.setViewportSize({ width, height: width === 390 ? 844 : 900 })
const shot = (ex, kit, theme, suffix = '') => path.join(args.sheets, '.shots', `${ex.replace('/', '__')}--${suffix}${kit}-${theme}-1440.png`)

// One example in one kit: at rest in every run, hover and keyboard focus of its controls at 1440
async function measureExample(browser, base, kit, ex, runs) {
  const { p, context, errors } = await page(browser, base, kit, { ex })
  const scope = `[data-ex="${ex}"]`
  const out = {}
  for (const [theme, width] of runs) {
    await setTheme(p, theme)
    await setWidth(p, width)
    await p.waitForTimeout(60)
    const r = (out[`${theme} ${width}`] = { slots: await p.evaluate(collect, { scope }), outside: await p.evaluate(collect, { outside: true }), states: {} })
    if (args.sheets && width === 1440) {
      fs.mkdirSync(path.join(args.sheets, '.shots'), { recursive: true })
      await p.locator(scope).screenshot({ path: shot(ex, kit, theme) }).catch(() => {})
    }
    if (width !== 1440) continue
    for (const slot of Object.keys(r.slots)) {
      if (!INTERACTIVE.has(slot)) continue
      const els = p.locator(`${scope} [data-slot="${slot}"]`)
      const n = Math.min(await els.count(), 3)
      for (let i = 0; i < n; i++) {
        const el = els.nth(i)
        if (!(await el.isVisible()) || (await el.isDisabled().catch(() => false))) continue
        await el.hover({ timeout: 1500 }).catch(() => {})
        await p.waitForTimeout(40)
        ;((r.states.hover ??= {})[slot] ??= [])[i] = await el.evaluate((e) => window.__probe(e))
        await p.mouse.move(0, 0)
        await p.keyboard.press('Shift')
        await el.evaluate((e) => (e.matches('input,textarea,button,[tabindex]') ? e : e.querySelector('input,textarea,button,[tabindex]'))?.focus({ focusVisible: true }))
        await p.waitForTimeout(40)
        ;((r.states.focus ??= {})[slot] ??= [])[i] = await el.evaluate((e) => window.__probe(e))
        await p.evaluate(() => document.activeElement?.blur())
      }
    }
  }
  await context.close()
  return { out, errors }
}

// Every overlay an example opens from a trigger: opened on a fresh page, measured in each run
async function measureOverlays(browser, base, kit, ex, runs) {
  const out = {}
  const errors = []
  const { p, context } = await page(browser, base, kit, { ex })
  const n = Math.min(await p.locator(`main ${TRIGGER}`).count(), 4)
  await context.close()
  for (let i = 0; i < n; i++) {
    const { p, context, errors: errs } = await page(browser, base, kit, { ex })
    const t = p.locator(`main ${TRIGGER}`).nth(i)
    const slot = await t.getAttribute('data-slot')
    if (await t.isVisible()) {
      // force: an overlay the example opens by default may lie over its own trigger
      if (slot === 'tooltip-trigger') await t.hover({ force: true, timeout: 3000 }).catch(() => {})
      else if (slot === 'context-menu-trigger') await t.click({ button: 'right', force: true, timeout: 3000 }).catch(() => {})
      else await t.click({ force: true, timeout: 3000 }).catch(() => {})
      await p.waitForTimeout(slot === 'tooltip-trigger' ? 900 : 400)
      for (const [theme, width] of runs) {
        await setTheme(p, theme)
        await setWidth(p, width)
        await p.waitForTimeout(80)
        ;(out[`${theme} ${width}`] ??= {})[`#${i}:${slot}`] = await p.evaluate(collect, { outside: true })
        if (args.sheets && width === 1440) await p.screenshot({ path: shot(ex, kit, theme, `open${i}--`) })
      }
    }
    errors.push(...errs)
    await context.close()
  }
  return { out, errors }
}

// Compare two measures; returns the differences as text
function diff(a, b) {
  const out = []
  const near = (x, y, tol = 1) => Math.abs(x - y) <= tol + 0.01
  if (!b) return ['missing']
  if (a.visible !== b.visible) out.push(`visible ${a.visible}→${b.visible}`)
  if (!a.visible) return out
  if (!near(a.h, b.h)) out.push(`h ${a.h}→${b.h}`)
  if (!near(a.w, b.w)) out.push(`w ${a.w}→${b.w}`)
  if (a.pad.some((x, i) => !near(x, b.pad[i]))) out.push(`pad ${a.pad.join('/')}→${b.pad.join('/')}`)
  if (!near(a.radius, b.radius)) out.push(`radius ${a.radius}→${b.radius}`)
  if (a.borders.some((x, i) => !near(x, b.borders[i], 0.5))) out.push(`border ${a.borders.join('/')}→${b.borders.join('/')}`)
  if (a.borderColor !== b.borderColor) out.push(`border-colour ${a.borderColor}→${b.borderColor}`)
  if (!near(a.size, b.size, 0.4)) out.push(`font-size ${a.size}→${b.size}`)
  if (a.lh !== b.lh && !(typeof a.lh === 'number' && typeof b.lh === 'number' && near(a.lh, b.lh))) out.push(`line-height ${a.lh}→${b.lh}`)
  if (a.weight !== b.weight) out.push(`weight ${a.weight}→${b.weight}`)
  if (a.family !== b.family) out.push(`family ${a.family}→${b.family}`)
  for (const k of ['bg', 'color', 'shadow', 'outline']) if (a[k] !== b[k]) out.push(`${k} ${a[k]}→${b[k]}`)
  if (!near(a.opacity, b.opacity, 0.02)) out.push(`opacity ${a.opacity}→${b.opacity}`)
  if (a.icon && !b.icon) out.push('icon missing')
  else if (a.icon && b.icon) {
    if (!near(a.icon.w, b.icon.w) || !near(a.icon.h, b.icon.h)) out.push(`icon ${a.icon.w}×${a.icon.h}→${b.icon.w}×${b.icon.h}`)
    if (a.icon.color !== b.icon.color) out.push(`icon-colour ${a.icon.color}→${b.icon.color}`)
  }
  return out
}

function compareSlots(ours, prime, label, rows) {
  for (const [slot, list] of Object.entries(ours ?? {})) {
    list.forEach((a, i) => {
      if (!a) return
      const b = prime?.[slot]?.[i]
      rows.push({ label, slot: `${slot}${list.length > 1 ? `[${i}]` : ''}`, d: diff(a, b) })
    })
  }
}

async function sheets(browser, dir, examples) {
  const shots = path.join(dir, '.shots')
  const byId = {}
  for (const ex of examples) (byId[ex.split('/')[0]] ??= []).push(ex)
  const context = await browser.newContext({ viewport: { width: 1600, height: 900 } })
  const p = await context.newPage()
  const img = (f) => (fs.existsSync(f) ? `<img src="data:image/png;base64,${fs.readFileSync(f).toString('base64')}">` : '<div class="none">none</div>')
  for (const [id, list] of Object.entries(byId)) {
    const rows = []
    for (const ex of list) {
      const base = ex.replace('/', '__')
      const cells = (suffix) => ['light', 'dark'].map((t) => `<div class="pair ${t}"><figure>${img(path.join(shots, `${base}--${suffix}ours-${t}-1440.png`))}<figcaption>ours ${t}</figcaption></figure><figure>${img(path.join(shots, `${base}--${suffix}prime-${t}-1440.png`))}<figcaption>PrimeVue ${t}</figcaption></figure></div>`).join('')
      rows.push(`<h2>${ex}</h2>${cells('')}`)
      for (let i = 0; i < 4; i++) if (fs.existsSync(path.join(shots, `${base}--open${i}--ours-light-1440.png`))) rows.push(`<h3>${ex}, open ${i + 1}</h3>${cells(`open${i}--`)}`)
    }
    await p.setContent(`<style>body{margin:0;padding:16px;font:13px system-ui;background:#fff}h2,h3{margin:16px 0 6px}.pair{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px}.pair.dark{background:#0b1220;color:#fff}figure{margin:0;border:1px solid #ccc;overflow:hidden}figure img{display:block;max-width:100%}figcaption{padding:2px 6px;font-size:11px;opacity:.7}.none{padding:20px;color:#c00}</style>${rows.join('')}`)
    await p.screenshot({ path: path.join(dir, `${id}.png`), fullPage: true })
  }
  await context.close()
  fs.rmSync(shots, { recursive: true, force: true })
}

// --- run
toPrimeVueModule = await import(path.join(DESIGN, 'primevue/to-primevue.mjs'))
prepare()
const outDir = args.keep ? path.resolve(args.keep) : fs.mkdtempSync(path.join(os.tmpdir(), 'primevue-parity-'))
await build(outDir)
const server = await serve(outDir)
const base = `http://127.0.0.1:${server.address().port}`
const { chromium } = await import('playwright')
const browser = await chromium.launch({ args: ['--disable-gpu', '--disable-dev-shm-usage'] })

const examples = fs
  .readdirSync(path.join(DESIGN, 'examples'))
  .filter((id) => !only || only.has(id))
  .flatMap((id) => fs.readdirSync(path.join(DESIGN, 'examples', id)).filter((f) => f.endsWith('.vue')).map((f) => `${id}/${f.replace(/\.vue$/, '')}`))
  .sort()
const runs = args.quick ? [['light', 1440]] : [['light', 1440], ['dark', 1440], ['light', 390], ['dark', 390]]
const rows = []
const errors = { ours: [], prime: [] }
for (const ex of examples) {
  const res = {}
  for (const kit of ['ours', 'prime']) {
    const m = await measureExample(browser, base, kit, ex, runs)
    const o = await measureOverlays(browser, base, kit, ex, runs)
    res[kit] = { ...m, overlays: o.out }
    errors[kit].push(...m.errors.map((e) => `${ex}: ${e}`), ...o.errors.map((e) => `${ex} (open): ${e}`))
  }
  for (const [theme, width] of runs) {
    const key = `${theme} ${width}`
    const a = res.ours.out[key], b = res.prime.out[key]
    compareSlots(a.slots, b.slots, `${ex} ${key}`, rows)
    compareSlots(a.outside, b.outside, `${ex} ${key} open at rest`, rows)
    for (const state of ['hover', 'focus']) compareSlots(a.states[state], b.states[state], `${ex} ${key} ${state}`, rows)
    for (const [k, slots] of Object.entries(res.ours.overlays[key] ?? {})) compareSlots(slots, res.prime.overlays[key]?.[k], `${ex}${k} ${key} open`, rows)
  }
}
if (args.sheets) await sheets(browser, args.sheets, examples)
await browser.close()
server.close()
if (!args.keep) fs.rmSync(outDir, { recursive: true, force: true })

// Report: per catalogue item, the pairs measured and those that differ
const byId = {}
for (const r of rows) {
  const id = r.label.split('/')[0]
  const s = (byId[id] ??= { pairs: 0, same: 0, missing: 0, diffs: [] })
  s.pairs++
  if (!r.d.length) s.same++
  else if (r.d[0] === 'missing') s.missing++
  if (r.d.length) s.diffs.push(`${r.label} ${r.slot}: ${r.d.join(', ')}`)
}
const failing = Object.values(byId).reduce((n, s) => n + s.diffs.length, 0)
console.log('item'.padEnd(18), 'pairs'.padStart(6), 'same'.padStart(6), 'missing'.padStart(8), 'differ'.padStart(7))
for (const [id, s] of Object.entries(byId).sort()) console.log(id.padEnd(18), String(s.pairs).padStart(6), String(s.same).padStart(6), String(s.missing).padStart(8), String(s.diffs.length - s.missing).padStart(7))
const pageErrors = errors.prime.filter((e) => !errors.ours.includes(e))
if (args.json) fs.writeFileSync(args.json, JSON.stringify({ byId, errors }, null, 1))
if (failing || pageErrors.length) {
  for (const s of Object.values(byId)) for (const d of s.diffs.slice(0, args.report ? 400 : 20)) console.log(`  ${d}`)
  for (const e of [...new Set(pageErrors)].slice(0, 30)) console.log(`  page error ${e}`)
  console.log(`check-primevue-parity: ${failing} measures differ${pageErrors.length ? `, ${pageErrors.length} page errors in the kit` : ''}`)
  if (!args.report) process.exit(1)
} else console.log(`check-primevue-parity: ${rows.length} measures identical in both kits`)
