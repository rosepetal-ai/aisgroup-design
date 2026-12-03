<script setup lang="ts">
// Opens the menu, on a pointer press or from the keyboard: a button, or with as-child the one element in its slot.
import { unrefElement } from '@vueuse/core'
import { onMounted, ref } from 'vue'
import { useMenu } from '../menus'
import { Primitive, type PrimitiveProps } from '../primitive'

const props = withDefaults(defineProps<PrimitiveProps & { disabled?: boolean }>(), { as: 'button', disabled: false })
const menu = useMenu()
const el = ref()
onMounted(() => (menu.trigger.value = unrefElement(el) as HTMLElement))
function onPointerdown(e: PointerEvent) {
  if (props.disabled || e.button !== 0 || e.ctrlKey) return
  menu.setOpen(!menu.open.value)
  if (!menu.open.value) e.preventDefault()
}
function onKeydown(e: KeyboardEvent) {
  if (props.disabled || !['Enter', ' ', 'ArrowDown'].includes(e.key)) return
  e.preventDefault()
  menu.setOpen(e.key === 'ArrowDown' ? true : !menu.open.value)
}
</script>

<template>
  <Primitive
    ref="el"
    :as="as"
    :as-child="asChild"
    :type="as === 'button' && !asChild ? 'button' : undefined"
    data-slot="dropdown-menu-trigger"
    aria-haspopup="menu"
    :aria-expanded="menu.open.value"
    :data-state="menu.open.value ? 'open' : 'closed'"
    :data-disabled="disabled ? '' : undefined"
    :disabled="disabled || undefined"
    @pointerdown="onPointerdown"
    @keydown="onKeydown"
  >
    <slot />
  </Primitive>
</template>
