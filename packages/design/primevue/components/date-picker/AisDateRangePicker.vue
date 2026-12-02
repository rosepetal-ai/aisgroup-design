<script setup lang="ts">
// The package's DateRangePicker on PrimeVue's DatePicker with its own overlay: AisRangeCalendar, told by the picker's
// context, is the DatePicker (not inline, range, two months by default) whose dropdown button is ours (both ends
// written in the locale) and whose overlay is ours' popover content; it closes once both ends are set.
import type { HTMLAttributes } from 'vue'
import { DateFormatter, getLocalTimeZone } from '@internationalized/date'
import { computed, h, provide, ref } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { AisButton } from '../button'
import { PICKER, type DateRange, type DateValue } from '../calendar/prime'
import { lucide } from '../lucide'
import { AisRangeCalendar } from '../range-calendar'

const CalendarIcon = lucide('calendar')
const props = withDefaults(
  defineProps<{
    id?: string
    locale?: string
    placeholder?: string
    formatOptions?: Intl.DateTimeFormatOptions
    numberOfMonths?: number
    minValue?: DateValue
    maxValue?: DateValue
    isDateUnavailable?: (date: DateValue) => boolean
    disabled?: boolean
    class?: HTMLAttributes['class']
  }>(),
  { id: undefined, locale: 'en-GB', placeholder: 'Pick a date range', formatOptions: () => ({ dateStyle: 'medium' }), numberOfMonths: 2, minValue: undefined, maxValue: undefined, isDateUnavailable: undefined, class: undefined },
)
const value = defineModel<DateRange | undefined>()
const open = ref(false)
const C = classes['date-picker/DateRangePicker']
const formatter = computed(() => new DateFormatter(props.locale, props.formatOptions))
const label = computed(() => {
  const { start, end } = value.value ?? {}
  if (!start) return props.placeholder
  const zone = getLocalTimeZone()
  return end ? formatter.value.formatRange(start.toDate(zone), end.toDate(zone)) : formatter.value.format(start.toDate(zone))
})

provide(PICKER, {
  open,
  size: () => cn(C[0], props.class),
  trigger: (toggle) =>
    h(
      AisButton,
      {
        'data-slot': 'date-range-picker',
        id: props.id,
        variant: 'outline',
        disabled: props.disabled,
        'aria-haspopup': 'dialog',
        'aria-expanded': open.value,
        'data-state': open.value ? 'open' : 'closed',
        class: cn(C[0], 'w-full', !value.value?.start && C[1], props.class),
        onClick: toggle,
      },
      () => [h(CalendarIcon, { 'data-icon': 'inline-start' }), label.value],
    ),
})
</script>

<template>
  <AisRangeCalendar :model-value="value" :locale="locale" :number-of-months="numberOfMonths" :min-value="minValue" :max-value="maxValue" :is-date-unavailable="isDateUnavailable" @update:model-value="(range: DateRange) => (value = range)" />
</template>
