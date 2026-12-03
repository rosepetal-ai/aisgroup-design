<script setup lang="ts">
// A line between groups of items.
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
usePart('separator', props)
</script>

<template>
  <span v-if="false" />
</template>
