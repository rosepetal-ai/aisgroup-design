<script setup lang="ts">
// What the list says when the search leaves no item: PrimeVue's Listbox's empty message.
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
usePart('empty', props)
</script>

<template>
  <span v-if="false" />
</template>
