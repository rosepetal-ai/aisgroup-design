<script setup lang="ts">
// One crumb: a part of AisBreadcrumb, which draws it as an item of PrimeVue's Breadcrumb with this part's content.
// Renders nothing itself.
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
usePart('item', props)
</script>

<template></template>
