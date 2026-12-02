<script setup lang="ts">
import type { Component } from 'vue'
// reka-ui's ComboboxCancel: clears the search (and the value with reset-model-value-on-clear).
import { useCombobox } from './combobox'

withDefaults(defineProps<{ as?: string | Component }>(), { as: 'button' })
const ctx = useCombobox()
function clear() {
  if (ctx.input.value) {
    ctx.input.value.value = ''
    ctx.input.value.focus()
  }
  if (ctx.resetModelValueOnClear.value) ctx.model.value = ctx.multiple.value ? [] : null
  ctx.search.value = ''
}
</script>

<template>
  <component :is="as" :type="as === 'button' ? 'button' : undefined" tabindex="-1" @click="clear"><slot /></component>
</template>
