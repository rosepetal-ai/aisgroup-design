<script setup lang="ts">
// One box of the code at `index`: a part of AisPinInputGroup, which draws it in PrimeVue's InputOtp. Renders nothing
// itself.
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'

const props = defineProps<{ index: number; disabled?: boolean; class?: HTMLAttributes['class'] }>()
usePart('slot', props)
</script>

<template></template>
