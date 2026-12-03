<script setup lang="ts">
// A menu item, an entry of PrimeVue's menu: highlighted (hover or arrow keys) on the accent surface; a press, Enter or
// Space selects it and closes the menu unless `select` is prevented. `variant="destructive"` paints it red.
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'
import type { PrimitiveProps } from '../primitive'

const props = withDefaults(defineProps<PrimitiveProps & { disabled?: boolean; inset?: boolean; variant?: 'default' | 'destructive'; textValue?: string; class?: HTMLAttributes['class'] }>(), {
  as: 'div',
  disabled: false,
  inset: false,
  variant: 'default',
  textValue: undefined,
  class: undefined,
})
const emit = defineEmits<{ select: [e: Event] }>()
usePart('item', props, { emit })
</script>

<template>
  <span v-if="false" />
</template>
