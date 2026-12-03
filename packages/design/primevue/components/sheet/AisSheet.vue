<script setup lang="ts">
// The package's Sheet: a side panel's open state (v-model:open or defaultOpen), shared by its trigger, content and close.
import { toRef } from 'vue'
import { provideDialog, uid, useOpen } from '../overlay'

const props = withDefaults(defineProps<{ open?: boolean; defaultOpen?: boolean; modal?: boolean }>(), { open: undefined, defaultOpen: false, modal: true })
const emit = defineEmits<{ 'update:open': [value: boolean] }>()
const { open, setOpen } = useOpen(props, emit)
provideDialog({ open, setOpen, modal: toRef(props, 'modal'), role: 'dialog', contentId: uid('ais-sheet'), titleId: uid('ais-sheet-title'), descriptionId: uid('ais-sheet-description') })
</script>

<template>
  <slot :open="open" :close="() => setOpen(false)" />
</template>
