// What AisStepper's parts share, as reka-ui's StepperRoot and StepperItem: the current step (from 1), the steps'
// triggers in order, and each item's state (completed, active, inactive) and whether it can be reached.
import type { ComputedRef, Ref } from 'vue'
import { createContext } from '../primitive'

export const [useStepper, provideStepper] = createContext<{
  step: Ref<number>
  linear: Ref<boolean>
  orientation: Ref<'horizontal' | 'vertical'>
  dir: Ref<'ltr' | 'rtl'>
  triggers: Ref<HTMLElement[]>
}>('AisStepper')

export const [useStepperItem, provideStepperItem] = createContext<{
  step: Ref<number>
  state: ComputedRef<'completed' | 'active' | 'inactive'>
  disabled: ComputedRef<boolean>
  reachable: ComputedRef<boolean>
  titleId: string
  descriptionId: string
  /** PrimeVue's Step: the attributes of its header (our trigger) and what goes to the step */
  header: ComputedRef<Record<string, unknown>>
  activate: () => void
}>('AisStepperItem')
