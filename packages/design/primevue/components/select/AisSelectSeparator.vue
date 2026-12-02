<script setup lang="ts">
// A line between groups of options, a line of PrimeVue's list that cannot be chosen.
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
usePart('separator', props)
</script>

<template>
  <span v-if="false" />
</template>
