// The product-UI audit and theme diff, on the cases that broke them on real apps.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { audit, auditLogo, diff, officialLogos, report } from '../ui-contract.mjs';
import { themes } from '../../packages/vue-themes/generate.mjs';

const rules = (text, file = 'x.vue') => audit(text, file).map((f) => f.rule);
test('audit reads templates and styles, never script code or comments', () => {
  const vue = `<template>\n  <!-- old → new -->\n  <p>Ready</p>\n</template>\n<script setup>\n// tag → label\nconst fallback = '#ccc'\n</script>`;
  assert.deepEqual(rules(vue), []);
});
test('audit catches what the redesign forbids', () => {
  const vue = `<template>
  <h2 class="text-lg font-semibold">Copy</h2>
  <div class="bg-gray-100 text-[#123456]">x</div>
  <TabsList><TabsTrigger value="a">A</TabsTrigger></TabsList>
  <Badge variant="pill">Done</Badge>
  <Button class="rounded-xl">Go</Button>
  <span>Labels · Images</span>
  <div class="absolute inset-0 bg-card/80"></div>
  <v-btn color="blue">Save</v-btn>
  <p class="bg-success/10">Finished</p>
  <Button size="modal" :disabled="busy"><Spinner v-if="busy" /><PlusIcon v-else />Create</Button>
  <DialogContent @interact-outside="(e: Event) => e.preventDefault()" />
  <DropdownMenuItem><LogOutIcon />Sign out</DropdownMenuItem>
  <div class="grid items-start gap-4 xl:grid-cols-2" />
</template>`;
  const got = new Set(rules(vue));
  for (const r of ['heading-weight', 'stock-palette', 'raw-colour', 'pill-tabs', 'non-stock-variant', 'radius-override', 'separator', 'veil', 'named-colour', 'tinted-status', 'modal-button-icon', 'outside-blocked', 'sign-out', 'row-items-start']) assert(got.has(r), r);
});
test('audit leaves the reference app\'s own patterns alone', () => {
  const vue = `<template>
  <Skeleton class="size-9 rounded-full" />
  <Field orientation="horizontal" class="rounded-lg border p-4" />
  <Button variant="ghost" class="absolute inset-0 rounded-[inherit]" />
  <Button variant="ghost" class="w-full rounded-none" />
  <Button variant="topbar" size="icon" class="rounded-full" />
  <TabsList variant="line" />
  <TabsList variant="nav" class="max-lg:flex-row!" />
  <Button variant="secondary" size="modal">Cancel</Button>
  <Button size="modal" :disabled="busy"><Spinner v-if="busy" />Create</Button>
  <DialogContent @interact-outside="(e: Event) => { if (busy) e.preventDefault(); }" />
  <DropdownMenuItem><LogOutIcon />Log out</DropdownMenuItem>
  <FieldLabel>Sign out when idle</FieldLabel>
  <li class="hover:bg-action-soft">Row</li>
  <div class="grid gap-4 xl:grid-cols-2" />
  <div class="grid items-start gap-6 lg:grid-cols-[16rem_minmax(0,1fr)]" />
  <code class="font-semibold">id</code>
  <span class="text-sm">Catalan col·lecció</span>
</template>`;
  assert.deepEqual(rules(vue), []);
});
test('index.html: the theme-color meta may name a colour', () => {
  assert.deepEqual(rules('<meta name="theme-color" content="#17356E" />\n<div style="color: #17356E"></div>', 'index.html'), ['raw-colour']);
});
test('a .css file: token definitions are fine, raw colours in rules are not', () => {
  assert.deepEqual(rules(':root {\n  --x: #fff;\n}\n.a { color: #000; }', 'a.css'), ['raw-colour']);
});
test('corners: radius tokens pass, raw radii fail, in .css and in a .vue style', () => {
  assert.deepEqual(rules('.a { border-radius: var(--radius-sm); }\n.b { border-radius: 50%; }\n.c { border-top-left-radius: 0; }', 'a.css'), []);
  assert.deepEqual(rules('.a { border-radius: 4px; }\n.b { border-top-left-radius: 0.5rem; }', 'a.css'), ['raw-radius', 'raw-radius']);
  assert.deepEqual(rules('<template><p>x</p></template>\n<style scoped>\n.x { border-radius: 4px; }\n</style>'), ['raw-radius']);
});
const canonical = fs.readFileSync(new URL('../../packages/design/styles.css', import.meta.url), 'utf8');
test('theme diff: the package against itself is clean', () => {
  const d = diff(canonical, canonical);
  assert.deepEqual([d.light.length, d.dark.length], [0, 0]);
});
test('theme diff ignores how a value is written, not what it is', () => {
  const light = themes(canonical).light;
  const css = canonical.replace(/--blue-50:\s*#EDF2FA/i, '--blue-50: #edf2fa').replace(/--radius:\s*8px/, '--radius: 0.5rem');
  assert.equal(diff(css, canonical).light.length, 0, `blue-50 ${light['blue-50']}, radius ${light.radius}`);
  assert.equal(diff(canonical.replace(/--blue-50:\s*#EDF2FA/i, '--blue-50: #000000'), canonical).light.some((x) => x.token === 'blue-50'), true);
});
test('theme parser: one-line and nested rules never leak into the theme', () => {
  const css = `${canonical}\n:root { --app-header-offset: 52px; }\n.topbar {\n  --background: #17356e;\n}\n@media (max-width: 640px) {\n  :root { --background: #000; }\n}\n`;
  assert.equal(themes(css).light.background, themes(canonical).light.background);
});

test('theme diff follows aliases independently in light and dark modes', () => {
  const source = ':root {\n--blue-700: #17356E;\n--blue-300: #7C9FD7;\n--primary: var(--blue-700);\n}\n.dark {\n--primary: var(--blue-300);\n}';
  const delta = diff(source.replace('#7C9FD7', '#FFFFFF'), source);
  assert(delta.dark.some(d => d.token === 'primary' && d.actual === '#FFFFFF'));
  assert(!delta.light.some(d => d.token === 'primary'));
});

// Foreign families: what is not the app's own. These apps declare no kit, so every kit is foreign.
const family = (text, file) => audit(text, file).map((f) => `${f.rule} ${f.value}`);
test('foreign-ui: UI kit imports and plugins in script blocks and modules, not our own packages', () => {
  const vue = `<template><Button>Go</Button></template>\n<script setup>\nimport Button from 'primevue/button'\nimport { Card } from '@/components/ui/card'\nimport x from 'vuetify/components'\n</script>`;
  assert.deepEqual(family(vue, 'View.vue'), ['foreign-ui primevue/button', 'foreign-ui vuetify/components']);
  const main = `import PrimeVue from 'primevue/config'\nimport ToastService from 'primevue/toastservice'\nconst Lazy = () => import('element-plus')\napp.use(PrimeVue, { ripple: true })\napp.use(vuetify)\nimport { Dialog } from '@headlessui/vue'\nimport { Button } from '@aisgroup/design'\nimport x from 'primevue-like'`;
  const got = audit(main, 'main.ts');
  assert.deepEqual(got.map((f) => [f.line, f.rule]), [[1, 'foreign-ui'], [2, 'foreign-ui'], [3, 'foreign-ui'], [4, 'foreign-ui'], [5, 'foreign-ui'], [6, 'foreign-ui']]);
  assert.match(got[0].fix, /^Not this app's UI kit \(primevue\/config\): an app keeps the kit in its package\.json/);
  assert.match(got[4].fix, /\(Vuetify\)/);
});
test('foreign-ui: package.json dependencies, on their own line; the app\'s own kit is not foreign, a second one is', () => {
  const pkg = JSON.stringify({ name: 'app', dependencies: { vue: '^3', primevue: '^4', '@primeuix/themes': '^1', primeicons: '^7', vuetify: '^3' }, devDependencies: { '@primevue/auto-import-resolver': '^4', '@lucide/vue': '^1', 'reka-ui': '^2' } }, null, 2);
  // On PrimeVue and Vuetify at once: both are its own; ours on top of them is a second kit. Icons are Lucide everywhere.
  assert.deepEqual(audit(pkg, 'app/package.json').map((f) => [f.line, f.rule, f.value]), [[7, 'foreign-icons', 'primeicons'], [13, 'foreign-ui', 'reka-ui']]);
  assert.match(audit(pkg, 'app/package.json')[1].fix, /^This app is on PrimeVue and Vuetify: adapt our design to it with AisPreset/);
  // An app on our components: they are its kit.
  const ours = JSON.stringify({ name: 'app', dependencies: { vue: '^3', 'reka-ui': '^2', '@aisgroup/design': '^0.1' } }, null, 2);
  assert.deepEqual(audit(ours, 'app/package.json').map((f) => [f.line, f.rule, f.value]), []);
  assert.deepEqual(audit(pkg, 'app/other.json'), []);
});
test('an app keeps its own kit: PrimeVue setup, components, variables and kit imports pass; a second kit, ours included, does not', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ui-kit-'));
  fs.writeFileSync(path.join(dir, 'package.json'), JSON.stringify({ dependencies: { primevue: '^4', '@primeuix/themes': '^2' } }));
  fs.mkdirSync(path.join(dir, 'src/views'), { recursive: true });
  const main = `import PrimeVue from 'primevue/config'\nimport { AisPreset } from '@aisgroup/design/primevue'\napp.use(PrimeVue, { theme: { preset: AisPreset } })\nimport { Button } from '@aisgroup/design/ui/button'\nimport { DialogRoot } from 'reka-ui'\nimport x from 'vuetify/components'\nconst p = definePreset(AisPreset, {})`;
  const got = audit(main, path.join(dir, 'src/main.ts'));
  assert.deepEqual(got.map((f) => [f.line, f.rule, f.value]), [[4, 'foreign-ui', '@aisgroup/design/ui/button'], [5, 'foreign-ui', 'reka-ui'], [6, 'foreign-ui', 'vuetify/components'], [7, 'foreign-theme', 'definePreset(']]);
  assert.match(got[0].fix, /^This app is on PrimeVue: adapt our design to it with AisPreset.*design_code kind=primevue; never add a second UI kit/);
  const vue = `<template><Button icon="li li-check" /><i class="pi pi-check" /></template>\n<style>.x { --p-button-padding-x: 1rem }</style>`;
  assert.deepEqual(family(vue, path.join(dir, 'src/views/A.vue')), ['foreign-icons pi pi-check'], 'PrimeVue variables are its own; PrimeIcons are not Lucide');
  // Without its package.json the same file is an app with no kit, and the kits it uses are foreign.
  assert.deepEqual(audit(main, path.join(dir, 'src/main.ts'), { kits: new Set() }).map((f) => f.value), ['primevue/config', '@aisgroup/design/primevue', '.use(PrimeVue', 'vuetify/components', 'definePreset(']);
  fs.rmSync(dir, { recursive: true, force: true });
});
test('a Vuetify app keeps its setup: createVuetify and app.use(vuetify) are its own', () => {
  const main = `import { createVuetify } from 'vuetify'\nimport 'vuetify/styles'\nconst vuetify = createVuetify({ theme })\napp.use(vuetify)\nimport PrimeVue from 'primevue/config'`;
  assert.deepEqual(audit(main, 'main.ts', { kits: new Set(['vuetify']) }).map((f) => [f.line, f.rule, f.value]), [[5, 'foreign-ui', 'primevue/config']]);
});
test('foreign-icons: icon classes in templates and menu models, icon packages, the old lucide-vue-next', () => {
  const vue = `<template>\n<i class="pi pi-check" />\n<v-icon icon="mdi-account" />\n<i class="fa-solid fa-user"></i><i class="fas fa-bell"></i>\n<span class="material-icons">home</span><i class="bi bi-alarm"></i>\n<Check class="size-4" />\n<p>So far away, bi-weekly, sofa-bed, api pi-x</p>\n</template>\n<script setup>\nimport { Check } from '@lucide/vue'\nimport { X } from 'lucide-vue-next'\nconst items = [{ label: 'Save', icon: 'pi pi-save' }]\nimport '@mdi/font/css/materialdesignicons.css'\n// was pi pi-trash\n</script>`;
  assert.deepEqual(audit(vue, 'Menu.vue').map((f) => `${f.line} ${f.value}`), ['2 pi pi-check', '3 mdi-account', '4 fa-solid fa-user', '4 fas fa-bell', '5 material-icons', '5 bi bi-alarm', '11 lucide-vue-next', '12 pi pi-save', '13 @mdi/font/css/materialdesignicons.css']);
  assert.deepEqual(rules(`@import "primeicons/primeicons.css";`, 'main.css'), ['foreign-icons']);
});
test('foreign-theme: presets, PrimeVue variables, deep selectors, !important and app @theme scales', () => {
  const preset = `import { definePreset } from '@primeuix/themes'\nimport Aura from '@primevue/themes/aura'\nexport default definePreset(Aura, {})\nconst v = createVuetify({})`;
  assert.deepEqual(rules(preset, 'theme.ts'), ['foreign-theme', 'foreign-theme', 'foreign-theme', 'foreign-theme']);
  const vue = `<template><div style="color: red !important">x</div></template>\n<style scoped>\n:deep(.p-datatable) { color: var(--p-primary-color) !important; }\n::v-deep .x { --p-button-padding: 0; }\n</style>`;
  assert.deepEqual(family(vue, 'T.vue'), ['foreign-theme !important', 'foreign-theme --p-primary-color', 'foreign-theme :deep(', 'foreign-theme !important', 'foreign-theme --p-button-padding', 'foreign-theme ::v-deep']);
  const css = `@import "tailwindcss";\n@theme {\n  --color-brand-500: #2563eb;\n  --color-primary: #2563eb;\n  --font-sans: Inter, sans-serif;\n  --color-chart-1: var(--chart-1);\n  --spacing-18: 4.5rem;\n}\n@theme inline {\n  --color-primary: var(--primary);\n  --font-sans: var(--font-family);\n  @keyframes pulse { 50% { opacity: .5; } }\n}`;
  assert.deepEqual(audit(css, 'app.css').map((f) => `${f.line} ${f.value}`), ['3 --color-brand-500: #2563eb;', '4 --color-primary: #2563eb;', '5 --font-sans: Inter, sans-serif;']);
});
test('foreign-theme: our own theme pasted into the app passes', () => {
  assert.deepEqual(audit(canonical, 'src/ais-theme.css').filter((f) => f.rule !== 'raw-colour' && f.rule !== 'separator'), []);
});
test('brand-name: misspellings in template text, i18n strings, index.html and manifests', () => {
  const vue = `<template>\n<h1>Bienvenido a AISVision</h1>\n<p>Part of AIS GROUP, with RosePetal and AIS scanology</p>\n<img alt="Ais Vision Automation" src="/img/AISVision/logo.png" />\n<p>AIS Vision Systems, AIS Group, Rosepetal, AIS Vision Automation, AIS Scanology</p>\n</template>\n<script setup>\nconst t = 'AISVision'\n</script>`;
  assert.deepEqual(audit(vue, 'Home.vue').map((f) => `${f.line} ${f.value} ${f.fix.match(/«(.+)»/)[1]}`), ['2 AISVision AIS Vision Systems', '3 AIS GROUP AIS Group', '3 RosePetal Rosepetal', '3 AIS scanology AIS Scanology', '4 Ais Vision Automation AIS Vision Automation']);
  const es = `export default {\n  // AISVision in a comment\n  title: 'AISVision Nexus',\n  'RosePetal': "Rose Petal",\n  footer: \`AIS VISION SYSTEMS, S.L.\`,\n}`;
  assert.deepEqual(audit(es, 'src/i18n/es.ts').map((f) => `${f.line} ${f.value}`), ['3 AISVision', '4 Rose Petal', '5 AIS VISION SYSTEMS']);
  assert.deepEqual(audit(es, 'src/utils/strings.ts'), [], 'only i18n and locale files are text');
  assert.deepEqual(audit('{\n  "AISVision": "AISVision"\n}', 'src/locales/en.json').map((f) => f.line), [2]);
  assert.deepEqual(audit('<title>AIS VISION</title>', 'index.html').map((f) => f.value), ['AIS VISION']);
  assert.deepEqual(audit('{ "name": "RosePetal Cloud" }', 'public/site.webmanifest').map((f) => f.value), ['RosePetal']);
});
test('brand-name: hyphenated AIS Vision, and a company in front of the product name in the top bar', () => {
  const names = (text) => audit(text, 'App.vue').filter((f) => f.rule === 'brand-name').map((f) => f.value);
  assert.deepEqual(names('<template>\n<p>AIS-Vision, Ais-Vision, AIS-VISION and AIS Vision</p>\n</template>'), ['AIS-Vision', 'Ais-Vision', 'AIS-VISION']);
  const bar = (name, tag = 'TopBar') => names(`<template>\n<${tag} full>\n<template #logo><a href="/"><BrandLogo brand="ais" alt="" /><span class="font-semibold">${name}</span></a></template>\n</${tag}>\n<h1>AIS Group Nexus</h1>\n</template>`);
  assert.deepEqual(bar('AIS Nexus ERP'), ['AIS']);
  assert.deepEqual(bar('AIS Group Nexus', 'AisTopBar'), ['AIS Group']);
  assert.deepEqual(bar('Rosepetal Studio'), ['Rosepetal']);
  for (const ok of ['Nexus ERP', 'AIS Group', 'AIS Vision Systems', 'AIS Vision Automation', '{{ appName }}']) assert.deepEqual(bar(ok), [], ok);
  assert.match(audit('<template><TopBar><span>AIS Nexus</span></TopBar></template>', 'App.vue').find((f) => f.rule === 'brand-name').fix, /«Nexus ERP».*page=brand-in-the-app/);
});

test('brand-name: never emails, domains, URLs, import paths, classes or identifiers', () => {
  const vue = `<template>\n<a href="mailto:info@RosePetal.ai">info@rosepetal.ai</a>\n<a href="https://AISVision.com/AISVision">aisvision.com</a>\n<div class="AISVision-header ROSEPETAL_X"><AISVisionLogo /></div>\n<p>{{ ROSEPETAL_API }} aisvision-nexus</p>\n</template>`;
  assert.deepEqual(rules(vue), []);
  const es = `import logo from '@/assets/AISVision/logo.png'\nexport default { mail: 'soporte@AISVision.com', web: 'www.AISVision.com', repo: 'aisvision-nexus', key: 'RosePetal_key' }`;
  assert.deepEqual(rules(es, 'src/i18n/es.ts'), []);
});

const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'ui-contract-'));
const write = (dir, files) => { for (const [f, body] of Object.entries(files)) { fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true }); fs.writeFileSync(path.join(dir, f), body); } };
test('logo-file: logo-named images must be the official files, byte for byte', () => {
  const official = officialLogos(), dir = tmp();
  const real = fs.readFileSync(new URL('../../guide/public/logos/app/ais/favicon.ico', import.meta.url));
  const hex = fs.readFileSync(new URL('../../guide/public/examples/shared/print/assets/hex-printed-cover.svg', import.meta.url));
  write(dir, { 'public/favicon.ico': real, 'src/assets/brand/hex-cover.svg': hex, 'public/favicon.svg': '<svg/>', 'src/assets/brand/hex.svg': '<svg/>', 'src/assets/AisLogo.png': 'x', 'src/assets/checkmark.svg': '<svg/>', 'src/assets/catalogo.png': 'x', 'src/assets/logout.svg': '<svg/>', 'docs/marketing/shot.png': 'x', 'public/icons/icon-192.png': 'x', 'public/icons/icon-maskable-512.png': 'x' });
  const r = report([dir]);
  fs.rmSync(dir, { recursive: true, force: true });
  assert.deepEqual(r.findings.filter((f) => f.rule === 'logo-file').map((f) => f.value), ['public/favicon.svg', 'public/icons/icon-192.png', 'public/icons/icon-maskable-512.png', 'src/assets/AisLogo.png', 'src/assets/brand/hex.svg']);
  assert.match(r.findings[0].fix, /design_assets kind=favicon/);
  assert.match(audit('<p>AISVision</p>', 'x.html')[0].fix, /design_standards kind=guidelines section=brand-guidelines page=brands/);
  assert.deepEqual(auditLogo(real, 'favicon.ico', 'favicon.ico', official), []);
});
test('official-logos.json matches the guide\'s logo files, and the plugin carries the same audit', () => {
  const json = fs.readFileSync(new URL('../official-logos.json', import.meta.url), 'utf8');
  assert.deepEqual(JSON.parse(json), officialLogos(), 'run node scripts/ui-contract.mjs hashes');
  assert.equal(fs.readFileSync(new URL('../../plugin/scripts/official-logos.json', import.meta.url), 'utf8'), json);
  for (const f of ['scripts/ui-contract.mjs', 'scripts/ui-rules.mjs', 'scripts/text-rules.mjs', 'packages/design/ui/button/index.ts', 'packages/design/ui/badge/index.ts']) assert.equal(fs.readFileSync(new URL(`../../plugin/${f}`, import.meta.url), 'utf8'), fs.readFileSync(new URL(`../../${f}`, import.meta.url), 'utf8'), `plugin/${f} (npm run guide -w plugin)`);
});
// The package's Button as its registry installs it in an app.
const stockButton = JSON.parse(fs.readFileSync(new URL('../../plugin/brand/registry/button.json', import.meta.url), 'utf8')).files.find((f) => f.path.endsWith('Button.vue'));
test('report: families, legacyFree, skipped folders; small-text stays advisory; stock copies only against the package', () => {
  const dir = tmp();
  write(dir, {
    'package.json': '{ "dependencies": { "vue": "^3" } }',
    'src/App.vue': '<template><p class="text-xs">AIS Vision Systems</p></template>',
    [`src/${stockButton.path}`]: stockButton.content,
    'src/components/blocks/Login.vue': '<template><h1 class="font-bold">x</h1></template>',
    'node_modules/primevue/index.js': "import 'primevue'", 'dist/app.js': "import 'primevue'", '.cache/x.ts': "import 'primevue'",
    'src/env.d.ts': "declare module 'primevue'",
  });
  const clean = report([path.join(dir, 'src'), dir]);
  assert.equal(clean.files, 4);
  assert.deepEqual([clean.legacyFree, clean.counts], [true, { 'small-text': 1 }]);
  // A stock copy that differs from the package is reported, and only that: its own classes are the package's business.
  write(dir, { [`src/${stockButton.path}`]: stockButton.content.replace('</template>', '  <i class="pi pi-check" />\n</template>') });
  assert.deepEqual(report([path.join(dir, 'src')]).findings.filter((f) => f.file.includes('components/ui')).map((f) => `${f.rule} ${f.value}`), [`stale-component ${stockButton.path}`]);
  write(dir, { [`src/${stockButton.path}`]: stockButton.content });
  assert.deepEqual(Object.keys(clean.families), ['template', 'foreign-ui', 'foreign-icons', 'foreign-theme', 'brand-name', 'logo-file', 'page-composition']);
  write(dir, { 'src/main.ts': "import PrimeVue from 'primevue/config'\n", 'src/i18n/es.json': '{ "t": "AISVision" }' });
  const legacy = report([dir]);
  fs.rmSync(dir, { recursive: true, force: true });
  assert.equal(legacy.legacyFree, false);
  assert.deepEqual(legacy.families, { template: 0, 'foreign-ui': 1, 'foreign-icons': 0, 'foreign-theme': 0, 'brand-name': 1, 'logo-file': 0, 'page-composition': 0 });
});
// Page composition: patterns that make a redesigned page look assembled instead of designed (guide «Pages»).
const page = (text, file = 'Page.vue') => audit(text, file).filter((f) => !['small-text'].includes(f.rule)).map((f) => `${f.line} ${f.rule}`);
test('page-composition: boxes in boxes, tables in boxes, dashed boxes, title icon tiles and KPI tiles', () => {
  const vue = `<template>
  <div class="flex items-start gap-3">
    <div v-if="icon" class="flex size-10 items-center justify-center rounded-lg bg-primary/10"><UsersIcon class="size-5" /></div>
    <div><h1 class="text-2xl font-medium">Users</h1></div>
  </div>
  <div class="rounded-xl border border-dashed p-6 text-center">You have no permission to see this section.</div>
  <section class="rounded-xl border bg-card p-4">
    <h2 class="font-medium">Activity</h2>
    <Card>
      <CardContent>x</CardContent>
    </Card>
    <Table><TableBody /></Table>
    <DataTable :columns="c" :data="d" />
  </section>
  <div class="grid gap-4 lg:grid-cols-3">
    <RouterLink v-for="k in kpis" :key="k.id" :to="k.to" class="block rounded-xl border p-5">
      <span class="text-sm">{{ k.label }}</span>
      <p class="text-3xl font-medium">{{ k.value }}</p>
    </RouterLink>
  </div>
</template>`;
  assert.deepEqual(page(vue), ['3 boxed-icon', '6 dashed-box', '7 table-box', '9 nested-box', '16 kpi-tile']);
  const fix = audit(vue, 'Page.vue').find((f) => f.rule === 'nested-box').fix;
  assert.match(fix, /design_standards kind=guidelines section=product-ui page=pages/);
  assert.match(audit(vue, 'Page.vue').find((f) => f.rule === 'boxed-icon').fix, /design_code kind=components name=page-layout/);
});
test('page-composition: the page system\'s own patterns pass', () => {
  const vue = `<template>
  <PageLayout title="Users" description="10 people"><template #actions><Button>Invite</Button></template></PageLayout>
  <Empty><EmptyTitle>No users</EmptyTitle></Empty>
  <DataTable :columns="c" :data="d" />
  <div class="divide-y rounded-lg border">
    <Field orientation="horizontal" class="p-4"><Switch /></Field>
  </div>
  <dl class="grid grid-cols-4 gap-6"><div><dt class="text-muted-foreground">Users</dt><dd class="text-2xl">10</dd></div></dl>
  <Card>
    <CardHeader><CardTitle>Storage</CardTitle><CardDescription>Of 100 GB</CardDescription></CardHeader>
    <CardContent><p class="text-3xl">62 GB</p><Progress :model-value="62" /></CardContent>
    <CardContent><div class="size-8 rounded-full border" /><span class="rounded border px-1">tag</span><img class="rounded-md border" /></CardContent>
  </Card>
  <Card class="border-0 shadow-none"><Item variant="outline">Prompt</Item></Card>
  <Card><CardContent class="text-4xl">1</CardContent></Card>
  <Button variant="outline" class="border-dashed">Load more</Button>
  <Item><ItemMedia variant="icon"><BoxIcon /></ItemMedia><ItemTitle>Model</ItemTitle></Item>
  <table><tr><td class="rounded border">3</td></tr></table>
</template>`;
  assert.deepEqual(page(vue), []);
});
test('separator: middle dots in UI strings of scripts and i18n files, not comments or Catalan words', () => {
  const vue = `<template><p>{{ names }}</p></template>\n<script setup>\n// gmail · zoho in a note\nconst names = list.join(' · ')\nconst ca = 'Col·laboradors'\n</script>`;
  assert.deepEqual(audit(vue, 'Dashboard.vue').map((f) => `${f.line} ${f.rule}`), ['4 separator']);
  assert.deepEqual(audit("export default { created: 'Created: {date} · {user}' }", 'src/i18n/en.ts').map((f) => f.rule), ['separator']);
  assert.deepEqual(audit('{ "hint": "Drag · double-click", "ca": "Il·lustració" }', 'src/locales/en.json').map((f) => f.value), ['·']);
  assert.deepEqual(audit('{ "x": "a · b" }', 'src/data/x.json'), []);
});

