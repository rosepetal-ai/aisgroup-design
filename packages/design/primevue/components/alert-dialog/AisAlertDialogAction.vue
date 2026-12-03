<script setup lang="ts">
// The alert dialog's action: it closes the dialog after its own click, a Button (default by default).
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { buttonVariants, type ButtonVariants } from '../button'
import { useDialog } from '../overlay'

const props = withDefaults(defineProps<{ variant?: ButtonVariants['variant']; size?: ButtonVariants['size']; class?: HTMLAttributes['class'] }>(), { variant: 'default', size: 'default', class: undefined })
const ctx = useDialog()
</script>

<template>
  <button type="button" data-slot="alert-dialog-action" :class="cn('', buttonVariants({ variant, size }), props.class)" @click="ctx.setOpen(false)"><slot /></button>
</template>
