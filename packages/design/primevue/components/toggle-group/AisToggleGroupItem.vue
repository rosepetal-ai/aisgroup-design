<script setup lang="ts">
// The package's ToggleGroupItem on PrimeVue's ToggleButton (unstyled): our toggle variant and the group's joins as
// classes on its button, the content in its default slot, pressed while its value is the group's.
import ToggleButton from 'primevue/togglebutton'
import type { VariantProps } from 'class-variance-authority'
import { computed, inject, useAttrs, useId, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { toggleVariants } from '../toggle'
import { toggleGroupKey } from './context'

type ToggleGroupVariants = VariantProps<typeof toggleVariants>
defineOptions({ inheritAttrs: false })
const props = defineProps<{ value: any; disabled?: boolean; class?: HTMLAttributes['class']; variant?: ToggleGroupVariants['variant']; size?: ToggleGroupVariants['size'] }>()
const group = inject(toggleGroupKey)!
const attrs = useAttrs()
const id = useId()
const pressed = computed(() => group.isOn(props.value))
const disabled = computed(() => !!(group.disabled.value || props.disabled))
const roving = computed(() => group.rovingFocus.value)
const rootAttrs = computed(() => Object.fromEntries(Object.entries(attrs).filter(([k]) => !/^aria-label/.test(k))))
// the cast on :tabindex: PrimeVue types ToggleButton's tabindex as a string; it is a Number prop
</script>

<template>
  <ToggleButton
    unstyled
    :model-value="pressed"
    :disabled="disabled"
    :tabindex="(roving ? (group.current.value === id ? 0 : -1) : undefined) as unknown as string | undefined"
    :aria-label="attrs['aria-label'] as string | undefined"
    :aria-labelledby="attrs['aria-labelledby'] as string | undefined"
    :pt="{
      root: {
        ...rootAttrs,
        value,
        'data-slot': 'toggle-group-item',
        'data-state': pressed ? 'on' : 'off',
        'data-variant': group.variant || variant,
        'data-size': group.size || size,
        'data-spacing': group.spacing,
        'data-orientation': roving ? group.orientation.value : undefined,
        'data-active': roving && pressed ? '' : undefined,
        'data-disabled': disabled ? '' : undefined,
        class: cn(classes['toggle-group/ToggleGroupItem'][0], toggleVariants({ variant: group.variant || variant, size: group.size || size }), props.class),
        ...(roving ? { onFocus: () => (group.current.value = id), onMousedown: (e: MouseEvent) => (disabled ? e.preventDefault() : (group.current.value = id)) } : {}),
      },
      content: { class: 'contents' },
    }"
    @update:model-value="group.change(value)"
  >
    <slot :model-value="pressed" :disabled="disabled" :pressed="pressed" :state="pressed ? 'on' : 'off'" />
  </ToggleButton>
</template>
