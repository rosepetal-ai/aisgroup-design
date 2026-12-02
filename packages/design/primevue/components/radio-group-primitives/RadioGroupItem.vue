<script setup lang="ts">
// reka-ui's RadioGroupItem for the kit: a button with role radio, checked by a click or by the arrows reaching it.
import type { Component } from 'vue'
import { computed, onBeforeUnmount, ref } from 'vue'
import { Primitive } from '../primitive'
import { useRovingItem } from '../roving'
import { provideRadioItem, same, useRadioGroup } from './context'

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{ value?: unknown; id?: string; disabled?: boolean; required?: boolean; name?: string; as?: string | Component; asChild?: boolean }>(), { value: undefined, id: undefined, name: undefined, as: 'button' })
const emit = defineEmits<{ select: [e: CustomEvent] }>()
const group = useRadioGroup()
const disabled = computed(() => group.disabled.value || props.disabled)
const checked = computed(() => same(group.modelValue.value, props.value))
provideRadioItem({ checked, disabled })
const roving = useRovingItem({ focusable: () => !disabled.value, active: () => checked.value })
const el = ref<HTMLElement>()
const setEl = (v: unknown) => (el.value = ((v as { $el?: HTMLElement })?.$el ?? v) as HTMLElement | undefined)

// the arrows check the radio they reach, as a click would
let arrow = false
const down = (e: KeyboardEvent) => ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key) && (arrow = true)
const up = () => (arrow = false)
document.addEventListener('keydown', down)
document.addEventListener('keyup', up)
onBeforeUnmount(() => {
  document.removeEventListener('keydown', down)
  document.removeEventListener('keyup', up)
})
function onFocus() {
  roving.on.focus()
  setTimeout(() => arrow && el.value?.click(), 0)
}
function onClick(e: MouseEvent) {
  e.stopPropagation()
  if (disabled.value) return
  const select = new CustomEvent('radio.select', { bubbles: false, cancelable: true, detail: { originalEvent: e, value: props.value } })
  emit('select', select)
  if (!select.defaultPrevented) group.change(props.value)
}
const ariaLabel = computed(() => (props.id && el.value ? (document.querySelector(`[for="${props.id}"]`) as HTMLElement | null)?.innerText : undefined))
const onKeydown = (e: KeyboardEvent) => (e.key === 'Enter' ? e.preventDefault() : roving.on.keydown(e))
</script>

<template>
  <Primitive
    :id="id"
    :ref="setEl"
    v-bind="{ ...roving.attrs.value, ...$attrs }"
    role="radio"
    :type="as === 'button' ? 'button' : undefined"
    :as="as"
    :aria-checked="checked"
    :aria-label="ariaLabel"
    :as-child="asChild"
    :disabled="disabled ? '' : undefined"
    :data-state="checked ? 'checked' : 'unchecked'"
    :data-disabled="disabled ? '' : undefined"
    :value="value"
    :required="required || group.required.value"
    :name="name"
    @mousedown="roving.on.mousedown"
    @focus="onFocus"
    @keydown="onKeydown"
    @click="onClick"
  >
    <slot :checked="checked" :required="required" :disabled="disabled" />
  </Primitive>
</template>
