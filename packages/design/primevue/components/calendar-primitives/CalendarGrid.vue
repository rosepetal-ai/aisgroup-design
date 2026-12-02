<script setup lang="ts">
// reka-ui's CalendarGrid and RangeCalendarGrid: one month's table; leaving it with the pointer ends a range's preview.
import { computed, type Component } from 'vue'
import { Primitive } from '../primitive'
import { useCalendar } from './context'

withDefaults(defineProps<{ asChild?: boolean; as?: string | Component }>(), { as: 'table' })
const ctx = useCalendar()
const disabled = computed(() => (ctx.disabled.value ? true : undefined))
const readonly = computed(() => (ctx.readonly.value ? true : undefined))
function onMouseleave() {
  if (ctx.focusedValue) ctx.focusedValue.value = undefined
}
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    tabindex="-1"
    role="application"
    :aria-readonly="readonly"
    :aria-disabled="disabled"
    :data-readonly="readonly && ''"
    :data-disabled="disabled && ''"
    @mouseleave="onMouseleave"
  >
    <slot />
  </Primitive>
</template>
