<script setup lang="ts">
// The search: PrimeVue's Listbox's filter (AisCommand draws it, our input group with a search icon), focused on mount.
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'

defineOptions({ inheritAttrs: false })
const props = defineProps<{ class?: HTMLAttributes['class'] }>()
usePart('input', props)
</script>

<template>
  <span v-if="false" />
</template>
