// Product tokens are the source; these adapters do not define a second palette.
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const HERE = path.dirname(fileURLToPath(import.meta.url));
export function themes(css) {
  // Top-level rules only, matched by counting braces, so a one-line rule or a nested one (a component scope that
  // re-sets --background) never leaks into the theme.
  css = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const rules = [];
  for (let i = 0, depth = 0, start = 0; i < css.length; i++) {
    if (css[i] === '{') { if (depth === 0) rules.push({ selector: css.slice(start, i).replace(/\/\*[\s\S]*?\*\//g, '').trim(), from: i + 1 }); depth++; }
    else if (css[i] === '}') { depth--; if (depth === 0) { rules.at(-1).body = css.slice(rules.at(-1).from, i); start = i + 1; } }
    else if (depth === 0 && css[i] === ';') start = i + 1;
  }
  const block = (selector) => Object.assign({}, ...rules.filter(r => r.selector === selector && r.body !== undefined)
    .map(({ body }) => Object.fromEntries([...body.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\{[^{}]*\}/g, '').matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, k, v]) => [k, v.trim()]))));
  const root = block(':root'), aliases = block('html'), dark = block('.dark');
  const resolve = (scope, key, trail = []) => {
    if (!(key in scope) || trail.includes(key)) throw new Error(`Unresolved product token: ${[...trail, key].join(' / ')}`);
    return scope[key].replace(/var\(--([\w-]+)\)/g, (_, next) => resolve(scope, next, [...trail, key]));
  };
  return Object.fromEntries(['light', 'dark'].map(mode => {
    const scope = { ...root, ...aliases, ...(mode === 'dark' ? dark : {}) };
    return [mode, Object.fromEntries(Object.keys(scope).map(k => [k, resolve(scope, k)]))];
  }));
}

export function outputs(css) {
  const modes = themes(css), scheme = {};
  for (const [mode, t] of Object.entries(modes)) {
    scheme[mode] = {
      focusRing: { color: t.info },
      primary: { color: t.primary, contrastColor: t['primary-foreground'], hoverColor: t['primary-hover'], activeColor: t['primary-hover'] },
      highlight: { background: t.secondary, focusBackground: t['secondary-hover'], color: t['secondary-foreground'], focusColor: t['secondary-foreground'] },
      text: { color: t.foreground, hoverColor: t.foreground, mutedColor: t['muted-foreground'], hoverMutedColor: t['muted-foreground'] },
      content: { background: t.card, hoverBackground: t.secondary, borderColor: t.border, color: t.foreground, hoverColor: t.foreground },
      formField: { background: t.background, disabledBackground: t.muted, filledBackground: t.inset, filledHoverBackground: t.inset, filledFocusBackground: t.inset, borderColor: t.input, hoverBorderColor: t.info, focusBorderColor: t.info, invalidBorderColor: t.destructive, color: t.foreground, disabledColor: t['muted-foreground'], placeholderColor: t['muted-foreground'], invalidPlaceholderColor: t.destructive },
      overlay: { select: { background: t.card, borderColor: t.border, color: t.foreground }, popover: { background: t.card, borderColor: t.border, color: t.foreground }, modal: { background: t.card, borderColor: t.border, color: t.foreground } },
      list: { option: { focusBackground: t.secondary, selectedBackground: t.secondary, selectedFocusBackground: t['secondary-hover'], color: t.foreground, focusColor: t.foreground, selectedColor: t.foreground, selectedFocusColor: t.foreground } }
    };
  }
  const blue = Object.fromEntries(Object.entries(modes.light).filter(([k]) => /^blue-\d+$/.test(k)).map(([k, v]) => [k.slice(5), v]));
  const surface = Object.fromEntries(Object.entries(modes.light).filter(([k]) => /^neutral-\d+$/.test(k)).map(([k, v]) => [k.slice(8), v]));
  surface[900] = modes.dark.card; surface[950] = modes.dark.background;
  // Per scheme too: @primeuix/themes 2 (MIT) lets Aura's light and dark surfaces win over a scheme-less one.
  for (const m of Object.values(scheme)) m.surface = surface;
  const pair = token => modes.light[token] === modes.dark[token] ? modes.light[token] : `light-dark(${modes.light[token]}, ${modes.dark[token]})`;
  const buttonRole = (background, foreground, hover = background) => ({ background: pair(background), hoverBackground: pair(hover), activeBackground: pair(hover), borderColor: pair(background), hoverBorderColor: pair(hover), activeBorderColor: pair(hover), color: pair(foreground), hoverColor: pair(foreground), activeColor: pair(foreground), focusRing: { color: pair('info'), shadow: 'none' } });
  const preset = { primitive: { borderRadius: { sm: modes.light.radius, md: modes.light.radius, lg: modes.light['radius-modal'] }, blue }, semantic: { primary: blue, surface, focusRing: { color: '{primary.color}' }, formField: { borderRadius: modes.light.radius }, colorScheme: scheme }, components: { dialog: { root: { borderRadius: modes.light['radius-modal'] } }, button: { root: { primary: buttonRole('primary', 'primary-foreground', 'primary-hover'), secondary: buttonRole('secondary', 'secondary-foreground', 'secondary-hover'), danger: buttonRole('destructive', 'destructive-foreground') } } } };
  const vuetify = Object.fromEntries(Object.entries(modes).map(([mode, t]) => [`ais${mode === 'light' ? 'Light' : 'Dark'}`, { dark: mode === 'dark', colors: {
    background: t.background, surface: t.card, 'surface-variant': t.muted, 'on-background': t.foreground, 'on-surface': t.foreground, 'on-surface-variant': t['muted-foreground'], primary: t.primary, 'on-primary': t['primary-foreground'], secondary: t.secondary, 'on-secondary': t['secondary-foreground'], error: t.destructive, 'on-error': t['destructive-foreground'], success: t.success, warning: t.warning, info: t.info,
    ...Object.fromEntries(['brand', 'border', 'input', 'primary-hover', 'secondary-hover', 'chart-1', 'chart-2', 'chart-3', 'split-train', 'split-validation', 'split-test', 'split-predetermined'].map(k => [k, t[k]]))
  } }]));
  const header = '// Generated by node packages/vue-themes/generate.mjs from packages/design/styles.css.\n';
  return {
    'tokens.json': JSON.stringify(modes, null, 2) + '\n',
    'primevue.mjs': header + "import { definePreset } from '@primeuix/themes';\nimport Aura from '@primeuix/themes/aura';\n\nexport default definePreset(Aura, " + JSON.stringify(preset, null, 2) + ');\n',
    'vuetify.mjs': header + 'export const themes = ' + JSON.stringify(vuetify, null, 2) + ';\nexport default { defaultTheme: \'aisLight\', themes };\n',
    'base.css': header.replace('// ', '/* ').trimEnd() + ' */\n:root {\n  --ais-control-radius: ' + modes.light.radius + ';\n  --ais-modal-radius: ' + modes.light['radius-modal'] + ';\n}\n.dark { color-scheme: dark; }\nbody { font-family: ' + modes.light['font-family'] + '; font-size: 0.875rem; }\n'
  };
}

// The PrimeVue kit of @aisgroup/design (packages/design/primevue): the roles AisPreset and the Ais* components paint
// with, the scales the preset gives PrimeVue and the PrimeIcons to Lucide map its icon script reads. From the same
// tokens and the icon migration map, so the kit never holds a second palette.
const KIT_ROLES = ['background', 'card', 'foreground', 'heading', 'muted', 'muted-foreground', 'secondary', 'secondary-hover', 'secondary-foreground', 'accent', 'border', 'input', 'primary', 'primary-hover', 'primary-foreground', 'info', 'ring', 'destructive', 'destructive-foreground', 'success', 'success-solid', 'success-foreground', 'warning', 'warning-solid', 'warning-solid-hover', 'warning-solid-foreground', 'overlay', 'page', 'sidebar', 'brand', 'brand-foreground', 'brand-muted', 'topbar', 'topbar-foreground', 'topbar-muted', 'topbar-border'];
// Values the package's components set with classes rather than a token: Input and the outline Button
// (dark:bg-input/30, dark:border-input), the Switch thumb, the Dialog border, Tailwind's shadows (none in dark) and the
// weak tint of a status (bg-x/10, dark bg-x/20).
const KIT_DERIVED = (t, dark) => ({
  'input-bg': dark ? `color-mix(in srgb, ${t.input} 30%, transparent)` : t.background,
  'outline-border': dark ? t.input : t.border,
  'switch-thumb': dark ? t.foreground : t.background,
  'switch-thumb-checked': dark ? t['primary-foreground'] : t.background,
  'modal-border': dark ? t.border : 'transparent',
  'shadow-xs': dark ? 'none' : '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  'shadow-md': dark ? 'none' : '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  'shadow-lg': dark ? 'none' : '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  'shadow-xl': dark ? 'none' : '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  'tint-weak': dark ? '20%' : '10%',
  // The corners: the package's base radius (rounded-md is 0.75 of it) and the modals'
  radius: t.radius,
  'radius-modal': t['radius-modal'],
});
// Every other colour the package's components can paint with: the `--color-<name>: var(--<token>)` entries of
// styles.css's @theme, so an Ais* component writes bg-ais-popover where ours writes bg-popover.
const themeColours = (css) => [...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/--color-([\w-]+):\s*var\(--([\w-]+)\)/g)].map(([, name, token]) => [name, token]);
export function kitOutputs(css, icons) {
  const modes = themes(css), header = 'Generated by node packages/vue-themes/generate.mjs from packages/design/styles.css.';
  const extra = themeColours(css).filter(([name]) => !KIT_ROLES.includes(name));
  const roles = (t, dark) => ({ ...Object.fromEntries(KIT_ROLES.map((k) => [k, t[k]])), ...Object.fromEntries(extra.map(([name, token]) => [name, t[token]])), ...KIT_DERIVED(t, dark) });
  const light = roles(modes.light, false), dark = roles(modes.dark, true);
  const decl = (entries) => entries.map(([k, v]) => `  --ais-${k}: ${v};`).join('\n');
  const colours = Object.keys(light).filter((k) => !/^(?:shadow-|tint-|radius)/.test(k));
  const scale = (prefix) => Object.entries(modes.light).filter(([k]) => new RegExp(`^${prefix}-\\d+$`).test(k));
  const tokens = `/* ${header} */
/* The roles AisPreset and the Ais* components paint with, in light and in dark (.dark on <html>, PrimeVue's
   darkModeSelector), and their Tailwind utilities: bg-ais-card, text-ais-muted-foreground, border-ais-border… */
:root {
${decl(Object.entries(light))}
}
.dark {
${decl(Object.entries(dark).filter(([k, v]) => light[k] !== v))}
}
@theme inline {
${colours.map((k) => `  --color-ais-${k}: var(--ais-${k});`).join('\n')}
}
/* The brand scales, the same in both themes: charts and brand surfaces (bg-ais-blue-700). */
@theme {
${[...scale('blue'), ...scale('neutral')].map(([k, v]) => `  --color-ais-${k}: ${v};`).join('\n')}
  --font-sans: ${modes.light['font-family']};
}
/* The package's corner scale on the same base radius: rounded-md is 6 px when --ais-radius is 8 px. */
@theme inline {
  --radius-sm: calc(var(--ais-radius) * 0.5);
  --radius-md: calc(var(--ais-radius) * 0.75);
  --radius-lg: var(--ais-radius);
  --radius-xl: calc(var(--ais-radius) * 1.5);
}
`;
  // The variants and utilities of styles.css that the components' classes use (data-checked:, data-open:, short:,
  // no-scrollbar…) and its animations, as written there: Tailwind's own data-* variants test another attribute.
  const blocks = [];
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');
  for (let i = 0, depth = 0, start = 0; i < clean.length; i++) {
    if (clean[i] === '{') { if (depth === 0) start = clean.lastIndexOf('\n', i) + 1; depth++; }
    else if (clean[i] === '}' && --depth === 0) {
      const block = clean.slice(start, i + 1).trim();
      if (/^@custom-variant (?!dark\b)/.test(block) || /^@utility /.test(block) || /^@theme inline \{\s*@keyframes/.test(block)) if (!blocks.includes(block)) blocks.push(block);
    }
  }
  for (const line of clean.split('\n')) if (/^@custom-variant (?!dark\b)[\w-]+ \(.*\);$/.test(line.trim()) && !blocks.includes(line.trim())) blocks.push(line.trim());
  const behaviour = `/* The variants, utilities and animations of styles.css the components' classes use (data-checked:, short:…). */\n${blocks.join('\n')}\n`;
  const pick = (prefix) => Object.fromEntries(scale(prefix).map(([k, v]) => [k.slice(prefix.length + 1), v]));
  const neutral = { ...pick('neutral'), 950: modes.dark.background };
  const palette = `// ${header}
// The scales AisPreset gives PrimeVue: primary is the brand blue, surface the neutral; in dark the last surfaces are
// the dark card and page.
export const blue = ${JSON.stringify(pick('blue'), null, 2)}

export const neutral = ${JSON.stringify(neutral, null, 2)}

export const darkNeutral = ${JSON.stringify({ ...neutral, 900: modes.dark.card, 950: modes.dark.background }, null, 2)}
`;
  const map = { source: 'Generated by node packages/vue-themes/generate.mjs from packages/vue-themes/migration/icons.json (design_code kind=migration name=icons).', lucide: icons.lucide, primeicons: icons.primeicons, note: icons.icons.find((e) => e.to === null)?.notes ?? '', icons: Object.fromEntries(icons.icons.filter((e) => e.set === 'primeicons').map((e) => [e.from, e.to])) };
  return {
    '../design/primevue/theme/tokens.css': tokens + behaviour,
    '../design/primevue/theme/palette.ts': palette,
    '../design/primevue/icons/primeicons-to-lucide.json': JSON.stringify(map, null, 2) + '\n',
  };
}

export function generate({ check = false } = {}) {
  const css = fs.readFileSync(path.join(HERE, '../design/styles.css'), 'utf8');
  const files = { ...outputs(css), ...kitOutputs(css, JSON.parse(fs.readFileSync(path.join(HERE, 'migration/icons.json'), 'utf8'))) };
  for (const [name, body] of Object.entries(files)) {
    const dest = path.join(HERE, name);
    if (check) { if (!fs.existsSync(dest) || fs.readFileSync(dest, 'utf8') !== body) throw new Error(`Stale Vue theme: ${name}`); }
    else { fs.mkdirSync(path.dirname(dest), { recursive: true }); fs.writeFileSync(dest, body); }
  }
  return Object.keys(files).length;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) console.log(`${generate({ check: process.argv.includes('--check') })} Vue theme files ${process.argv.includes('--check') ? 'checked' : 'generated'}.`);
