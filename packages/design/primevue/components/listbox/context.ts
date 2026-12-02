// The kit's counterpart of reka-ui's Listbox, which the package's Command and Combobox are built on: a list of
// options with one highlighted (keys, hover, type-ahead) and a selection (one value, or several with `multiple`).
import type { Ref } from 'vue'
import { createContext } from '../primitive'

export const [useListbox, provideListbox] = createContext<{
  model: Ref<unknown>
  select: (value: unknown) => void
  multiple: Ref<boolean>
  orientation: Ref<'vertical' | 'horizontal'>
  dir: Ref<'ltr' | 'rtl'>
  disabled: Ref<boolean>
  highlightOnHover: Ref<boolean>
  focusable: Ref<boolean>
  highlighted: Ref<HTMLElement | null>
  items: Map<HTMLElement, unknown>
  by?: string | ((a: any, b: any) => boolean)
  highlight: (el: HTMLElement | null | undefined, scroll?: boolean, focus?: boolean) => void
  onEnter: (e: Event) => void
  onLeave: (e: Event) => void
  onKeyNav: (e: KeyboardEvent) => void
  onKeyEnter: (e: KeyboardEvent) => void
  onTypeAhead: (e: KeyboardEvent) => void
  highlightFirst: () => void
  composing: Ref<boolean>
}>('AisListbox')

export const [useListboxItem, provideListboxItem] = createContext<{ selected: import('vue').ComputedRef<boolean> }>('AisListboxItem')

export const [useListboxGroup, provideListboxGroup] = createContext<{ id: string }>('AisListboxGroup')

const equal = (a: unknown, b: unknown): boolean => a === b || (typeof a === 'object' && a !== null && typeof b === 'object' && b !== null && JSON.stringify(a) === JSON.stringify(b))
/** reka-ui's compare: strings by value, else `by` (a key or a function), else deep equality. */
export function compare(a: unknown, b: unknown, by?: string | ((a: any, b: any) => boolean)) {
  if (a === undefined || b === undefined) return false
  if (typeof a === 'string') return a === b
  if (typeof by === 'function') return by(a, b)
  if (typeof by === 'string') return (a as any)?.[by] === (b as any)?.[by]
  return equal(a, b)
}
export const isSelected = (model: unknown, value: unknown, by?: string | ((a: any, b: any) => boolean)) =>
  model === undefined ? false : Array.isArray(model) ? model.some((v) => compare(v, value, by)) : compare(model, value, by)

/** reka-ui's useFilter: `contains`, `startsWith` and `endsWith` that ignore case and accents. */
export function useFilter(options: Intl.CollatorOptions = { sensitivity: 'base' }) {
  const collator = new Intl.Collator(undefined, { usage: 'search', ...options })
  const norm = (s: string) => s.normalize('NFC')
  const contains = (string: string, sub: string) => {
    if (sub.length === 0) return true
    const s = norm(string)
    const t = norm(sub)
    for (let i = 0; i + t.length <= s.length; i++) if (collator.compare(s.slice(i, i + t.length), t) === 0) return true
    return false
  }
  const startsWith = (string: string, sub: string) => sub.length === 0 || collator.compare(norm(string).slice(0, sub.length), norm(sub)) === 0
  const endsWith = (string: string, sub: string) => sub.length === 0 || collator.compare(norm(string).slice(-sub.length), norm(sub)) === 0
  return { contains, startsWith, endsWith }
}
