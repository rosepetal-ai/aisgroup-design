// Typed glyphs and separators the guide bans in anything people read (Voice: no middle-dot separators and no bar, dash
// or slash in their place; Icons: no typed arrows, ticks, bullets or emoji). One list for the product audit
// (ui-rules.mjs), the web-app hook (ui-contract.mjs) and the studio text check (plugin/engine/text-check.mjs).
// visible: only in rendered text, never in code (a bar or slash between words is also an operator in an expression).
// strings: also in script strings and i18n values; not the bar, which vue-i18n uses to split plural forms.
const ARROWS = '\\u2190-\\u21FF\\u27F0-\\u27FF\\u2794-\\u27BF\\u2B00-\\u2B11\\u203A'; // › too; » closes «…»
const TICKS = '\\u2713-\\u2718\\u2705\\u274C\\u274E\\u2611\\u2612';
const BULLETS = '\\u2022\\u2023\\u25CF\\u25E6\\u2043\\u2219';
const WORDS = 'separate elements or lines, a comma or «in»';
const VOICE = 'design_standards kind=guidelines section=communications page=voice';
const ICONS = 'design_standards kind=guidelines section=design-language page=icons';
export const TEXT_RULES = [
  { rule: 'separator', match: /(?<![lL])·|·(?![lL])/g, fix: `No middle-dot separators; Catalan l·l is the only exception: ${WORDS}. ${VOICE}.` },
  { rule: 'separator-substitute', visible: true, strings: false, match: /(?<=\S) \| (?=\S)/g, fix: `A bar standing in for a middle dot is still a separator: ${WORDS}. ${VOICE}.` },
  // A slash also writes units and alternatives (mil / mm): a check; a counter (5 / 6) is no finding.
  { rule: 'slash-separator', visible: true, severity: 'check', match: /(?<=[^\s\d]) \/ (?=\S)|(?<=\d) \/ (?=[^\s\d])/g, fix: `Check: a slash between two labels is a separator (${WORDS}); units and alternatives keep it. ${VOICE}.` },
  { rule: 'dash-separator', visible: true, severity: 'check', match: /(?<=\S) [–—] (?=\S)/g, fix: `Check: a dash between two labels is a separator (${WORDS}); in a sentence, a comma, colon or full stop reads plainer. ${VOICE}.` },
  { rule: 'unicode-arrow', match: new RegExp(`[${ARROWS}]`, 'g'), fix: 'Use a Lucide icon (ArrowRight, ChevronRight…) beside the text, not a typed arrow: design_assets kind=icon.' },
  { rule: 'unicode-tick', match: new RegExp(`[${TICKS}]`, 'g'), fix: 'Use a Lucide icon (Check, X, CircleCheck…), not a typed tick or cross: design_assets kind=icon.' },
  { rule: 'unicode-bullet', match: new RegExp(`[${BULLETS}]`, 'g'), fix: `Use a real list or separate elements, not a typed bullet: ${ICONS}.` },
  { rule: 'emoji', match: new RegExp(`(?![\\u00A9\\u00AE\\u2122${ARROWS}${TICKS}${BULLETS}])\\p{Extended_Pictographic}`, 'gu'), fix: 'No emoji in what people read; a Lucide icon if the meaning needs one: design_assets kind=icon.' },
];
// Same length, so offsets and line numbers stay true.
const pad = (m, c = ' ') => m.replace(/[^\n]/g, c);
// Inline code (`→`, <code>→</code>) and «…» quotes cite a glyph or a format («Page | Brand»): never a finding.
export const withoutCode = (s) => s.replace(/`[^`\n]*`|<code\b[^>]*>[\s\S]*?<\/code>|«[^«»\n]*»/g, (m) => pad(m));
// Rendered text of markup: tags, {{ }} and { } expressions, comments, scripts, styles and the <title> blanked.
export const visibleText = (s) => withoutCode(s)
  .replace(/<(script|style|title)\b[\s\S]*?<\/\1>|<!--[\s\S]*?-->|\{\{[\s\S]*?\}\}|\{[^{}]*\}|<[^>]*>/g, (m) => pad(m));
// A template literal's ${…} parts hold code, read as a number: «${i} / ${n}» is a counter, «${a} · ${b}» still a finding.
export const stringText = (s) => { const t = s.replace(/\$\{[^}]*\}/g, (m) => pad(m, '0')); return t[0] + withoutCode(t.slice(1, -1)) + t.slice(-1); };
