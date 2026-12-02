// reka-ui's useCalendar, useCalendarState and useRangeCalendarState: the months on show, paging, which days can be
// picked, the heading, the weekday names and what is selected.
import { isEqualMonth, isSameDay, isSameMonth } from '@internationalized/date'
import { computed, ref, watch, type Ref } from 'vue'
import { areAllDaysBetweenValid, createMonths, getDaysBetween, getDaysInMonth, isAfter, isBefore, isBetween, toDate, useDateFormatter, type DateValue } from './date'

type PageFn = (date: DateValue) => DateValue
type Matcher = (date: DateValue) => boolean

export function useCalendarState(props: { date: Ref<DateValue | DateValue[] | undefined>; isDateDisabled: Matcher; isDateUnavailable: Matcher }) {
  function isDateSelected(date: DateValue) {
    if (Array.isArray(props.date.value)) return props.date.value.some((d) => isSameDay(d, date))
    if (!props.date.value) return false
    return isSameDay(props.date.value, date)
  }
  const isInvalid = computed(() => {
    const list = Array.isArray(props.date.value) ? props.date.value : props.date.value ? [props.date.value] : []
    return list.some((d) => props.isDateDisabled(d) || props.isDateUnavailable(d))
  })
  const hasSelectedDate = computed(() => (Array.isArray(props.date.value) ? props.date.value.length > 0 : !!props.date.value))
  const isSelectedDateDisabled = computed(() => {
    if (Array.isArray(props.date.value)) return props.date.value.length ? props.date.value.some((d) => props.isDateDisabled(d)) : false
    if (!props.date.value) return false
    return !!props.isDateDisabled(props.date.value)
  })
  return { isDateSelected, isInvalid, hasSelectedDate, isSelectedDateDisabled }
}

function handleNextDisabled(last: DateValue, next: PageFn) {
  const first = next(last)
  const diff = first.compare(last)
  const duration: { day?: number; month?: number } = {}
  if (diff >= 7) duration.day = 1
  if (diff >= getDaysInMonth(last)) duration.month = 1
  return first.set({ ...duration })
}
function handlePrevDisabled(first: DateValue, prev: PageFn) {
  const last = prev(first)
  const diff = first.compare(last)
  const duration: { day?: number; month?: number } = {}
  if (diff >= 7) duration.day = 35
  if (diff >= getDaysInMonth(first)) duration.month = 13
  return last.set({ ...duration })
}

