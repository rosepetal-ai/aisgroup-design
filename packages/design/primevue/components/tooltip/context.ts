import type { HTMLAttributes, Ref } from 'vue'
import { createContext } from '../primitive'

export type Side = 'top' | 'right' | 'bottom' | 'left'
export const [useTooltipProvider, provideTooltipProvider] = createContext<{ delayDuration: Ref<number>; skipDelayDuration: Ref<number> }>('AisTooltipProvider')
export const [useTooltip, provideTooltip] = createContext<{
  /** what AisTooltipContent gives the trigger's PrimeVue Tooltip: its markup, side, classes and whether it is hidden */
  content: Ref<{ html: string; side: Side; class?: HTMLAttributes['class']; hidden: boolean } | undefined>
  open: Ref<boolean | undefined>
  defaultOpen: boolean
  disabled: Ref<boolean>
  delay: () => number
  setOpen: (v: boolean) => void
}>('AisTooltip')
