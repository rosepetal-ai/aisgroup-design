<script setup lang="ts">
// One row of a tree, as a list row: indented by its level, a chevron when it has children, the selected row in muted
// and medium weight. `checkbox` shows its selection as a checkbox (with the tree's multiple, propagate-select and
// bubble-select). A click selects and opens; Right opens or goes to the first child, Left closes or goes to the parent.
import { computed, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { AisCheckbox as Checkbox } from '../checkbox'
import { flatten, useTree } from './context'

defineOptions({ inheritAttrs: false })
const props = defineProps<{ value: any; level: number; disabled?: boolean; hasChildren?: boolean; checkbox?: boolean; class?: HTMLAttributes['class'] }>()
const emit = defineEmits<{ select: [e: CustomEvent]; toggle: [e: CustomEvent] }>()
const tree = useTree()
const key = computed(() => tree.getKey(props.value))
const children = computed(() => tree.getChildren(props.value))
const isExpanded = computed(() => tree.expanded.value.includes(key.value))
const isSelected = computed(() => tree.selected.value.includes(key.value))
const isDisabled = computed(() => tree.disabled.value || !!props.disabled)
const isIndeterminate = computed(() => {
  const model = tree.model.value
  if (!children.value || !Array.isArray(model)) return undefined
  const all = flatten(children.value, tree.getChildren)
  const has = (c: unknown) => model.some((v) => tree.getKey(v) === tree.getKey(c))
  if (tree.bubble.value) return all.some(has) && !all.every(has)
  if (tree.propagate.value && isSelected.value) return !all.every(has)
  return undefined
})
function custom(kind: 'select' | 'toggle', original: Event) {
  if (isDisabled.value) return
  const e = new CustomEvent(`tree.${kind}`, { cancelable: true, detail: { originalEvent: original, value: props.value, isExpanded: isExpanded.value, isSelected: isSelected.value } })
  if (kind === 'select') emit('select', e)
  else emit('toggle', e)
  if (e.defaultPrevented) return
  if (kind === 'select') tree.select(props.value)
  else tree.toggle(props.value)
}
function sibling(e: KeyboardEvent, open: boolean) {
  if (isDisabled.value) return
  const list = [...((e.currentTarget as HTMLElement).closest('[role=tree]')?.querySelectorAll<HTMLElement>('[role=treeitem]') ?? [])]
  const at = list.indexOf(e.currentTarget as HTMLElement)
  if (open) {
    if (!children.value) return
    if (!isExpanded.value) return custom('toggle', e)
    list.slice(at).find((el) => Number(el.dataset.indent) === props.level + 1)?.focus()
  } else {
    if (isExpanded.value) return custom('toggle', e)
    list.slice(0, at).reverse().find((el) => Number(el.dataset.indent) === props.level - 1)?.focus()
  }
}
function onKey(e: KeyboardEvent) {
  if (e.target !== e.currentTarget) return
  const ltr = tree.dir.value === 'ltr'
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault()
    custom('select', e)
  } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    e.preventDefault()
    sibling(e, (e.key === 'ArrowRight') === ltr)
  }
}
function onClick(e: MouseEvent) {
  e.stopPropagation()
  custom('select', e)
  custom('toggle', e)
}
// reka-ui's roving focus: only the row last focused is reached with Tab; before that the tree hands it on
const tabindex = computed(() => (!isDisabled.value && tree.focused.value === key.value ? 0 : -1))
const C = classes['tree/TreeItem']
const slot = computed(() => ({ isExpanded: isExpanded.value, isSelected: isSelected.value, isIndeterminate: isIndeterminate.value, isDisabled: isDisabled.value, handleSelect: () => tree.select(props.value), handleToggle: () => tree.toggle(props.value) }))
</script>

<template>
  <li
    v-bind="$attrs"
    role="treeitem"
    data-slot="tree-item"
    :tabindex="tabindex"
    :aria-selected="isSelected"
    :aria-expanded="children ? isExpanded : undefined"
    :aria-level="level"
    :aria-disabled="isDisabled ? true : undefined"
    :data-indent="level"
    :data-selected="isSelected ? '' : undefined"
    :data-expanded="isExpanded ? '' : undefined"
    :data-disabled="isDisabled ? '' : undefined"
    :style="{ paddingLeft: `calc(${level - 1} * 1.25rem + 0.5rem)` }"
    :class="cn(C[0], checkbox && C[1], props.class)"
    @keydown="onKey"
    @click="onClick"
    @focus="tree.focused.value = key"
  >
    <i v-if="hasChildren" :class="['li li-chevron-right', C[2], slot.isExpanded && 'rotate-90']" aria-hidden="true" />
    <span v-else :class="C[3]" />
    <Checkbox v-if="checkbox" :model-value="slot.isIndeterminate ? 'indeterminate' : slot.isSelected" tabindex="-1" @click.stop @update:model-value="slot.handleSelect" />
    <slot v-bind="slot" />
  </li>
</template>
