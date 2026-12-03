<script setup lang="ts">
// The package's Switch on PrimeVue's ToggleSwitch: 32 × 18.4 px (24 × 14 when `size="sm"`), the input colour off and
// the primary colour on, with a 16 px thumb. v-model is a boolean.
import ToggleSwitch from 'primevue/toggleswitch'
import { computed, ref, useAttrs, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'

defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{
    modelValue?: boolean | null
    defaultValue?: boolean
    disabled?: boolean
    name?: string
    required?: boolean
    id?: string
    size?: 'sm' | 'default'
    class?: HTMLAttributes['class']
  }>(),
  { modelValue: undefined, defaultValue: false, size: 'default', id: undefined, name: undefined, class: undefined },
)
const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>()
const attrs = useAttrs()

const inner = ref(props.defaultValue)
const on = computed(() => !!(props.modelValue ?? inner.value))
function update(value: boolean) {
  inner.value = value
  emit('update:modelValue', value)
}
const rootAttrs = computed(() => Object.fromEntries(Object.entries(attrs).filter(([k]) => !/^aria-label/.test(k))))
</script>

<template>
  <ToggleSwitch
    unstyled
    :model-value="on"
    :disabled="disabled"
    :name="name"
    :required="required"
    :input-id="id"
    :aria-label="attrs['aria-label'] as string | undefined"
    :aria-labelledby="attrs['aria-labelledby'] as string | undefined"
    :pt="{
      root: {
        ...rootAttrs,
        'data-slot': 'switch',
        'data-size': size,
        'data-state': on ? 'checked' : 'unchecked',
        'data-disabled': disabled ? '' : undefined,
        class: cn(
          'data-checked:bg-ais-primary data-unchecked:bg-ais-input has-[input:focus-visible]:border-ais-ring has-[input:focus-visible]:ring-ais-ring/15 has-[input[aria-invalid=true]]:ring-ais-destructive/20 dark:has-[input[aria-invalid=true]]:ring-ais-destructive/40 has-[input[aria-invalid=true]]:border-ais-destructive dark:has-[input[aria-invalid=true]]:border-ais-destructive/50 dark:data-unchecked:bg-ais-input/80 shrink-0 rounded-full border border-transparent shadow-xs has-[input:focus-visible]:ring-3 has-[input[aria-invalid=true]]:ring-3 data-[size=default]:h-[18.4px] data-[size=default]:w-8 data-[size=sm]:h-3.5 data-[size=sm]:w-6 peer group/switch relative inline-flex items-center transition-all outline-none after:absolute after:-inset-x-3 after:-inset-y-2 data-disabled:cursor-not-allowed data-disabled:opacity-50',
          props.class,
        ),
      },
      input: { class: 'absolute inset-0 z-10 m-0 size-full cursor-pointer appearance-none opacity-0 disabled:cursor-not-allowed' },
      slider: { class: 'contents' },
      handle: {
        'data-slot': 'switch-thumb',
        'data-state': on ? 'checked' : 'unchecked',
        class: 'bg-ais-background dark:data-unchecked:bg-ais-foreground dark:data-checked:bg-ais-primary-foreground rounded-full group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3 group-data-[size=default]/switch:data-checked:translate-x-[calc(100%-2px)] group-data-[size=sm]/switch:data-checked:translate-x-[calc(100%-2px)] group-data-[size=default]/switch:data-unchecked:translate-x-0 group-data-[size=sm]/switch:data-unchecked:translate-x-0 pointer-events-none block ring-0 transition-transform',
      },
    }"
    @update:model-value="update"
  >
    <template #handle="{ checked }"><slot name="thumb" :model-value="checked" /></template>
  </ToggleSwitch>
</template>
