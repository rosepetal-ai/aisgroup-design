<script setup lang="ts">
// A menu's panel in PrimeVue's Portal on the body: under its trigger (a dropdown) or at the pointer (a context menu),
// at least 128 px wide on the popover surface with a fine ring. Arrow keys, Home and End move through the items;
// a click outside, Escape or Tab closes it.
import Portal from 'primevue/portal'
import { nextTick, ref, watch, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { useFloating, useOutside, type Align, type Side } from '../floating'
import { items, moveFocus, partClasses, useMenu } from './context'

defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{ side?: Side; align?: Align; sideOffset?: number; alignOffset?: number; avoidCollisions?: boolean; collisionPadding?: number; loop?: boolean; class?: HTMLAttributes['class'] }>(),
  { side: undefined, align: undefined, sideOffset: undefined, alignOffset: 0, avoidCollisions: true, collisionPadding: 0, loop: false, class: undefined },
)
const emit = defineEmits<{ escapeKeyDown: [e: KeyboardEvent]; pointerDownOutside: [e: Event]; interactOutside: [e: Event]; closeAutoFocus: [e: Event] }>()
const menu = useMenu()
const el = ref<HTMLElement>()
const dropdown = menu.kind === 'dropdown-menu'
useFloating(menu.open, () => menu.trigger.value, el, menu.kind, () => ({
  ...props,
  side: props.side ?? (dropdown ? 'bottom' : 'right'),
  align: props.align ?? 'start',
  sideOffset: props.sideOffset ?? (dropdown ? 4 : 0),
}))
const close = (refocus = true) => {
  menu.setOpen(false)
  if (refocus && dropdown) (menu.trigger.value as HTMLElement | undefined)?.focus()
}
useOutside(
  menu.open,
  () => [el.value, dropdown ? (menu.trigger.value as Element) : null, ...document.querySelectorAll('[data-ais-menu-sub]')],
  (e) => {
    emit('pointerDownOutside', e)
    emit('interactOutside', e)
    if (!e.defaultPrevented) close(false)
  },
  (e) => {
    emit('escapeKeyDown', e)
    if (!e.defaultPrevented) close()
  },
)
watch(menu.open, async (open) => {
  await nextTick()
  if (open) (menu.viaKeyboard.value ? items(el.value)[0] : el.value)?.focus({ preventScroll: true })
})
function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Tab') return close(false)
  if (el.value) moveFocus(el.value, e)
}
</script>

<template>
  <Portal append-to="body">
    <div
      v-if="menu.open.value"
      :id="menu.contentId"
      ref="el"
      v-bind="$attrs"
      role="menu"
      tabindex="-1"
      style="outline: none"
      aria-orientation="vertical"
      :data-slot="`${menu.kind}-content`"
      data-state="open"
      :class="cn(partClasses(menu.kind, 'Content')[0], props.class)"
      @keydown="onKeydown"
      @pointerleave="el?.focus({ preventScroll: true })"
    >
      <slot />
    </div>
  </Portal>
</template>
