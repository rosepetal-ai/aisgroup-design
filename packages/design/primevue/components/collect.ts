// Our compound API on a PrimeVue component driven by a model (Select's options, Menu's model, Listbox's options): the
// root collects the parts declared inside it (SelectItem, DropdownMenuItem…), each with its props, attrs and slots, in
// document order; a part renders nothing itself, and PrimeVue's item slot renders the part's slot.
import { getCurrentInstance, inject, onBeforeUnmount, onMounted, provide, shallowRef, useAttrs, useSlots, type InjectionKey, type ShallowRef, type Slots } from 'vue'

export interface Part<P = Record<string, any>> {
  kind: string
  props: P
  attrs: Record<string, unknown>
  slots: Slots
  /** the parts inside it, when it collects its own (a submenu) */
  parts?: ShallowRef<Part[]>
  node?: Node
}

const KEY: InjectionKey<ShallowRef<Part[]>> = Symbol('AisParts')
const inOrder = (a: Part, b: Part) => (a.node && b.node && a.node.compareDocumentPosition(b.node) & Node.DOCUMENT_POSITION_PRECEDING ? 1 : -1)

/** The parts declared inside this component, in document order. */
export function provideParts() {
  const parts = shallowRef<Part[]>([])
  provide(KEY, parts)
  return parts
}

/** Registers this component with the nearest collector as a part of `kind`; `own` collects the parts inside it. */
export function usePart<P extends object>(kind: string, props: P, { own = false } = {}): Part<P> {
  const list = inject(KEY, null)
  const part: Part<P> = { kind, props, attrs: useAttrs(), slots: useSlots() }
  if (own) part.parts = provideParts()
  const instance = getCurrentInstance()
  onMounted(() => {
    part.node = instance?.vnode.el ?? undefined
    if (list) list.value = [...list.value, part].sort(inOrder)
  })
  onBeforeUnmount(() => {
    if (list) list.value = list.value.filter((p) => p !== part)
  })
  return part
}
