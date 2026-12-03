<script setup lang="ts">
// The check of the chosen item, at its right.
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { usePartState } from '../collect'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
const state = usePartState()
</script>

<template>
  <span v-if="state.selected" data-slot="combobox-item-indicator" data-state="checked" :class="cn('pointer-events-none absolute right-2 flex size-4 items-center justify-center', props.class)">
    <slot />
  </span>
</template>
