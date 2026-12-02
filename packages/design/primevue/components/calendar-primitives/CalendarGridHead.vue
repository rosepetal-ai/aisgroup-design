<script setup lang="ts">
// reka-ui's CalendarGridHead and RangeCalendarGridHead: the row of weekday names, hidden from screen readers.
import type { Component } from 'vue'
import { Primitive } from '../primitive'

withDefaults(defineProps<{ asChild?: boolean; as?: string | Component }>(), { as: 'thead' })
</script>

<template>
  <Primitive :as="as" :as-child="asChild" aria-hidden="true">
    <slot />
  </Primitive>
</template>
