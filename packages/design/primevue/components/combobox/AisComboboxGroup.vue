<script setup lang="ts">
// Items that belong together, under an optional heading; hidden while the search leaves none of them.
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'

const props = defineProps<{ heading?: string; class?: HTMLAttributes['class'] }>()
usePart('group', props, { own: true })
</script>

<template>
  <slot />
</template>
