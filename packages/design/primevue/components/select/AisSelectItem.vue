<script setup lang="ts">
// One option: the focus (hover or arrow keys) gives it the accent surface; the chosen one has a check on the right.
import { computed, onBeforeUnmount, ref, useSlots, type HTMLAttributes, type VNode } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { useSelect } from './context'

const props = withDefaults(defineProps<{ value: unknown; disabled?: boolean; textValue?: string; class?: HTMLAttributes['class'] }>(), { disabled: false, textValue: undefined, class: undefined })
const ctx = useSelect()
const slots = useSlots()
const text = (nodes: VNode[] | undefined): string => (nodes ?? []).map((n) => (typeof n.children === 'string' ? n.children : Array.isArray(n.children) ? text(n.children as VNode[]) : '')).join('')
ctx.texts.set(props.value, props.textValue ?? text(slots.default?.()).trim())
ctx.version.value++
onBeforeUnmount(() => ctx.version.value++)
const selected = computed(() => (Array.isArray(ctx.value.value) ? (ctx.value.value as unknown[]).includes(props.value) : ctx.value.value === props.value))
const C = classes['select/SelectItem']
// reka-ui marks the focused option as highlighted
const focused = ref(false)
function choose() {
  if (props.disabled) return
  ctx.update(props.value)
  if (!ctx.multiple) {
    ctx.setOpen(false)
    ctx.trigger.value?.focus()
  }
}
</script>

<template>
  <div
    role="option"
    tabindex="-1"
    data-slot="select-item"
    :aria-selected="selected"
    :data-state="selected ? 'checked' : 'unchecked'"
    :data-disabled="disabled ? '' : undefined"
    :data-highlighted="focused ? '' : undefined"
    :aria-disabled="disabled || undefined"
    :class="cn(C[0], props.class)"
    @pointermove="!disabled && ($event.currentTarget as HTMLElement).focus({ preventScroll: true })"
    @focus="focused = true"
    @blur="focused = false"
    @click="choose"
    @keydown.enter.prevent="choose"
    @keydown.space.prevent="choose"
  >
    <span :class="C[1]"><slot name="indicator-icon"><i v-if="selected" :class="['li li-check', C[2]]" aria-hidden="true" /></slot></span>
    <span data-slot="select-item-text"><slot /></span>
  </div>
</template>
