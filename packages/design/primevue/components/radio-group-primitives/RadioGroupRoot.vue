<script setup lang="ts">
// reka-ui's RadioGroupRoot for the kit: one value out of its items, a single tab stop with the arrows between them.
import type { Component } from 'vue'
import { ref, toRef, watch } from 'vue'
import { Primitive } from '../primitive'
import { useRovingGroup } from '../roving'
import { provideRadioGroup } from './context'

const props = withDefaults(
  defineProps<{ modelValue?: unknown; defaultValue?: unknown; disabled?: boolean; required?: boolean; name?: string; orientation?: 'horizontal' | 'vertical'; dir?: 'ltr' | 'rtl'; loop?: boolean; as?: string | Component; asChild?: boolean }>(),
  { modelValue: undefined, defaultValue: undefined, name: undefined, orientation: undefined, dir: undefined, loop: true, as: 'div' },
)
const emit = defineEmits<{ 'update:modelValue': [value: unknown] }>()
const value = ref(props.modelValue ?? props.defaultValue)
watch(() => props.modelValue, (v) => v !== undefined && (value.value = v))
provideRadioGroup({
  modelValue: value,
  change: (v) => {
    value.value = v
    emit('update:modelValue', v)
  },
  disabled: toRef(props, 'disabled'),
  required: toRef(props, 'required'),
  name: props.name,
})
const dir = ref<'ltr' | 'rtl'>(props.dir ?? 'ltr')
const { attrs, on, setRoot } = useRovingGroup({ orientation: toRef(props, 'orientation'), dir, loop: toRef(props, 'loop') })
</script>

<template>
  <Primitive
    :ref="setRoot"
    v-bind="attrs"
    role="radiogroup"
    :data-disabled="disabled ? '' : undefined"
    :as-child="asChild"
    :as="as"
    :aria-orientation="orientation"
    :aria-required="required"
    v-on="on"
  >
    <slot :model-value="value" />
    <input v-if="name" type="text" aria-hidden="true" tabindex="-1" :name="name" :value="value" :required="required" :disabled="disabled" style="position: absolute; pointer-events: none; opacity: 0; margin: 0px; transform: translateX(-100%)">
  </Primitive>
</template>