export function useCalendar(props: {
  locale: Ref<string>
  placeholder: Ref<DateValue>
  weekStartsOn: Ref<number>
  fixedWeeks: Ref<boolean>
  numberOfMonths: Ref<number>
  minValue: Ref<DateValue | undefined>
  maxValue: Ref<DateValue | undefined>
  disabled: Ref<boolean>
  weekdayFormat: Ref<Intl.DateTimeFormatOptions['weekday']>
  pagedNavigation: Ref<boolean>
  isDateDisabled?: Matcher
  isDateUnavailable?: Matcher
  calendarLabel: Ref<string | undefined>
  nextPage: Ref<PageFn | undefined>
  prevPage: Ref<PageFn | undefined>
}) {
  const formatter = useDateFormatter(props.locale.value)
  const headingFormatOptions = computed(() => {
    const options: Intl.DateTimeFormatOptions = { calendar: props.placeholder.value.calendar.identifier }
    if (props.placeholder.value.calendar.identifier === 'gregory' && props.placeholder.value.era === 'BC') options.era = 'short'
    return options
  })
  const build = (dateObj: DateValue) => createMonths({ dateObj, weekStartsOn: props.weekStartsOn.value, locale: props.locale.value, fixedWeeks: props.fixedWeeks.value, numberOfMonths: props.numberOfMonths.value })
  const grid = ref(build(props.placeholder.value)) as Ref<ReturnType<typeof createMonths>>
  const visibleView = computed(() => grid.value.map((month) => month.value))
  const isOutsideVisibleView = (date: DateValue) => !visibleView.value.some((month) => isEqualMonth(date, month))

  const isNextButtonDisabled = (nextPageFunc?: PageFn) => {
    if (!props.maxValue.value || !grid.value.length) return false
    if (props.disabled.value) return true
    const last = grid.value.at(-1)!.value
    if (!nextPageFunc && !props.nextPage.value) return isAfter(last.add({ months: 1 }).set({ day: 1 }), props.maxValue.value)
    return isAfter(handleNextDisabled(last, (nextPageFunc || props.nextPage.value)!), props.maxValue.value)
  }
  const isPrevButtonDisabled = (prevPageFunc?: PageFn) => {
    if (!props.minValue.value || !grid.value.length) return false
    if (props.disabled.value) return true
    const first = grid.value[0].value
    if (!prevPageFunc && !props.prevPage.value) return isBefore(first.subtract({ months: 1 }).set({ day: 35 }), props.minValue.value)
    return isBefore(handlePrevDisabled(first, (prevPageFunc || props.prevPage.value)!), props.minValue.value)
  }
  function isDateDisabled(date: DateValue) {
    if (props.isDateDisabled?.(date) || props.disabled.value) return true
    if (props.maxValue.value && isAfter(date, props.maxValue.value)) return true
    if (props.minValue.value && isBefore(date, props.minValue.value)) return true
    return false
  }
  const isDateUnavailable = (date: DateValue) => !!props.isDateUnavailable?.(date)
  const weekdays = computed(() => (grid.value.length ? grid.value[0].rows[0].map((date) => formatter.dayOfWeek(toDate(date), props.weekdayFormat.value)) : []))

  function page(nextPageFunc: PageFn | undefined, own: PageFn | undefined, months: number) {
    const firstDate = grid.value[0].value
    if (!nextPageFunc && !own) {
      const newGrid = build(firstDate.add({ months: props.pagedNavigation.value ? props.numberOfMonths.value * months : months }))
      grid.value = newGrid
      props.placeholder.value = newGrid[0].value.set({ day: 1 })
      return
    }
    const newGrid = build((nextPageFunc || own)!(firstDate))
    grid.value = newGrid
    const duration: { day?: number; month?: number } = {}
    if (!nextPageFunc) {
      const diff = months > 0 ? newGrid[0].value.compare(firstDate) : firstDate.compare(newGrid[0].value)
      if (diff >= getDaysInMonth(firstDate)) duration.day = 1
      if (diff >= 365) duration.month = 1
    }
    props.placeholder.value = newGrid[0].value.set({ ...duration })
  }
  const nextPage = (nextPageFunc?: PageFn) => page(nextPageFunc, props.nextPage.value, 1)
  const prevPage = (prevPageFunc?: PageFn) => page(prevPageFunc, props.prevPage.value, -1)

  watch(props.placeholder, (value) => {
    if (visibleView.value.some((month) => isEqualMonth(month, value))) return
    grid.value = build(value)
  })
  watch([props.locale, props.weekStartsOn, props.fixedWeeks, props.numberOfMonths], () => {
    grid.value = build(props.placeholder.value)
  })

  const headingValue = computed(() => {
    if (!grid.value.length) return ''
    if (props.locale.value !== formatter.getLocale()) formatter.setLocale(props.locale.value)
    if (grid.value.length === 1) return `${formatter.fullMonthAndYear(toDate(grid.value[0].value), headingFormatOptions.value)}`
    const start = toDate(grid.value[0].value)
    const end = toDate(grid.value.at(-1)!.value)
    const startName = formatter.fullMonth(start, headingFormatOptions.value)
    const endName = formatter.fullMonth(end, headingFormatOptions.value)
    const startYear = formatter.fullYear(start, headingFormatOptions.value)
    const endYear = formatter.fullYear(end, headingFormatOptions.value)
    return startYear === endYear ? `${startName} - ${endName} ${endYear}` : `${startName} ${startYear} - ${endName} ${endYear}`
  })
  const fullCalendarLabel = computed(() => `${props.calendarLabel.value ?? 'Event Date'}, ${headingValue.value}`)
  const isPlaceholderFocusable = computed(() => !(isDateDisabled(props.placeholder.value) || isDateUnavailable(props.placeholder.value) || isOutsideVisibleView(props.placeholder.value)))
  const firstFocusableDate = computed(() => {
    for (const month of grid.value) {
      if (props.minValue.value && isBefore(month.value, props.minValue.value)) continue
      const from = props.minValue.value && isSameMonth(props.minValue.value, month.value) ? props.minValue.value.day : 1
      for (let day = from; day <= getDaysInMonth(month.value); day++) {
        const date = month.value.set({ day })
        if (isDateDisabled(date) || isDateUnavailable(date)) continue
        return date
      }
    }
    return undefined
  })
  return { isDateDisabled, isDateUnavailable, isNextButtonDisabled, isPrevButtonDisabled, grid, weekdays, visibleView, isOutsideVisibleView, formatter, nextPage, prevPage, headingValue, fullCalendarLabel, isPlaceholderFocusable, firstFocusableDate }
}

