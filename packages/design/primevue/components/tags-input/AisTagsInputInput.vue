<script setup lang="ts">
// The text box after the tags: a part of AisTagsInput, which draws it as AutoComplete's input. Renders nothing itself.
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'

const props = defineProps<{ placeholder?: string; maxLength?: number; class?: HTMLAttributes['class'] }>()
usePart('input', props)
</script>

<template></template>
