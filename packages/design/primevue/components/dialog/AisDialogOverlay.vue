<script setup lang="ts">
// The scrim behind a dialog. AisDialogContent draws its own, as PrimeVue's mask; this one is for a layout that needs
// it on its own.
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { useDialog } from '../overlay'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
const ctx = useDialog()
</script>

<template>
  <div v-if="ctx.open.value" data-slot="dialog-overlay" data-state="open" :class="cn(classes['dialog/DialogOverlay'][0], props.class)"><slot /></div>
</template>
