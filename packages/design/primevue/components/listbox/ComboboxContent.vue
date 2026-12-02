<script setup lang="ts">
// reka-ui's ComboboxContent (position "popper"): the list's panel against the anchor, while open; a press outside
// the combobox or Escape closes it.
import { computed, ref } from 'vue'
import { useFloating, useOutside, type Align, type Side } from '../floating'
import { useCombobox } from './combobox'
import ListboxContent from './ListboxContent.vue'

defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{ position?: 'inline' | 'popper'; side?: Side; align?: Align; sideOffset?: number; alignOffset?: number; avoidCollisions?: boolean; collisionPadding?: number | Partial<Record<Side, number>>; hideWhenEmpty?: boolean; forceMount?: boolean }>(),
  { position: 'inline', side: 'bottom', align: 'start', sideOffset: 0, alignOffset: 0, avoidCollisions: true, collisionPadding: 0 },
)
const emit = defineEmits<{ escapeKeyDown: [e: KeyboardEvent]; pointerDownOutside: [e: Event]; interactOutside: [e: Event]; focusOutside: [e: Event] }>()
const ctx = useCombobox()
const el = ref<HTMLElement>()
const popper = computed(() => props.position === 'popper')
useFloating(ctx.open, () => (popper.value ? (ctx.anchor.value ?? ctx.root.value) : null), el, 'combobox', () => props)
useOutside(
  ctx.open,
  () => [el.value, ctx.root.value],
  (e) => {
    emit('pointerDownOutside', e)
    emit('interactOutside', e)
    if (!e.defaultPrevented) ctx.setOpen(false)
  },
  (e) => {
    emit('escapeKeyDown', e)
    if (!e.defaultPrevented) ctx.setOpen(false)
  },
)
const empty = computed(() => (ctx.ignoreFilter.value ? ctx.items.value.size === 0 : ctx.filtered.value.count === 0))
const style = computed(() => ({
  display: props.hideWhenEmpty && empty.value ? 'none' : 'flex',
  flexDirection: 'column' as const,
  outline: 'none',
  ...(popper.value ? { boxSizing: 'border-box' as const } : {}),
}))
</script>

<template>
  <ListboxContent
    v-if="ctx.open.value || forceMount"
    :id="ctx.contentId"
    v-bind="$attrs"
    :data-state="ctx.open.value ? 'open' : 'closed'"
    :data-empty="empty ? '' : undefined"
    :style="style"
    :el-ref="(e: HTMLElement) => (el = e)"
  >
    <slot />
  </ListboxContent>
</template>
