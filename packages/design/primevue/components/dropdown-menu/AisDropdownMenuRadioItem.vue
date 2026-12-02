<script setup lang="ts">
// One choice of a radio group, with a check on the right when it is the group's value.
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'
import { useMenuRadio } from '../menus'

const props = withDefaults(defineProps<{ value: unknown; disabled?: boolean; textValue?: string; class?: HTMLAttributes['class'] }>(), { disabled: false, textValue: undefined, class: undefined })
const emit = defineEmits<{ select: [e: Event] }>()
usePart('radio', props, { emit, context: useMenuRadio() })
</script>

<template>
  <span v-if="false" />
</template>
