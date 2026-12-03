<script setup lang="ts">
// A line: between groups in the list (a line of PrimeVue's Listbox), or between the list and what follows it.
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { usePart } from '../collect'
import { useCommandList } from './context'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
const inList = useCommandList(null)
if (inList) usePart('separator', props)
</script>

<template>
  <div v-if="!inList" role="separator" aria-orientation="horizontal" data-orientation="horizontal" data-slot="command-separator" :class="cn('bg-ais-border -mx-1 h-px w-auto', props.class)" />
</template>
