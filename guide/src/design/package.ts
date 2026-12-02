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

/** The PrimeVue kit's counterpart of a component or block (@aisgroup/design/primevue): its main export and its folder. */
const kit = import.meta.glob('@aisgroup/design-src/primevue/components/{*/index.ts,Ais*.vue}', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const kitFile = (end: string) => Object.entries(kit).find(([p]) => p.endsWith(`/primevue/components/${end}`));
const pascal = (id: string) => id.replace(/(^|-)(\w)/g, (_, __, c: string) => c.toUpperCase());
export function primevueOf(part: CatalogItem & { kind?: 'component' | 'block' }): { name: string; source: string } | undefined {
  if (part.file?.includes('/blocks/')) {
    const name = `Ais${part.file.split('/').at(-1)!.replace(/\.vue$/, '')}`;
    return kitFile(`${name}.vue`) && { name, source: sourceOf(`packages/design/primevue/components/${name}.vue`) };
  }
  const index = kitFile(`${part.id}/index.ts`);
  if (!index) return undefined;
  const names = [...index[1].matchAll(/as (Ais\w+)/g)].map((m) => m[1]);
  const name = names.find((n) => n === `Ais${pascal(part.id)}`) ?? names[0];
  return name ? { name, source: sourceOf(`packages/design/primevue/components/${part.id}`) } : undefined;
}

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
