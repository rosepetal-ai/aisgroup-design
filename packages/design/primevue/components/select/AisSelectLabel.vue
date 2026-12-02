<script setup lang="ts">
// The muted name of a group of options.
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
</script>

<template>
  <div data-slot="select-label" :class="cn(classes['select/SelectLabel'][0], props.class)"><slot /></div>
</template>
