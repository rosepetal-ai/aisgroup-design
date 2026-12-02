<script setup lang="ts">
// Go to the next page: a ghost button with its chevron, and its word from sm.
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { buttonVariants, type ButtonVariants } from '../button'
import { usePagination } from './context'

const props = withDefaults(defineProps<{ size?: ButtonVariants['size']; label?: string; class?: HTMLAttributes['class'] }>(), { size: 'default', label: 'Next', class: undefined })
const ctx = usePagination()
</script>

<template>
  <button
    type="button"
    data-slot="pagination-next"
    aria-label="Go to the next page"
    :disabled="ctx.page.value >= ctx.pageCount.value || ctx.disabled.value"
    :class="cn(buttonVariants({ variant: 'ghost', size }), 'pr-2!', props.class)"
    @click="ctx.go(ctx.page.value + 1)"
  >
    <slot><span class="hidden sm:block">{{ label }}</span><i data-icon="inline-end" class="li li-chevron-right cn-rtl-flip" aria-hidden="true" /></slot>
  </button>
</template>