test('unicode-arrow: typed arrows in templates, script strings and i18n values, not comments or «» quotes', () => {
  const vue = `<template><a>See more →</a></template>\n<script setup>\n// a → b in a note\nconst next = 'Next ›'\nconst q = '«Hola»'\n</script>`;
  assert.deepEqual(audit(vue, 'Home.vue').map((f) => `${f.line} ${f.rule}`), ['1 unicode-arrow', '4 unicode-arrow']);
  assert.deepEqual(audit('{ "more": "Ver más ⟶" }', 'src/locales/es.json').map((f) => f.rule), ['unicode-arrow']);
});

test('text rules: bars, slashes, ticks, bullets and emoji in what renders; expressions, plurals, code and © pass', () => {
  const vue = `<template><p>PDF | ES</p><p>{{ a || b }} {{ total / count }}</p><span>✓ Done</span><li>• one</li><p>Ready 🚀</p><code>a | b</code><p>© 2026 AIS</p></template>
<script setup>\nconst path = 'Line 2 / Camera 1', count = \`\${i} / \${n}\`, q = '«Page | Brand»'\nconst ratio = \`\${a / b}\`\nconst plural = 'no items | one item | {n} items'\n</script>`;
  assert.deepEqual(audit(vue, 'List.vue').filter((f) => f.rule !== 'emoji' || f.value).map((f) => `${f.line} ${f.rule}`).sort(),
    ['1 emoji', '1 separator-substitute', '1 unicode-bullet', '1 unicode-tick', '3 slash-separator'].sort());
  assert.deepEqual(audit('{ "apples": "no apples | one apple | {count} apples" }', 'src/locales/en.json'), []);
});

