<script setup lang="ts">
// The package's DropdownMenu: actions behind a button, with the open state its trigger and content share.
import { ref } from 'vue'
import { provideMenu } from '../menu/context'
import { uid, useOpen } from '../overlay'

const props = withDefaults(defineProps<{ open?: boolean; defaultOpen?: boolean; modal?: boolean }>(), { open: undefined, defaultOpen: false, modal: true })
const emit = defineEmits<{ 'update:open': [value: boolean] }>()
const { open, setOpen } = useOpen(props, emit)
provideMenu({ kind: 'dropdown-menu', open, setOpen, trigger: ref(), contentId: uid('ais-dropdown-menu'), viaKeyboard: ref(false) })
</script>

<template>
  <slot :open="open" />
</template>
