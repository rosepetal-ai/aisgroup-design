<script setup lang="ts">
// The package's ItemSeparator: the kit's Separator (PrimeVue's Divider) across, 8 px above and below.
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { AisSeparator } from '../separator'

const props = defineProps<{ orientation?: 'horizontal' | 'vertical'; decorative?: boolean; class?: HTMLAttributes['class'] }>()
</script>

<template>
  <AisSeparator data-slot="item-separator" orientation="horizontal" :decorative="decorative" :class="cn('my-2', props.class)" />
</template>
