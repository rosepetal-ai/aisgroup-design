<script setup lang="ts">
// Pages left out of the row.
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'

const props = defineProps<{ index?: number; class?: HTMLAttributes['class'] }>()
const C = classes['pagination/PaginationEllipsis']
</script>

<template>
  <div data-slot="pagination-ellipsis" data-type="ellipsis" :class="cn(C[0], props.class)">
    <slot><i class="li li-ellipsis" aria-hidden="true" /><span :class="C[1]">More pages</span></slot>
  </div>
</template>
