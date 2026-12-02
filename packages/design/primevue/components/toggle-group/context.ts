// What a ToggleGroup hands its items: its variant, the value they toggle and, with rovingFocus, which item is the tab stop.
import type { InjectionKey, Ref } from 'vue'

export interface ToggleGroupContext {
  variant?: string | null
  size?: string | null
  spacing: number
  isOn: (value: unknown) => boolean
  change: (value: unknown) => void
  disabled: Ref<boolean | undefined>
  rovingFocus: Ref<boolean>
  orientation: Ref<'horizontal' | 'vertical' | undefined>
  current: Ref<string | undefined>
}
export const toggleGroupKey: InjectionKey<ToggleGroupContext> = Symbol('AisToggleGroup')
