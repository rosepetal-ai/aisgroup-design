<script setup lang="ts">
// The sheet's description, read after its title by assistive technology.
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { useDialog } from '../overlay'

const props = withDefaults(defineProps<{ as?: string; class?: HTMLAttributes['class'] }>(), { as: 'p', class: undefined })
const ctx = useDialog()
</script>

<template>
  <component :is="as" :id="ctx.descriptionId" data-slot="sheet-description" :class="cn(classes['sheet/SheetDescription'][0], props.class)"><slot /></component>
</template>
