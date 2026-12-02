<script setup lang="ts">
import type { Component } from 'vue'
// reka-ui's ComboboxAnchor: what the list is placed against (the input's box).
import { ref, watch } from 'vue'
import { Primitive } from '../primitive'
import { useCombobox } from './combobox'

withDefaults(defineProps<{ as?: string | Component; asChild?: boolean }>(), { as: 'div' })
const ctx = useCombobox()
const el = ref<{ $el: HTMLElement }>()
watch(el, (v) => (ctx.anchor.value = v?.$el))
</script>

<template>
  <Primitive ref="el" :as="as" :as-child="asChild"><slot /></Primitive>
</template>
