// What AisPinInput's slots share, as reka-ui's PinInputRoot: the values, one per box, and the boxes in order.
import type { Ref } from 'vue'
import { createContext } from '../primitive'

export type PinValue = (string | number | undefined)[]
export const [usePinInput, providePinInput] = createContext<{
  values: Ref<PinValue>
  set: (values: PinValue) => void
  numeric: Ref<boolean>
  otp: Ref<boolean>
  mask: Ref<boolean>
  placeholder: Ref<string>
  disabled: Ref<boolean>
  complete: Ref<boolean>
  inputs: Ref<HTMLInputElement[]>
}>('AisPinInput')
