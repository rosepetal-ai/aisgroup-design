<script setup lang="ts">
// reka-ui's CalendarRoot on the kit: the value (one day, or several with `multiple`), the placeholder that sets the
// month on show, the grid and the label read out by screen readers.
import { isEqualDay, isSameDay } from '@internationalized/date'
import { unrefElement, useVModel } from '@vueuse/core'
import { computed, onMounted, ref, toRef, toRefs, watch, type Component, type PropType, type Ref } from 'vue'
import { Primitive } from '../primitive'
import { provideCalendar } from './context'
import { focusedDateValue, getDefaultDate, getWeekStartsOn, handleCalendarInitialFocus, isSameDateSelection, type DateValue } from './date'
import { useCalendar, useCalendarState } from './useCalendar'

type PageFn = (date: DateValue) => DateValue
const props = defineProps({
  defaultValue: { type: null as unknown as PropType<DateValue | DateValue[]>, required: false, default: undefined },
  defaultPlaceholder: { type: null as unknown as PropType<DateValue>, required: false },
  placeholder: { type: null as unknown as PropType<DateValue>, required: false, default: undefined },
  pagedNavigation: { type: Boolean, required: false, default: false },
  preventDeselect: { type: Boolean, required: false, default: false },
  weekStartsOn: { type: Number, required: false },
  weekdayFormat: { type: String as PropType<'narrow' | 'short' | 'long'>, required: false, default: 'narrow' },
  calendarLabel: { type: String, required: false },
  fixedWeeks: { type: Boolean, required: false, default: false },
  maxValue: { type: null as unknown as PropType<DateValue>, required: false },
  minValue: { type: null as unknown as PropType<DateValue>, required: false },
  locale: { type: String, required: false },
  numberOfMonths: { type: Number, required: false, default: 1 },
  disabled: { type: Boolean, required: false, default: false },
  readonly: { type: Boolean, required: false, default: false },
  initialFocus: { type: Boolean, required: false, default: false },
  isDateDisabled: { type: Function as PropType<(date: DateValue) => boolean>, required: false, default: undefined },
  isDateUnavailable: { type: Function as PropType<(date: DateValue) => boolean>, required: false, default: undefined },
  dir: { type: String as PropType<'ltr' | 'rtl'>, required: false },
  nextPage: { type: Function as PropType<PageFn>, required: false },
  prevPage: { type: Function as PropType<PageFn>, required: false },
  modelValue: { type: null as unknown as PropType<DateValue | DateValue[] | null>, required: false },
  multiple: { type: Boolean, required: false, default: false },
  disableDaysOutsideCurrentView: { type: Boolean, required: false, default: false },
  asChild: { type: Boolean, required: false },
  as: { type: null as unknown as PropType<string | Component>, required: false, default: 'div' },
})
const emits = defineEmits<{ 'update:modelValue': [date: DateValue | DateValue[] | undefined]; 'update:placeholder': [date: DateValue] }>()

