<script setup lang="ts">
// The number's box: a part of AisNumberFieldContent, which draws it as InputNumber's input. Renders nothing itself.
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
usePart('input', props)
</script>

<template></template>
