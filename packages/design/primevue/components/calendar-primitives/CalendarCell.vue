<script setup lang="ts">
// reka-ui's CalendarCell and RangeCalendarCell: the grid cell of one day, selected or disabled as its day.
import { computed, type Component, type PropType } from 'vue'
import { Primitive } from '../primitive'
import { useCalendar } from './context'
import type { DateValue } from './date'

const props = defineProps({
  date: { type: null as unknown as PropType<DateValue>, required: false },
  asChild: { type: Boolean, required: false },
  as: { type: null as unknown as PropType<string | Component>, required: false, default: 'td' },
})
const ctx = useCalendar()
// required as in reka-ui; declared optional for the parts that hand it on with useForwardProps
const day = computed(() => props.date!)
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    role="gridcell"
    :aria-selected="ctx.isDateSelected(day) ? true : undefined"
    :aria-disabled="ctx.isDateDisabled(day) || ctx.isDateUnavailable(day) || ctx.disableDaysOutsideCurrentView.value"
    :data-disabled="ctx.isDateDisabled(day) || ctx.disableDaysOutsideCurrentView.value ? '' : undefined"
  >
    <slot />
  </Primitive>
</template>
