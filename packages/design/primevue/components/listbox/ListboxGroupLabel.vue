<script setup lang="ts">
import type { Component } from 'vue'
// reka-ui's ListboxGroupLabel: the group's heading.
import { useListboxGroup } from './context'

withDefaults(defineProps<{ as?: string | Component }>(), { as: 'div' })
const group = useListboxGroup({ id: '' })
</script>

<template>
  <component :is="as" :id="group.id || undefined"><slot /></component>
</template>
