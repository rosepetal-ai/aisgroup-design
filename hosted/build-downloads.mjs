// Enrich the existing snapshot without changing its source guide or running a renderer.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { generate } from '../packages/vue-themes/generate.mjs';
import { toPrimeVue } from '../packages/design/primevue/to-primevue.mjs';
import { allowedDownload, pending } from './download-policy.mjs';
import { loadSkillCatalog } from './skills.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url)), OUT = path.join(HERE, 'data');
const DIST = path.resolve(process.env.AIS_GUIDE_DIST || path.join(HERE, '../guide/dist'));
generate({ check: true });
const themes = path.join(OUT, 'downloads/vue-themes');
fs.mkdirSync(themes, { recursive: true });
for (const name of ['vuetify.mjs', 'tokens.json', 'base.css', 'README.md']) fs.copyFileSync(path.join(HERE, '../packages/vue-themes', name), path.join(themes, name));
// The PrimeVue kit (@aisgroup/design/primevue): its README, preset and theme, and per registry item its Ais* sources
// (meta.primevue.source) with the item's examples written with the kit. The app installs the kit from npm; this is to read.
const KIT = path.join(HERE, '../packages/design/primevue'), kitText = f => fs.readFileSync(path.join(KIT, f), 'utf8');
const examplesOf = JSON.parse(fs.readFileSync(path.join(OUT, 'component-examples.json'), 'utf8'));
const kitItems = fs.readdirSync(path.join(OUT, 'r')).sort().map(f => JSON.parse(fs.readFileSync(path.join(OUT, 'r', f), 'utf8'))).filter(i => i.meta?.primevue).map(i => {
  const { import: component, base, source } = i.meta.primevue, at = path.relative(KIT, path.join(HERE, '..', source.split(':').pop()));
  const files = fs.statSync(path.join(KIT, at)).isDirectory() ? fs.readdirSync(path.join(KIT, at)).sort().map(f => `${at}/${f}`) : [at];
  return { name: i.name, component, base, files: files.map(f => ({ path: f, content: kitText(f) })), examples: (examplesOf[i.name] ?? []).map(e => ({ path: e.path, content: toPrimeVue(e.content) })) };
});
if (!kitItems.length) throw new Error('No registry item has meta.primevue: the PrimeVue kit has nothing to serve');
fs.writeFileSync(path.join(OUT, 'primevue-kit.json'), JSON.stringify({ readme: kitText('README.md'), preset: kitText('theme/preset.ts'), theme: kitText('theme.css'), tokens: kitText('theme/tokens.css'), items: kitItems }));
// The websites' package, @aisgroup/web, as its published files plus an index of its components.
const web = path.join(OUT, 'downloads/aisgroup-web'), WEB_PKG = path.join(HERE, '../packages/web');
fs.rmSync(web, { recursive: true, force: true });
for (const f of [...JSON.parse(fs.readFileSync(path.join(WEB_PKG, 'package.json'))).files, 'package.json']) fs.cpSync(path.join(WEB_PKG, f), path.join(web, f), { recursive: true });
const webCatalog = fs.readFileSync(path.join(WEB_PKG, 'catalog.ts'), 'utf8');
const webItems = [...webCatalog.matchAll(/\{\s*id:\s*'([a-z0-9-]+)',\s*name:\s*'([^']+)',\s*description:\s*'([^']*)'/g)].map(([, id, title, description]) => {
  const list = d => fs.existsSync(path.join(web, d)) ? fs.readdirSync(path.join(web, d)).sort().map(f => `${d}/${f}`) : [];
  return { name: id, title, description, files: list(`components/${id}`), examples: list(`examples/${id}`), import: `import X from '@aisgroup/web/components/${id}'` };
});
if (!webItems.length) throw new Error('packages/web/catalog.ts: no components read');
fs.writeFileSync(path.join(web, 'index.json'), JSON.stringify({ package: '@aisgroup/web', setup: ['styles.css', 'README.md'], shared: fs.readdirSync(path.join(web, 'lib')).sort().map(f => `lib/${f}`), items: webItems }, null, 1));
const registry = JSON.parse(fs.readFileSync(path.join(OUT, 'r/registry.json')));
const software = [];
for (const item of registry.items.filter(i => i.type !== 'registry:theme')) {
  const from = path.join(DIST, 'en/components', item.name, 'index.html');
  if (!fs.existsSync(from)) continue;
  const relative = `software-views/${item.name}/index.html`, to = path.join(OUT, 'examples', relative);
  fs.mkdirSync(path.dirname(to), { recursive: true }); fs.copyFileSync(from, to);
  software.push({ id: `software-${item.name}`, type: 'software-view', title: item.title ?? item.name, html: `/en/components/${item.name}/`, source: relative, registry: `/r/${item.name}.json`, why: item.description ?? 'Existing product component and its package examples.' });
}
fs.writeFileSync(path.join(OUT, 'examples/software.json'), JSON.stringify(software, null, 2));
const catalogue = JSON.parse(fs.readFileSync(path.join(OUT, 'catalogue.json')));
catalogue.assets = catalogue.assets.filter(a => a.kind !== 'mascot' && allowedDownload(a.file ?? a.source ?? ''));
catalogue.downloads = { Code: ['tailwind', 'components', 'web', 'primevue', 'vuetify'], Assets: ['logos', 'favicons', 'patterns', 'backgrounds', 'mascots'], Examples: ['html-documents', 'software-view', 'image', 'pdf', '3d-model'], Standards: ['tokens', 'dtcg', 'guidelines', 'rules'] };
catalogue.pending = pending;
fs.writeFileSync(path.join(OUT, 'catalogue.json'), JSON.stringify(catalogue, null, 1));
for (const file of fs.readdirSync(OUT, { recursive: true })) {
  const at = path.join(OUT, file);
  if (fs.lstatSync(at).isFile() && !allowedDownload(file)) fs.rmSync(at);
}
// A folder whose files are all held back leaves nothing behind, deepest first.
for (const dir of fs.readdirSync(OUT, { recursive: true }).filter((f) => !allowedDownload(`${f}/`)).sort().reverse()) {
  const at = path.join(OUT, dir);
  if (fs.lstatSync(at).isDirectory() && !fs.readdirSync(at).length) fs.rmdirSync(at);
}
const catalog = await loadSkillCatalog(OUT);
console.log(`Validated ${catalog.entries.length} MCP skills from the public snapshot.`);
console.log(`Download groups: Code / Assets / Examples / Standards; ${software.length} existing software views; mascots and illustrations held back; no machine models.`);
