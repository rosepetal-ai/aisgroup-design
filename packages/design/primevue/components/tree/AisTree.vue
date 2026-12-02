<script setup lang="ts">
// The package's Tree: rows of nested items as a list (role tree). The slot gets `flattenItems`, the visible rows, to
// render as AisTreeItem with `v-bind="item.bind"`. The arrow keys move, open and close; Enter or Space selects;
// typing a name finds it. With `multiple`, `propagate-select` checks a parent's children with it and `bubble-select`
// shows a parent's state from its children, as ours.
import { computed, ref, toRef, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { flatten, provideTree, type Key } from './context'

const props = withDefaults(
  defineProps<{
    items?: any[]
    getKey: (item: any) => Key
    getChildren?: (item: any) => any[] | undefined
    modelValue?: unknown
    defaultValue?: unknown
    expanded?: Key[]
    defaultExpanded?: Key[]
    multiple?: boolean
    propagateSelect?: boolean
    bubbleSelect?: boolean
    disabled?: boolean
    loop?: boolean
    dir?: 'ltr' | 'rtl'
    class?: HTMLAttributes['class']
  }>(),
  { items: () => [], getChildren: (item: any) => item.children, modelValue: undefined, defaultValue: undefined, expanded: undefined, defaultExpanded: () => [], dir: 'ltr', class: undefined },
)
const emit = defineEmits<{ 'update:modelValue': [value: unknown]; 'update:expanded': [value: Key[]] }>()
const innerModel = ref<unknown>(props.defaultValue ?? (props.multiple ? [] : undefined))
const model = computed({
  get: () => (props.modelValue === undefined ? innerModel.value : props.modelValue),
  set: (v) => {
    innerModel.value = v
    emit('update:modelValue', v)
  },
})
const innerExpanded = ref<Key[]>([...props.defaultExpanded])
const expanded = computed({
  get: () => props.expanded ?? innerExpanded.value,
  set: (v) => {
    innerExpanded.value = v
    emit('update:expanded', v)
  },
})
const selected = computed(() => (props.multiple && Array.isArray(model.value) ? model.value.map(props.getKey) : [props.getKey(model.value ?? {})]))

function rows(items: any[], level = 1, parentItem?: any): any[] {
  return items.flatMap((item, index) => {
    const key = props.getKey(item)
    const children = props.getChildren(item)
    const row = { _id: key, value: item, index, level, parentItem, hasChildren: !!children, bind: { value: item, level, 'aria-setsize': items.length, 'aria-posinset': index + 1 } }
    return [row, ...(children && expanded.value.includes(key) ? rows(children, level + 1, item) : [])]
  })
}
const flattenItems = computed(() => rows(props.items))

// reka-ui's selection, computed on a local copy and written once: with v-model the prop only changes after the
// parent re-renders, so reading it back between the steps would lose them
function bubbleUp(row: any, value: any[]): any[] {
  if (row.parentItem == null) return value
  const parent = flattenItems.value.find((r) => props.getKey(r.value) === props.getKey(row.parentItem))
  if (!parent) return value
  const all = props.getChildren(parent.value)?.every((c) => value.some((v) => props.getKey(v) === props.getKey(c)))
  return bubbleUp(parent, all ? [...value, parent.value] : value.filter((v) => props.getKey(v) !== props.getKey(parent.value)))
}
function select(item: unknown) {
  const same = (v: unknown) => props.getKey(v ?? {}) === props.getKey(item)
  if (!props.multiple || !Array.isArray(model.value)) {
    // reka-ui's "toggle" selection of one item
    const one = model.value as unknown
    model.value = one !== undefined && !Array.isArray(one) && same(one) ? undefined : item
    return
  }
  let next = [...model.value]
  const at = next.findIndex(same)
  const had = at !== -1
  // reka-ui takes out only the first copy (its list can hold one twice after a parent's selection)
  next = had ? next.filter((_, i) => i !== at) : [...next, item]
  if (props.bubbleSelect) {
    const row = flattenItems.value.find((r) => props.getKey(r.value) === props.getKey(item))
    if (row) next = bubbleUp(row, next)
  }
  if (props.propagateSelect) {
    const children = flatten(props.getChildren(item) ?? [], props.getChildren)
    next = had ? next.filter((v) => !children.some((c) => props.getKey(v ?? {}) === props.getKey(c))) : [...next, ...children]
  }
  model.value = next
}
function toggle(item: unknown) {
  if (!props.getChildren(item)) return
  const key = props.getKey(item)
  expanded.value = expanded.value.includes(key) ? expanded.value.filter((k) => k !== key) : [...expanded.value, key]
}
const focused = ref<Key>()
provideTree({ selected, expanded, select, toggle, getKey: props.getKey, getChildren: props.getChildren, model, multiple: computed(() => !!props.multiple), propagate: computed(() => !!props.propagateSelect), bubble: computed(() => !!props.bubbleSelect), disabled: computed(() => !!props.disabled), dir: toRef(props, 'dir'), focused })

// the rows a keyboard moves through, as reka-ui's roving focus: up and down, Home and End, and type-ahead
const root = ref<HTMLElement>()
const items = () => [...(root.value?.querySelectorAll<HTMLElement>('[role=treeitem]:not([data-disabled])') ?? [])]
let typed = ''
let typedAt = 0
function onKey(e: KeyboardEvent) {
  if (e.key === 'Tab' && e.shiftKey) {
    tabbingOut.value = true
    setTimeout(() => (tabbingOut.value = false))
    return
  }
  const t = e.target as HTMLElement
  if (['input', 'textarea', 'select'].includes(t.tagName.toLowerCase()) || t.isContentEditable) return
  const list = items()
  const at = list.indexOf(document.activeElement as HTMLElement)
  const move: Record<string, number> = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: list.length - 1, PageUp: 0, PageDown: list.length - 1 }
  if (e.key in move) {
    e.preventDefault()
    let to = move[e.key]
    if (props.loop) to = (to + list.length) % list.length
    list[Math.min(Math.max(to, 0), list.length - 1)]?.focus()
    return
  }
  if (e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return
  const now = Date.now()
  typed = now - typedAt > 1000 ? e.key : typed + e.key
  typedAt = now
  const after = [...list.slice(at + 1), ...list.slice(0, at + 1)]
  after.find((el) => el.textContent?.trim().toLowerCase().startsWith(typed.toLowerCase()))?.focus()
}
// focus on the tree goes to the row last focused, else the first; Shift+Tab out of a row leaves the tree
const tabbingOut = ref(false)
function onFocus(e: FocusEvent) {
  if (e.target !== e.currentTarget || tabbingOut.value) return
  const list = items()
  ;(list.find((el) => el.tabIndex === 0) ?? list[0])?.focus()
}
const C = classes['tree/Tree']
</script>

<template>
  <ul ref="root" role="tree" :tabindex="tabbingOut || !flattenItems.length ? -1 : 0" data-slot="tree" :dir="dir" :aria-multiselectable="multiple ? true : undefined" :class="cn(C[0], props.class)" @keydown="onKey" @focus="onFocus" @mouseup="tabbingOut = false">
    <slot :flatten-items="flattenItems" :model-value="model" :expanded="expanded" />
  </ul>
</template>
