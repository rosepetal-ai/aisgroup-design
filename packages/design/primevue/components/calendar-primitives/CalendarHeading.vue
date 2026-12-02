<script setup lang="ts">
// reka-ui's CalendarHeading and RangeCalendarHeading: the month (or months) on show, in the locale.
import type { Component } from 'vue'
import { Primitive } from '../primitive'
import { useCalendar } from './context'

withDefaults(defineProps<{ asChild?: boolean; as?: string | Component }>(), { as: 'div' })
const ctx = useCalendar()
</script>

<template>
  <Primitive :as="as" :as-child="asChild" :data-disabled="ctx.disabled.value ? '' : undefined">
    <slot :headingValue="ctx.headingValue.value">{{ ctx.headingValue.value }}</slot>
  </Primitive>
</template>
