<script setup lang="ts">
// A menu item that is on or off, with a check on the right when on. v-model is a boolean (or 'indeterminate').
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'

const props = withDefaults(defineProps<{ modelValue?: boolean | 'indeterminate'; disabled?: boolean; textValue?: string; class?: HTMLAttributes['class'] }>(), {
  modelValue: false,
  disabled: false,
  textValue: undefined,
  class: undefined,
})
const emit = defineEmits<{ 'update:modelValue': [value: boolean]; select: [e: Event] }>()
usePart('checkbox', props, { emit })
</script>

<template>
  <span v-if="false" />
</template>
