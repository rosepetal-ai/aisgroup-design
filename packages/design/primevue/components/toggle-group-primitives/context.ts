// reka-ui's ToggleGroup state for the kit's parts: the pressed value (one, or a list with type multiple).
import type { Ref } from 'vue'
import { createContext } from '../primitive'

export const [useToggleGroup, provideToggleGroup] = createContext<{ isOn: (v: unknown) => boolean; change: (v: unknown) => void; disabled: Ref<boolean>; rovingFocus: Ref<boolean> }>('ToggleGroupRoot')
export const same = (a: unknown, b: unknown) => a === b || JSON.stringify(a) === JSON.stringify(b)
