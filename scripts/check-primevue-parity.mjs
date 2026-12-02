#!/usr/bin/env node
// The PrimeVue kit looks like our components: every example of packages/design/examples is rendered with ours and, written
// for the kit by packages/design/primevue/to-primevue.mjs (a rename, nothing else), with the kit. Each element with a
// data-slot is measured in both (box, padding, corners, borders, type, colours resolved to hex, shadow, focus outline,
// its icon) and paired by example, slot and order. Also measured: hover and keyboard focus of the controls, and every
// overlay an example opens from its trigger (data-slot="…-trigger"). In light and dark, at 1440 × 900 and 390 × 844.
// And the review's page of PR 68 in plain PrimeVue with AisPreset against ours (item «raw»): what the preset alone
// gives an app. Fails on any measure beyond the tolerance: 1 px for boxes, the same hex for colours.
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
  execFileSync(process.execPath, [path.join(DESIGN, 'primevue/icons/ais-icons.mjs'), 'build', path.join(FIXTURE, 'raw'), '--out', path.join(FIXTURE, 'raw/ais-icons.css')], { cwd: DESIGN, stdio: 'pipe' })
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
  // the first icon in the element or below it; a wrapper with display: contents counts as not there
  const kids = (e) => [...e.children].flatMap((c) => (getComputedStyle(c).display === 'contents' ? kids(c) : [c]))
  const isIcon = (e) => e.matches('svg, .li')
  // breadth first, five levels down: PrimeVue nests its icons deeper than ours (a Message's in a content wrapper,
  // a Menu's in its list, item and link)
  let icon = isIcon(el) ? el : null
  for (let level = kids(el), n = 0; !icon && level.length && n < 5; level = level.flatMap(kids), n++) icon = level.find(isIcon) ?? null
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

