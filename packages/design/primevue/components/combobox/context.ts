// The Combobox's state: its value, its open state, the search typed in its input and the parts declared inside it
// (items, groups, separators, the list, its viewport and empty text), which AisComboboxInput gives PrimeVue's
// AutoComplete as its suggestions.
import type { Ref, ShallowRef } from 'vue'
import type { Part } from '../collect'
import { createContext } from '../primitive'

export const [useCombobox, provideCombobox] = createContext<{
  value: Ref<unknown>
  update: (v: unknown) => void
  open: Ref<boolean>
  setOpen: (v: boolean) => void
  parts: ShallowRef<Part[]>
  anchor: Ref<HTMLElement | undefined>
  disabled: Ref<boolean>
  multiple: boolean
  openOnClick: Ref<boolean>
  openOnFocus: Ref<boolean>
  ignoreFilter: Ref<boolean>
  /** the AutoComplete's show and hide, once it is there */
  panel: Ref<{ show: (focus?: boolean) => void; hide: (focus?: boolean) => void; overlayVisible: boolean } | undefined>
  /** the search: '' shows every item */
  search: Ref<string>
}>('AisCombobox')
