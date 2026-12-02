// What a CalendarRoot or a RangeCalendarRoot gives the parts inside it. The parts the two calendars share (header,
// heading, grid, cells, paging buttons) read the fields both have; each cell trigger reads its own calendar's.
import type { ComputedRef, Ref } from 'vue'
import { createContext } from '../primitive'
import type { DateFormatterApi, DateMonth, DateRange, DateValue } from './date'

type PageFn = (date: DateValue) => DateValue

export interface CalendarContext {
  range: boolean
  locale: Ref<string>
  dir: Ref<'ltr' | 'rtl'>
  formatter: DateFormatterApi
  placeholder: Ref<DateValue>
  disabled: Ref<boolean>
  readonly: Ref<boolean>
  preventDeselect: Ref<boolean>
  weekStartsOn: Ref<number>
  minValue: Ref<DateValue | undefined>
  maxValue: Ref<DateValue | undefined>
  grid: Ref<DateMonth[]>
  headingValue: ComputedRef<string>
  disableDaysOutsideCurrentView: Ref<boolean>
  parentElement: Ref<HTMLElement | undefined>
  /** selected: the value's day, or a day of the range */
  isDateSelected: (date: DateValue) => boolean
  isDateDisabled: (date: DateValue) => boolean
  isDateUnavailable: (date: DateValue) => boolean
  isOutsideVisibleView: (date: DateValue) => boolean
  isNextButtonDisabled: (fn?: PageFn) => boolean
  isPrevButtonDisabled: (fn?: PageFn) => boolean
  nextPage: (fn?: PageFn) => void
  prevPage: (fn?: PageFn) => void
  onPlaceholderChange: (date: DateValue) => void
  isPlaceholderFocusable: ComputedRef<boolean>
  firstFocusableDate: ComputedRef<DateValue | undefined>
  hasSelectedDate: ComputedRef<boolean>
  // CalendarRoot
  onDateChange?: (date: DateValue) => void
  isSelectedDateDisabled?: ComputedRef<boolean>
  // RangeCalendarRoot
  startValue?: Ref<DateValue | undefined>
  endValue?: Ref<DateValue | undefined>
  modelValue?: ComputedRef<DateRange>
  focusedValue?: Ref<DateValue | undefined>
  lastPressedDateValue?: Ref<DateValue | undefined>
  highlightedRange?: ComputedRef<{ start: DateValue; end: DateValue } | null>
  allowNonContiguousRanges?: Ref<boolean>
  fixedDate?: Ref<'start' | 'end' | undefined>
  isSelectionStart?: (date: DateValue) => boolean
  isSelectionEnd?: (date: DateValue) => boolean
  isHighlightedStart?: (date: DateValue) => boolean
  isHighlightedEnd?: (date: DateValue) => boolean
  isSelectedDisabled?: ComputedRef<boolean>
  selectedFocusableDate?: ComputedRef<DateValue | undefined>
}

export const [useCalendar, provideCalendar] = createContext<CalendarContext>(['CalendarRoot', 'RangeCalendarRoot'])

