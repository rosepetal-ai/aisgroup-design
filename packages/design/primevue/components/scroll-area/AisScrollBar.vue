<script setup lang="ts">
// A bar of AisScrollArea: a part, which ScrollPanel draws as its bar on that side (with this part's class).
// `orientation="horizontal"` lets the area scroll across. Renders nothing itself.
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'

const props = withDefaults(defineProps<{ orientation?: 'vertical' | 'horizontal'; class?: HTMLAttributes['class'] }>(), { orientation: 'vertical', class: undefined })
usePart('scrollbar', props)
</script>

<template></template>