export function useRangeCalendarState(props: {
  start: Ref<DateValue | undefined>
  end: Ref<DateValue | undefined>
  isDateDisabled: Matcher
  isDateUnavailable: Matcher
  isDateHighlightable?: Matcher
  focusedValue: Ref<DateValue | undefined>
  allowNonContiguousRanges: Ref<boolean>
  fixedDate: Ref<'start' | 'end' | undefined>
  maximumDays: Ref<number | undefined>
}) {
  const isStartInvalid = computed(() => !!props.start.value && props.isDateDisabled(props.start.value))
  const isEndInvalid = computed(() => !!props.end.value && props.isDateDisabled(props.end.value))
  const isInvalid = computed(() => isStartInvalid.value || isEndInvalid.value || (!!props.start.value && !!props.end.value && isBefore(props.end.value, props.start.value)))
  const isSelectionStart = (date: DateValue) => !!props.start.value && isSameDay(props.start.value, date)
  const isSelectionEnd = (date: DateValue) => !!props.end.value && isSameDay(props.end.value, date)
  const isSelected = (date: DateValue) => {
    if (props.start.value && isSameDay(props.start.value, date)) return true
    if (props.end.value && isSameDay(props.end.value, date)) return true
    if (props.end.value && props.start.value) return isBetween(date, props.start.value, props.end.value)
    return false
  }
  const rangeIsDateDisabled = (date: DateValue) => {
    if (props.isDateDisabled(date)) return true
    const max = props.maximumDays.value
    if (max) {
      if (props.start.value && props.end.value) {
        if (props.fixedDate.value) {
          const diff = getDaysBetween(props.start.value, props.end.value).length
          if (diff <= max) {
            const left = max - diff - 1
            return !isBetween(date, props.start.value.subtract({ days: left }), props.end.value.add({ days: left }))
          }
        }
        return false
      }
      if (props.start.value) return !isBetween(date, props.start.value.subtract({ days: max }), props.start.value.add({ days: max }))
    }
    return false
  }
  const isDateHighlightable = (date: DateValue) => !!props.isDateHighlightable?.(date)
  const highlightedRange = computed(() => {
    if (props.start.value && props.end.value && !props.fixedDate.value) return null
    if (!props.start.value || !props.focusedValue.value) return null
    const startFirst = isBefore(props.start.value, props.focusedValue.value)
    const start = startFirst ? props.start.value : props.focusedValue.value
    const end = startFirst ? props.focusedValue.value : props.start.value
    if (isSameDay(start, end)) return { start, end }
    if (props.maximumDays.value && !props.end.value) {
      const days = props.maximumDays.value
      const anchor = props.start.value
      if (!isBefore(props.focusedValue.value, anchor)) return { start: anchor, end: anchor.add({ days: days - 1 }) }
      return { start: anchor.subtract({ days: days - 1 }), end: anchor }
    }
    return areAllDaysBetweenValid(start, end, props.allowNonContiguousRanges.value ? () => false : props.isDateUnavailable, rangeIsDateDisabled, props.isDateHighlightable) ? { start, end } : null
  })
  const isHighlightedStart = (date: DateValue) => !!highlightedRange.value?.start && isSameDay(highlightedRange.value.start, date)
  const isHighlightedEnd = (date: DateValue) => !!highlightedRange.value?.end && isSameDay(highlightedRange.value.end, date)
  const hasSelectedDate = computed(() => !!(props.start.value || props.end.value))
  const isStartDateDisabled = computed(() => !!(props.start.value && props.isDateDisabled(props.start.value)))
  const isEndDateDisabled = computed(() => !!(props.end.value && props.isDateDisabled(props.end.value)))
  const isSelectedDisabled = computed(() => {
    const hasStart = !!props.start.value
    const hasEnd = !!props.end.value
    if (!hasStart && !hasEnd) return false
    if (hasStart && hasEnd) return isStartDateDisabled.value && isEndDateDisabled.value
    return (hasStart && isStartDateDisabled.value) || (hasEnd && isEndDateDisabled.value)
  })
  const selectedFocusableDate = computed(() => {
    if (props.start.value && !isStartDateDisabled.value) return props.start.value
    if (props.end.value && !isEndDateDisabled.value) return props.end.value
    return undefined
  })
  return { isInvalid, isSelected, isDateHighlightable, highlightedRange, isSelectionStart, isSelectionEnd, isHighlightedStart, isHighlightedEnd, isDateDisabled: rangeIsDateDisabled, hasSelectedDate, isSelectedDisabled, selectedFocusableDate }
}
