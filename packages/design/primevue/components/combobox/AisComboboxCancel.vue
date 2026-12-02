<script setup lang="ts">
// Clears the search typed in the input.
import { Primitive, type PrimitiveProps } from '../primitive'
import { useCombobox } from './context'

withDefaults(defineProps<PrimitiveProps>(), { as: 'button' })
const ctx = useCombobox()
function clear() {
  const input = ctx.anchor.value?.querySelector('input')
  ctx.search.value = ''
  if (input) {
    input.value = ''
    input.focus()
  }
}
</script>

<template>
  <Primitive :as="as" :as-child="asChild" :type="as === 'button' && !asChild ? 'button' : undefined" @click="clear"><slot /></Primitive>
</template>
