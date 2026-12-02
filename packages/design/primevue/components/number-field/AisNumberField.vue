<script setup lang="ts">
// The package's NumberField: a number in a range with minus and plus buttons; the arrow keys, Page Up and Down,
// Home and End and the wheel step it too. The format comes from `locale` and `formatOptions` (a percentage, a price),
// as ours.
import { computed, ref, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { provideNumberFieldContext, useNumberField, type NumberFieldProps } from './context'

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<NumberFieldProps & { class?: HTMLAttributes['class'] }>(), {
  modelValue: undefined,
  defaultValue: undefined,
  step: 1,
  stepSnapping: true,
  focusOnChange: true,
  class: undefined,
})
const emit = defineEmits<{ 'update:modelValue': [value: number] }>()
const inner = ref(props.defaultValue)
const value = computed({
  get: () => (props.modelValue === undefined ? inner.value : props.modelValue),
  set: (v) => {
    inner.value = v ?? undefined
    emit('update:modelValue', v as number)
  },
})
const field = useNumberField(props, value)
provideNumberFieldContext({ ...field, props })
const C = classes['number-field/NumberField']
</script>

<template>
  <div v-bind="$attrs" role="group" :data-disabled="disabled ? '' : undefined" :data-readonly="readonly ? '' : undefined" :class="cn(C[0], props.class)">
    <slot :model-value="value" :text-value="field.text.value" :readonly="readonly" />
    <input v-if="name" type="hidden" :name="name" :value="value ?? ''" :disabled="disabled" :required="required" />
  </div>
</template>
