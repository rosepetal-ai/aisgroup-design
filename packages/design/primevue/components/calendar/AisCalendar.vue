<script setup lang="ts">
// The package's Calendar on PrimeVue's DatePicker (inline, unstyled): v-model and v-model:placeholder are ours'
// dates (@internationalized/date), PrimeVue's Date inside; `locale` sets its day and month names and its first day of
// the week. Its sections are drawn as ours (prime.ts): one header with ours' heading and buttons, a table per month.
// A press on the chosen day clears it unless preventDeselect, as ours; PrimeVue's keyboard model.
import type { HTMLAttributes, Ref } from 'vue'
import { CalendarDate, getLocalTimeZone, today } from '@internationalized/date'
import { computed, inject, nextTick, ref, watch } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { lucide } from '../lucide'
import { calendarPt, refocus as focusAgain, fromJs, heading, LocalDatePicker, navClass, overlayPt, PICKER, navIconClass, primeLocale, toJs, type DateValue } from './prime'

const ChevronLeftIcon = lucide('chevron-left')
const ChevronRightIcon = lucide('chevron-right')
const props = withDefaults(
  defineProps<{
    modelValue?: DateValue | DateValue[]
    defaultValue?: DateValue | DateValue[]
    placeholder?: DateValue
    defaultPlaceholder?: DateValue
    locale?: string
    weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6
    weekdayFormat?: 'narrow' | 'short' | 'long'
    numberOfMonths?: number
    pagedNavigation?: boolean
    preventDeselect?: boolean
    multiple?: boolean
    minValue?: DateValue
    maxValue?: DateValue
    isDateDisabled?: (date: DateValue) => boolean
    isDateUnavailable?: (date: DateValue) => boolean
    disabled?: boolean
    readonly?: boolean
    initialFocus?: boolean
    disableDaysOutsideCurrentView?: boolean
    calendarLabel?: string
    dir?: 'ltr' | 'rtl'
    class?: HTMLAttributes['class']
  }>(),
  { modelValue: undefined, defaultValue: undefined, placeholder: undefined, defaultPlaceholder: undefined, locale: 'en', weekStartsOn: undefined, weekdayFormat: 'narrow', numberOfMonths: 1, minValue: undefined, maxValue: undefined, isDateDisabled: undefined, isDateUnavailable: undefined, calendarLabel: undefined, dir: undefined, class: undefined },
)
const emit = defineEmits<{ 'update:modelValue': [value: DateValue | DateValue[] | undefined]; 'update:placeholder': [value: DateValue] }>()

// Vue's ref type unwraps a class, dropping @internationalized/date's private fields: the refs of dates keep their type
const inner = ref(props.defaultValue) as Ref<DateValue | DateValue[] | undefined>
const model = computed(() => (props.modelValue === undefined ? inner.value : props.modelValue))
function setModel(v: DateValue | DateValue[] | undefined) {
  inner.value = v
  emit('update:modelValue', v)
}
const list = computed(() => (model.value === undefined ? [] : Array.isArray(model.value) ? model.value : [model.value]))
const last = computed(() => list.value.at(-1))

// the month on show: PrimeVue's current month, ours' placeholder
const dp = ref<{ currentMonth: number; currentYear: number; $el: HTMLElement }>()
const start = props.placeholder ?? props.defaultPlaceholder ?? last.value ?? today(getLocalTimeZone())
const shown = computed(() => (dp.value ? new CalendarDate(dp.value.currentYear, dp.value.currentMonth + 1, 1) : new CalendarDate(start.year, start.month, 1)))
const show = (d: DateValue) => {
  if (!dp.value || (dp.value.currentYear === d.year && dp.value.currentMonth === d.month - 1)) return
  dp.value.currentYear = d.year
  dp.value.currentMonth = d.month - 1
}
watch(dp, () => show(start), { once: true })
watch(() => props.placeholder, (p) => p && show(p))
watch(shown, (m, before) => before && m.compare(before) !== 0 && emit('update:placeholder', m))
// the table's tab stop, as reka-ui's placeholder: the chosen day, else the day the keyboard reached
const stop = ref(start) as Ref<DateValue>
watch(last, (v) => v && (stop.value = v))

