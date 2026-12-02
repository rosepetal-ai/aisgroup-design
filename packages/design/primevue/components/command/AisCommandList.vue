<script setup lang="ts">
// The scrolling list (PrimeVue's Listbox's list container) and the groups and items inside it.
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'
import { provideCommandList } from './context'

defineOptions({ inheritAttrs: false })
const props = defineProps<{ class?: HTMLAttributes['class'] }>()
usePart('list', props)
provideCommandList(true)
</script>

<template>
  <slot />
</template>
