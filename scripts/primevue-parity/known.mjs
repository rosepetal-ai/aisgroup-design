// Where the kit keeps PrimeVue's own DOM or behaviour and ours differs, with the reason. The parity check reports these
// (`--report` lists them) and fails on everything else. One entry per difference that pt, theme.css or the preset
// cannot reach: { item, where, diff, why }
//   item   the catalogue item (the example's folder)
//   where  a pattern on the row: «<example> <theme> <width>[ hover| focus| open…] <slot>» or «<example> step <n> <step> <field>»
//   diff   a pattern every difference of the row matches («h 36→38», «"…" → "…"»)
//   why    the reason, in a sentence
export default [
]
