import type { Ref } from 'vue'
import { createContext } from '../primitive'

export const [useTooltipProvider, provideTooltipProvider] = createContext<{ delayDuration: Ref<number>; skipDelayDuration: Ref<number> }>('AisTooltipProvider')
export const [useTooltip, provideTooltip] = createContext<{
  open: Ref<boolean>
  state: Ref<'closed' | 'delayed-open' | 'instant-open'>
  show: (delayed: boolean) => void
  hide: () => void
  trigger: Ref<Element | undefined>
  contentId: string
  delay: () => number
}>('AisTooltip')
