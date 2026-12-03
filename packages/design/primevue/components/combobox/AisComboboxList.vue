<script setup lang="ts">
// The list's classes (PrimeVue's AutoComplete draws it) and the items inside it.
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'

defineOptions({ inheritAttrs: false })
const props = defineProps<{ side?: string; align?: string; sideOffset?: number; position?: string; class?: HTMLAttributes['class'] }>()
usePart('list', props)
</script>

<template>
  <slot />
</template>
