<script setup lang="ts">
// The package's Skeleton on PrimeVue's Skeleton (unstyled): our muted block that pulses, sized by its classes
// (PrimeVue's inline 100 % × 1rem is left out).
import Skeleton from 'primevue/skeleton'
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
</script>

<template>
  <Skeleton unstyled width="" height="" data-slot="skeleton" :class="cn(classes['skeleton/Skeleton'][0], props.class)" />
</template>
