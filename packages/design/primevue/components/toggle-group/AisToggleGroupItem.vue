<script setup lang="ts">
// One button of AisToggleGroup on PrimeVue's ToggleButton, on in the primary colour.
import ToggleButton from 'primevue/togglebutton'
import { computed, inject, type HTMLAttributes, type Ref } from 'vue'
import { cn } from '../../../lib/utils'
import { toggleVariants, type ToggleVariants } from '../toggle'

const props = defineProps<{ value: unknown; disabled?: boolean; variant?: ToggleVariants['variant']; size?: ToggleVariants['size']; class?: HTMLAttributes['class'] }>()
const context = inject<{
  variant?: ToggleVariants['variant']
  size?: ToggleVariants['size']
  spacing?: number
  disabled: Ref<boolean>
  isOn: (v: unknown) => boolean
  toggle: (v: unknown, on: boolean) => void
}>('toggleGroup')
const on = computed(() => !!context?.isOn(props.value))
</script>

<template>
  <ToggleButton
    unstyled
    :model-value="on"
    :disabled="disabled || context?.disabled.value"
    :pt="{
      root: {
        'data-slot': 'toggle-group-item',
        'data-state': on ? 'on' : 'off',
        'data-variant': context?.variant || variant,
        'data-size': context?.size || size,
        'data-spacing': context?.spacing,
        class: cn(
          'data-[state=on]:bg-ais-primary data-[state=on]:text-ais-primary-foreground data-[state=on]:border-ais-primary group-data-[spacing=0]/toggle-group:rounded-none group-data-[spacing=0]/toggle-group:px-2 group-data-[spacing=0]/toggle-group:shadow-none group-data-[spacing=0]/toggle-group:has-data-[icon=inline-end]:pr-1.5 group-data-[spacing=0]/toggle-group:has-data-[icon=inline-start]:pl-1.5 group-data-horizontal/toggle-group:data-[spacing=0]:first:rounded-l-md group-data-vertical/toggle-group:data-[spacing=0]:first:rounded-t-md group-data-horizontal/toggle-group:data-[spacing=0]:last:rounded-r-md group-data-vertical/toggle-group:data-[spacing=0]:last:rounded-b-md shrink-0 focus:z-10 focus-visible:z-10 group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=outline]:border-l-0 group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=outline]:border-t-0 group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-l group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-t',
          toggleVariants({ variant: context?.variant || variant, size: context?.size || size }),
          props.class,
        ),
      },
      content: { class: 'contents' },
    }"
    @update:model-value="(v: boolean) => context?.toggle(value, v)"
  >
    <slot :pressed="on" />
  </ToggleButton>
</template>
