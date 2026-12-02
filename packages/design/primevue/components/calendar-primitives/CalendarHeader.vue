<script setup lang="ts">
// reka-ui's CalendarHeader and RangeCalendarHeader: the row above the grid, with the heading and the paging buttons.
import type { Component } from 'vue'
import { Primitive } from '../primitive'

withDefaults(defineProps<{ asChild?: boolean; as?: string | Component }>(), { as: 'div' })
</script>

<template>
  <Primitive :as="as" :as-child="asChild">
    <slot />
  </Primitive>
</template>
