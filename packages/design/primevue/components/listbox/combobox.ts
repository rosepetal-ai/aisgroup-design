// The kit's counterpart of reka-ui's Combobox, on its Listbox: an input that filters the options of a floating list.
import type { ComputedRef, Ref } from 'vue'
import { createContext } from '../primitive'

export const [useCombobox, provideCombobox] = createContext<{
  model: Ref<unknown>
  multiple: Ref<boolean>
  disabled: Ref<boolean>
  open: Ref<boolean>
  setOpen: (open: boolean) => void
  contentId: string
  userInput: Ref<boolean>
  input: Ref<HTMLInputElement | undefined>
  trigger: Ref<HTMLElement | undefined>
  anchor: Ref<HTMLElement | undefined>
  root: Ref<HTMLElement | undefined>
  resetOnSelect: Ref<boolean>
  onReset: (fn: () => void) => void
  items: Ref<Map<string, string>>
  groups: Ref<Map<string, Set<string>>>
  search: Ref<string>
  filtered: ComputedRef<{ count: number; items: Map<string, number>; groups: Set<string> }>
  ignoreFilter: Ref<boolean>
  openOnFocus: Ref<boolean>
  openOnClick: Ref<boolean>
  resetModelValueOnClear: Ref<boolean>
}>('AisCombobox')

export const [useComboboxGroup, provideComboboxGroup] = createContext<{ id: string; labelId: string }>('AisComboboxGroup')
