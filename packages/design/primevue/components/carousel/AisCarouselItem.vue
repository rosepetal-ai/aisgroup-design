<script setup lang="ts">
// One slide, drawn by PrimeVue's Carousel as one of its items with our classes and this slot.
import type { WithClassAsProps } from './interface'
import { usePart } from '../collect'

const props = defineProps<WithClassAsProps>()
usePart('item', props)
</script>

<template>
  <span v-if="false" />
</template>
