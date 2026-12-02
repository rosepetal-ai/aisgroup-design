import type { Ref } from 'vue'
import { createContext } from '../primitive'

export const [useCollapsible, provideCollapsible] = createContext<{ open: Ref<boolean>; toggle: () => void; disabled: Ref<boolean>; contentId: string }>('AisCollapsible')
