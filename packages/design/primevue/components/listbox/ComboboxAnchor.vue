<script setup lang="ts">
// reka-ui's ComboboxAnchor: what the list is placed against (the input's box).
import { ref, watch } from 'vue'
import { useCombobox } from './combobox'

withDefaults(defineProps<{ as?: string }>(), { as: 'div' })
const ctx = useCombobox()
const el = ref<HTMLElement>()
watch(el, (v) => (ctx.anchor.value = v))
</script>

<template>
  <component :is="as" ref="el"><slot /></component>
</template>
