<script setup lang="ts">
// The item that opens its content, with a chevron that turns while it is open.
import type { HTMLAttributes } from 'vue'
import type { NavigationMenuTriggerVariants } from '.'
import { usePart } from '../collect'

const props = defineProps<{ disabled?: boolean; variant?: NavigationMenuTriggerVariants['variant']; class?: HTMLAttributes['class'] }>()
usePart('trigger', props)
</script>

<template>
  <span v-if="false" />
</template>
