<script setup lang="ts">
// reka-ui's ComboboxSeparator: a line between groups.
withDefaults(defineProps<{ as?: string }>(), { as: 'div' })
</script>

<template>
  <component :is="as" aria-hidden="true"><slot /></component>
</template>
