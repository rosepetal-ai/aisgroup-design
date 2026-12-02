<script setup lang="ts">
// The package's Tree on PrimeVue's Tree (unstyled): ours' items are its nodes and the AisTreeItem parts of the slot
// (rendered with `flattenItems`, the visible rows, as ours) draw them: each node's row (PrimeVue's node content) has
// our classes, chevron, checkbox and the part's content; its treeitem holds the row and the open children. v-model is
// the item (an array with `multiple`), v-model:expanded the open keys. With multiple, propagate-select and
// bubble-select it is PrimeVue's checkbox selection. A click selects and opens, as ours; PrimeVue's keyboard model,
// with ours' Right into an open node, Home, End and type-ahead added.
import Tree from 'primevue/tree'
import { computed, ref, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { AisCheckbox } from '../checkbox'
import { classes } from '../classes'
import { provideParts, type Part } from '../collect'

type Key = string | number
interface Node { key: string; data: any; children?: Node[]; style: Record<string, string>; selectable: boolean }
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
const parts = provideParts()
const C = classes['tree/TreeItem']

const flatten = (items: any[]): any[] => items.flatMap((i) => [i, ...flatten(props.getChildren(i) ?? [])])
const all = computed(() => flatten(props.items))
const byKey = (k: string) => all.value.find((i) => String(props.getKey(i)) === k)
const part = (k: string) => parts.value.find((p: Part) => String(props.getKey(p.props.value)) === k)

const innerModel = ref<unknown>(props.defaultValue ?? (props.multiple ? [] : undefined))
const model = computed(() => (props.modelValue === undefined ? innerModel.value : props.modelValue))
const setModel = (v: unknown) => {
  innerModel.value = v
  emit('update:modelValue', v)
}
const innerExpanded = ref<Key[]>([...props.defaultExpanded])
const expanded = computed(() => props.expanded ?? innerExpanded.value)
const setExpanded = (v: Key[]) => {
  innerExpanded.value = v
  emit('update:expanded', v)
}

// ours' items as PrimeVue's nodes, indented by level as ours' rows
const nodes = computed(() => {
  const build = (items: any[], level: number): Node[] =>
    items.map((item) => {
      const children = props.getChildren(item)
      return { key: String(props.getKey(item)), data: item, children: children && build(children, level + 1), style: { paddingLeft: `calc(${level - 1} * 1.25rem + 0.5rem)` }, selectable: !props.disabled && !part(String(props.getKey(item)))?.props.disabled }
    })
  return build(props.items, 1)
})
// the rows the slot renders as AisTreeItem parts, as ours' flattenItems
const flattenItems = computed(() => {
  const rows = (items: any[], level = 1, parentItem?: any): any[] =>
    items.flatMap((item, index) => {
      const key = props.getKey(item)
      const children = props.getChildren(item)
      const row = { _id: key, value: item, index, level, parentItem, hasChildren: !!children, bind: { value: item, level, 'aria-setsize': items.length, 'aria-posinset': index + 1 } }
      return [row, ...(children && expanded.value.includes(key) ? rows(children, level + 1, item) : [])]
    })
  return rows(props.items)
})

// the selection as PrimeVue's keys and back
const mode = computed(() => (props.multiple ? (props.propagateSelect && props.bubbleSelect ? 'checkbox' : 'multiple') : 'single'))
const chosen = computed(() => (Array.isArray(model.value) ? model.value : model.value === undefined ? [] : [model.value]).map((v) => String(props.getKey(v))))
const selectionKeys = computed<Record<string, any>>(() => {
  if (mode.value !== 'checkbox') return Object.fromEntries(chosen.value.map((k) => [k, true]))
  return Object.fromEntries(
    all.value.map((i) => {
      const k = String(props.getKey(i))
      const checked = chosen.value.includes(k)
      return [k, { checked, partialChecked: !checked && flatten(props.getChildren(i) ?? []).some((c) => chosen.value.includes(String(props.getKey(c)))) }]
    }),
  )
})
function select(keys: Record<string, boolean | { checked?: boolean }>) {
  const on = Object.keys(keys).filter((k) => (mode.value === 'checkbox' ? (keys[k] as { checked?: boolean }).checked : keys[k]))
  if (!props.multiple) return setModel(on.length ? byKey(on[0]) : undefined)
  const kept = (model.value as any[]).filter((v) => on.includes(String(props.getKey(v))))
  setModel([...kept, ...on.filter((k) => !kept.some((v) => String(props.getKey(v)) === k)).map(byKey)])
}
const expandedKeys = computed(() => Object.fromEntries(expanded.value.map((k) => [String(k), true])))
const setExpandedKeys = (keys: Record<string, boolean>) => setExpanded(all.value.map(props.getKey).filter((k) => keys[String(k)]))

// what an event reports of a node: ours, or PrimeVue's TreeNode of it
type Reported = { key: string; data?: any }
const event = (kind: string, node: Reported, extra: Record<string, unknown>) => part(node.key)?.emit?.(kind, new CustomEvent(`tree.${kind}`, { detail: { value: node.data, ...extra } }))
// a click on a row selects (PrimeVue) and opens or closes it (here); not a click on its checkbox, nor PrimeVue's own
// click on the hidden toggle (Left on an open node)
function rowClick(node: Node, e: MouseEvent) {
  const t = e.target as HTMLElement
  if (!node.children || !node.selectable || t.closest('[data-slot=checkbox], [data-pc-section=nodetogglebutton]')) return
  const open = expanded.value.includes(props.getKey(node.data))
  setExpanded(open ? expanded.value.filter((k) => k !== props.getKey(node.data)) : [...expanded.value, props.getKey(node.data)])
  event('toggle', node, { isExpanded: !open })
}

// ours' keys PrimeVue's Tree has not: Right into an open node, Home and End, Up and Down round the ends with loop, and
// type-ahead; the focus moves as PrimeVue moves it (one tab stop)
let typed = ''
let typedAt = 0
function keys(e: KeyboardEvent) {
  const li = e.target as HTMLElement
  if (li.getAttribute('role') !== 'treeitem' || e.defaultPrevented) return
  const rows = [...(e.currentTarget as HTMLElement).querySelectorAll<HTMLElement>('[role=treeitem]')]
  const at = rows.indexOf(li)
  let to: HTMLElement | undefined
  if (e.key === 'ArrowRight' && li.getAttribute('aria-expanded') === 'true') to = li.querySelector<HTMLElement>('[role=treeitem]') ?? undefined
  else if (e.key === 'Home' || e.key === 'PageUp') to = rows[0]
  else if (e.key === 'End' || e.key === 'PageDown') to = rows.at(-1)
  else if (props.loop && e.key === 'ArrowDown' && at === rows.length - 1) to = rows[0]
  else if (props.loop && e.key === 'ArrowUp' && at === 0) to = rows.at(-1)
  else if (e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey) {
    const now = Date.now()
    typed = now - typedAt > 1000 ? e.key : typed + e.key
    typedAt = now
    to = [...rows.slice(at + 1), ...rows.slice(0, at + 1)].find((r) => r.querySelector('[data-slot=tree-item]')?.textContent?.trim().toLowerCase().startsWith(typed.toLowerCase()))
  }
  if (!to) return
  e.preventDefault()
  li.tabIndex = -1
  to.tabIndex = 0
  to.focus()
}
// the part's content where PrimeVue draws the node's label
const Render = (p: { part?: Part; state: Record<string, unknown> }) => p.part?.slots.default?.(p.state)
type At = { context: { node: Node; selected: boolean; checked: boolean; expanded: boolean } }
</script>

<template>
  <Tree
    unstyled
    :value="nodes"
    :expanded-keys="expandedKeys"
    :selection-keys="selectionKeys"
    :selection-mode="mode"
    :pt="{
      root: { class: 'contents' },
      wrapper: { class: 'contents' },
      rootChildren: { 'data-slot': 'tree', dir, 'aria-multiselectable': multiple ? true : undefined, class: cn(classes['tree/Tree'][0], props.class), onKeydown: keys },
      node: { class: 'flex flex-col gap-0.5 outline-none' },
      nodeContent: ({ context }: At) => {
        const p = part(context.node.key)
        const on = mode === 'checkbox' ? context.checked : context.selected
        return {
          'data-slot': 'tree-item',
          'data-selected': on ? '' : undefined,
          'data-expanded': context.expanded ? '' : undefined,
          'data-disabled': context.node.selectable ? undefined : '',
          class: cn(C[0], '[:focus-visible>&]:ring-3 [:focus-visible>&]:ring-ais-ring/15', p?.props.checkbox && C[1], p?.props.class),
          onClick: (e: MouseEvent) => rowClick(context.node, e),
        }
      },
      nodeToggleButton: { class: 'contents pointer-events-none' },
      pcNodeCheckbox: { root: { class: 'hidden' } },
      nodeIcon: { class: 'hidden' },
      nodeLabel: { class: 'contents' },
      nodeChildren: { class: 'flex flex-col gap-0.5' },
    }"
    @update:selection-keys="select"
    @update:expanded-keys="setExpandedKeys"
    @node-select="(n: Reported) => event('select', n, { isSelected: true })"
    @node-unselect="(n: Reported) => event('select', n, { isSelected: false })"
    @node-expand="(n: Reported) => event('toggle', n, { isExpanded: true })"
    @node-collapse="(n: Reported) => event('toggle', n, { isExpanded: false })"
  >
    <!-- an element, so PrimeVue's hidden checkbox (checkbox selection) does not fall back to its own icon -->
    <template #checkboxicon><span /></template>
    <template #nodetoggleicon="{ node, expanded: open }">
      <i v-if="node.children" :class="['li li-chevron-right', C[2], open && 'rotate-90']" aria-hidden="true" />
      <span v-else :class="C[3]" />
    </template>
    <template #default="{ node, expanded: open, selected }">
      <AisCheckbox v-if="part(node.key)?.props.checkbox" :model-value="selectionKeys[node.key]?.partialChecked ? 'indeterminate' : !!selected" tabindex="-1" />
      <Render
        :part="part(node.key)"
        :state="{ isExpanded: open, isSelected: !!selected, isIndeterminate: selectionKeys[node.key]?.partialChecked || undefined, isDisabled: !node.selectable, handleSelect: () => select({ ...selectionKeys, [node.key]: mode === 'checkbox' ? { checked: !selected } : !selected }), handleToggle: () => setExpandedKeys({ ...expandedKeys, [node.key]: !open }) }"
      />
    </template>
  </Tree>
  <slot :flatten-items="flattenItems" :model-value="model" :expanded="expanded" />
</template>
