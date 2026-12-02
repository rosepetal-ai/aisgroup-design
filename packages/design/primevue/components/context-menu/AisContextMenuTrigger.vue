<script setup lang="ts">
// The area a right-click (or the context menu key) opens the menu on, where the pointer is.
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { useMenu } from '../menu/context'
import { Primitive, type PrimitiveProps } from '../primitive'

const props = withDefaults(defineProps<PrimitiveProps & { disabled?: boolean; class?: HTMLAttributes['class'] }>(), { as: 'span', disabled: false, class: undefined })
const menu = useMenu()
function onContextmenu(e: MouseEvent) {
  if (props.disabled) return
  e.preventDefault()
  const at = new DOMRect(e.clientX, e.clientY, 0, 0)
  menu.trigger.value = { getBoundingClientRect: () => at }
  menu.viaKeyboard.value = e.button !== 2 && e.detail === 0
  menu.setOpen(false)
  requestAnimationFrame(() => menu.setOpen(true))
}
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    data-slot="context-menu-trigger"
    :data-state="menu.open.value ? 'open' : 'closed'"
    :data-disabled="disabled ? '' : undefined"
    :class="cn(classes['context-menu/ContextMenuTrigger'][0], props.class)"
    @contextmenu="onContextmenu"
  >
    <slot />
  </Primitive>
</template>
