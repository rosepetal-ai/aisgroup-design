<script setup lang="ts">
// A submenu: its trigger is an item of the menu and its content PrimeVue's nested list next to it.
import { usePart } from '../collect'

const props = withDefaults(defineProps<{ open?: boolean; defaultOpen?: boolean }>(), { open: undefined, defaultOpen: false })
usePart('sub', props, { own: true })
</script>

<template>
  <slot />
</template>
