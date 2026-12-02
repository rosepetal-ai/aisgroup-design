// What AisTagsInput's parts share, as reka-ui's TagsInputRoot: the tags, adding and removing one, and the tag picked
// with the arrow keys (Backspace removes it).
import type { ComputedRef, Ref } from 'vue'
import { createContext } from '../primitive'

export const [useTagsInput, provideTagsInput] = createContext<{
  values: ComputedRef<unknown[]>
  add: (value: string) => boolean
  remove: (index: number) => void
  onInputKey: (e: KeyboardEvent) => void
  root: Ref<HTMLElement | undefined>
  tags: Map<HTMLElement, { value: unknown; disabled: () => boolean }>
  selected: Ref<HTMLElement | undefined>
  invalid: Ref<boolean>
  addOnPaste: Ref<boolean>
  addOnBlur: Ref<boolean>
  addOnTab: Ref<boolean>
  delimiter: Ref<string | RegExp>
  disabled: Ref<boolean>
  id: Ref<string | undefined>
  displayValue: (value: unknown) => string
}>('AisTagsInput')

export const [useTagsInputItem, provideTagsInputItem] = createContext<{
  value: Ref<unknown>
  selected: ComputedRef<boolean>
  disabled: ComputedRef<boolean>
  textId: string
  displayValue: ComputedRef<string>
}>('AisTagsInputItem')

export const same = (a: unknown, b: unknown) => a === b || JSON.stringify(a) === JSON.stringify(b)
