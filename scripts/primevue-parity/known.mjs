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
// A states row that is ours, in any order, once `norm` has been applied to each state of both
const same = (norm) => ({ test: (d) => { const [a, b] = d.split(' → ').map((x) => JSON.stringify(JSON.parse(x).map(norm).sort())); return a === b } })
export default [
  { item: 'select', where: /^select\/01-default step \d+ .* focus$/, diff: /→ "span\[select-value\] /, why: "PrimeVue's Select keeps the focus on its field (role combobox) and highlights the options with aria-activedescendant; reka-ui moves the focus to the option" },
  { item: 'select', where: /^select\/01-default step \d+ .* states$/, diff: /"select-value aria-expanded=(true|false) tabindex=0"/, why: "PrimeVue's Select: aria-expanded and the tab stop are on its field (the select-value) inside the trigger, and its options are not focusable (no tabindex)" },
  { item: 'select', where: /^select\/01-default step \d+ .* text$/, diff: /^"(.*)" → "\1 1 items selected"$/, why: "PrimeVue's Select announces the choice in a visually hidden live region" },
  ...['dropdown-menu', 'login-page'].map((item) => ({ item, where: / open (dropdown|context)-menu-(radio-)?group$/, diff: /^missing$/, why: "PrimeVue's menus draw one flat list from their model: a group of items has no element of its own" })),
  ...['popover', 'tooltip', 'date-picker', 'select', 'dropdown-menu', 'login-page'].map((item) => ({ item, where: /#\d+:[\w-]+-trigger (light|dark) 390 open /, diff: /^missing$/, why: RESIZED })),
  { item: 'tree', where: /^tree\/02-checkboxes step \d+ .* states$/, diff: without(/(?<="checkbox data-state=\w+) aria-checked=\w+ tabindex=-1/g), why: "PrimeVue's Checkbox is a native checkbox in a box: the box (data-slot checkbox) has no aria-checked or tabindex of its own, the input carries the state and the tree's tabindex" },
  { item: 'tree', where: /^tree\/02-checkboxes step \d+ .* values$/, diff: /^\[\] → \[(?:"on",)*"on"\]$/, why: "PrimeVue's Checkbox is a native checkbox, so its value («on») is among the page's fields; ours is a button" },
  { item: 'radio-group', where: /^radio-group\/01-choice-cards step \d+ .* focus$/, diff: /^"button\[radio-group-item\] (\w+)" → "input\[\] \1"$/, why: "PrimeVue's RadioButton takes the focus on its native radio input; ours on a button" },
  { item: 'radio-group', where: /^radio-group\/01-choice-cards step \d+ .* states$/, diff: without(/"radio-group tabindex=0",|(?<="radio-group-item data-state=\w+) aria-checked=\w+(?: data-active=)? tabindex=-?\d/g), why: "PrimeVue's RadioButtons are native radios sharing a name: the browser moves and checks with the arrows and Tab reaches the checked one, so neither the group nor the circles carry reka-ui's roving tabindex, aria-checked or data-active" },
  { item: 'radio-group', where: /^radio-group\/01-choice-cards step \d+ .* values$/, diff: /^\[\] → \["supervised","unsupervised"\]$/, why: "PrimeVue's RadioButtons are native radios, so their values are among the page's fields; ours are buttons" },
  { item: 'number-field', where: /^number-field\/0[12]-\w+ step \d+ .* states$/, diff: same((x) => x.replace(/ aria-valuenow=\S+/, '')), why: "PrimeVue's InputNumber renders its buttons after its input (the minus last, ours first; both sit at the ends of the box) and sets aria-valuenow itself, to the number as typed and to a percentage as the percent (85 for 0.85)" },
  { item: 'number-field', where: /^number-field\/02-formats step 3 .* (focus|values)$/, diff: /^\["12345","1250,00\s€"\] → \["12,345%","1250,00\s€"\]$|^"input\[input\] 12345" → "input\[input\] 12,345%"$/, why: "PrimeVue's InputNumber formats the number as it is typed (12,345%); ours shows the raw text until Enter or blur, which both then apply alike" },
  { item: 'pin-input', where: /^pin-input\/01-code step \d+ .* values$/, diff: { test: (d) => { const [a, b] = d.split(' → ').map((x) => JSON.parse(x)); return JSON.stringify(a.slice(0, -1)) === JSON.stringify(b) } }, why: "ours ends with reka-ui's hidden input that carries the id and the whole code; the kit gives the id to the first box (PrimeVue's InputOtp has no such input)" },
  { item: 'pin-input', where: /^pin-input\/01-code (light|dark) \d+ focus pin-input-slot\[[1-5]\]$/, diff: /^border-colour #[0-9A-F]{6}→#[0-9A-F]{6}$|^shadow /, why: "reka-ui's OTP mode sends the focus to the first empty box, so ours' later boxes never show it; PrimeVue's InputOtp lets any box take the focus" },
  { item: 'tags-input', where: /^tags-input\/01-keywords step ([5-9]|10) .* text$/, diff: /^"Defect keywords (?:Scratch )?Dent ripe(?: bruise)?" → "Defect keywords (?:Scratch )?Dent(?: ripe)?"$/, why: "PrimeVue's AutoComplete removes the last tag at the first Backspace in the empty box; reka-ui picks it first and removes it at the second, so from there the kit has one tag less" },
  { item: 'tags-input', where: /^tags-input\/01-keywords step [7-9] .* focus$/, diff: /^"input\[\] " → "ul\[listbox\] (?:Scratch)?Dent"$/, why: "PrimeVue's AutoComplete moves the focus into its list of tags to pick one with the arrows (Right past the last returns to the box); reka-ui keeps it in the box" },
  { item: 'file-upload', where: /#\d+:tooltip-trigger (light|dark) 390 open /, diff: /^missing$/, why: RESIZED },
]
