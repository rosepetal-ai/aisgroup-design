<script setup lang="ts">
// The minus button, at the left end of the box: a part of AisNumberFieldContent, which draws it as InputNumber's
// decrement button with this part's slot. Renders nothing itself.
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'

const props = defineProps<{ disabled?: boolean; class?: HTMLAttributes['class'] }>()
usePart('decrement', props)
</script>

<template></template>
