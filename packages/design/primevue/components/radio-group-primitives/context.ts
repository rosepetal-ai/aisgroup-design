// reka-ui's RadioGroup state for the kit's parts: the chosen value, and each item's checked and disabled.
import type { ComputedRef, Ref } from 'vue'
import { createContext } from '../primitive'

export const [useRadioGroup, provideRadioGroup] = createContext<{ modelValue: Ref<unknown>; change: (v: unknown) => void; disabled: Ref<boolean>; required: Ref<boolean>; name?: string }>('RadioGroupRoot')
export const [useRadioItem, provideRadioItem] = createContext<{ checked: ComputedRef<boolean>; disabled: ComputedRef<boolean> }>('RadioGroupItem')
export const same = (a: unknown, b: unknown) => a === b || JSON.stringify(a) === JSON.stringify(b)
