// A Lucide icon as a component, for an `icon` prop or <component :is>: `const PlusIcon = lucide('plus')` renders
// <i class="li li-plus" aria-hidden="true">, the CSS mask of ais-icons.mjs, so the kit takes icons the way the package's
// components take @lucide/vue ones. ais-icons.mjs build finds lucide('…') in the app's sources.
import { h, type FunctionalComponent } from 'vue'

export function lucide(name: string): FunctionalComponent {
  const icon: FunctionalComponent = (_, { attrs }) => h('i', { 'aria-hidden': 'true', ...attrs, class: ['li', `li-${name}`, attrs.class] })
  icon.displayName = name.replace(/(^|-)(\w)/g, (_, __, c: string) => c.toUpperCase()) + 'Icon'
  return icon
}