const lessThan = (a: DateValue, b?: DateValue) => !!b && a.compare(b) < 0
const rules = () => ({
  locale: props.locale,
  months: props.numberOfMonths,
  selected: (d: CalendarDate) => list.value.some((v) => v.year === d.year && v.month === d.month && v.day === d.day),
  disabled: (d: CalendarDate) => props.disabled || !!props.isDateDisabled?.(d) || lessThan(d, props.minValue) || (!!props.maxValue && lessThan(props.maxValue, d)),
  unavailable: (d: CalendarDate) => !!props.isDateUnavailable?.(d),
})
// a press (or Enter, Space) on the chosen day clears it and the month stays, its day keeping the focus, as ours
// (PrimeVue keeps the day, and with no value goes to today's month)
const refocus = (selector: string) => focusAgain(() => dp.value?.$el, selector)
const dayEvents = (d: CalendarDate, on: { selected: boolean }) => {
  const press = () => {
    const at = shown.value
    if (!props.multiple && !props.preventDeselect && !props.readonly && on.selected) {
      setModel(undefined)
      nextTick(() => (show(at), refocus(`[data-value='${d.toString()}']`)))
    }
  }
  const reach = (e: FocusEvent) => (e.currentTarget as HTMLElement).matches(':focus-visible') && (stop.value = d)
  return { onClick: press, onKeydown: (e: KeyboardEvent) => (e.code === 'Enter' || e.code === 'Space') && press(), onFocusin: reach }
}
const pt = calendarPt('calendar', rules, { day: dayEvents })
// the previous and next buttons keep the focus, and the tab stop goes to the first day on show, as ours
function nav(e: Event, go: (e: Event) => void, which: 'prev' | 'next') {
  go(e)
  refocus(`[data-slot=calendar-${which}-button]`)
  nextTick(() => (stop.value = shown.value))
}
// the days PrimeVue may not pick: those of the months on show (and around them) that ours disables or calls unavailable
const blocked = computed(() => {
  const r = rules()
  const out: Date[] = []
  for (let d = shown.value.subtract({ days: 7 }); d.compare(shown.value.add({ months: props.numberOfMonths, days: 7 })) < 0; d = d.add({ days: 1 })) if (props.isDateDisabled?.(d) || r.unavailable(d)) out.push(toJs(d))
  return out
})
function pick(v: Date | Date[] | null | undefined) {
  if (props.readonly) return
  if (Array.isArray(v)) return setModel(v.map((d, i) => fromJs(d, list.value[i])))
  setModel(v ? fromJs(v, last.value) : undefined)
  // in a date picker a pick closes it at once, as ours (PrimeVue's waits 150 ms)
  if (picker && dp.value) (dp.value as unknown as { overlayVisible: boolean }).overlayVisible = false
}
// PrimeVue's props as values that change only with ours: a new Date on each render would send it back to the value's month
const jsValue = computed(() => (props.multiple ? list.value.map(toJs) : last.value && toJs(last.value)))
const jsMin = computed(() => props.minValue && toJs(props.minValue))
const jsMax = computed(() => props.maxValue && toJs(props.maxValue))
const names = computed(() => primeLocale(props.locale, props.weekStartsOn, props.weekdayFormat))
const C = classes['calendar/Calendar']
const text = computed(() => heading(props.locale, shown.value, props.numberOfMonths))
const root = computed(() => ({ 'data-slot': 'calendar', 'aria-label': `${props.calendarLabel ?? 'Event Date'}, ${text.value}`, 'data-readonly': props.readonly ? '' : undefined, 'data-disabled': props.disabled ? '' : undefined, dir: props.dir, class: cn(C[0], props.class) }))
// in a date picker: PrimeVue's own overlay under the picker's button, which takes the focus back as it closes
const picker = inject(PICKER, null)
const Trigger = (p: { toggle: (e: Event) => void }) => picker?.trigger(p.toggle)
const allPt = computed(() => (picker ? { ...pt, ...overlayPt(picker, root.value, pt.calendarContainer) } : { ...pt, root: { ...root.value, class: cn('block', root.value.class) } }))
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
    :ais-locale="names"
    :ais-initial-focus="!!picker"
    :ais-tab-stop="stop.toString()"
    :model-value="jsValue"
    :selection-mode="multiple ? 'multiple' : 'single'"
    :number-of-months="numberOfMonths"
    :min-date="jsMin"
    :max-date="jsMax"
    :disabled-dates="blocked"
    :disabled="disabled"
    show-other-months
    :select-other-months="!disableDaysOutsideCurrentView"
    :pt="allPt"
    @update:model-value="pick"
    @show="picker && (picker.open.value = true)"
    @hide="closed"
  >
    <template v-if="picker" #dropdownbutton="{ toggleCallback }"><Trigger :toggle="toggleCallback" /></template>
    <template #header>
      <slot name="calendar-heading" :date="shown">
        <div data-slot="calendar-heading" :data-disabled="disabled ? '' : undefined" :class="classes['calendar/CalendarHeading'][0]">{{ text }}</div>
      </slot>
    </template>
    <template #prevbutton="{ actionCallback }">
      <button type="button" aria-label="Previous page" data-slot="calendar-prev-button" :disabled="disabled || (!!minValue && shown.compare(minValue.set({ day: 1 })) <= 0)" :class="cn(navClass('calendar', 'Prev'), 'absolute top-0 left-0')" @click="(e: Event) => nav(e, actionCallback, 'prev')">
        <slot name="calendar-prev-icon"><ChevronLeftIcon :class="navIconClass('calendar', 'Prev')" /></slot>
      </button>
    </template>
    <template #nextbutton="{ actionCallback }">
      <button type="button" aria-label="Next page" data-slot="calendar-next-button" :disabled="disabled || (!!maxValue && shown.add({ months: numberOfMonths }).compare(maxValue) > 0)" :class="cn(navClass('calendar', 'Next'), 'absolute top-0 right-0')" @click="(e: Event) => nav(e, actionCallback, 'next')">
        <slot name="calendar-next-icon"><ChevronRightIcon :class="navIconClass('calendar', 'Next')" /></slot>
      </button>
    </template>
    <template #footer>
      <!-- reka-ui's visually hidden heading of the calendar -->
      <div style="border: 0px; clip: rect(0px, 0px, 0px, 0px); clip-path: inset(50%); height: 1px; margin: -1px; overflow: hidden; padding: 0px; position: absolute; white-space: nowrap; width: 1px">
        <div role="heading" aria-level="2">{{ `${calendarLabel ?? 'Event Date'}, ${text}` }}</div>
      </div>
    </template>
  </LocalDatePicker>
</template>
