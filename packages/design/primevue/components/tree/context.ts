// What AisTree's rows share, as reka-ui's TreeRoot: the selection (one item, or an array with `multiple`), the open
// keys, and the rules for selecting a parent (propagate-select, bubble-select).
import type { ComputedRef, Ref } from 'vue'
import { createContext } from '../primitive'

export type Key = string | number
export const [useTree, provideTree] = createContext<{
  selected: ComputedRef<Key[]>
  expanded: Ref<Key[]>
  select: (item: unknown) => void
  toggle: (item: unknown) => void
  getKey: (item: any) => Key
  getChildren: (item: any) => unknown[] | undefined
  model: Ref<unknown>
  multiple: Ref<boolean>
  propagate: Ref<boolean>
  bubble: Ref<boolean>
  disabled: Ref<boolean>
  dir: Ref<'ltr' | 'rtl'>
  focused: Ref<Key | undefined>
}>('AisTree')

export const flatten = (items: any[], children: (i: any) => any[] | undefined): any[] => items.flatMap((i) => [i, ...flatten(children(i) ?? [], children)])
