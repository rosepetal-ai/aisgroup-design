<script setup lang="ts">
// The package's RadioGroup: one value out of its AisRadioGroupItem, which are PrimeVue RadioButtons. v-model is the
// value of the chosen item.
import { computed, ref, toRef, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { provideRadioGroup } from './context'

const props = withDefaults(
  defineProps<{
    modelValue?: unknown
    defaultValue?: unknown
    disabled?: boolean
    name?: string
    required?: boolean
    orientation?: 'horizontal' | 'vertical'
    class?: HTMLAttributes['class']
  }>(),
  { modelValue: undefined, defaultValue: undefined, disabled: false, required: false, name: undefined, orientation: undefined, class: undefined },
)
const emit = defineEmits<{ 'update:modelValue': [value: unknown] }>()
const inner = ref(props.defaultValue)
const value = computed(() => (props.modelValue === undefined ? inner.value : props.modelValue))
provideRadioGroup({
  value,
  disabled: toRef(props, 'disabled'),
  name: toRef(props, 'name'),
  required: toRef(props, 'required'),
  update: (v) => {
    inner.value = v
    emit('update:modelValue', v)
  },
})
</script>

<template>
  <div
    role="radiogroup"
    data-slot="radio-group"
    :aria-orientation="orientation"
    :aria-required="required || undefined"
    :data-disabled="disabled ? '' : undefined"
    :class="cn('grid gap-3 w-full', props.class)"
  >
    <slot :model-value="value" />
  </div>
</template>
