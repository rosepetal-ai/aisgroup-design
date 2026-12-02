<script setup lang="ts">
// A sub-menu: its open state, shared by its trigger and content.
import { ref } from 'vue'
import { useOpen } from '../overlay'
import { provideMenuSub } from './context'

const props = withDefaults(defineProps<{ open?: boolean; defaultOpen?: boolean }>(), { open: undefined, defaultOpen: false })
const emit = defineEmits<{ 'update:open': [value: boolean] }>()
const { open, setOpen } = useOpen(props, emit)
provideMenuSub({ open, setOpen, trigger: ref() })
</script>

<template>
  <slot :open="open" />
</template>
