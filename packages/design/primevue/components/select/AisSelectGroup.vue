<script setup lang="ts">
// Options that belong together: their label and items join the list in their place (PrimeVue's list is flat).
import type { HTMLAttributes } from 'vue'

defineProps<{ class?: HTMLAttributes['class'] }>()
</script>

<template>
  <slot />
</template>
