<script setup lang="ts">
// The mark between crumbs: a part of AisBreadcrumb, which gives its class and slot to PrimeVue's separator. Renders
// nothing itself.
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
usePart('separator', props)
</script>

<template></template>
