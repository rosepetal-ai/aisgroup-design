// What a ToggleGroup hands its items: its variant, the value they toggle and, with rovingFocus, which item is the tab stop.
import type { VariantProps } from 'class-variance-authority'
import type { InjectionKey, Ref } from 'vue'
import type { toggleVariants } from '../toggle'

export interface ToggleGroupContext {
  variant?: VariantProps<typeof toggleVariants>['variant']
  size?: VariantProps<typeof toggleVariants>['size']
  spacing: number
  isOn: (value: unknown) => boolean
  change: (value: unknown) => void
  disabled: Ref<boolean | undefined>
  rovingFocus: Ref<boolean>
  orientation: Ref<'horizontal' | 'vertical' | undefined>
  current: Ref<string | undefined>
}
export const toggleGroupKey: InjectionKey<ToggleGroupContext> = Symbol('AisToggleGroup')
