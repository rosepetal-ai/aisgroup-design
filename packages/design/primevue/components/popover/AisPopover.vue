<script setup lang="ts">
// The package's Popover: a panel anchored to its control, with the open state its trigger and content share.
import { ref, toRef } from 'vue'
import { uid, useOpen } from '../overlay'
import { providePopover } from './context'

const props = withDefaults(defineProps<{ open?: boolean; defaultOpen?: boolean; modal?: boolean }>(), { open: undefined, defaultOpen: false, modal: false })
const emit = defineEmits<{ 'update:open': [value: boolean] }>()
const { open, setOpen } = useOpen(props, emit)
providePopover({ open, setOpen, trigger: ref(), anchor: ref(), contentId: uid('ais-popover'), modal: toRef(props, 'modal') })
</script>

<template>
  <slot :open="open" :close="() => setOpen(false)" />
</template>
