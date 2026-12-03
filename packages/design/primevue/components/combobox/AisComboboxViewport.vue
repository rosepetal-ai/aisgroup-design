<script setup lang="ts">
// The list's scrolling part (PrimeVue's list container) and the items inside it.
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'

defineOptions({ inheritAttrs: false })
const props = defineProps<{ class?: HTMLAttributes['class'] }>()
usePart('viewport', props)
</script>

<template>
  <slot />
</template>
