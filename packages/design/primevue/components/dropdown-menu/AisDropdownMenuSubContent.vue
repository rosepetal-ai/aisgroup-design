<script setup lang="ts">
// The items of a submenu (PrimeVue draws its panel).
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
usePart('sub-content', props)
</script>

<template>
  <slot />
</template>
