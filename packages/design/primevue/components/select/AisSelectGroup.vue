<script setup lang="ts">
// Options that belong together.
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
</script>

<template>
  <div role="group" data-slot="select-group" :class="cn(classes['select/SelectGroup'][0], props.class)"><slot /></div>
</template>
