<script setup lang="ts">
import type { Component } from 'vue'
// reka-ui's ComboboxSeparator: a line between groups.
withDefaults(defineProps<{ as?: string | Component }>(), { as: 'div' })
</script>

<template>
  <component :is="as" aria-hidden="true"><slot /></component>
</template>
