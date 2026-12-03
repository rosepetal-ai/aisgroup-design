<script setup lang="ts">
// The crumbs: a part of AisBreadcrumb, which gives this part's class to PrimeVue's list and its items and separators to
// PrimeVue's model. Renders only its parts, which render nothing.
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
usePart('list', props, { own: true })
</script>

<template><slot /></template>
