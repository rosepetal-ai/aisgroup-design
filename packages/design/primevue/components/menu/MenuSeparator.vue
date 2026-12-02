<script setup lang="ts">
// A line between groups of menu items.
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { partClasses, useMenu } from './context'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
const menu = useMenu()
</script>

<template>
  <div role="separator" aria-orientation="horizontal" :data-slot="`${menu.kind}-separator`" :class="cn(partClasses(menu.kind, 'Separator')[0], props.class)" />
</template>
