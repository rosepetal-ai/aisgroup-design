<script setup lang="ts">
// One item of the bar: a link, or a trigger and the content it opens.
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'

const props = defineProps<{ value?: string; class?: HTMLAttributes['class'] }>()
usePart('item', props, { own: true })
</script>

<template>
  <slot />
</template>
