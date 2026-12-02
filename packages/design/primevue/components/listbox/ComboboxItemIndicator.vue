<script setup lang="ts">
// reka-ui's ComboboxItemIndicator: shown on the chosen option.
import { useListboxItem } from './context'

withDefaults(defineProps<{ as?: string; forceMount?: boolean }>(), { as: 'span' })
const item = useListboxItem()
</script>

<template>
  <component :is="as" v-if="forceMount || item.selected.value" aria-hidden="true" :data-state="item.selected.value ? 'checked' : 'unchecked'"><slot /></component>
</template>
