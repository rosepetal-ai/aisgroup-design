<script setup lang="ts">
// One tag: a part of AisTagsInput, which draws it as an AutoComplete chip, a small pill in the secondary colour,
// ringed when picked with the arrow keys. Renders nothing itself.
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'

const props = defineProps<{ value: unknown; disabled?: boolean; class?: HTMLAttributes['class'] }>()
usePart('item', props)
</script>

<template></template>
