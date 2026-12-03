<script setup lang="ts">
// The chosen item's text in the trigger (PrimeVue's Select's label), or the placeholder.
import { computed } from 'vue'
import { useSelect } from './context'

const props = withDefaults(defineProps<{ placeholder?: string }>(), { placeholder: '' })
const ctx = useSelect()
const text = computed(() => {
  const v = ctx.value.value
  if (Array.isArray(v)) return v.map((x) => ctx.label(x) ?? String(x)).join(', ')
  return v === undefined || v === '' ? '' : (ctx.label(v) ?? String(v))
})
</script>

<template>
  <slot :model-value="ctx.value.value">{{ text || props.placeholder }}</slot>
</template>
