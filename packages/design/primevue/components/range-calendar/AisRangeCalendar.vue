<script setup lang="ts">
// The package's RangeCalendar on PrimeVue's DatePicker (inline, range selection, unstyled): it draws the months
// (`numberOfMonths` side by side under one header), moves through them and takes the presses, with its keyboard
// model. The range is ours (v-model { start, end } of @internationalized/date): reka-ui's picks (the first press the
// start, the second the end, in either order; a press on a lone start clears it), the days between highlighted
// while the pointer or the focus is on another day, Escape back to the last whole range.
import type { HTMLAttributes, Ref } from 'vue'
import { CalendarDate, getLocalTimeZone, isSameDay, today } from '@internationalized/date'
import { computed, inject, nextTick, ref, watch } from 'vue'
import { cn } from '../../../lib/utils'
import { calendarPt, refocus as focusAgain, heading, LocalDatePicker, navClass, overlayPt, PICKER, navIconClass, primeLocale, type DateRange, type DateValue } from '../calendar/prime'
import { classes } from '../classes'
import { lucide } from '../lucide'

const ChevronLeftIcon = lucide('chevron-left')
const ChevronRightIcon = lucide('chevron-right')
const props = withDefaults(
  defineProps<{
    modelValue?: DateRange | null
    defaultValue?: DateRange
    placeholder?: DateValue
    defaultPlaceholder?: DateValue
    locale?: string
    weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6
    weekdayFormat?: 'narrow' | 'short' | 'long'
    numberOfMonths?: number
    preventDeselect?: boolean
    allowNonContiguousRanges?: boolean
    fixedDate?: 'start' | 'end'
    minValue?: DateValue
    maxValue?: DateValue
    isDateDisabled?: (date: DateValue) => boolean
    isDateUnavailable?: (date: DateValue) => boolean
    disabled?: boolean
    readonly?: boolean
    disableDaysOutsideCurrentView?: boolean
    calendarLabel?: string
    dir?: 'ltr' | 'rtl'
    class?: HTMLAttributes['class']
  }>(),
  { modelValue: undefined, defaultValue: undefined, placeholder: undefined, defaultPlaceholder: undefined, locale: 'en', weekStartsOn: undefined, weekdayFormat: 'narrow', numberOfMonths: 1, fixedDate: undefined, minValue: undefined, maxValue: undefined, isDateDisabled: undefined, isDateUnavailable: undefined, calendarLabel: undefined, dir: undefined, class: undefined },
)
const emit = defineEmits<{ 'update:modelValue': [range: DateRange]; 'update:validModelValue': [range: DateRange]; 'update:placeholder': [date: DateValue]; 'update:startValue': [date: DateValue | undefined] }>()

const none = (): DateRange => ({ start: undefined, end: undefined })
// Vue's ref type unwraps a class, dropping @internationalized/date's private fields: the refs of dates keep their type
const inner = ref(props.defaultValue ?? none()) as Ref<DateRange>
const model = computed<DateRange>(() => (props.modelValue === undefined ? inner.value : props.modelValue ?? none()))
const setModel = (v: DateRange) => {
  inner.value = v
  emit('update:modelValue', v)
}
// reka-ui's editing state: the ends as picked, the last whole range, the day under the pointer or the focus
const start = ref(model.value.start) as Ref<DateValue | undefined>
const end = ref(model.value.end) as Ref<DateValue | undefined>
const valid = ref({ ...model.value }) as Ref<DateRange>
const editing = ref(false)
const focused = ref<DateValue>() as Ref<DateValue | undefined>
const same = (a?: DateValue, b?: DateValue) => !!a && !!b && isSameDay(a, b)
watch(model, (v) => {
  if (!(same(v.start, start.value) || (!v.start && !start.value))) start.value = v.start?.copy()
  if (!(same(v.end, end.value) || (!v.end && !end.value))) end.value = v.end?.copy()
})
watch([start, end], ([s, e]) => {
  const v = model.value
  if (v.start && v.end && s && e && same(v.start, s) && same(v.end, e)) return
  editing.value = true
  if (s && e) {
    const next = e.compare(s) < 0 ? { start: e.copy(), end: s.copy() } : { start: s.copy(), end: e.copy() }
    setModel(next)
    editing.value = false
    valid.value = { ...next }
    emit('update:validModelValue', next)
  } else setModel(s ? { start: s.copy(), end: undefined } : { start: e?.copy(), end: undefined })
})
watch(start, (s) => emit('update:startValue', s))

