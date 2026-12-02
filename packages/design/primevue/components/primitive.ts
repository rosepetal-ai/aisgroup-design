// The element a component renders: `as` a tag or component, or `asChild` to give its props to the one element in its
// slot (a link styled as a Button). The kit's counterpart of reka-ui's Primitive, which the package's components use.
import { cloneVNode, Comment, computed, defineComponent, Fragment, getCurrentInstance, h, inject, provide, useId as vueUseId, type Component, type InjectionKey, type PropType, type VNode } from 'vue'

export interface PrimitiveProps {
  as?: string | Component
  asChild?: boolean
}

const first = (nodes: VNode[]): VNode | undefined => {
  for (const node of nodes) {
    if (node.type === Comment) continue
    if (node.type === Fragment && Array.isArray(node.children)) {
      const inner = first(node.children as VNode[])
      if (inner) return inner
      continue
    }
    return node
  }
}

export const Primitive = defineComponent({
  name: 'Primitive',
  inheritAttrs: false,
  props: {
    as: { type: [String, Object, Function] as PropType<string | Component>, default: 'div' },
    asChild: { type: Boolean, default: false },
  },
  setup(props, { attrs, slots }) {
    return () => {
      if (props.asChild) {
        const child = first(slots.default?.() ?? [])
        if (!child) return null
        // as reka-ui's Slot: the child's own attributes win; classes, styles and handlers add up
        const own = child.props ?? {}
        const extra = Object.fromEntries(Object.entries(attrs).filter(([k]) => !(k in own) || k === 'class' || k === 'style' || /^on[A-Z]/.test(k)))
        return cloneVNode(child, extra, true)
      }
      return typeof props.as === 'string' ? h(props.as, attrs, slots.default?.()) : h(props.as, attrs, slots)
    }
  },
})

/** A context a component provides to the ones inside it: `[use, provide]`, as reka-ui's createContext. */
export function createContext<T>(providerName: string | string[], contextName?: string) {
  const name = Array.isArray(providerName) ? providerName.join(' or ') : providerName
  const key: InjectionKey<T | null> = Symbol(contextName ?? `${name}Context`)
  const use = <F extends T | null | undefined = T>(fallback?: F): F extends null ? T | null : T => {
    const value = inject(key, fallback as T | null)
    if (value) return value as never
    if (value === null) return value as never
    throw new Error(`Injection \`${key.toString()}\` not found. Component must be used within ${name}`)
  }
  const provideContext = (value: T) => {
    provide(key, value)
    return value
  }
  return [use, provideContext] as const
}

let count = 0
/** An id for aria links: Vue's inside a component, a counter outside one (reka-ui's useId does the same). */
export function useId(deterministic?: string, prefix = 'ais'): string {
  if (deterministic) return deterministic
  return (getCurrentInstance() ? vueUseId() : undefined) ?? `${prefix}-${++count}`
}

/** reka-ui's useForwardProps: the props a part hands on to the element it renders, only those the parent set or that
 * have a default, so a boolean left out does not reach the element as false. */
export function useForwardProps<T extends Record<string, any>>(props: T) {
  const vm = getCurrentInstance()
  const declared = (vm?.type as { props?: Record<string, { default?: unknown }> } | undefined)?.props ?? {}
  const defaults = Object.keys(declared).filter((k) => declared[k]?.default !== undefined)
  return computed(() => {
    const set = Object.keys(vm?.vnode.props ?? {}).map((k) => k.replace(/-(\w)/g, (_, c: string) => c.toUpperCase()))
    return Object.fromEntries([...new Set([...defaults, ...set])].filter((k) => props[k] !== undefined).map((k) => [k, props[k]])) as Partial<T>
  })
}

/** reka-ui's useForwardPropsEmits: the props, and a handler for each of the component's events that emits it again. */
export function useForwardPropsEmits<T extends Record<string, any>>(props: T, emit?: (name: any, ...args: any[]) => void) {
  const forwarded = useForwardProps(props)
  const emits = (getCurrentInstance()?.type as { emits?: string[] | Record<string, unknown> } | undefined)?.emits ?? []
  const names = Array.isArray(emits) ? emits : Object.keys(emits)
  const handlers = Object.fromEntries(names.map((n) => [`on${n.charAt(0).toUpperCase()}${n.slice(1)}`, (...args: unknown[]) => emit?.(n, ...args)]))
  return computed(() => ({ ...forwarded.value, ...handlers }))
}

/** reka-ui's Separator: a line between parts, role separator (none when `decorative`). */
export const Separator = defineComponent({
  name: 'Separator',
  props: {
    orientation: { type: String as PropType<'horizontal' | 'vertical'>, default: 'horizontal' },
    decorative: { type: Boolean, default: false },
    as: { type: [String, Object, Function] as PropType<string | Component>, default: 'div' },
  },
  setup(props, { slots }) {
    return () =>
      h(
        props.as,
        {
          role: props.decorative ? 'none' : 'separator',
          'aria-orientation': props.decorative || props.orientation === 'horizontal' ? undefined : props.orientation,
          'data-orientation': props.orientation,
        },
        slots.default?.(),
      )
  },
})
