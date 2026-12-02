// The date helpers of reka-ui's Calendar and RangeCalendar, on @internationalized/date as reka-ui's: the month grid,
// the comparisons, the default date, the formatter and the keyboard moves between days.
import type { DateValue } from '@internationalized/date'
import { CalendarDate, createCalendar, DateFormatter, endOfMonth, getDayOfWeek, getLocalTimeZone, startOfMonth, toCalendar, toCalendarDate, ZonedDateTime } from '@internationalized/date'
import { nextTick, ref } from 'vue'

export type { DateValue }
export interface DateRange { start: DateValue | undefined; end: DateValue | undefined }
export interface DateMonth { value: DateValue; cells: DateValue[]; rows: DateValue[][] }

export const toDate = (date: DateValue, tz = getLocalTimeZone()) => (date instanceof ZonedDateTime ? date.toDate() : date.toDate(tz))
export const getDaysInMonth = (date: DateValue) => date.set({ day: 100 }).day
export const isBefore = (a: DateValue, b: DateValue) => a.compare(b) < 0
export const isAfter = (a: DateValue, b: DateValue) => a.compare(b) > 0
export const isBetween = (date: DateValue, start: DateValue, end: DateValue) => isAfter(date, start) && isBefore(date, end)
export const isBetweenInclusive = (date: DateValue, start: DateValue, end: DateValue) => date.compare(start) >= 0 && date.compare(end) <= 0

/** The first day of the week on or before `date`; `firstDayOfWeek` counts from Sunday, as reka-ui's. */
export function getLastFirstDayOfWeek(date: DateValue, firstDayOfWeek: number, locale: string) {
  const day = getDayOfWeek(date, locale, 'sun')
  if (firstDayOfWeek > day) return date.subtract({ days: day + 7 - firstDayOfWeek })
  if (firstDayOfWeek === day) return date
  return date.subtract({ days: day - firstDayOfWeek })
}
/** The last day of the week on or after `date`. */
export function getNextLastDayOfWeek(date: DateValue, firstDayOfWeek: number, locale: string) {
  const day = getDayOfWeek(date, locale, 'sun')
  const last = firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1
  if (day === last) return date
  if (day > last) return date.add({ days: 7 - day + last })
  return date.add({ days: last - day })
}

export function getDaysBetween(start: DateValue, end: DateValue) {
  const days: DateValue[] = []
  let current = start.add({ days: 1 })
  while (current.compare(end) < 0) {
    days.push(current)
    current = current.add({ days: 1 })
  }
  return days
}

const chunk = <T>(list: T[], size: number) => Array.from({ length: Math.ceil(list.length / size) }, (_, i) => list.slice(i * size, i * size + size))

interface MonthOptions { dateObj: DateValue; weekStartsOn: number; fixedWeeks: boolean; locale: string; numberOfMonths?: number }
function createMonth({ dateObj, weekStartsOn, fixedWeeks, locale }: MonthOptions): DateMonth {
  const days = Array.from({ length: getDaysInMonth(dateObj) }, (_, i) => dateObj.set({ day: i + 1 }))
  const first = startOfMonth(dateObj)
  const last = endOfMonth(dateObj)
  const before = getDaysBetween(getLastFirstDayOfWeek(first, weekStartsOn, locale).subtract({ days: 1 }), first)
  const after = getDaysBetween(last, getNextLastDayOfWeek(last, weekStartsOn, locale).add({ days: 1 }))
  const total = before.length + days.length + after.length
  if (fixedWeeks && total < 42) {
    const from = after.at(-1) ?? endOfMonth(dateObj)
    after.push(...Array.from({ length: 42 - total }, (_, i) => from.add({ days: i + 1 })))
  }
  const cells = before.concat(days, after)
  return { value: dateObj, cells, rows: chunk(cells, 7) }
}
/** The months on show from `dateObj`, each with its weeks of seven days (days of the months around included). */
export function createMonths({ numberOfMonths, dateObj, ...month }: MonthOptions) {
  const months = [createMonth({ ...month, dateObj })]
  for (let i = 1; i < (numberOfMonths || 1); i++) months.push(createMonth({ ...month, dateObj: dateObj.add({ months: i }) }))
  return months
}

