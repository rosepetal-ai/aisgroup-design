<script setup lang="ts">
// The package's NumberField: the group around a number in a range. Its content is PrimeVue's InputNumber
// (AisNumberFieldContent), which takes this field's value, range, step and format (`locale`, `formatOptions`).
import { computed, provide, ref, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { numberFieldKey, type NumberFieldProps } from './context'

const props = withDefaults(defineProps<NumberFieldProps & { class?: HTMLAttributes['class'] }>(), { modelValue: undefined, defaultValue: undefined, step: 1, class: undefined })
const emit = defineEmits<{ 'update:modelValue': [value: number] }>()
const inner = ref(props.defaultValue)
const value = computed({
  get: () => (props.modelValue === undefined ? inner.value : props.modelValue),
  set: (v) => {
    inner.value = v ?? undefined
    emit('update:modelValue', v as number)
  },
})
provide(numberFieldKey, { props, value })
</script>

<template>
  <div role="group" :data-disabled="disabled ? '' : undefined" :data-readonly="readonly ? '' : undefined" :class="cn(classes['number-field/NumberField'][0], props.class)">
    <slot :model-value="value" :readonly="readonly" />
  </div>
</template>
