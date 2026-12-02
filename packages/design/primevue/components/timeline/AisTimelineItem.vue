<script setup lang="ts">
// One event: a part of AisTimeline, which draws it as an event of PrimeVue's Timeline with this part's marker slot and
// content. Renders nothing itself.
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
usePart('item', props)
</script>

<template></template>
