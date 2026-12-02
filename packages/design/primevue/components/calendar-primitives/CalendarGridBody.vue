<script setup lang="ts">
// reka-ui's CalendarGridBody and RangeCalendarGridBody: the weeks of a month.
import type { Component } from 'vue'
import { Primitive } from '../primitive'

withDefaults(defineProps<{ asChild?: boolean; as?: string | Component }>(), { as: 'tbody' })
</script>

<template>
  <Primitive :as="as" :as-child="asChild">
    <slot />
  </Primitive>
</template>
