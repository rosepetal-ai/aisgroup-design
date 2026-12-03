<script setup lang="ts">
// The package's Dialog: the open state (v-model:open or defaultOpen) its trigger, content and close share.
import { toRef } from 'vue'
import { provideDialog, uid, useOpen } from '../overlay'

const props = withDefaults(defineProps<{ open?: boolean; defaultOpen?: boolean; modal?: boolean }>(), { open: undefined, defaultOpen: false, modal: true })
const emit = defineEmits<{ 'update:open': [value: boolean] }>()
const { open, setOpen } = useOpen(props, emit)
provideDialog({ open, setOpen, modal: toRef(props, 'modal'), role: 'dialog', contentId: uid('ais-dialog'), titleId: uid('ais-dialog-title'), descriptionId: uid('ais-dialog-description') })
</script>

<template>
  <slot :open="open" :close="() => setOpen(false)" />
</template>