const { disabled, readonly, pagedNavigation, weekdayFormat, fixedWeeks, multiple, numberOfMonths, preventDeselect, disableDaysOutsideCurrentView } = toRefs(props)
const minValue = toRef(props, 'minValue')
const maxValue = toRef(props, 'maxValue')
const calendarLabel = toRef(props, 'calendarLabel')
const propsNextPage = toRef(props, 'nextPage')
const propsPrevPage = toRef(props, 'prevPage')
const primitiveElement = ref()
const parentElement = computed(() => unrefElement(primitiveElement) as HTMLElement | undefined)
const locale = computed(() => props.locale || 'en')
const dir = computed(() => props.dir || 'ltr')
const weekStartsOn = computed(() => props.weekStartsOn ?? getWeekStartsOn(locale.value))
const modelValue = useVModel(props, 'modelValue', emits, { defaultValue: props.defaultValue, passive: (props.modelValue === undefined) as false })
const defaultDate = getDefaultDate({ defaultPlaceholder: props.placeholder, defaultValue: modelValue.value, locale: props.locale })
const placeholder = useVModel(props, 'placeholder', emits, { defaultValue: props.defaultPlaceholder ?? defaultDate.copy(), passive: (props.placeholder === undefined) as false }) as unknown as Ref<DateValue>
function onPlaceholderChange(value: DateValue) {
  placeholder.value = value.copy()
}
const { fullCalendarLabel, headingValue, isDateDisabled, isDateUnavailable, isNextButtonDisabled, isPrevButtonDisabled, weekdays, isOutsideVisibleView, nextPage, prevPage, formatter, grid, isPlaceholderFocusable, firstFocusableDate } = useCalendar({
  locale,
  placeholder,
  weekStartsOn,
  fixedWeeks,
  numberOfMonths,
  minValue,
  maxValue,
  disabled,
  weekdayFormat,
  pagedNavigation,
  isDateDisabled: props.isDateDisabled,
  isDateUnavailable: props.isDateUnavailable,
  calendarLabel,
  nextPage: propsNextPage,
  prevPage: propsPrevPage,
})
const { isInvalid, isDateSelected, hasSelectedDate, isSelectedDateDisabled } = useCalendarState({ date: modelValue as never, isDateDisabled, isDateUnavailable })

watch(modelValue, (value, previous) => {
  if (isSameDateSelection(previous, value, isEqualDay)) return
  const next = focusedDateValue(value as DateValue | DateValue[] | undefined)
  if (next && !isEqualDay(placeholder.value, next)) onPlaceholderChange(next)
})

function onDateChange(value: DateValue) {
  const current = modelValue.value as DateValue | DateValue[] | undefined
  if (!multiple.value) {
    if (!current) {
      modelValue.value = value.copy()
      return
    }
    if (!preventDeselect.value && isEqualDay(current as DateValue, value)) {
      placeholder.value = value.copy()
      modelValue.value = undefined
    } else modelValue.value = value.copy()
  } else if (!current) modelValue.value = [value.copy()]
  else if (Array.isArray(current)) {
    const index = current.findIndex((date) => isSameDay(date, value))
    if (index === -1) modelValue.value = [...current, value]
    else if (!preventDeselect.value) {
      const next = current.filter((date) => !isSameDay(date, value))
      if (!next.length) {
        placeholder.value = value.copy()
        modelValue.value = undefined
        return
      }
      modelValue.value = next.map((date) => date.copy())
    }
  }
}

onMounted(() => {
  if (props.initialFocus) handleCalendarInitialFocus(parentElement.value)
})

provideCalendar({
  range: false,
  locale,
  dir,
  formatter,
  placeholder,
  disabled,
  readonly,
  preventDeselect,
  weekStartsOn,
  minValue,
  maxValue,
  grid,
  headingValue,
  disableDaysOutsideCurrentView,
  parentElement,
  isDateSelected,
  isDateDisabled,
  isDateUnavailable,
  isOutsideVisibleView,
  isNextButtonDisabled,
  isPrevButtonDisabled,
  nextPage,
  prevPage,
  onPlaceholderChange,
  isPlaceholderFocusable,
  firstFocusableDate,
  hasSelectedDate,
  onDateChange,
  isSelectedDateDisabled,
})
</script>

<template>
  <Primitive
    ref="primitiveElement"
    :as="as"
    :as-child="asChild"
    :aria-label="fullCalendarLabel"
    :data-readonly="readonly ? '' : undefined"
    :data-disabled="disabled ? '' : undefined"
    :data-invalid="isInvalid ? '' : undefined"
    :dir="dir"
  >
    <slot :date="placeholder" :grid="grid" :weekDays="weekdays" :weekStartsOn="weekStartsOn" :locale="locale" :fixedWeeks="fixedWeeks" :modelValue="modelValue" />
    <div style="border: 0px; clip: rect(0px, 0px, 0px, 0px); clip-path: inset(50%); height: 1px; margin: -1px; overflow: hidden; padding: 0px; position: absolute; white-space: nowrap; width: 1px">
      <div role="heading" aria-level="2">{{ fullCalendarLabel }}</div>
    </div>
  </Primitive>
</template>
