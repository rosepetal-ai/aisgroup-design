<script setup lang="ts">
// The muted name of a group of options, a line of PrimeVue's list that cannot be chosen.
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
usePart('label', props)
</script>

<template>
  <span v-if="false" />
</template>