// the months on show: PrimeVue's current month; a new start out of view brings its month
const dp = ref<{ currentMonth: number; currentYear: number; $el: HTMLElement; onPrevButtonClick: (e: Event) => void; onNextButtonClick: (e: Event) => void }>()
const first = props.placeholder ?? props.defaultPlaceholder ?? model.value.start ?? today(getLocalTimeZone())
// the table's tab stop, as reka-ui's placeholder: the start once picked, else the day the keyboard reached
const stop = ref(first) as Ref<DateValue>
watch(start, (s) => s && (stop.value = s))
const shown = computed(() => (dp.value ? new CalendarDate(dp.value.currentYear, dp.value.currentMonth + 1, 1) : new CalendarDate(first.year, first.month, 1)))
const inView = (d: DateValue) => d.compare(shown.value) >= 0 && d.compare(shown.value.add({ months: props.numberOfMonths })) < 0
const show = (d: DateValue) => {
  if (!dp.value || (dp.value.currentYear === d.year && dp.value.currentMonth === d.month - 1)) return
  dp.value.currentYear = d.year
  dp.value.currentMonth = d.month - 1
}
watch(dp, () => show(first), { once: true })
watch(() => props.placeholder, (p) => p && show(p))
watch(start, (s) => s && !inView(s) && show(s))
watch(shown, (m, before) => before && m.compare(before) !== 0 && emit('update:placeholder', m))

const lessThan = (a: DateValue, b?: DateValue) => !!b && a.compare(b) < 0
const isDisabled = (d: CalendarDate) => props.disabled || !!props.isDateDisabled?.(d) || lessThan(d, props.minValue) || (!!props.maxValue && lessThan(props.maxValue, d))
const isUnavailable = (d: CalendarDate) => !!props.isDateUnavailable?.(d)
const isSelected = (d: CalendarDate) => same(start.value, d) || same(end.value, d) || (!!start.value && !!end.value && d.compare(start.value) > 0 && d.compare(end.value) < 0)
const highlighted = computed(() => {
  if ((start.value && end.value && !props.fixedDate) || !start.value || !focused.value) return null
  return start.value.compare(focused.value) < 0 ? { start: start.value, end: focused.value } : { start: focused.value, end: start.value }
})
const shownIf = (on: boolean, d: CalendarDate) => on && (props.allowNonContiguousRanges || !isUnavailable(d))
const rules = () => ({
  locale: props.locale,
  months: props.numberOfMonths,
  selected: (d: CalendarDate) => shownIf(isSelected(d), d),
  disabled: isDisabled,
  unavailable: isUnavailable,
  more: (d: CalendarDate) => {
    const h = highlighted.value
    const on = !!h && d.compare(h.start) >= 0 && d.compare(h.end) <= 0
    return {
      'aria-pressed': shownIf(isSelected(d), d) ? true : undefined,
      'data-highlighted': shownIf(on, d) ? '' : undefined,
      'data-selection-start': same(start.value, d) ? true : undefined,
      'data-selection-end': same(end.value, d) ? true : undefined,
      'data-highlighted-start': same(h?.start, d) ? true : undefined,
      'data-highlighted-end': same(h?.end, d) ? true : undefined,
      'data-outside-visible-view': inView(d) ? undefined : '',
    }
  },
})

