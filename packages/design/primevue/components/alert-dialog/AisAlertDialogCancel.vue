<script setup lang="ts">
// The alert dialog's way out: it closes the dialog, a Button (outline by default).
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { buttonVariants, type ButtonVariants } from '../button'
import { useDialog } from '../overlay'

const props = withDefaults(defineProps<{ variant?: ButtonVariants['variant']; size?: ButtonVariants['size']; class?: HTMLAttributes['class'] }>(), { variant: 'outline', size: 'default', class: undefined })
const ctx = useDialog()
</script>

<template>
  <button type="button" data-slot="alert-dialog-cancel" :class="cn('', buttonVariants({ variant, size }), props.class)" @click="ctx.setOpen(false)"><slot /></button>
</template>
