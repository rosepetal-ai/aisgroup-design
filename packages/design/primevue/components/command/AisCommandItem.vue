<script setup lang="ts">
// One command, an option of PrimeVue's Listbox: highlighted (hover or arrow keys) on the muted surface; the chosen
// one checked.
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'

const props = withDefaults(defineProps<{ value: unknown; disabled?: boolean; class?: HTMLAttributes['class'] }>(), { disabled: false, class: undefined })
const emit = defineEmits<{ select: [e: Event] }>()
usePart('item', props, { emit })
</script>

<template>
  <span v-if="false" />
</template>
