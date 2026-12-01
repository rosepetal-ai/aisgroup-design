<script setup lang="ts">
// The package's Separator: a 1 px line in the border colour, across (h-px w-full) or down (w-px self-stretch).
// Decorative by default (role none); `decorative: false` makes it a separator for assistive technology.
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'

const props = withDefaults(
  defineProps<{ orientation?: 'horizontal' | 'vertical'; decorative?: boolean; as?: string; class?: HTMLAttributes['class'] }>(),
  { orientation: 'horizontal', decorative: true, as: 'div', class: undefined },
)
</script>

<template>
  <component
    :is="as"
    data-slot="separator"
    :data-orientation="orientation"
    :role="decorative ? 'none' : 'separator'"
    :aria-orientation="decorative || orientation === 'horizontal' ? undefined : orientation"
    :class="cn('shrink-0 bg-ais-border', props.orientation === 'vertical' ? 'w-px self-stretch' : 'h-px w-full', props.class)"
  />
</template>
