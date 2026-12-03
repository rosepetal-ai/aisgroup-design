<script setup lang="ts">
// One row: a part of AisTree, which draws it as a node of PrimeVue's Tree (its value, children, class, checkbox and
// content slot). Renders nothing itself. Its select and toggle events come after the change (not cancelable).
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'

const props = defineProps<{ value: any; level: number; disabled?: boolean; hasChildren?: boolean; checkbox?: boolean; class?: HTMLAttributes['class'] }>()
const emit = defineEmits<{ select: [e: CustomEvent]; toggle: [e: CustomEvent] }>()
usePart('item', props, { emit })
</script>

<template></template>
