<script setup lang="ts">
// One option, drawn by PrimeVue's Select: the highlighted one (hover or arrow keys) on the accent surface, the chosen
// one with a check on the right.
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'

const props = withDefaults(defineProps<{ value: unknown; disabled?: boolean; textValue?: string; class?: HTMLAttributes['class'] }>(), { disabled: false, textValue: undefined, class: undefined })
usePart('item', props)
</script>

<template>
  <span v-if="false" />
</template>
