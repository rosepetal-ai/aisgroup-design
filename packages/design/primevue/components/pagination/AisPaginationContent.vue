<script setup lang="ts">
// The row of page buttons; its slot gets `items`, the pages and ellipses to show.
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { usePagination } from './context'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
const ctx = usePagination()
</script>

<template>
  <div data-slot="pagination-content" :class="cn('gap-1 flex items-center', props.class)"><slot :items="ctx.items.value" /></div>
</template>
