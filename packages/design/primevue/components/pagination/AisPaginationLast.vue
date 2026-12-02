<script setup lang="ts">
// Go to the last page: a ghost button with its chevron, and its word from sm.
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { buttonVariants, type ButtonVariants } from '../button'
import { usePagination } from './context'

const props = withDefaults(defineProps<{ size?: ButtonVariants['size']; class?: HTMLAttributes['class'] }>(), { size: 'default', class: undefined })
const ctx = usePagination()
</script>

<template>
  <button
    type="button"
    data-slot="pagination-last"
    aria-label="Go to the last page"
    :disabled="ctx.page.value >= ctx.pageCount.value || ctx.disabled.value"
    :class="cn(buttonVariants({ variant: 'ghost', size }), '', props.class)"
    @click="ctx.go(ctx.pageCount.value)"
  >
    <slot><span class="hidden sm:block">Last</span><i data-icon="inline-end" class="li li-chevrons-right" aria-hidden="true" /></slot>
  </button>
</template>
