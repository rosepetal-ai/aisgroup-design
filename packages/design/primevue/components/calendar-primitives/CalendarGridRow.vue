<script setup lang="ts">
// reka-ui's CalendarGridRow and RangeCalendarGridRow: one week, or the weekday names.
import type { Component } from 'vue'
import { Primitive } from '../primitive'

withDefaults(defineProps<{ asChild?: boolean; as?: string | Component }>(), { as: 'tr' })
</script>

<template>
  <Primitive :as="as" :as-child="asChild">
    <slot />
  </Primitive>
</template>
