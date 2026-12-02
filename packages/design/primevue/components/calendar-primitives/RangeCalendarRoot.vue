<script setup lang="ts">
// reka-ui's RangeCalendarRoot on the kit: a start and an end day (in either order), the days between highlighted while
// the end is chosen, Escape back to the last whole range, and the label read out by screen readers.
import { isEqualDay } from '@internationalized/date'
import { unrefElement, useEventListener, useVModel } from '@vueuse/core'
import { computed, onMounted, ref, toRef, toRefs, watch, type Component, type PropType, type Ref } from 'vue'
import { Primitive } from '../primitive'
import { provideCalendar } from './context'
import { getDefaultDate, getWeekStartsOn, handleCalendarInitialFocus, isBefore, type DateRange, type DateValue } from './date'
import { useCalendar, useRangeCalendarState } from './useCalendar'

type PageFn = (date: DateValue) => DateValue
const props = defineProps({
  defaultPlaceholder: { type: null as unknown as PropType<DateValue>, required: false },
  defaultValue: { type: Object as PropType<DateRange>, required: false, default: () => ({ start: undefined, end: undefined }) },
  modelValue: { type: [Object, null] as PropType<DateRange | null>, required: false },
  placeholder: { type: null as unknown as PropType<DateValue>, required: false, default: undefined },
  allowNonContiguousRanges: { type: Boolean, required: false, default: false },
  pagedNavigation: { type: Boolean, required: false, default: false },
  preventDeselect: { type: Boolean, required: false, default: false },
  maximumDays: { type: Number, required: false, default: undefined },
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
  isDateHighlightable: { type: Function as PropType<(date: DateValue) => boolean>, required: false, default: undefined },
  dir: { type: String as PropType<'ltr' | 'rtl'>, required: false },
  nextPage: { type: Function as PropType<PageFn>, required: false },
  prevPage: { type: Function as PropType<PageFn>, required: false },
  disableDaysOutsideCurrentView: { type: Boolean, required: false, default: false },
  fixedDate: { type: String as PropType<'start' | 'end'>, required: false },
  asChild: { type: Boolean, required: false },
  as: { type: null as unknown as PropType<string | Component>, required: false, default: 'div' },
})
const emits = defineEmits<{ 'update:modelValue': [range: DateRange]; 'update:validModelValue': [range: DateRange]; 'update:placeholder': [date: DateValue]; 'update:startValue': [date: DateValue | undefined] }>()

