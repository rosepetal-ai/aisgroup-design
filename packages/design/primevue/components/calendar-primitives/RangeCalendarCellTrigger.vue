<script setup lang="ts">
// reka-ui's RangeCalendarCellTrigger on the kit: one day of a range. The first pick sets the start, the second the
// end; the days between are highlighted while the pointer or the focus is on a later or earlier day. Same keys as
// the CalendarCellTrigger.
import { getLocalTimeZone, isSameDay, isSameMonth, isToday } from '@internationalized/date'
import { computed, type Component, type PropType } from 'vue'
import { Primitive } from '../primitive'
import { useCalendar } from './context'
import { isBetweenInclusive, toDate, type DateValue } from './date'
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
const start = ctx.startValue!
const end = ctx.endValue!
const labelText = computed(() => ctx.formatter.custom(toDate(day.value), { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }))
const isUnavailable = computed(() => ctx.isDateUnavailable(day.value) ?? false)
const isSelectedDate = computed(() => ctx.isDateSelected(day.value))
const isSelectionStart = computed(() => ctx.isSelectionStart!(day.value))
const isSelectionEnd = computed(() => ctx.isSelectionEnd!(day.value))
const isHighlightStart = computed(() => ctx.isHighlightedStart!(day.value))
const isHighlightEnd = computed(() => ctx.isHighlightedEnd!(day.value))
const isHighlighted = computed(() => (ctx.highlightedRange!.value ? isBetweenInclusive(day.value, ctx.highlightedRange!.value.start, ctx.highlightedRange!.value.end) : false))
const allowNonContiguousRanges = computed(() => ctx.allowNonContiguousRanges!.value)
const isDateToday = computed(() => isToday(day.value, getLocalTimeZone()))
const isOutsideView = computed(() => !isSameMonth(day.value, month.value))
const isOutsideVisibleView = computed(() => ctx.isOutsideVisibleView(day.value))
const isDisabled = computed(() => ctx.isDateDisabled(day.value) || (ctx.disableDaysOutsideCurrentView.value && isOutsideView.value))
const dayValue = computed(() => day.value.day.toLocaleString(ctx.locale.value))
const isFocusedDate = computed(() => {
  if (isOutsideView.value || isDisabled.value) return false
  if (!ctx.disabled.value && ctx.isPlaceholderFocusable.value && isSameDay(day.value, ctx.placeholder.value)) return true
  if (!ctx.disabled.value && ctx.selectedFocusableDate!.value && !ctx.isPlaceholderFocusable.value) return isSameDay(day.value, ctx.selectedFocusableDate!.value)
  if (!ctx.disabled.value && (!ctx.hasSelectedDate.value || ctx.isSelectedDisabled!.value) && !ctx.isPlaceholderFocusable.value) return ctx.firstFocusableDate.value && isSameDay(day.value, ctx.firstFocusableDate.value)
  return false
})
const shown = (on: boolean) => on && (allowNonContiguousRanges.value || !isUnavailable.value)

function changeDate(e: Event, date: DateValue) {
  if (ctx.readonly.value) return
  if (ctx.isDateDisabled(date) || ctx.isDateUnavailable(date)) return
  const last = ctx.lastPressedDateValue!
  if (start.value && ctx.highlightedRange!.value === null) {
    if (isSameDay(date, start.value) && !ctx.preventDeselect.value && !end.value) {
      start.value = undefined
      ctx.onPlaceholderChange(date)
      last.value = date.copy()
      return
    } else if (!end.value) {
      e.preventDefault()
      if (last.value && isSameDay(last.value, date)) start.value = date.copy()
      last.value = date.copy()
      return
    }
  }
  last.value = date.copy()
  if (start.value && end.value && isSameDay(start.value, end.value) && isSameDay(start.value, date) && !ctx.preventDeselect.value) {
    start.value = undefined
    end.value = undefined
    ctx.onPlaceholderChange(date)
    return
  }
  if (!start.value) start.value = date.copy()
  else if (!end.value) end.value = date.copy()
  else if (!ctx.fixedDate!.value) {
    end.value = undefined
    start.value = date.copy()
  } else if (ctx.fixedDate!.value === 'start') {
    if (date.compare(start.value) < 0) start.value = date.copy()
    else end.value = date.copy()
  } else if (date.compare(end.value) > 0) end.value = date.copy()
  else start.value = date.copy()
}
function handleClick(e: MouseEvent) {
  if (isDisabled.value) return
  changeDate(e, day.value)
}
function handleFocus() {
  if (isDisabled.value || ctx.isDateUnavailable(day.value)) return
  ctx.focusedValue!.value = day.value.copy()
}
const onKeydown = useDayKeys(ctx, () => day.value, isDisabled, (e) => changeDate(e, day.value))
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    role="button"
    :aria-label="labelText"
    data-reka-calendar-cell-trigger=""
    :aria-pressed="shown(isSelectedDate) ? true : undefined"
    :aria-disabled="isDisabled || isUnavailable ? true : undefined"
    :data-highlighted="shown(isHighlighted) ? '' : undefined"
    :data-selection-start="isSelectionStart ? true : undefined"
    :data-selection-end="isSelectionEnd ? true : undefined"
    :data-highlighted-start="isHighlightStart ? true : undefined"
    :data-highlighted-end="isHighlightEnd ? true : undefined"
    :data-selected="shown(isSelectedDate) ? true : undefined"
    :data-outside-visible-view="isOutsideVisibleView ? '' : undefined"
    :data-value="day.toString()"
    :data-disabled="isDisabled ? '' : undefined"
    :data-unavailable="isUnavailable ? '' : undefined"
    :data-today="isDateToday ? '' : undefined"
    :data-outside-view="isOutsideView ? '' : undefined"
    :data-focused="isFocusedDate ? '' : undefined"
    :tabindex="isFocusedDate ? 0 : isOutsideView || isDisabled ? undefined : -1"
    @click="handleClick"
    @focusin="handleFocus"
    @mouseenter="handleFocus"
    @keydown="onKeydown"
  >
    <slot
      :dayValue="dayValue"
      :disabled="isDisabled"
      :today="isDateToday"
      :selected="isSelectedDate"
      :outsideView="isOutsideView"
      :outsideVisibleView="isOutsideVisibleView"
      :unavailable="isUnavailable"
      :highlighted="shown(isHighlighted)"
      :highlightedStart="isHighlightStart"
      :highlightedEnd="isHighlightEnd"
      :selectionStart="isSelectionStart"
      :selectionEnd="isSelectionEnd"
    >{{ dayValue }}</slot>
  </Primitive>
</template>
