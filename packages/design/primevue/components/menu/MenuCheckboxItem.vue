<script setup lang="ts">
// A menu item that is on or off, with a check on the right when on. v-model is a boolean (or 'indeterminate').
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { partClasses, useMenu } from './context'

const props = withDefaults(defineProps<{ modelValue?: boolean | 'indeterminate'; disabled?: boolean; textValue?: string; class?: HTMLAttributes['class'] }>(), {
  modelValue: false,
  disabled: false,
  textValue: undefined,
  class: undefined,
})
const emit = defineEmits<{ 'update:modelValue': [value: boolean]; select: [e: Event] }>()
const menu = useMenu()
const C = partClasses(menu.kind, 'CheckboxItem')
function select(e: Event) {
  if (props.disabled) return
  emit('update:modelValue', props.modelValue === 'indeterminate' ? true : !props.modelValue)
  const ev = new CustomEvent('menu.itemSelect', { cancelable: true, detail: { originalEvent: e } })
  emit('select', ev)
  if (!ev.defaultPrevented) menu.setOpen(false)
}
</script>

<template>
  <div
    role="menuitemcheckbox"
    tabindex="-1"
    :aria-checked="modelValue === 'indeterminate' ? 'mixed' : modelValue"
    :data-state="modelValue === 'indeterminate' ? 'indeterminate' : modelValue ? 'checked' : 'unchecked'"
    :data-slot="`${menu.kind}-checkbox-item`"
    :data-disabled="disabled ? '' : undefined"
    :class="cn(C[0], props.class)"
    @pointermove="!disabled && ($event.currentTarget as HTMLElement).focus({ preventScroll: true })"
    @click="select"
    @keydown.enter.prevent="select"
    @keydown.space.prevent="select"
  >
    <span :class="C[1]" :data-slot="`${menu.kind}-checkbox-item-indicator`">
      <i v-if="modelValue" :class="['li', modelValue === 'indeterminate' ? 'li-minus' : 'li-check']" aria-hidden="true" />
    </span>
    <slot />
  </div>
</template>
