<script setup lang="ts">
// The alert dialog's description: what answering it does.
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { useDialog } from '../overlay'

const props = withDefaults(defineProps<{ as?: string; class?: HTMLAttributes['class'] }>(), { as: 'p', class: undefined })
const ctx = useDialog()
</script>

<template>
  <component :is="as" :id="ctx.descriptionId" data-slot="alert-dialog-description" :class="cn(classes['alert-dialog/AlertDialogDescription'][0], props.class)"><slot /></component>
</template>
