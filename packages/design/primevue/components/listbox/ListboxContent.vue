<script setup lang="ts">
import type { Component } from 'vue'
// reka-ui's ListboxContent: the role listbox that takes the keys.
import { ref, watch } from 'vue'
import { useListbox } from './context'

const props = withDefaults(defineProps<{ as?: string | Component; elRef?: (el: HTMLElement) => void }>(), { as: 'div', elRef: undefined })
const ctx = useListbox()
const clicked = ref(false)
const el = ref<HTMLElement>()
watch(el, (v) => v && props.elRef?.(v))
const press = () => {
  clicked.value = true
  setTimeout(() => (clicked.value = false), 10)
}
function onKey(e: KeyboardEvent) {
  const arrows = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'PageUp', 'PageDown']
  if (arrows.includes(e.key)) {
    const v = ctx.orientation.value === 'vertical'
    if ((v && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) || (!v && (e.key === 'ArrowUp' || e.key === 'ArrowDown'))) return
    e.preventDefault()
    if (ctx.focusable.value) ctx.onKeyNav(e)
  } else if (e.key === 'Enter') ctx.onKeyEnter(e)
  else ctx.onTypeAhead(e)
}
</script>

<template>
  <component
    :is="as"
    ref="el"
    role="listbox"
    :tabindex="ctx.focusable.value ? (ctx.highlighted.value ? '-1' : '0') : '-1'"
    :aria-orientation="ctx.orientation.value"
    :aria-multiselectable="ctx.multiple.value"
    :data-orientation="ctx.orientation.value"
    @mousedown.left="press"
    @focus="(e: FocusEvent) => !clicked && ctx.onEnter(e)"
    @keydown="onKey"
  >
    <slot />
  </component>
</template>
