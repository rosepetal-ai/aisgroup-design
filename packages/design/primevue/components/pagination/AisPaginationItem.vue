<script setup lang="ts">
// A page's button: ghost, or outline on the current page (`isActive`).
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { buttonVariants, type ButtonVariants } from '../button'
import { usePagination } from './context'

const props = withDefaults(defineProps<{ value: number; isActive?: boolean; size?: ButtonVariants['size']; class?: HTMLAttributes['class'] }>(), { isActive: false, size: 'icon', class: undefined })
const ctx = usePagination()
</script>

<template>
  <button
    type="button"
    data-slot="pagination-item"
    data-type="page"
    :value="value"
    :aria-label="`Page ${value}`"
    :aria-current="ctx.page.value === value ? 'page' : undefined"
    :data-selected="ctx.page.value === value ? 'true' : undefined"
    :disabled="ctx.disabled.value"
    :class="cn(buttonVariants({ variant: isActive ? 'outline' : 'ghost', size }), props.class)"
    @click="ctx.go(value)"
  >
    <slot>{{ value }}</slot>
  </button>
</template>