/** The locale's first day of the week, counted from Sunday. */
export function getWeekStartsOn(locale: string) {
  return (1 - getDayOfWeek(new CalendarDate(2025, 1, 6), locale) + 7) % 7
}

/** The date a calendar opens on: the value, else the placeholder, else today in the locale's calendar. */
export function getDefaultDate({ defaultValue, defaultPlaceholder, locale = 'en' }: { defaultValue?: DateValue | DateValue[] | null; defaultPlaceholder?: DateValue; locale?: string }): DateValue {
  if (Array.isArray(defaultValue) && defaultValue.length) return defaultValue.at(-1)!.copy()
  if (defaultValue && !Array.isArray(defaultValue)) return defaultValue.copy()
  if (defaultPlaceholder) return defaultPlaceholder.copy()
  const date = new Date()
  const calendar = createCalendar(new DateFormatter(locale).resolvedOptions().calendar as Parameters<typeof createCalendar>[0])
  return toCalendar(new CalendarDate(date.getFullYear(), date.getMonth() + 1, date.getDate()), calendar)
}

/** Whether two selections are the same days (a new object for the same day is the same selection). */
export function isSameDateSelection(left: unknown, right: unknown, same: (a: DateValue, b: DateValue) => boolean) {
  if (left === right) return true
  if (Array.isArray(left) || Array.isArray(right)) {
    if (!Array.isArray(left) || !Array.isArray(right) || left.length !== right.length) return false
    return left.every((item, i) => !!right[i] && same(item, right[i]))
  }
  if (!left || !right) return false
  return same(left as DateValue, right as DateValue)
}
export const focusedDateValue = (value: DateValue | DateValue[] | undefined) => (Array.isArray(value) ? value.at(-1) : value)

export function areAllDaysBetweenValid(start: DateValue, end: DateValue, isUnavailable?: (d: DateValue) => boolean, isDisabled?: (d: DateValue) => boolean, isHighlightable?: (d: DateValue) => boolean) {
  if (isUnavailable === undefined && isDisabled === undefined && isHighlightable === undefined) return true
  let current = start.add({ days: 1 })
  if ((isDisabled?.(current) || isUnavailable?.(current)) && !isHighlightable?.(current)) return false
  while (current.compare(end) < 0) {
    current = current.add({ days: 1 })
    if ((isDisabled?.(current) || isUnavailable?.(current)) && !isHighlightable?.(current)) return false
  }
  return true
}

/** On open with `initialFocus`: the selected day, else today, else the first day that can be picked. */
export function handleCalendarInitialFocus(calendar: HTMLElement | undefined) {
  const el = calendar?.querySelector<HTMLElement>('[data-selected]') ?? calendar?.querySelector<HTMLElement>('[data-today]') ?? calendar?.querySelector<HTMLElement>('[data-value]:not([data-outside-view]):not([data-disabled])')
  el?.focus()
}

/** reka-ui's useDateFormatter, the part the calendars use. */
export function useDateFormatter(initialLocale: string) {
  const locale = ref(initialLocale)
  const format = (date: Date, options: Intl.DateTimeFormatOptions) => new DateFormatter(locale.value, options).format(date)
  return {
    getLocale: () => locale.value,
    setLocale: (value: string) => (locale.value = value),
    custom: format,
    fullMonthAndYear: (date: Date, options: Intl.DateTimeFormatOptions = {}) => format(date, { month: 'long', year: 'numeric', ...options }),
    fullMonth: (date: Date, options: Intl.DateTimeFormatOptions = {}) => format(date, { month: 'long', ...options }),
    fullYear: (date: Date, options: Intl.DateTimeFormatOptions = {}) => format(date, { year: 'numeric', ...options }),
    dayOfWeek: (date: Date, length: Intl.DateTimeFormatOptions['weekday'] = 'narrow') => format(date, { weekday: length }),
  }
}
export type DateFormatterApi = ReturnType<typeof useDateFormatter>

// --- Keys: Home and End to the week's ends, Page Up and Down a month (a year with Shift), past disabled days
const MAX_FOCUS_RETRIES = 24
type PageFn = (date: DateValue) => DateValue
interface FocusOptions {
  parentElement: HTMLElement
  baseDate: DateValue
  minValue?: DateValue
  maxValue?: DateValue
  onPlaceholderChange: (date: DateValue) => void
}
interface TargetOptions extends FocusOptions { target: DateValue; directionSign: number; allowOutsideView?: boolean }

