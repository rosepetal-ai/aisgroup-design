<script setup lang="ts">
// The item that opens a sub-menu, on hover, a click, Enter or the right arrow, with a chevron on the right.
import { onMounted, ref, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { items, partClasses, useMenu, useMenuSub } from './context'

const props = withDefaults(defineProps<{ disabled?: boolean; inset?: boolean; textValue?: string; class?: HTMLAttributes['class'] }>(), { disabled: false, inset: false, textValue: undefined, class: undefined })
const menu = useMenu()
const sub = useMenuSub()
const el = ref<HTMLElement>()
const C = partClasses(menu.kind, 'SubTrigger')
onMounted(() => (sub.trigger.value = el.value))
function open(focusFirst = false) {
  if (props.disabled) return
  sub.setOpen(true)
  if (focusFirst) setTimeout(() => items(document.querySelector(`[data-ais-menu-sub="${menu.contentId}"]`))[0]?.focus())
}
function onPointer() {
  el.value?.focus({ preventScroll: true })
  open()
}
</script>

<template>
  <div
    ref="el"
    role="menuitem"
    tabindex="-1"
    aria-haspopup="menu"
    :aria-expanded="sub.open.value"
    :data-state="sub.open.value ? 'open' : 'closed'"
    :data-slot="`${menu.kind}-sub-trigger`"
    :data-inset="inset ? '' : undefined"
    :data-disabled="disabled ? '' : undefined"
    :class="cn(C[0], props.class)"
    @pointermove="onPointer"
    @click="open()"
    @keydown.enter.prevent="open(true)"
    @keydown.space.prevent="open(true)"
    @keydown.right.prevent="open(true)"
  >
    <slot />
    <i :class="['li li-chevron-right', C[1]]" aria-hidden="true" />
  </div>
</template>
