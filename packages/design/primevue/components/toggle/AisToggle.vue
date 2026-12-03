<script setup lang="ts">
// The package's Toggle on PrimeVue's ToggleButton: one button that stays on (the primary colour) or off. v-model is
// a boolean; `variant` and `size` as the package's toggleVariants.
import ToggleButton from 'primevue/togglebutton'
import { computed, ref, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { toggleVariants, type ToggleVariants } from '.'

const props = withDefaults(
  defineProps<{
    modelValue?: boolean | null
    defaultValue?: boolean
    disabled?: boolean
    variant?: ToggleVariants['variant']
    size?: ToggleVariants['size']
    class?: HTMLAttributes['class']
  }>(),
  { modelValue: undefined, defaultValue: false, disabled: false, variant: 'default', size: 'default', class: undefined },
)
const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>()
const inner = ref(props.defaultValue)
const on = computed(() => !!(props.modelValue ?? inner.value))
function update(value: boolean) {
  inner.value = value
  emit('update:modelValue', value)
}
</script>

<template>
  <ToggleButton
    unstyled
    :model-value="on"
    :disabled="disabled"
    :pt="{
      root: { 'data-slot': 'toggle', 'data-state': on ? 'on' : 'off', class: cn(toggleVariants({ variant, size }), props.class) },
      content: { class: 'contents' },
    }"
    @update:model-value="update"
  >
    <slot :model-value="on" :pressed="on" />
  </ToggleButton>
</template>
