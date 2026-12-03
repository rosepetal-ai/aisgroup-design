<script setup lang="ts">
// The row of items: PrimeVue's Menubar's list (AisNavigationMenu draws it).
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
usePart('list', props)
</script>

<template>
  <slot />
</template>
