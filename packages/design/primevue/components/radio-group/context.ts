import type { Ref } from 'vue'
import { createContext } from '../primitive'

export const [useRadioGroup, provideRadioGroup] = createContext<{
  value: Ref<unknown>
  disabled: Ref<boolean>
  name: Ref<string | undefined>
  required: Ref<boolean>
  update: (value: unknown) => void
}>('AisRadioGroup')