// Examples whose overlays open from something other than a «…-trigger»: the toasts from a button, the date pickers
// from their field
const OPENERS = { sonner: 'main [data-slot="button"]', 'date-picker': 'main [data-slot="date-picker"]' }
// Every overlay an example opens from a trigger: opened on a fresh page, measured in each run
async function measureOverlays(browser, base, kit, ex, runs) {
  const out = {}
  const sel = OPENERS[ex.split('/')[0]] ?? `main ${TRIGGER}`
  const errors = []
  const { p, context } = await page(browser, base, kit, { ex })
  const n = Math.min(await p.locator(sel).count(), 4)
  await context.close()
  for (let i = 0; i < n; i++) {
    const { p, context, errors: errs } = await page(browser, base, kit, { ex })
    const t = p.locator(sel).nth(i)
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

// Behaviour: the same clicks and keys on an example in both kits (interactions.json), compared after each step on
// what a user meets: the focus, the states of the parts (open, selected, checked, highlighted, current), the values
// in the fields and the text on the page
const { default: KIT_KNOWN } = await import('./primevue-parity/known.mjs')
const INTERACTIONS = JSON.parse(fs.readFileSync(path.join(FIXTURE, 'interactions.json'), 'utf8'))
function snapshot() {
  const vis = (e) => {
    const r = e.getBoundingClientRect()
    return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'
  }
  const keys = ['data-state', 'aria-expanded', 'aria-selected', 'aria-checked', 'aria-current', 'aria-pressed', 'aria-valuenow', 'data-highlighted', 'data-selected', 'data-disabled', 'data-active', 'data-motion', 'tabindex']
  const name = (e) => `${e.tagName.toLowerCase()}[${e.getAttribute('data-slot') ?? e.getAttribute('role') ?? ''}]`
  const a = document.activeElement
  return {
    focus: !a || a === document.body ? 'body' : `${name(a)} ${(typeof a.value === 'string' ? a.value : a.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 40)}`,
    states: [...document.querySelectorAll('[data-slot]')]
      .filter(vis)
      .map((e) => [e.getAttribute('data-slot'), ...keys.filter((k) => e.hasAttribute(k)).map((k) => `${k}=${e.getAttribute(k)}`)])
      .filter((x) => x.length > 1)
      .map((x) => x.join(' ')),
    values: [...document.querySelectorAll('input:not([type=hidden]), textarea')].filter(vis).map((i) => i.value),
    text: document.body.innerText.replace(/\s+/g, ' ').trim().slice(0, 800),
  }
}
async function interact(browser, base, kit, ex, steps) {
  const { p, context, errors } = await page(browser, base, kit, { ex })
  await p.evaluate(`window.__snapshot = ${snapshot.toString()}`)
  const out = []
  for (const s of steps) {
    try {
      if (s.focus) await p.locator(s.focus).first().focus({ timeout: 2000 })
      if (s.click) await p.locator(s.click).first().click({ force: true, timeout: 2000 })
      if (s.hover) await p.locator(s.hover).first().hover({ force: true, timeout: 2000 })
      if (s.type) await p.keyboard.type(s.type, { delay: 20 })
      // `hold`: the key stays down that long, as a person's does (a radio checks itself only while its arrow is down)
      if (s.key) await p.keyboard.press(s.key, { delay: s.hold ?? 0 })
      await p.waitForTimeout(s.wait ?? 250)
      out.push(await p.evaluate(() => window.__snapshot()))
    } catch (e) {
      out.push({ error: e.message.split('\n')[0] })
    }
  }
  await context.close()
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

// The review's page of PR 68 (raw/Ours.vue, raw/Prime.vue): plain PrimeVue components with AisPreset, as an app
// that does not use the kit's Ais* components gets them, measured against ours. Pairs: [name, ours, PrimeVue].
const RAW_PAIRS = [
  ['topbar', '[data-m=topbar]', '[data-m=topbar]'],
  ['topbar button', '[data-m=topbar-btn]', '[data-m=topbar-btn]'],
  ['button default', '[data-m=btn-default]', '[data-m=btn-default]'],
  ['button secondary', '[data-m=btn-secondary]', '[data-m=btn-secondary]'],
  ['button outline', '[data-m=btn-outline]', '[data-m=btn-outline]'],
  ['button ghost', '[data-m=btn-ghost]', '[data-m=btn-ghost]'],
  ['button destructive', '[data-m=btn-destructive]', '[data-m=btn-destructive]'],
  ['button link', '[data-m=btn-link]', '[data-m=btn-link]'],
  ['button sm', '[data-m=btn-sm]', '[data-m=btn-sm]'],
  ['button lg', '[data-m=btn-lg]', '[data-m=btn-lg]'],
  ['button icon', '[data-m=btn-icon]', '[data-m=btn-icon]'],
  ['button disabled', '[data-m=btn-disabled]', '[data-m=btn-disabled]'],
  ['input', '[data-m=input]', '[data-m=input]'],
  ['textarea', '[data-m=textarea]', '[data-m=textarea]'],
  ['select', '[data-m=select]', '[data-m=select]'],
  ['multiselect', '[data-m=multiselect] > *:first-child', '[data-m=multiselect]'],
  ['checkbox', '[data-m=checkbox]', '[data-m=checkbox] .p-checkbox-box'],
  ['radio', '[data-m=radio]', '[data-m=radio] .p-radiobutton-box'],
  ['switch', '[data-m=switch]', '[data-m=switch] .p-toggleswitch-slider'],
  ['datepicker', '[data-m=datepicker]', '[data-m=datepicker] input'],
  ['tab active', '[data-m=tab-active]', '[data-m=tab-active]'],
  ['tab inactive', '[data-m=tab]', '[data-m=tab]'],
  ['card', '[data-m=card]', '[data-m=card]'],
  ['card title', '[data-m=card-title]', '[data-m=card] .p-card-title'],
  ['badge default', '[data-m=badge-default]', '[data-m=badge-default]'],
  ['badge secondary', '[data-m=badge-secondary]', '[data-m=badge-secondary]'],
  ['badge outline', '[data-m=badge-outline]', '[data-m=badge-outline]'],
  ['status success', '[data-m=status-success]', '[data-m=status-success]'],
  ['status warning', '[data-m=status-warning]', '[data-m=status-warning]'],
  ['status destructive', '[data-m=status-destructive]', '[data-m=status-destructive]'],
  ['alert info', '[data-m=alert-info]', '[data-m=alert-info]'],
  ['alert success', '[data-m=alert-success]', '[data-m=alert-success]'],
  ['alert warning', '[data-m=alert-warning]', '[data-m=alert-warning]'],
  ['alert error', '[data-m=alert-error]', '[data-m=alert-error]'],
  ['table header cell', '[data-m=datatable] th', '[data-m=datatable] th'],
  ['table body cell', '[data-m=datatable] tbody td', '[data-m=datatable] tbody td'],
  ['table row', '[data-m=datatable] tbody tr', '[data-m=datatable] tbody tr'],
  ['paginator active page', '[data-m=page-active]', '[data-m=paginator] .p-paginator-page-selected'],
  ['paginator page', '[data-m=page]', '[data-m=paginator] .p-paginator-page:not(.p-paginator-page-selected)'],
  ['skeleton', '[data-m=skeleton]', '[data-m=skeleton]'],
  ['breadcrumb link', '[data-m=crumb-link]', '[data-m=breadcrumb] .p-breadcrumb-item-link'],
  ['breadcrumb current', '[data-m=crumb-page]', '[data-m=breadcrumb] li:last-child .p-breadcrumb-item-link'],
  ['avatar', '[data-m=avatar] [data-slot=avatar-fallback]', '[data-m=avatar]'],
  ['progress', '[data-m=progress]', '[data-m=progress]'],
  ['figure card', '[data-m=figures] > *:first-child', '[data-m=figures] > *:first-child'],
]
const RAW_HOVER = /^button|^input|^select$|^tab inactive|^paginator page|^table row|^breadcrumb link/
const RAW_FOCUS = /^button default|^button outline|^input|^select$|^textarea|^checkbox/
// [name, how it opens (?open= or a click/hover on data-m), ours, PrimeVue]
const RAW_OVERLAYS = [
  ['dialog', 'dialog', '[data-m=dialog]', '.p-dialog'],
  ['dialog title', 'dialog', '[data-m=dialog-title]', '.p-dialog-title'],
  ['dialog cancel', 'dialog', '[data-m=dialog-cancel]', '[data-m=dialog-cancel]'],
  ['dialog save', 'dialog', '[data-m=dialog-save]', '[data-m=dialog-save]'],
  ['sheet', 'sheet', '[data-m=sheet]', '.p-drawer'],
  ['sheet title', 'sheet', '[data-m=sheet-title]', '.p-drawer-title'],
  ['select panel', 'select', '[data-m=select-panel]', '.p-select-overlay'],
  ['select option', 'select', '[data-m=select-panel] [role=option]', '.p-select-overlay [role=option]'],
  ['menu panel', 'menu', '[data-m=menu-panel]', '.p-menu-overlay'],
  ['menu item', 'menu', '[data-m=menu-item]', '.p-menu .p-menu-item-content'],
  ['tooltip', 'tooltip', '[data-m=tooltip]', '.p-tooltip-text'],
  ['toast', 'toast', '[data-sonner-toast]', '.p-toast-message'],
]
// What plain PrimeVue cannot show as ours, with the reason; these measures are reported, not failed.
// [pair name, the differences allowed (a pattern on each), why]
const RAW_KNOWN = [
  [/^radio/, /^icon missing$/, "RadioButton has no slot for its dot: it is its .p-radiobutton-icon element, an 8 px circle in the primary foreground (ours' CircleIcon's size and colour), and the measure finds icons as svg or .li, which CSS cannot add"],
  [/^status (success|warning)/, /^icon missing$/, "the preset paints StatusLabel's Lucide icon as the Tag's ::before (the Tag has no icon element unless the app passes `icon`), and the measure cannot see a pseudo-element"],
  [/^tooltip$/, /^icon missing$/, "the measure reads v-tooltip's .p-tooltip-text, and its arrow is the text's sibling, a CSS triangle (ours' size and colour) that CSS cannot turn into an svg; the kit's AisTooltip draws ours' SVG arrow"],
  [/^select panel$/, /^icon missing$/, "a Select without `checkmark` has no check element: the preset paints ours' Lucide check as the chosen option's ::after, which the measure cannot see (with `checkmark` PrimeVue draws its own check icon; the kit's AisSelect draws ours)"],
  [/^table (header|body) cell/, /^w /, "DataTable sizes its columns by content; ours gives the primary column the free width (a column's style sets it)"],
  [/^multiselect$/, /^(h |icon-colour )/, "MultiSelect display=chip keeps its muted chevron (the first icon the measure finds) and wraps its chips in its own label at its own width; ours is a TagsInput with no chevron, which in PrimeVue is AutoComplete multiple (the kit's AisMultiSelect)"],
  [/^button disabled hover$/, /^bg /, "ours' Button keeps its hover background when disabled (only cursor-not-allowed and 50 % opacity mark it); PrimeVue styles hover on an enabled Button only, and the preset keeps that, so a disabled button never looks pressable"],
]
const known = (name, d) => {
  const k = RAW_KNOWN.find(([n, allowed]) => n.test(name) && d.length && d.every((x) => allowed.test(x)))
  return k ? k[2] : null
}

async function rawPage(browser, base, kit, { width, query = '' }) {
  const context = await browser.newContext({ viewport: { width, height: width === 390 ? 844 : 900 }, reducedMotion: 'reduce' })
  const p = await context.newPage()
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  await p.goto(`${base}/raw-${kit}.html?${query}`)
  await p.addStyleTag({ content: FREEZE })
  await p.evaluate(`window.__probe = ${probe.toString()}`)
  await p.evaluate(() => document.fonts.ready)
  await p.waitForTimeout(400)
  return { p, context, errors }
}
const rawOne = (p, sel) => p.locator(sel).first().evaluate((e) => window.__probe(e)).catch(() => null)
async function measureRaw(browser, base, kit, runs) {
  const out = {}
  const errors = []
  for (const [theme, width] of runs) {
    const r = (out[`${theme} ${width}`] = {})
    const { p, context, errors: errs } = await rawPage(browser, base, kit, { width, query: `theme=${theme}` })
    for (const [name, ours, prime] of RAW_PAIRS) {
      const sel = kit === 'ours' ? ours : prime
      r[name] = await rawOne(p, sel)
      if (width !== 1440) continue
      const el = p.locator(sel).first()
      if (RAW_HOVER.test(name) && (await el.count())) {
        await el.hover({ timeout: 1500 }).catch(() => {})
        await p.waitForTimeout(60)
        r[`${name} hover`] = await rawOne(p, sel)
        await p.mouse.move(0, 0)
      }
      if (RAW_FOCUS.test(name) && (await el.count())) {
        await p.keyboard.press('Shift')
        // PrimeVue's checkbox box sits next to its input: the focus goes to the control's input
        await el.evaluate((e) => (e.matches('input,textarea,button,[tabindex]') ? e : e.querySelector('input,textarea,button,[tabindex]') ?? e.parentElement?.querySelector('input'))?.focus({ focusVisible: true }))
        await p.waitForTimeout(60)
        r[`${name} focus`] = await rawOne(p, sel)
        await p.evaluate(() => document.activeElement?.blur())
      }
    }
    // every icon PrimeVue draws itself (an SVG of @primevue/icons) is painted as a Lucide mask
    if (kit === 'prime') r['PrimeVue icons are Lucide'] = await p.evaluate(() => [...document.querySelectorAll('svg.p-icon, svg[data-pc-section]')].filter((e) => e.getBoundingClientRect().width > 0 && getComputedStyle(e).maskImage === 'none').map((e) => e.getAttribute('class')))
    errors.push(...errs)
    await context.close()
    if (width !== 1440) continue
    for (const state of [...new Set(RAW_OVERLAYS.map((o) => o[1]))]) {
      const open = ['dialog', 'sheet', 'toast'].includes(state)
      const { p, context, errors: errs } = await rawPage(browser, base, kit, { width, query: `theme=${theme}${open ? `&open=${state}` : ''}` })
      if (state === 'select') await p.locator('[data-m=select]').first().click({ timeout: 3000 }).catch(() => {})
      if (state === 'menu') await p.locator('[data-m=open-menu]').first().click({ timeout: 3000 }).catch(() => {})
      if (state === 'tooltip') await p.locator('[data-m=open-tooltip]').first().hover({ timeout: 3000 }).catch(() => {})
      await p.waitForTimeout(state === 'tooltip' ? 900 : 500)
      for (const [name, st, ours, prime] of RAW_OVERLAYS) if (st === state) r[name] = await rawOne(p, kit === 'ours' ? ours : prime)
      errors.push(...errs)
      await context.close()
    }
  }
  return { out, errors }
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
const knownDiffs = []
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
for (const [ex, steps] of Object.entries(INTERACTIONS)) {
  if (!examples.includes(ex)) continue
  const res = {}
  for (const kit of ['ours', 'prime']) {
    const m = await interact(browser, base, kit, ex, steps)
    res[kit] = m.out
    errors[kit].push(...m.errors.map((e) => `${ex} (interaction): ${e}`))
  }
  steps.forEach((step, i) => {
    const a = res.ours[i] ?? {}, b = res.prime[i] ?? {}
    for (const k of ['error', 'focus', 'states', 'values', 'text']) {
      if (a[k] === undefined && b[k] === undefined) continue
      // a step that fails in both kits proves nothing: it fails the check
      if (k === 'error') {
        rows.push({ label: `${ex} step ${i + 1} ${JSON.stringify(step)}`, slot: k, d: [`${a.error ?? 'ok'} → ${b.error ?? 'ok'}`] })
        continue
      }
      const [x, y] = [JSON.stringify(a[k]), JSON.stringify(b[k])]
      rows.push({ label: `${ex} step ${i + 1} ${JSON.stringify(step)}`, slot: k, d: x === y ? [] : [`${x} → ${y}`] })
    }
  })
}
if (!only || only.has('raw')) {
  const res = {}
  for (const kit of ['ours', 'prime']) {
    const m = await measureRaw(browser, base, kit, runs)
    res[kit] = m.out
    errors[kit].push(...m.errors.map((e) => `raw: ${e}`))
  }
  for (const [theme, width] of runs) {
    const key = `${theme} ${width}`
    for (const [name, a] of Object.entries(res.ours[key] ?? {})) {
      if (!a) continue
      const d = diff(a, res.prime[key]?.[name])
      const why = known(name, d)
      if (why) knownDiffs.push(`raw/preset ${key} ${name}: ${d.join(', ')} (${why})`)
      rows.push({ label: `raw/preset ${key}`, slot: name, d: why ? [] : d })
    }
    const naked = res.prime[key]?.['PrimeVue icons are Lucide'] ?? []
    rows.push({ label: `raw/icons ${key}`, slot: 'PrimeVue icons are Lucide', d: naked.length ? [`not Lucide: ${[...new Set(naked)].join(' | ')}`] : [] })
  }
}
if (args.sheets) await sheets(browser, args.sheets, examples)
await browser.close()
server.close()
if (!args.keep) fs.rmSync(outDir, { recursive: true, force: true })

// The kit's known differences (primevue-parity/known.mjs): reported, not failed
for (const r of rows) {
  if (!r.d.length || r.label.startsWith('raw/')) continue
  const id = r.label.split('/')[0]
  const k = KIT_KNOWN.find((e) => e.item === id && e.where.test(`${r.label} ${r.slot}`) && r.d.every((x) => e.diff.test(x)))
  if (!k) continue
  knownDiffs.push(`${r.label} ${r.slot}: ${r.d.join(', ')} (${k.why})`)
  r.d = []
}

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
if (knownDiffs.length) console.log(`known differences (not failed): ${knownDiffs.length}${args.report ? `\n${knownDiffs.map((d) => `  ${d}`).join('\n')}` : ''}`)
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
