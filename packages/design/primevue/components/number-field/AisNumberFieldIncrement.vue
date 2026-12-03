<script setup lang="ts">
// The plus button, at the right end of the box: a part of AisNumberFieldContent, which draws it as InputNumber's
// increment button with this part's slot. Renders nothing itself.
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'

const props = defineProps<{ disabled?: boolean; class?: HTMLAttributes['class'] }>()
usePart('increment', props)
</script>

<template></template>
