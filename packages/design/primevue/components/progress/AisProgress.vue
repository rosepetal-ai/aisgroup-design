<script setup lang="ts">
// The package's Progress on PrimeVue's ProgressBar: a 6 px bar on a 15 % primary track, no label; `variant` gives
// the bar a status colour.
import ProgressBar from 'primevue/progressbar'
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { progressIndicatorVariants, type ProgressIndicatorVariants } from '.'

const props = withDefaults(
  defineProps<{ modelValue?: number | null; max?: number; variant?: ProgressIndicatorVariants['variant']; class?: HTMLAttributes['class'] }>(),
  { modelValue: 0, max: 100, variant: 'default', class: undefined },
)
</script>

<template>
  <ProgressBar
    unstyled
    :value="((modelValue ?? 0) / max) * 100"
    :show-value="false"
    :pt="{
      root: { 'data-slot': 'progress', class: cn('bg-ais-primary/15 h-1.5 rounded-full relative flex w-full items-center overflow-x-hidden', props.class) },
      value: {
        'data-slot': 'progress-indicator',
        class: progressIndicatorVariants({ variant }),
        style: { width: '100%', transform: `translateX(-${100 - ((modelValue ?? 0) / max) * 100}%)` },
      },
    }"
  />
</template>
