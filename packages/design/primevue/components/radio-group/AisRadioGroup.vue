<script setup lang="ts">
// The package's RadioGroup on PrimeVue's RadioButtonGroup (unstyled): the value and the name its RadioButtons share, so
// the browser's own radio keys apply (the arrows move and check, Tab reaches the checked one). v-model as ours;
// `disabled` reaches every item.
import RadioButtonGroup from 'primevue/radiobuttongroup'
import { useVModel } from '@vueuse/core'
import { provide, toRef, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { radioGroupKey } from './context'

const props = defineProps<{
  modelValue?: any
  defaultValue?: any
  disabled?: boolean
  name?: string
  required?: boolean
  orientation?: 'horizontal' | 'vertical'
  dir?: 'ltr' | 'rtl'
  class?: HTMLAttributes['class']
}>()
const emits = defineEmits<{ 'update:modelValue': [value: any] }>()
const modelValue = useVModel(props, 'modelValue', emits, { passive: true, defaultValue: props.defaultValue })
provide(radioGroupKey, { model: modelValue, disabled: toRef(props, 'disabled'), required: toRef(props, 'required') })
</script>

<template>
  <RadioButtonGroup
    v-model="modelValue"
    unstyled
    :name="name"
    role="radiogroup"
    data-slot="radio-group"
    :aria-required="required || undefined"
    :aria-orientation="orientation"
    :dir="dir"
    :class="cn(classes['radio-group/RadioGroup'][0], props.class)"
  >
    <slot :model-value="modelValue" />
  </RadioButtonGroup>
</template>
