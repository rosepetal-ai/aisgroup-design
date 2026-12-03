<script setup lang="ts">
// The package's AlertDialog: a question that has to be answered, with the open state its parts share.
import { ref } from 'vue'
import { provideDialog, uid, useOpen } from '../overlay'

const props = withDefaults(defineProps<{ open?: boolean; defaultOpen?: boolean }>(), { open: undefined, defaultOpen: false })
const emit = defineEmits<{ 'update:open': [value: boolean] }>()
const { open, setOpen } = useOpen(props, emit)
provideDialog({ open, setOpen, modal: ref(true), role: 'alertdialog', contentId: uid('ais-alert-dialog'), titleId: uid('ais-alert-dialog-title'), descriptionId: uid('ais-alert-dialog-description') })
</script>

<template>
  <slot :open="open" :close="() => setOpen(false)" />
</template>
