<script setup lang="ts">
// reka-ui's TabsTrigger for the kit: a tab; a left click, Enter or Space open it, and so does the focus with
// automatic activation.
import type { Component } from 'vue'
import { computed } from 'vue'
import { Primitive } from '../primitive'
import { useRovingItem } from '../roving'
import { contentId, triggerId, useTabs } from './context'

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{ value?: string | number; disabled?: boolean; as?: string | Component; asChild?: boolean }>(), { as: 'button' })
const tabs = useTabs()
const selected = computed(() => props.value === tabs.modelValue.value)
const roving = useRovingItem({ focusable: () => !props.disabled, active: () => selected.value })
function onMousedown(e: MouseEvent) {
  if (e.button !== 0) return
  roving.on.mousedown(e)
  if (e.defaultPrevented) return
  if (!props.disabled && !e.ctrlKey) tabs.change(props.value)
  else e.preventDefault()
}
function onKeydown(e: KeyboardEvent) {
  roving.on.keydown(e)
  if ((e.key === 'Enter' || e.key === ' ') && !e.defaultPrevented) tabs.change(props.value)
}
function onFocus() {
  roving.on.focus()
  if (!selected.value && !props.disabled && tabs.activationMode !== 'manual') tabs.change(props.value)
}
</script>

<template>
  <Primitive
    v-bind="{ ...roving.attrs.value, ...$attrs }"
    :id="triggerId(tabs.baseId, value)"
    role="tab"
    :type="as === 'button' ? 'button' : undefined"
    :as="as"
    :as-child="asChild"
    :aria-selected="selected ? 'true' : 'false'"
    :aria-controls="tabs.contentIds.value.has(value) ? contentId(tabs.baseId, value) : undefined"
    :data-state="selected ? 'active' : 'inactive'"
    :disabled="disabled"
    :data-disabled="disabled ? '' : undefined"
    :data-orientation="tabs.orientation.value"
    @mousedown="onMousedown"
    @keydown="onKeydown"
    @focus="onFocus"
  >
    <slot />
  </Primitive>
</template>
