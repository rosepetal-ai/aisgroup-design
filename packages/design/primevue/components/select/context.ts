// The Select's state: its value, the texts of its items (registered as they mount, so AisSelectValue shows the chosen
// one's text while the list is closed), its open state and its trigger.
import type { Ref } from 'vue'
import { createContext } from '../primitive'

export const [useSelect, provideSelect] = createContext<{
  value: Ref<unknown>
  update: (v: unknown) => void
  open: Ref<boolean>
  setOpen: (v: boolean) => void
  texts: Map<unknown, string>
  version: Ref<number>
  trigger: Ref<HTMLElement | undefined>
  disabled: Ref<boolean>
  contentId: string
  multiple: boolean
}>('AisSelect')
