<script setup lang="ts">
// reka-ui's CheckboxRoot for the kit: a button with role checkbox, on, off or indeterminate (the v-model
// 'indeterminate'); a click from indeterminate checks it.
import type { Component } from 'vue'
import { computed, provide, ref, useAttrs, watch } from 'vue'
import { Primitive } from '../primitive'

defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{ modelValue?: unknown; defaultValue?: unknown; disabled?: boolean; value?: unknown; id?: string; name?: string; required?: boolean; trueValue?: unknown; falseValue?: unknown; as?: string | Component; asChild?: boolean }>(),
  { modelValue: undefined, defaultValue: undefined, value: () => 'on', id: undefined, name: undefined, trueValue: () => true, falseValue: () => false, as: 'button' },
)
const emit = defineEmits<{ 'update:modelValue': [value: unknown] }>()
const model = ref(props.modelValue ?? props.defaultValue ?? props.falseValue)
watch(() => props.modelValue, (v) => v !== undefined && (model.value = v))
const checked = computed(() => JSON.stringify(model.value) === JSON.stringify(props.trueValue))
const state = computed<boolean | 'indeterminate'>(() => (model.value === 'indeterminate' ? 'indeterminate' : checked.value))
const dataState = computed(() => (state.value === 'indeterminate' ? 'indeterminate' : state.value ? 'checked' : 'unchecked'))
provide('aisCheckbox', { state: dataState, disabled: computed(() => props.disabled) })
function onClick() {
  if (props.disabled) return
  model.value = model.value === 'indeterminate' || !checked.value ? props.trueValue : props.falseValue
  emit('update:modelValue', model.value)
}
const attrs = useAttrs()
const el = ref<HTMLElement>()
const setEl = (v: unknown) => (el.value = ((v as { $el?: HTMLElement })?.$el ?? v) as HTMLElement | undefined)
const ariaLabel = computed(() => (attrs['aria-label'] ? (attrs['aria-label'] as string) : props.id && el.value ? (document.querySelector(`[for="${props.id}"]`) as HTMLElement | null)?.innerText : undefined))
</script>

<template>
  <Primitive
    :id="id"
    :ref="setEl"
    role="checkbox"
    :as-child="asChild"
    :as="as"
    :type="as === 'button' ? 'button' : undefined"
    :aria-checked="state === 'indeterminate' ? 'mixed' : state"
    :aria-required="required"
    v-bind="$attrs"
    :aria-label="ariaLabel"
    :data-state="dataState"
    :aria-disabled="disabled ? 'true' : undefined"
    :data-disabled="disabled ? '' : undefined"
    :disabled="disabled"
    @keydown.enter.prevent
    @click="onClick"
  >
    <slot :model-value="model" :state="state" />
  </Primitive>
  <input v-if="name" type="checkbox" aria-hidden="true" tabindex="-1" :checked="!!state" :name="name" :value="value" :disabled="disabled" :required="required" style="position: absolute; pointer-events: none; opacity: 0; margin: 0px; transform: translateX(-100%)">
</template>
