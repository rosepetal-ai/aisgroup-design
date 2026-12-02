<script setup lang="ts">
// reka-ui's CalendarHeadCell and RangeCalendarHeadCell: one weekday name.
import type { Component } from 'vue'
import { Primitive } from '../primitive'

withDefaults(defineProps<{ asChild?: boolean; as?: string | Component }>(), { as: 'th' })
</script>

<template>
  <Primitive :as="as" :as-child="asChild">
    <slot />
  </Primitive>
</template>
