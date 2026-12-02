<script setup lang="ts">
// The delay before every tooltip inside it opens (none by default, as ours).
import { toRef } from 'vue'
import { provideTooltipProvider } from './context'

const props = withDefaults(defineProps<{ delayDuration?: number; skipDelayDuration?: number }>(), { delayDuration: 0, skipDelayDuration: 300 })
provideTooltipProvider({ delayDuration: toRef(props, 'delayDuration'), skipDelayDuration: toRef(props, 'skipDelayDuration') })
</script>

<template>
  <slot />
</template>
