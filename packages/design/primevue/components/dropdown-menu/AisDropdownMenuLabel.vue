<script setup lang="ts">
// The muted name of a group of items.
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'

const props = withDefaults(defineProps<{ inset?: boolean; class?: HTMLAttributes['class'] }>(), { inset: false, class: undefined })
usePart('label', props)
</script>

<template>
  <span v-if="false" />
</template>
