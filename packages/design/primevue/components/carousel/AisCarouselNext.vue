<script setup lang="ts">
// The next button, drawn by PrimeVue's Carousel as its next navigator (a PrimeVue Button) with our outline icon button,
// this label for screen readers and this slot in place of the chevron.
import type { ButtonVariants } from '../button'
import type { WithClassAsProps } from './interface'
import { usePart } from '../collect'

const props = withDefaults(defineProps<{ variant?: ButtonVariants['variant']; size?: ButtonVariants['size'] } & WithClassAsProps & { label?: string }>(), {
  label: 'Next slide',
  variant: 'outline',
  size: 'icon-sm',
})
usePart('next', props)
</script>

<template>
  <span v-if="false" />
</template>
