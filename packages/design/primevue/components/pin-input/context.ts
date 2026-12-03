// What AisPinInput hands its groups: the characters, one per box, and how the boxes take them.
import type { InjectionKey, Ref } from 'vue'

export type PinValue = (string | number | undefined)[]
export const pinInputKey: InjectionKey<{
  values: Ref<PinValue>
  set: (values: PinValue) => void
  numeric: Ref<boolean>
  otp: Ref<boolean>
  mask: Ref<boolean>
  placeholder: Ref<string>
  disabled: Ref<boolean>
  id: Ref<string | undefined>
}> = Symbol('AisPinInput')
