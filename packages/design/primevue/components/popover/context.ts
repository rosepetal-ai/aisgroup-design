import type { Ref } from 'vue'
import { createContext } from '../primitive'

export const [usePopover, providePopover] = createContext<{
  open: Ref<boolean>
  setOpen: (v: boolean) => void
  trigger: Ref<Element | undefined>
  anchor: Ref<Element | undefined>
  contentId: string
  modal: Ref<boolean>
}>('AisPopover')
