<script setup lang="ts">
import type { Component } from 'vue'
// reka-ui's ComboboxEmpty: shown when the search leaves no option.
import { computed } from 'vue'
import { useCombobox } from './combobox'

withDefaults(defineProps<{ as?: string | Component }>(), { as: 'div' })
const ctx = useCombobox()
const show = computed(() => (ctx.ignoreFilter.value ? ctx.items.value.size === 0 : ctx.filtered.value.count === 0))
</script>

<template>
  <component :is="as" v-if="show"><slot>No options</slot></component>
</template>
