<script setup lang="ts">
// The alert dialog's title: the question.
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { useDialog } from '../overlay'

const props = withDefaults(defineProps<{ as?: string; class?: HTMLAttributes['class'] }>(), { as: 'h2', class: undefined })
const ctx = useDialog()
</script>

<template>
  <component :is="as" :id="ctx.titleId" data-slot="alert-dialog-title" :class="cn(classes['alert-dialog/AlertDialogTitle'][0], props.class)"><slot /></component>
</template>
