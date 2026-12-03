<script setup lang="ts">
// The package's Separator on PrimeVue's Divider (unstyled): a 1 px line in the border colour, across (h-px w-full) or
// down (w-px self-stretch). Decorative by default (role none); `decorative: false` makes it a separator for assistive
// technology.
import Divider from 'primevue/divider'
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'

const props = withDefaults(defineProps<{ orientation?: 'horizontal' | 'vertical'; decorative?: boolean; class?: HTMLAttributes['class'] }>(), {
  orientation: 'horizontal',
  decorative: true,
  class: undefined,
})
</script>

<template>
  <Divider
    unstyled
    :layout="orientation"
    data-slot="separator"
    :data-orientation="orientation"
    :role="decorative ? 'none' : 'separator'"
    :aria-orientation="decorative || orientation === 'horizontal' ? undefined : orientation"
    :class="cn('shrink-0 bg-ais-border', orientation === 'vertical' ? 'w-px self-stretch' : 'h-px w-full', props.class)"
  />
</template>
