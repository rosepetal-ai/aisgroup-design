// What AisNumberField hands the InputNumber in its content: its props and its value.
import type { InjectionKey, Ref } from 'vue'

export interface NumberFieldProps {
  modelValue?: number | null
  defaultValue?: number
  min?: number
  max?: number
  step?: number
  formatOptions?: Intl.NumberFormatOptions
  locale?: string
  disabled?: boolean
  readonly?: boolean
  disableWheelChange?: boolean
  invertWheelChange?: boolean
  id?: string
  name?: string
  required?: boolean
}
export const numberFieldKey: InjectionKey<{ props: NumberFieldProps; value: Ref<number | null | undefined> }> = Symbol('AisNumberField')
