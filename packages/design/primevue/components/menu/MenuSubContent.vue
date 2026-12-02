<script setup lang="ts">
// A sub-menu's panel, beside its trigger. The left arrow or Escape takes the focus back to the trigger.
import Portal from 'primevue/portal'
import { ref, watch, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { useFloating } from '../floating'
import { moveFocus, partClasses, useMenu, useMenuSub } from './context'

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{ sideOffset?: number; alignOffset?: number; class?: HTMLAttributes['class'] }>(), { sideOffset: 0, alignOffset: -4, class: undefined })
const menu = useMenu()
const sub = useMenuSub()
const el = ref<HTMLElement>()
useFloating(sub.open, () => sub.trigger.value, el, menu.kind, () => ({ side: 'right', align: 'start', sideOffset: props.sideOffset, alignOffset: props.alignOffset }))
// it closes with its menu, and when the pointer moves to another item of the parent
watch(menu.open, (v) => !v && sub.setOpen(false))
const onParentMove = (e: PointerEvent) => {
  const item = (e.target as Element).closest?.('[role^="menuitem"]')
  if (item && item !== sub.trigger.value && !el.value?.contains(item) && item.closest('[role="menu"]') === sub.trigger.value?.closest('[role="menu"]')) sub.setOpen(false)
}
watch(sub.open, (v) => (v ? document.addEventListener('pointermove', onParentMove) : document.removeEventListener('pointermove', onParentMove)))
function onKeydown(e: KeyboardEvent) {
  if (e.key === 'ArrowLeft' || e.key === 'Escape') {
    e.preventDefault()
    e.stopPropagation()
    sub.setOpen(false)
    sub.trigger.value?.focus()
  } else if (el.value) moveFocus(el.value, e)
}
</script>

<template>
  <Portal append-to="body">
    <div
      v-if="sub.open.value"
      ref="el"
      v-bind="$attrs"
      role="menu"
      tabindex="-1"
      style="outline: none"
      :data-ais-menu-sub="menu.contentId"
      :data-slot="`${menu.kind}-sub-content`"
      data-state="open"
      :class="cn(partClasses(menu.kind, 'SubContent')[0], props.class)"
      @keydown="onKeydown"
    >
      <slot />
    </div>
  </Portal>
</template>
