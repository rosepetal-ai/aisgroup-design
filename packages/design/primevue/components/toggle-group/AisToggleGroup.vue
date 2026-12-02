<script setup lang="ts">
// The package's ToggleGroup: one (type="single") or several (type="multiple") of its AisToggleGroupItem on, each a
// PrimeVue ToggleButton. `variant`, `size` and `spacing` (0: joined) as ours.
import { computed, provide, ref, toRef, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import type { ToggleVariants } from '../toggle'

const props = withDefaults(
  defineProps<{
    type?: 'single' | 'multiple'
    modelValue?: unknown
    defaultValue?: unknown
    disabled?: boolean
    variant?: ToggleVariants['variant']
    size?: ToggleVariants['size']
    spacing?: number
    orientation?: 'horizontal' | 'vertical'
    class?: HTMLAttributes['class']
  }>(),
  { type: 'single', modelValue: undefined, defaultValue: undefined, disabled: false, variant: undefined, size: undefined, spacing: 0, orientation: undefined, class: undefined },
)
const emit = defineEmits<{ 'update:modelValue': [value: unknown] }>()
const inner = ref(props.defaultValue ?? (props.type === 'multiple' ? [] : undefined))
const value = computed(() => (props.modelValue === undefined ? inner.value : props.modelValue))
function toggle(item: unknown, on: boolean) {
  let next: typeof inner.value
  if (props.type === 'multiple') {
    const list = Array.isArray(value.value) ? (value.value as unknown[]) : []
    next = on ? [...list, item] : list.filter((v) => v !== item)
  } else next = on ? (item as typeof next) : undefined
  inner.value = next
  emit('update:modelValue', next)
}
const isOn = (item: unknown) => (props.type === 'multiple' ? Array.isArray(value.value) && (value.value as unknown[]).includes(item) : value.value === item)
provide('toggleGroup', { variant: props.variant, size: props.size, spacing: props.spacing, disabled: toRef(props, 'disabled'), isOn, toggle })
</script>

<template>
  <div
    role="group"
    data-slot="toggle-group"
    :data-size="size"
    :data-variant="variant"
    :data-spacing="spacing"
    :data-orientation="orientation"
    :style="{ '--gap': spacing }"
    :class="cn('rounded-md data-[spacing=0]:data-[variant=outline]:shadow-xs group/toggle-group flex w-fit flex-row items-center gap-[--spacing(var(--gap))] data-vertical:flex-col data-vertical:items-stretch', props.class)"
  >
    <slot :model-value="value" />
  </div>
</template>