test('web apps: Astro, HTML and Markdown get the text rules only', () => {
  const astro = `---\nconst x = a / b\n---\n<a class="text-xs rounded-[3px]" href="/x">See more →</a>\n<p>Line 2 · Camera 1</p>\n<p>Rule: never \`→\`</p>`;
  assert.deepEqual(audit(astro, 'src/pages/index.astro', { textOnly: true }).map((f) => `${f.line} ${f.rule}`), ['4 unicode-arrow', '5 separator']);
  assert.deepEqual(audit('Use `→` never.\n\n```\na → b\n```\n', 'src/content/blog/a.md', { textOnly: true }), []);
  assert.deepEqual(audit('<p>Ver más ›</p><script>const a = "x → y"</script>', 'public/a.html', { textOnly: true }).map((f) => f.rule), ['unicode-arrow', 'unicode-arrow']);
});

test('caps: uppercase and letter-spaced labels in templates and CSS; keys, shortcuts, code and tight titles pass', () => {
  const vue = `<template>
  <h3 class="text-xs font-medium uppercase tracking-wide text-muted-foreground">Recipients</h3>
  <span class="md:tracking-widest">x</span>
  <p :class="['tracking-wider', a]" style="text-transform: uppercase">y</p>
  <h1 class="text-2xl font-medium tracking-tight">Users</h1>
  <Kbd class="uppercase">k</Kbd><DropdownMenuShortcut class="tracking-widest">⌘K</DropdownMenuShortcut><code class="uppercase">#17356e</code>
  <p class="uppercased-note">z</p>
</template>
<style scoped>
.a { text-transform: uppercase; letter-spacing: 0.05em; }
.b { letter-spacing: -0.01em; text-transform: none; }
.c { letter-spacing: 0; }
</style>`;
  assert.deepEqual(audit(vue, 'Labels.vue').filter((f) => f.rule === 'caps').map((f) => `${f.line} ${f.value}`), ['2 uppercase', '2 tracking-wide', '3 md:tracking-widest', '4 tracking-wider', '4 text-transform: uppercase', '10 text-transform: uppercase', '10 letter-spacing: 0.05em']);
  assert.match(audit(vue, 'Labels.vue').find((f) => f.rule === 'caps').fix, /Sentence case, no letter-spacing/);
});

test('audit stays linear on long files', () => {
  const ts = Array.from({ length: 20000 }, (_, i) => `export const k${i} = 'value ${i}'`).join('\n');
  const start = performance.now();
  audit(ts, 'src/i18n/es.ts');
  assert(performance.now() - start < 2000, 'a regex backtracks over the blanked regions');
});

test('decorative icon tiles anywhere in a view, including empty and item media', () => {
  const vue = `<template>
    <span class="grid size-10 place-items-center rounded-lg bg-muted"><SparklesIcon /></span>
    <ItemMedia class="rounded-md border p-2"><FileIcon /></ItemMedia>
    <Empty class="border border-dashed"><EmptyTitle>No matches</EmptyTitle></Empty>
    <Button variant="ghost" size="icon" aria-label="Open assistant"><SparklesIcon /></Button>
    <span class="rounded-md hover:bg-muted"><SparklesIcon /></span>
    <span class="rounded-md bg-muted"><img alt="" /></span>
    <EmptyMedia variant="icon"><SparklesIcon /></EmptyMedia>
  </template>`;
  assert.deepEqual(page(vue), ['2 boxed-icon', '3 boxed-icon', '4 dashed-box', '8 boxed-icon']);
});
