<script setup lang="ts">
// One option, a suggestion of PrimeVue's AutoComplete: highlighted (hover or arrow keys) on the accent surface.
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'

const props = withDefaults(defineProps<{ value: unknown; disabled?: boolean; textValue?: string; class?: HTMLAttributes['class'] }>(), { disabled: false, textValue: undefined, class: undefined })
const emit = defineEmits<{ select: [e: Event] }>()
usePart('item', props, { emit })
</script>

<template>
  <span v-if="false" />
</template>
