import docs from '../../../packages/design/docs.json';
import type { Lang } from '../i18n';
// What the guide reads from @aisgroup/design (packages/design, through the workspace): its catalogue, its examples and
// the source of its components and blocks. The guide shows the package and never keeps a copy of it.
import { blockItems, componentItems, type CatalogItem } from '@aisgroup/design/catalog';
import pkg from '@aisgroup/design-src/package.json';

export { blockItems, componentItems, type CatalogItem };
export const version: string = pkg.version;
/** Where the source lives, for the pages and the agents' index (owner/repo@branch:path). */
export const REPO = 'rosepetal-ai/aisgroup-design';
export const BRANCH = 'dev';
export const sourceOf = (path: string) => `${REPO}@${BRANCH}:${path}`;

/** Every file of the package as text, by its path inside the package (ui/button/Button.vue, blocks/TopBar.vue…). */
const raw = import.meta.glob('@aisgroup/design-src/{ui/*/*,blocks/*,lib/*,examples/*/*}.{vue,ts,svg}', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
export const files: Record<string, string> = Object.fromEntries(Object.entries(raw).map(([p, text]) => [p.replace(/^(?:@aisgroup\/design-src|.*?\/(?:packages\/design|node_modules\/@aisgroup\/design))\//, ''), text]));
export { default as styles } from '@aisgroup/design-src/styles.css?raw';

/** The PrimeVue kit's counterpart of a component or block (@aisgroup/design/primevue): its main export, its folder and
 * the PrimeVue components it is built on (read from the kit's imports; none for plain markup). */
const kit = import.meta.glob('@aisgroup/design-src/primevue/components/{*/*.{ts,vue},Ais*.vue}', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const kitFile = (end: string) => Object.entries(kit).find(([p]) => p.endsWith(`/primevue/components/${end}`));
const kitFolder = (id: string) => Object.entries(kit).filter(([p]) => p.includes(`/primevue/components/${id}/`)).map(([, text]) => text);
const pascal = (id: string) => id.replace(/(^|-)(\w)/g, (_, __, c: string) => c.toUpperCase());
const basesOf = (texts: string[]) => [...new Set(texts.flatMap((t) => [...t.matchAll(/^import\s+([A-Z]\w*)\s+from\s+['"]primevue\/\w+['"]/gm)].map((m) => m[1])))].sort();
// a folder with no PrimeVue import of its own is a layer over the kit's folders whose files it imports (ContextMenu over DropdownMenu's
// parts, the date pickers over Calendar's): it is built on theirs
const folderBase = (id: string, seen = new Set([id])): string[] => {
  const own = basesOf(kitFolder(id));
  if (own.length) return own;
  const used = [...new Set(kitFolder(id).flatMap((t) => [...t.matchAll(/from\s+['"]\.\.\/([\w-]+)\/[^'"]+['"]/g)].map((m) => m[1])))].filter((u) => !seen.has(u) && kitFolder(u).length);
  used.forEach((u) => seen.add(u));
  return [...new Set(used.flatMap((u) => folderBase(u, seen)))].sort();
};
export function primevueOf(part: CatalogItem & { kind?: 'component' | 'block' }): { name: string; source: string; base: string[] } | undefined {
  if (part.file?.includes('/blocks/')) {
    const name = `Ais${part.file.split('/').at(-1)!.replace(/\.vue$/, '')}`;
    const file = kitFile(`${name}.vue`);
    // a block is built on the PrimeVue components of the kit's parts it uses
    const used = file ? [...file[1].matchAll(/from\s+['"]\.\/([\w-]+)['"]/g)].map((m) => m[1]) : [];
    return file && { name, source: sourceOf(`packages/design/primevue/components/${name}.vue`), base: basesOf([file[1], ...used.flatMap(kitFolder)]) };
  }
  const index = kitFile(`${part.id}/index.ts`);
  if (!index) return undefined;
  const names = [...index[1].matchAll(/as (Ais\w+)/g)].map((m) => m[1]);
  const name = names.find((n) => n === `Ais${pascal(part.id)}`) ?? names[0];
  return name ? { name, source: sourceOf(`packages/design/primevue/components/${part.id}`), base: folderBase(part.id) } : undefined;
}
/** «on PrimeVue's Checkbox», «on PrimeVue's Dialog and Button», or «on no PrimeVue component» (our markup, Unovis' charts) */
export const primevueBase = (base: string[]) => (base.length ? `on PrimeVue's ${base.length > 1 ? `${base.slice(0, -1).join(', ')} and ${base.at(-1)}` : base[0]}` : 'on no PrimeVue component');

/** The examples of a component or block: each with its name, the line under its title (its first comment) and its code. */
export const examples = (id: string, lang: Lang = 'en') => Object.keys(files).filter((p) => p.startsWith(`examples/${id}/`) && p.endsWith('.vue')).sort()
  .map((p) => {
    const code = files[p];
    const file = p.split('/').at(-1)!.replace('.vue', '');
    const about = code.match(/^<!--\s*([\s\S]*?)\s*-->\n*/);
    const name = file.replace(/^\d+-/, '').replace(/-/g, ' ');
    const translated = (docs.examples as Record<string, { name: Record<Exclude<Lang, 'en'>, string>; about: Record<Exclude<Lang, 'en'>, string> }>)[`${id}/${file}`];
    return { path: `${id}/${file}`, slug: file, name: lang === 'en' ? name.charAt(0).toUpperCase() + name.slice(1) : translated.name[lang], about: lang === 'en' ? about?.[1] : translated.about[lang], code: code.replace(/^<!--[\s\S]*?-->\n*/, '').trim() };
  });

/** Components and blocks, each with its page: what the menu, the index and the registry list. */
export const parts: (CatalogItem & { kind: 'component' | 'block' })[] = [
  ...componentItems.map((c) => ({ ...c, kind: 'component' as const })),
  ...blockItems.map((b) => ({ ...b, kind: 'block' as const })),
];

/** Localised prose; identifiers, source paths and example code stay as authored. */
export function localizePart<T extends CatalogItem>(part: T, lang: Lang): T {
  if (lang === 'en') return part;
  const text = (docs.catalog as Record<string, { name: Record<Exclude<Lang, 'en'>, string>; description: Record<Exclude<Lang, 'en'>, string> }>)[part.id];
  return { ...part, name: text.name[lang], description: text.description[lang] };
}
