<script setup lang="ts">
// reka-ui's CalendarPrev and RangeCalendarPrev: pages to the months before, disabled past the calendar's limit.
import { computed, type Component, type PropType } from 'vue'
import { Primitive } from '../primitive'
import { useCalendar } from './context'
import type { DateValue } from './date'

const props = defineProps({
  prevPage: { type: Function as PropType<(date: DateValue) => DateValue>, required: false },
  asChild: { type: Boolean, required: false },
  as: { type: null as unknown as PropType<string | Component>, required: false, default: 'button' },
})
const ctx = useCalendar()
const disabled = computed(() => ctx.disabled.value || ctx.isPrevButtonDisabled(props.prevPage))
function handleClick() {
  if (disabled.value) return
  ctx.prevPage(props.prevPage)
}
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    aria-label="Previous page"
    :type="as === 'button' ? 'button' : undefined"
    :aria-disabled="disabled || undefined"
    :data-disabled="disabled || undefined"
    :disabled="disabled"
    @click="handleClick"
  >
    <slot :disabled="disabled"> Prev page </slot>
  </Primitive>
</template>
