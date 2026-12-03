// Our compound API on a PrimeVue component driven by a model (Select's options, Menu's model, Listbox's options): the
// root collects the parts declared inside it (SelectItem, DropdownMenuItem…), each with its props, attrs and slots, in
// document order; a part renders nothing itself, and PrimeVue's item slot renders the part's slot.
import { computed, defineComponent, getCurrentInstance, inject, onBeforeUnmount, onMounted, provide, shallowRef, useAttrs, useSlots, type ComputedRef, type InjectionKey, type PropType, type ShallowRef, type Slots, type VNode } from 'vue'

export interface Part<P = Record<string, any>> {
  kind: string
  props: P
  attrs: Record<string, unknown>
  slots: Slots
  /** the parts inside it, when it collects its own (a submenu) */
  parts?: ShallowRef<Part[]>
  /** the part's own events (select, update:modelValue) and what else its collector needs (a radio item's group) */
  emit?: (event: any, ...args: any[]) => void
  context?: any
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
export function usePart<P extends object>(kind: string, props: P, { own = false, emit = undefined as Part['emit'], context = undefined as unknown } = {}): Part<P> {
  const list = inject(KEY, null)
  const part: Part<P> = { kind, props, attrs: useAttrs(), slots: useSlots(), emit, context }
  if (own) part.parts = provideParts()
  const instance = getCurrentInstance()
  onMounted(() => {
    // Vue types an element of any renderer; the DOM renderer's is a Node
    part.node = (instance?.vnode.el as Node | null | undefined) ?? undefined
    if (list) list.value = [...list.value, part].sort(inOrder)
  })
  onBeforeUnmount(() => {
    if (list) list.value = list.value.filter((p) => p !== part)
  })
  return part
}

const text = (nodes: VNode[] | undefined): string => (nodes ?? []).map((n) => (typeof n.children === 'string' ? n.children : Array.isArray(n.children) ? text(n.children as VNode[]) : '')).join('')
/** A part's text (its textValue, or the text of its default slot): PrimeVue's label for it. */
export const partText = (part: Part) => (part.props as { textValue?: string }).textValue ?? text(part.slots.default?.()).replace(/\s+/g, ' ').trim()

const STATE: InjectionKey<ComputedRef<Record<string, unknown>>> = Symbol('AisPartState')
/** Renders a part's slot where PrimeVue draws it, giving what is inside (an item indicator) the item's state. */
export const PartSlot = defineComponent({
  name: 'PartSlot',
  props: { part: { type: Object as PropType<Part>, required: true }, name: { type: String, default: 'default' }, state: { type: Object as PropType<Record<string, unknown>>, default: () => ({}) } },
  setup(props) {
    provide(STATE, computed(() => props.state))
    return () => props.part.slots[props.name]?.()
  },
})
/** The state PartSlot gives: { selected } for an item. */
export const usePartState = () => inject(STATE, computed((): Record<string, unknown> => ({})))