// reka-ui's picks on a press, Enter or Space; PrimeVue's own range is left aside
const last = ref<DateValue>() as Ref<DateValue | undefined>
function pick(e: Event, date: CalendarDate) {
  if (props.readonly || isDisabled(date) || isUnavailable(date)) return
  if (start.value && highlighted.value === null) {
    if (same(date, start.value) && !props.preventDeselect && !end.value) {
      start.value = undefined
      last.value = date.copy()
      return
    } else if (!end.value) {
      e.preventDefault()
      if (last.value && same(last.value, date)) start.value = date.copy()
      last.value = date.copy()
      return
    }
  }
  last.value = date.copy()
  if (start.value && end.value && same(start.value, end.value) && same(start.value, date) && !props.preventDeselect) {
    start.value = undefined
    end.value = undefined
    return
  }
  if (!start.value) start.value = date.copy()
  else if (!end.value) end.value = date.copy()
  else if (!props.fixedDate) {
    end.value = undefined
    start.value = date.copy()
  } else if (props.fixedDate === 'start') {
    if (date.compare(start.value) < 0) start.value = date.copy()
    else end.value = date.copy()
  } else if (date.compare(end.value) > 0) end.value = date.copy()
  else start.value = date.copy()
}
const refocus = (selector: string) => focusAgain(() => dp.value?.$el, selector)
const hover = (d: CalendarDate) => !isDisabled(d) && !isUnavailable(d) && (focused.value = d)
const reach = (e: FocusEvent, d: CalendarDate) => (hover(d), (e.currentTarget as HTMLElement).matches(':focus-visible') && (stop.value = d))
const dayEvents = (d: CalendarDate) => {
  const press = (e: Event) => pick(e, d)
  return { onClick: press, onKeydown: (e: KeyboardEvent) => (e.code === 'Enter' || e.code === 'Space') && press(e), onMouseenter: () => hover(d), onFocusin: (e: FocusEvent) => reach(e, d) }
}
const pt = calendarPt('range-calendar', rules, { day: dayEvents })
// Escape while a range is half picked goes back to the last whole one
function escape(e: KeyboardEvent) {
  if (e.key !== 'Escape' || !editing.value) return
  start.value = valid.value.start?.copy()
  end.value = valid.value.end?.copy()
}
const nav = (e: Event, next: boolean) => {
  if (next) dp.value?.onNextButtonClick(e)
  else dp.value?.onPrevButtonClick(e)
  refocus(`[data-slot=range-calendar-${next ? 'next' : 'prev'}-button]`)
  nextTick(() => (stop.value = shown.value))
}
const blocked = computed(() => {
  const out: Date[] = []
  for (let d = shown.value.subtract({ days: 7 }); d.compare(shown.value.add({ months: props.numberOfMonths, days: 7 })) < 0; d = d.add({ days: 1 })) if (props.isDateDisabled?.(d) || isUnavailable(d)) out.push(d.toDate(getLocalTimeZone()))
  return out
})
const jsMin = computed(() => props.minValue?.toDate(getLocalTimeZone()))
const jsMax = computed(() => props.maxValue?.toDate(getLocalTimeZone()))
const names = computed(() => primeLocale(props.locale, props.weekStartsOn, props.weekdayFormat))
const text = computed(() => heading(props.locale, shown.value, props.numberOfMonths))
const label = computed(() => `${props.calendarLabel ?? 'Event Date'}, ${text.value}`)
const root = computed(() => ({ 'data-slot': 'range-calendar', 'aria-label': label.value, 'data-readonly': props.readonly ? '' : undefined, 'data-disabled': props.disabled ? '' : undefined, dir: props.dir, class: cn(classes['range-calendar/RangeCalendar'][0], props.class), onKeydown: escape }))
// in a date picker: PrimeVue's own overlay under the picker's button, closed once both ends are set; the button takes
// the focus back as it closes
const picker = inject(PICKER, null)
const Trigger = (p: { toggle: (e: Event) => void }) => picker?.trigger(p.toggle)
const allPt = computed(() => {
  const days = { ...pt, dayView: { ...pt.dayView, onMouseleave: () => (focused.value = undefined) } }
  return picker ? { ...days, ...overlayPt(picker, root.value, pt.calendarContainer) } : { ...days, root: { ...root.value, class: cn('block', root.value.class) } }
})
watch(model, (v) => picker && v.start && v.end && editing.value === false && dp.value && ((dp.value as unknown as { overlayVisible: boolean }).overlayVisible = false))
function closed() {
  if (!picker) return
  picker.open.value = false
  const a = document.activeElement
  if (a === document.body || !(a instanceof HTMLElement) || !a.offsetParent) dp.value?.$el.querySelector<HTMLElement>('button')?.focus()
}
</script>

<template>
  <LocalDatePicker
    ref="dp"
    :inline="!picker"
    :show-icon="!!picker"
    icon-display="button"
    unstyled
    selection-mode="range"
    :ais-locale="names"
    :ais-initial-focus="!!picker"
    :ais-tab-stop="stop.toString()"
    :number-of-months="numberOfMonths"
    :min-date="jsMin"
    :max-date="jsMax"
    :disabled-dates="blocked"
    :disabled="disabled"
    show-other-months
    :select-other-months="!disableDaysOutsideCurrentView"
    :pt="allPt"
    @show="picker && (picker.open.value = true)"
    @hide="closed"
  >
    <template v-if="picker" #dropdownbutton="{ toggleCallback }"><Trigger :toggle="toggleCallback" /></template>
    <template #header>
      <!-- reka-ui's visually hidden heading of the calendar, first in it as ours (the later months' headers are hidden) -->
      <div style="border: 0px; clip: rect(0px, 0px, 0px, 0px); clip-path: inset(50%); height: 1px; margin: -1px; overflow: hidden; padding: 0px; position: absolute; white-space: nowrap; width: 1px">
        <div role="heading" aria-level="2">{{ label }}</div>
      </div>
      <div data-slot="range-calendar-heading" :data-disabled="disabled ? '' : undefined" :class="classes['range-calendar/RangeCalendarHeading'][0]">{{ text }}</div>
      <div :class="classes['range-calendar/RangeCalendar'][1]">
        <button type="button" aria-label="Previous page" data-slot="range-calendar-prev-button" :disabled="disabled || (!!minValue && shown.compare(minValue.set({ day: 1 })) <= 0)" :class="navClass('range-calendar', 'Prev')" @click="nav($event, false)">
          <ChevronLeftIcon :class="navIconClass('range-calendar', 'Prev')" />
        </button>
        <button type="button" aria-label="Next page" data-slot="range-calendar-next-button" :disabled="disabled || (!!maxValue && shown.add({ months: numberOfMonths }).compare(maxValue) > 0)" :class="navClass('range-calendar', 'Next')" @click="nav($event, true)">
          <ChevronRightIcon :class="navIconClass('range-calendar', 'Next')" />
        </button>
      </div>
    </template>
    <!-- elements, so PrimeVue does not fall back to its own buttons: ours are in the header -->
    <template #prevbutton><span hidden /></template>
    <template #nextbutton><span hidden /></template>
  </LocalDatePicker>
</template>
