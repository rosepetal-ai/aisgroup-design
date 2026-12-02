<script setup lang="ts">
// The chosen item's text in the trigger, or the placeholder.
import { computed } from 'vue'
import { useSelect } from './context'

const props = withDefaults(defineProps<{ placeholder?: string }>(), { placeholder: '' })
const ctx = useSelect()
const text = computed(() => {
  void ctx.version.value
  const v = ctx.value.value
  if (Array.isArray(v)) return v.map((x) => ctx.texts.get(x) ?? String(x)).join(', ')
  return v === undefined || v === '' ? '' : (ctx.texts.get(v) ?? String(v))
})
</script>

<template>
  <span data-slot="select-value" style="pointer-events: none"><slot :model-value="ctx.value.value">{{ text || props.placeholder }}</slot></span>
</template>
