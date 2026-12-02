<script setup lang="ts">
// A line between groups of options.
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
</script>

<template>
  <div aria-hidden="true" data-slot="select-separator" :class="cn(classes['select/SelectSeparator'][0], props.class)" />
</template>
