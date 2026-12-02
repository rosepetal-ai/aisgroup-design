// The keys on a day of reka-ui's CalendarCellTrigger and RangeCalendarCellTrigger: the arrows move a day or a week
// (paging when the day is in another month), Home and End to the week's ends, Page Up and Down a month (Shift: a
// year), Enter and Space pick it.
import { nextTick, type Ref } from 'vue'
import type { CalendarContext } from './context'
import { focusPagination, focusWeekBoundary, type DateValue } from './date'

/** The keys reka-ui listens to on a day (withKeys on the key). */
const DAY_KEYS = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' ', 'Enter', 'Home', 'End', 'PageUp', 'PageDown'])

export function useDayKeys(ctx: CalendarContext, day: () => DateValue, isDisabled: Ref<boolean>, changeDate: (e: KeyboardEvent) => void) {
  return (e: KeyboardEvent) => {
    if (!DAY_KEYS.has(e.key)) return
    if (isDisabled.value) return
    if ((e.code === 'Enter' || e.code === 'Space') && (e.ctrlKey || e.metaKey || e.altKey)) return
    e.preventDefault()
    e.stopPropagation()
    const parentElement = ctx.parentElement.value!
    const sign = ctx.dir.value === 'rtl' ? -1 : 1
    const bounds = { parentElement, baseDate: day(), minValue: ctx.minValue.value, maxValue: ctx.maxValue.value, onPlaceholderChange: ctx.onPlaceholderChange }
    const week = { ...bounds, locale: ctx.locale.value, weekStartsOn: ctx.weekStartsOn.value }
    const pages = { ...bounds, isYear: e.shiftKey, isOutsideVisibleView: ctx.isOutsideVisibleView, isNextButtonDisabled: ctx.isNextButtonDisabled, isPrevButtonDisabled: ctx.isPrevButtonDisabled, nextPage: ctx.nextPage, prevPage: ctx.prevPage }
    switch (e.code) {
      case 'ArrowRight':
        shiftFocus(day(), sign)
        break
      case 'ArrowLeft':
        shiftFocus(day(), -sign)
        break
      case 'ArrowUp':
        shiftFocus(day(), -7)
        break
      case 'ArrowDown':
        shiftFocus(day(), 7)
        break
      case 'Home':
        focusWeekBoundary({ ...week, boundary: 'start' })
        break
      case 'End':
        focusWeekBoundary({ ...week, boundary: 'end' })
        break
      case 'PageUp':
        focusPagination({ ...pages, isNext: false })
        break
      case 'PageDown':
        focusPagination({ ...pages, isNext: true })
        break
      case 'Enter':
      case 'Space':
        changeDate(e)
    }
    function shiftFocus(day: DateValue, add: number) {
      const candidateValue = day.add({ days: add })
      if ((ctx.minValue.value && candidateValue.compare(ctx.minValue.value) < 0) || (ctx.maxValue.value && candidateValue.compare(ctx.maxValue.value) > 0)) return
      const candidate = parentElement.querySelector<HTMLElement>(`[data-value='${candidateValue.toString()}']:not([data-outside-view])`)
      if (!candidate) {
        if (add > 0) {
          if (ctx.isNextButtonDisabled()) return
          ctx.nextPage()
        } else {
          if (ctx.isPrevButtonDisabled()) return
          ctx.prevPage()
        }
        nextTick(() => shiftFocus(day, add))
        return
      }
      if (candidate.hasAttribute('data-disabled')) return shiftFocus(candidateValue, add)
      ctx.onPlaceholderChange(candidateValue)
      candidate.focus()
    }
  }
}
