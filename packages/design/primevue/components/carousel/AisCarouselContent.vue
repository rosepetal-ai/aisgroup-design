<script setup lang="ts">
// The track: PrimeVue's Carousel draws it (its viewport and item list) with our classes; its class and attributes go
// on the item list, as ours on its inner track.
import type { WithClassAsProps } from './interface'
import { usePart } from '../collect'

defineOptions({ inheritAttrs: false })
const props = defineProps<WithClassAsProps>()
usePart('content', props)
</script>

<template>
  <slot />
</template>
