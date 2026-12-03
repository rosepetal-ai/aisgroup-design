// The Select's state: its value, its open state and the parts declared inside it (the content, items, labels and
// separators), which AisSelectTrigger gives PrimeVue's Select as its options.
import type { Ref, ShallowRef } from 'vue'
import type { Part } from '../collect'
import { createContext } from '../primitive'

export const [useSelect, provideSelect] = createContext<{
  value: Ref<unknown>
  update: (v: unknown) => void
  open: Ref<boolean>
  setOpen: (v: boolean) => void
  parts: ShallowRef<Part[]>
  /** the text of the item with this value */
  label: (v: unknown) => string | undefined
  disabled: Ref<boolean>
  multiple: boolean
}>('AisSelect')
