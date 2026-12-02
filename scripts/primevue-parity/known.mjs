// Where the kit keeps PrimeVue's own DOM or behaviour and ours differs, with the reason. The parity check reports these
// (`--report` lists them) and fails on everything else. One entry per difference that pt, theme.css or the preset
// cannot reach: { item, where, diff, why }
//   item   the catalogue item (the example's folder)
//   where  a pattern on the row: «<example> <theme> <width>[ hover| focus| open…] <slot>» or «<example> step <n> <step> <field>»
//   diff   a pattern every difference of the row matches («h 36→38», «"…" → "…"»)
//   why    the reason, in a sentence
// PrimeVue's overlays (Popover, Tooltip, Select, Menu…) close when a desktop window is resized (not on a touch
// screen); the check opens them at 1440 and narrows the window to 390, where ours, reka-ui's, stay open
const RESIZED = 'PrimeVue closes its open overlays when a desktop window is resized; the check narrows the window to 390 with them open'
// A states row that is ours once the given attributes of ours are taken out of it
const without = (attrs) => ({ test: (d) => { const [a, b] = d.split(' → '); return a.replace(attrs, '') === b } })
export default [
  ...['popover', 'tooltip', 'date-picker'].map((item) => ({ item, where: /#\d+:[\w-]+-trigger (light|dark) 390 open /, diff: /^missing$/, why: RESIZED })),
  { item: 'tree', where: /^tree\/02-checkboxes step \d+ .* states$/, diff: without(/(?<="checkbox data-state=\w+) aria-checked=\w+ tabindex=-1/g), why: "PrimeVue's Checkbox is a native checkbox in a box: the box (data-slot checkbox) has no aria-checked or tabindex of its own, the input carries the state and the tree's tabindex" },
  { item: 'tree', where: /^tree\/02-checkboxes step \d+ .* values$/, diff: /^\[\] → \[(?:"on",)*"on"\]$/, why: "PrimeVue's Checkbox is a native checkbox, so its value («on») is among the page's fields; ours is a button" },
  { item: 'radio-group', where: /^radio-group\/01-choice-cards step \d+ .* focus$/, diff: /^"button\[radio-group-item\] (\w+)" → "input\[\] \1"$/, why: "PrimeVue's RadioButton takes the focus on its native radio input; ours on a button" },
  { item: 'radio-group', where: /^radio-group\/01-choice-cards step \d+ .* states$/, diff: without(/"radio-group tabindex=0",|(?<="radio-group-item data-state=\w+) aria-checked=\w+(?: data-active=)? tabindex=-?\d/g), why: "PrimeVue's RadioButtons are native radios sharing a name: the browser moves and checks with the arrows and Tab reaches the checked one, so neither the group nor the circles carry reka-ui's roving tabindex, aria-checked or data-active" },
  { item: 'radio-group', where: /^radio-group\/01-choice-cards step \d+ .* values$/, diff: /^\[\] → \["supervised","unsupervised"\]$/, why: "PrimeVue's RadioButtons are native radios, so their values are among the page's fields; ours are buttons" },
]
