<script setup lang="ts">
// Go to the previous page: a ghost button with its chevron, and its word from sm.
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { buttonVariants, type ButtonVariants } from '../button'
import { usePagination } from './context'

const props = withDefaults(defineProps<{ size?: ButtonVariants['size']; label?: string; class?: HTMLAttributes['class'] }>(), { size: 'default', label: 'Previous', class: undefined })
const ctx = usePagination()
</script>

<template>
  <button
    type="button"
    data-slot="pagination-previous"
    aria-label="Go to the previous page"
    :disabled="ctx.page.value <= 1 || ctx.disabled.value"
    :class="cn(buttonVariants({ variant: 'ghost', size }), 'pl-2!', props.class)"
    @click="ctx.go(ctx.page.value - 1)"
  >
    <slot><i data-icon="inline-start" class="li li-chevron-left cn-rtl-flip" aria-hidden="true" /><span class="hidden sm:block">{{ label }}</span></slot>
  </button>
</template>
