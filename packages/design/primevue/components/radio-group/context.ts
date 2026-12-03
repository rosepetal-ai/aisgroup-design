// What a RadioGroup hands its items: its value, and disabled and required, which reach every item as in ours.
import type { InjectionKey, Ref } from 'vue'

export const radioGroupKey: InjectionKey<{ model: Ref<unknown>; disabled: Ref<boolean | undefined>; required: Ref<boolean | undefined> }> = Symbol('AisRadioGroup')
