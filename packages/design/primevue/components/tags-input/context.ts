// What a tag of AisTagsInput hands its text and its cross: its value, how it reads, and how to remove it.
import type { ComputedRef, InjectionKey } from 'vue'

export const tagsInputItemKey: InjectionKey<{
  value: unknown
  text: string
  textId: string
  selected: ComputedRef<boolean>
  disabled: ComputedRef<boolean>
  remove: (e: Event) => void
}> = Symbol('AisTagsInputItem')

export const same = (a: unknown, b: unknown) => a === b || JSON.stringify(a) === JSON.stringify(b)
