<script setup lang="ts">
// reka-ui's ListboxGroupLabel: the group's heading.
import { useListboxGroup } from './context'

withDefaults(defineProps<{ as?: string }>(), { as: 'div' })
const group = useListboxGroup({ id: '' })
</script>

<template>
  <component :is="as" :id="group.id || undefined"><slot /></component>
</template>