const { disabled, readonly, pagedNavigation, weekdayFormat, fixedWeeks, numberOfMonths, preventDeselect, allowNonContiguousRanges, disableDaysOutsideCurrentView } = toRefs(props)
const calendarLabel = toRef(props, 'calendarLabel')
const maxValue = toRef(props, 'maxValue')
const minValue = toRef(props, 'minValue')
const propsNextPage = toRef(props, 'nextPage')
const propsPrevPage = toRef(props, 'prevPage')
const fixedDate = toRef(props, 'fixedDate')
const maximumDays = toRef(props, 'maximumDays')
const primitiveElement = ref()
const parentElement = computed(() => unrefElement(primitiveElement) as HTMLElement | undefined)
const dir = computed(() => props.dir || 'ltr')
const locale = computed(() => props.locale || 'en')
const weekStartsOn = computed(() => props.weekStartsOn ?? getWeekStartsOn(locale.value))
const lastPressedDateValue = ref<DateValue>()
const focusedValue = ref<DateValue>()
const isEditing = ref(false)
const modelValue = useVModel(props, 'modelValue', emits, { defaultValue: props.defaultValue ?? { start: undefined, end: undefined }, passive: (props.modelValue === undefined) as false }) as Ref<DateRange | null | undefined>
const normalizeRange = (value: DateRange | null | undefined): DateRange => value ?? { start: undefined, end: undefined }
const normalizedModelValue = computed(() => normalizeRange(modelValue.value))
const validModelValue = ref(normalizeRange(modelValue.value)) as Ref<DateRange>
watch(validModelValue, (value) => emits('update:validModelValue', value))
const defaultDate = getDefaultDate({ defaultPlaceholder: props.placeholder, defaultValue: normalizeRange(modelValue.value).start, locale: props.locale })
const startValue = ref(normalizeRange(modelValue.value).start) as Ref<DateValue | undefined>
const endValue = ref(normalizeRange(modelValue.value).end) as Ref<DateValue | undefined>
const placeholder = useVModel(props, 'placeholder', emits, { defaultValue: props.defaultPlaceholder ?? defaultDate.copy(), passive: (props.placeholder === undefined) as false }) as unknown as Ref<DateValue>
function onPlaceholderChange(value: DateValue) {
  placeholder.value = value.copy()
}
const { fullCalendarLabel, headingValue, isDateDisabled, isDateUnavailable, isNextButtonDisabled, isPrevButtonDisabled, grid, weekdays, isOutsideVisibleView, nextPage, prevPage, formatter, isPlaceholderFocusable, firstFocusableDate } = useCalendar({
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
const { isInvalid, isSelected, highlightedRange, isSelectionStart, isSelectionEnd, isHighlightedStart, isHighlightedEnd, isDateDisabled: rangeIsDateDisabled, hasSelectedDate, isSelectedDisabled, selectedFocusableDate } = useRangeCalendarState({
  start: startValue,
  end: endValue,
  isDateDisabled,
  isDateUnavailable,
  isDateHighlightable: props.isDateHighlightable,
  focusedValue,
  allowNonContiguousRanges,
  fixedDate,
  maximumDays,
})

watch(modelValue, (value) => {
  const next = normalizeRange(value)
  const startSynced = (!next.start && !startValue.value) || (!!next.start && !!startValue.value && isEqualDay(next.start, startValue.value))
  if (!startSynced) startValue.value = next.start?.copy?.()
  const endSynced = (!next.end && !endValue.value) || (!!next.end && !!endValue.value && isEqualDay(next.end, endValue.value))
  if (!endSynced) endValue.value = next.end?.copy?.()
})
watch(startValue, (start) => {
  if (start && !isEqualDay(start, placeholder.value)) onPlaceholderChange(start)
  emits('update:startValue', start)
})
watch([startValue, endValue], ([start, end]) => {
  const value = modelValue.value
  if (value && value.start && value.end && start && end && isEqualDay(value.start, start) && isEqualDay(value.end, end)) return
  isEditing.value = true
  if (end && start) {
    const next = isBefore(end, start) ? { start: end.copy(), end: start.copy() } : { start: start.copy(), end: end.copy() }
    modelValue.value = { start: next.start, end: next.end }
    isEditing.value = false
    validModelValue.value = { start: next.start.copy(), end: next.end.copy() }
  } else modelValue.value = start ? { start: start.copy(), end: undefined } : { start: end?.copy(), end: undefined }
})
useEventListener(parentElement, 'keydown', (e: KeyboardEvent) => {
  if (e.key === 'Escape' && isEditing.value) {
    startValue.value = validModelValue.value.start?.copy()
    endValue.value = validModelValue.value.end?.copy()
  }
})

provideCalendar({
  range: true,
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
  isDateSelected: isSelected,
  isDateDisabled: rangeIsDateDisabled,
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
  startValue,
  endValue,
  modelValue: normalizedModelValue,
  focusedValue,
  lastPressedDateValue,
  highlightedRange,
  allowNonContiguousRanges,
  fixedDate,
  isSelectionStart,
  isSelectionEnd,
  isHighlightedStart,
  isHighlightedEnd,
  isSelectedDisabled,
  selectedFocusableDate,
})

onMounted(() => {
  if (props.initialFocus) handleCalendarInitialFocus(parentElement.value)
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
    <div style="border: 0px; clip: rect(0px, 0px, 0px, 0px); clip-path: inset(50%); height: 1px; margin: -1px; overflow: hidden; padding: 0px; position: absolute; white-space: nowrap; width: 1px">
      <div role="heading" aria-level="2">{{ fullCalendarLabel }}</div>
    </div>
    <slot :date="placeholder" :grid="grid" :weekDays="weekdays" :weekStartsOn="weekStartsOn" :locale="locale" :fixedWeeks="fixedWeeks" :modelValue="normalizedModelValue" />
  </Primitive>
</template>
