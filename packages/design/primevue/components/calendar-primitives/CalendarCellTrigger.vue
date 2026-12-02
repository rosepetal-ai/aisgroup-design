<script setup lang="ts">
// reka-ui's CalendarCellTrigger on the kit: one day, picked by click, Enter or Space; the arrows, Home, End and
// Page Up and Down move the focus across days, weeks and months (Shift: years).
import { getLocalTimeZone, isSameDay, isSameMonth, isToday } from '@internationalized/date'
import { computed, type Component, type PropType } from 'vue'
import { Primitive } from '../primitive'
import { useCalendar } from './context'
import { toDate, type DateValue } from './date'
import { useDayKeys } from './keys'

const props = defineProps({
  day: { type: null as unknown as PropType<DateValue>, required: false },
  month: { type: null as unknown as PropType<DateValue>, required: false },
  asChild: { type: Boolean, required: false },
  as: { type: null as unknown as PropType<string | Component>, required: false, default: 'div' },
})
const ctx = useCalendar()
// required as in reka-ui; declared optional for the parts that hand them on with useForwardProps
const day = computed(() => props.day!)
const month = computed(() => props.month!)
const dayValue = computed(() => day.value.day.toLocaleString(ctx.locale.value))
const labelText = computed(() => ctx.formatter.custom(toDate(day.value), { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }))
const isUnavailable = computed(() => ctx.isDateUnavailable(day.value) ?? false)
const isDateToday = computed(() => isToday(day.value, getLocalTimeZone()))
const isOutsideView = computed(() => !isSameMonth(day.value, month.value))
const isOutsideVisibleView = computed(() => ctx.isOutsideVisibleView(day.value))
const isDisabled = computed(() => ctx.isDateDisabled(day.value) || (ctx.disableDaysOutsideCurrentView.value && isOutsideView.value))
const isFocusedDate = computed(() => {
  if (isOutsideView.value || isDisabled.value) return false
  if (!ctx.disabled.value && ctx.isPlaceholderFocusable.value && isSameDay(day.value, ctx.placeholder.value)) return true
  if ((!ctx.hasSelectedDate.value || ctx.isSelectedDateDisabled?.value) && !ctx.isPlaceholderFocusable.value) return ctx.firstFocusableDate.value && isSameDay(day.value, ctx.firstFocusableDate.value)
  return false
})
const isSelectedDate = computed(() => ctx.isDateSelected(day.value))

function changeDate(date: DateValue) {
  if (ctx.readonly.value) return
  if (ctx.isDateDisabled(date) || ctx.isDateUnavailable(date)) return
  ctx.onDateChange?.(date)
}
function handleClick() {
  if (isDisabled.value) return
  changeDate(day.value)
}
// reka-ui's keys (withKeys on the key), then Enter's default prevented
const onDayKey = useDayKeys(ctx, () => day.value, isDisabled, () => changeDate(day.value))
function onKeydown(e: KeyboardEvent) {
  onDayKey(e)
  if (e.key === 'Enter') e.preventDefault()
}
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    role="button"
    :aria-label="labelText"
    data-reka-calendar-cell-trigger=""
    :aria-disabled="isDisabled || isUnavailable ? true : undefined"
    :data-selected="isSelectedDate ? true : undefined"
    :data-value="day.toString()"
    :data-disabled="isDisabled ? '' : undefined"
    :data-unavailable="isUnavailable ? '' : undefined"
    :data-today="isDateToday ? '' : undefined"
    :data-outside-view="isOutsideView ? '' : undefined"
    :data-outside-visible-view="isOutsideVisibleView ? '' : undefined"
    :data-focused="isFocusedDate ? '' : undefined"
    :tabindex="isFocusedDate ? 0 : isOutsideView || isDisabled ? undefined : -1"
    @click="handleClick"
    @keydown="onKeydown"
  >
    <slot :dayValue="dayValue" :disabled="isDisabled" :today="isDateToday" :selected="isSelectedDate" :outsideView="isOutsideView" :outsideVisibleView="isOutsideVisibleView" :unavailable="isUnavailable">{{ dayValue }}</slot>
  </Primitive>
</template>
