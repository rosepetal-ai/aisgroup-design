<script setup lang="ts">
// The package's DatePicker on PrimeVue's DatePicker with its own overlay: AisCalendar, told by the picker's context,
// is the DatePicker (not inline) whose dropdown button is ours (an outline button with the date written in the
// locale, or the placeholder) and whose overlay is ours' popover content under it; a pick closes it.
import type { HTMLAttributes } from 'vue'
import { DateFormatter, getLocalTimeZone } from '@internationalized/date'
import { computed, h, provide, ref } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { AisButton } from '../button'
import { AisCalendar } from '../calendar'
import { PICKER, type DateValue } from '../calendar/prime'
import { lucide } from '../lucide'

const CalendarIcon = lucide('calendar')
const props = withDefaults(
  defineProps<{
    id?: string
    locale?: string
    placeholder?: string
    formatOptions?: Intl.DateTimeFormatOptions
    minValue?: DateValue
    maxValue?: DateValue
    isDateUnavailable?: (date: DateValue) => boolean
    disabled?: boolean
    class?: HTMLAttributes['class']
  }>(),
  { id: undefined, locale: 'en-GB', placeholder: 'Pick a date', formatOptions: () => ({ dateStyle: 'medium' }), minValue: undefined, maxValue: undefined, isDateUnavailable: undefined, class: undefined },
)
const value = defineModel<DateValue | undefined>()
const open = ref(false)
const C = classes['date-picker/DatePicker']
const formatter = computed(() => new DateFormatter(props.locale, props.formatOptions))

provide(PICKER, {
  open,
  size: () => cn(C[0], props.class),
  trigger: (toggle) =>
    h(
      AisButton,
      {
        'data-slot': 'date-picker',
        id: props.id,
        variant: 'outline',
        disabled: props.disabled,
        'aria-haspopup': 'dialog',
        'aria-expanded': open.value,
        'data-state': open.value ? 'open' : 'closed',
        class: cn(C[0], 'w-full', !value.value && C[1], props.class),
        onClick: toggle,
      },
      () => [h(CalendarIcon, { 'data-icon': 'inline-start' }), value.value ? formatter.value.format(value.value.toDate(getLocalTimeZone())) : props.placeholder],
    ),
})
function pick(date: DateValue | DateValue[] | undefined) {
  value.value = Array.isArray(date) ? date[0] : date
}
</script>

<template>
  <AisCalendar :model-value="value" :locale="locale" :min-value="minValue" :max-value="maxValue" :is-date-unavailable="isDateUnavailable" initial-focus @update:model-value="pick" />
</template>
