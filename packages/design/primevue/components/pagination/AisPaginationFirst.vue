<script setup lang="ts">
// Go to the first page: a ghost button with its chevron, and its word from sm.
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
    data-slot="pagination-first"
    aria-label="Go to the first page"
    :disabled="ctx.page.value <= 1 || ctx.disabled.value"
    :class="cn(buttonVariants({ variant: 'ghost', size }), '', props.class)"
    @click="ctx.go(1)"
  >
    <slot><i data-icon="inline-start" class="li li-chevrons-left" aria-hidden="true" /><span class="hidden sm:block">First</span></slot>
  </button>
</template>
