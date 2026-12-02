<script setup lang="ts">
// A menu item: on hover or with the arrow keys it takes the focus (the accent surface); a click, Enter or Space
// selects it and closes the menu unless `select` is prevented. `variant="destructive"` paints it red.
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { Primitive, type PrimitiveProps } from '../primitive'
import { partClasses, useMenu } from './context'

const props = withDefaults(defineProps<PrimitiveProps & { disabled?: boolean; inset?: boolean; variant?: 'default' | 'destructive'; textValue?: string; class?: HTMLAttributes['class'] }>(), {
  as: 'div',
  disabled: false,
  inset: false,
  variant: 'default',
  textValue: undefined,
  class: undefined,
})
const emit = defineEmits<{ select: [e: Event] }>()
const menu = useMenu()
function select(e: Event) {
  if (props.disabled) return
  const ev = new CustomEvent('menu.itemSelect', { cancelable: true, detail: { originalEvent: e } })
  emit('select', ev)
  if (!ev.defaultPrevented) {
    menu.setOpen(false)
    if (menu.kind === 'dropdown-menu') (menu.trigger.value as HTMLElement | undefined)?.focus()
  }
}
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    role="menuitem"
    tabindex="-1"
    :data-slot="`${menu.kind}-item`"
    :data-inset="inset ? '' : undefined"
    :data-variant="variant"
    :data-disabled="disabled ? '' : undefined"
    :aria-disabled="disabled || undefined"
    :class="cn(partClasses(menu.kind, 'Item')[0], props.class)"
    @pointermove="!disabled && ($event.currentTarget as HTMLElement).focus({ preventScroll: true })"
    @click="select"
    @keydown.enter.prevent="select"
    @keydown.space.prevent="select"
  >
    <slot />
  </Primitive>
</template>
