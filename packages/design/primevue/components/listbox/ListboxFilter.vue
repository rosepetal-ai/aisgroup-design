<script setup lang="ts">
import type { Component } from 'vue'
// reka-ui's ListboxFilter: a text box over the list that keeps the focus; the arrows and Enter act on the list and
// typing highlights the first option left.
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { Primitive } from '../primitive'
import { useListbox } from './context'

const props = withDefaults(defineProps<{ modelValue?: string; autoFocus?: boolean; disabled?: boolean; as?: string | Component; asChild?: boolean }>(), { modelValue: undefined, as: 'input' })
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
const ctx = useListbox()
const inner = ref('')
const value = computed({
  get: () => props.modelValue ?? inner.value,
  set: (v) => {
    inner.value = v
    emit('update:modelValue', v)
  },
})
const el = ref<{ $el: HTMLInputElement }>()
const off = computed(() => props.disabled || ctx.disabled.value)
onMounted(() => {
  ctx.focusable.value = false
  setTimeout(() => props.autoFocus && el.value?.$el.focus(), 1)
})
onBeforeUnmount(() => (ctx.focusable.value = true))
function onKey(e: KeyboardEvent) {
  if (ctx.composing.value) return
  if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) {
    e.preventDefault()
    ctx.onKeyNav(e)
  } else if (e.key === 'Enter') ctx.onKeyEnter(e)
}
function onInput(e: Event) {
  if (ctx.composing.value) return
  value.value = (e.target as HTMLInputElement).value
  ctx.highlightFirst()
}
</script>

<template>
  <Primitive
    ref="el"
    :as="as"
    :as-child="asChild"
    :value="value"
    type="text"
    :disabled="off ? '' : undefined"
    :data-disabled="off ? '' : undefined"
    :aria-disabled="off || undefined"
    :aria-activedescendant="ctx.highlighted.value?.id"
    @keydown="onKey"
    @input="onInput"
    @compositionstart="ctx.composing.value = true"
    @compositionend="(e: CompositionEvent) => { value = (e.target as HTMLInputElement).value; ctx.composing.value = false; ctx.highlightFirst() }"
  >
    <slot :model-value="value" />
  </Primitive>
</template>