const compareDay = (date: DateValue, reference: DateValue) => toCalendarDate(date).compare(toCalendarDate(reference))
function setDay(date: DateValue, bound: DateValue) {
  const day = toCalendar(toCalendarDate(bound), date.calendar)
  return date.set({ era: day.era, year: day.year, month: day.month, day: day.day } as never)
}
function clampTargetDate(date: DateValue, minValue?: DateValue, maxValue?: DateValue) {
  let day = date
  if (minValue && compareDay(day, minValue) < 0) day = setDay(day, minValue)
  if (maxValue && compareDay(day, maxValue) > 0) day = setDay(day, maxValue)
  return day
}
function tryFocusDate(parent: HTMLElement, target: DateValue, sign: number, retries: number, options: TargetOptions) {
  if (retries >= MAX_FOCUS_RETRIES) return
  const selector = `[data-value='${target.toString()}']`
  const day = parent.querySelector<HTMLElement>(`${selector}:not([data-outside-view])`) ?? (options.allowOutsideView ? parent.querySelector<HTMLElement>(selector) : null)
  if (!day) {
    nextTick(() => tryFocusDate(parent, target, sign, retries + 1, options))
    return
  }
  if (day.hasAttribute('data-disabled') || day.hasAttribute('data-unavailable')) {
    if (!sign) return
    const next = clampTargetDate(target.add({ days: sign }), options.minValue, options.maxValue)
    if (next.compare(target) === 0) return
    options.onPlaceholderChange(next)
    nextTick(() => tryFocusDate(parent, next, sign, retries + 1, options))
    return
  }
  if (options.allowOutsideView && day.hasAttribute('data-outside-view') && !day.hasAttribute('tabindex')) day.setAttribute('tabindex', '-1')
  day.focus()
}
function focusDate(options: TargetOptions) {
  const target = clampTargetDate(options.target, options.minValue, options.maxValue)
  const atMin = options.minValue && compareDay(target, options.minValue) === 0
  const atMax = options.maxValue && compareDay(target, options.maxValue) === 0
  let sign = 0
  if (!(atMin || atMax)) sign = options.allowOutsideView ? -options.directionSign : options.directionSign
  else if (atMin && options.directionSign < 0) sign = 1
  else if (atMax && options.directionSign > 0) sign = -1
  options.onPlaceholderChange(target)
  nextTick(() => tryFocusDate(options.parentElement, target, sign, 0, options))
}
export function focusWeekBoundary(options: FocusOptions & { boundary: 'start' | 'end'; locale: string; weekStartsOn: number }) {
  const { baseDate, boundary, locale, weekStartsOn } = options
  const target = boundary === 'start' ? getLastFirstDayOfWeek(baseDate, weekStartsOn, locale) : getNextLastDayOfWeek(baseDate, weekStartsOn, locale)
  focusDate({ ...options, target, directionSign: boundary === 'start' ? -1 : 1, allowOutsideView: true })
}
export function focusPagination(
  options: FocusOptions & {
    isNext: boolean
    isYear: boolean
    isOutsideVisibleView: (date: DateValue) => boolean
    isNextButtonDisabled: (fn?: PageFn) => boolean
    isPrevButtonDisabled: (fn?: PageFn) => boolean
    nextPage: (fn?: PageFn) => void
    prevPage: (fn?: PageFn) => void
  },
) {
  const { baseDate, isNext, isYear } = options
  const amount = isNext ? 1 : -1
  const moved = baseDate.add(isYear ? { years: amount } : { months: amount })
  const target = clampTargetDate(moved.set({ day: Math.min(baseDate.day, getDaysInMonth(moved)) }), options.minValue, options.maxValue)
  const page: PageFn = (date) => (isYear ? date.add({ years: amount }) : date.add({ months: amount })).set({ day: 1 })
  if (options.isOutsideVisibleView(target)) {
    if (isNext && !options.isNextButtonDisabled(page)) options.nextPage(page)
    else if (!isNext && !options.isPrevButtonDisabled(page)) options.prevPage(page)
  }
  focusDate({ ...options, target, directionSign: amount })
}
