<script setup lang="ts">
// The muted name of a group of menu items.
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { partClasses, useMenu } from './context'

const props = defineProps<{ inset?: boolean; class?: HTMLAttributes['class'] }>()
const menu = useMenu()
</script>

<template>
  <div :data-slot="`${menu.kind}-label`" :data-inset="inset ? '' : undefined" :class="cn(partClasses(menu.kind, 'Label')[0], props.class)"><slot /></div>
</template>
