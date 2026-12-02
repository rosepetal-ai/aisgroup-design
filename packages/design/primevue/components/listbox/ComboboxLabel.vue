<script setup lang="ts">
import type { Component } from 'vue'
// reka-ui's ComboboxLabel: a group's heading.
import { useComboboxGroup } from './combobox'

withDefaults(defineProps<{ as?: string | Component; for?: string }>(), { as: 'div', for: undefined })
const group = useComboboxGroup({ id: '', labelId: '' })
</script>

<template>
  <component :is="as" :id="group.labelId || undefined"><slot /></component>
</template>
