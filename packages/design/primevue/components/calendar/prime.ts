// What the kit's Calendar, RangeCalendar and date pickers share on PrimeVue's DatePicker: ours' dates
// (@internationalized/date) as its Date and back, ours' locale as its locale (one DatePicker each), the heading and
// the labels of ours, and ours' look on its sections.
import { CalendarDate, DateFormatter, getDayOfWeek, getLocalTimeZone, isToday, ZonedDateTime, type DateValue } from '@internationalized/date'
import DatePicker from 'primevue/datepicker'
import { defineComponent, nextTick, type ComponentOptions, type InjectionKey, type PropType, type Ref, type VNode } from 'vue'
import { cn } from '../../../lib/utils'
import { buttonVariants } from '../button'
import { classes } from '../classes'

export type { DateValue }
export interface DateRange { start: DateValue | undefined; end: DateValue | undefined }

/**
 * What AisDatePicker and AisDateRangePicker hand their calendar: it is then PrimeVue's DatePicker with its own overlay
 * (not inline), the picker's button its dropdown button (`trigger`, given PrimeVue's toggle) and the overlay ours'
 * popover content. `open` follows the overlay. `size`: the button's size classes, on PrimeVue's root around it (the
 * button fills it), so a Field's rule for its children reaches it as it reaches ours' button.
 */
export interface PickerOverlay { trigger: (toggle: (e: Event) => void) => VNode; open: Ref<boolean>; size: () => string }
export const PICKER: InjectionKey<PickerOverlay> = Symbol('AisDatePicker')

/**
 * PrimeVue's props and sections for a calendar in a picker: no input of its own, its overlay ours' popover content
 * (below the button, at its start) and the calendar's root (`root`: its data-slot, label and classes) on its months.
 */
export function overlayPt(picker: PickerOverlay, root: { class?: unknown; [k: string]: unknown }, months: (o: unknown) => Record<string, unknown>) {
  return {
    root: { class: cn('inline-flex', picker.size()) },
    pcInputText: { root: { class: 'hidden' } },
    panel: { 'data-slot': 'popover-content', 'data-state': 'open', 'data-side': 'bottom', 'data-align': 'start', class: cn(classes['popover/PopoverContent']?.[0], 'w-auto p-0') },
    calendarContainer: (o: unknown) => {
      const m = months(o)
      return { ...root, ...m, class: cn(root.class as string, m.class as string) }
    },
  }
}

/** A date of ours as PrimeVue's Date (local midnight), and back in the kind of `like`. */
export const toJs = (d: DateValue) => (d instanceof ZonedDateTime ? d.toDate() : d.toDate(getLocalTimeZone()))
export function fromJs(date: Date, like?: DateValue): DateValue {
  const fields = { year: date.getFullYear(), month: date.getMonth() + 1, day: date.getDate() }
  return like ? like.set(fields) : new CalendarDate(fields.year, fields.month, fields.day)
}
/** A day of PrimeVue's grid ({ year, month from 0, day }) as ours. */
export const dayOf = (d: { year: number; month: number; day: number }) => new CalendarDate(d.year, d.month + 1, d.day)

/** The first day of the locale's week, from Sunday (0), as reka-ui's. */
export const weekStartOf = (locale: string) => (1 - getDayOfWeek(new CalendarDate(2025, 1, 6), locale) + 7) % 7

/** PrimeVue's locale for ours: names of days and months, and the first day of the week. */
export function primeLocale(locale: string, weekStartsOn: number | undefined, weekdayFormat: 'narrow' | 'short' | 'long' = 'narrow') {
  const days = (weekday: 'narrow' | 'short' | 'long') => Array.from({ length: 7 }, (_, i) => new Intl.DateTimeFormat(locale, { weekday }).format(new Date(2025, 0, 5 + i)))
  const months = (month: 'long' | 'short') => Array.from({ length: 12 }, (_, i) => new Intl.DateTimeFormat(locale, { month }).format(new Date(2025, i, 1)))
  return { firstDayOfWeek: weekStartsOn ?? weekStartOf(locale), dayNames: days('long'), dayNamesShort: days('short'), dayNamesMin: days(weekdayFormat), monthNames: months('long'), monthNamesShort: months('short') }
}

/** The months on show as ours' heading: «December 2026», «December - January 2027» or with both years. */
export function heading(locale: string, first: CalendarDate, count: number) {
  const f = (o: Intl.DateTimeFormatOptions, d: CalendarDate) => new DateFormatter(locale, { calendar: 'gregory', ...o }).format(toJs(d))
  if (count === 1) return f({ month: 'long', year: 'numeric' }, first)
  const last = first.add({ months: count - 1 })
  const [startName, endName, startYear, endYear] = [f({ month: 'long' }, first), f({ month: 'long' }, last), f({ year: 'numeric' }, first), f({ year: 'numeric' }, last)]
  return startYear === endYear ? `${startName} - ${endName} ${endYear}` : `${startName} ${startYear} - ${endName} ${endYear}`
}
/** A day's label, as reka-ui's: «Wednesday, 2 December 2026». */
export const dayLabel = (locale: string, d: CalendarDate) => new DateFormatter(locale, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(toJs(d))
export const isTodayDate = (d: CalendarDate) => isToday(d, getLocalTimeZone())

/**
 * PrimeVue's DatePicker with its own locale: it reads its texts and first day of the week from PrimeVue's config,
 * so this one sees the app's config with `aisLocale` over its locale. Inline, it never takes the focus on its own
 * (PrimeVue's would after two quick updates, its guard being cleared by the first).
 */
// PrimeVue's own methods, which the kit's DatePicker calls from its own
type Fn = (this: unknown, ...args: any[]) => void
const prime = (DatePicker as unknown as { methods: Record<'alignOverlay' | 'initFocusableCell' | 'navigateToMonth' | 'onDateCellKeydown' | 'updateFocus', Fn> }).methods
type Self = { inline: boolean; overlay?: HTMLElement; aisTarget?: string; navigationState: { backward?: boolean; button?: boolean } | null; navBackward: (e: Event) => void; navForward: (e: Event) => void }

export const LocalDatePicker = defineComponent({
  name: 'DatePicker',
  // PrimeVue types its components as constructors; DatePicker is an options object, which `extends` takes
  extends: DatePicker as unknown as ComponentOptions,
  props: {
    aisLocale: { type: Object as PropType<Record<string, unknown>>, default: undefined },
    /** the day (its data-value) that is the table's tab stop, as ours' focused day */
    aisTabStop: { type: String, default: undefined },
    /** in an overlay: that day takes the focus as it opens, as ours' initialFocus (PrimeVue's leaves it on the button) */
    aisInitialFocus: { type: Boolean, default: false },
  },
  data: () => ({ aisTarget: undefined as string | undefined }),
  computed: {
    $primevue() {
      const self = this as unknown as { $: { appContext: { config: { globalProperties: { $primevue: { config: { locale: object } } } } } }; aisLocale?: object }
      const app = self.$.appContext.config.globalProperties.$primevue
      return self.aisLocale ? { ...app, config: { ...app.config, locale: { ...app.config.locale, ...self.aisLocale } } } : app
    },
  },
  watch: {
    aisTabStop(this: { $nextTick: (f: () => void) => void; aisTabStop?: string; applyTabStop: () => void }) {
      this.$nextTick(() => this.applyTabStop())
    },
  },
  methods: {
    // the tab stop is ours' day (PrimeVue looks for the chosen day or today, and else for the first day by its styled
    // class, absent unstyled)
    initFocusableCell(this: { inline: boolean; preventFocus: boolean; applyTabStop: () => void; aisInitialFocus: boolean; overlay?: HTMLElement }) {
      if (this.inline) this.preventFocus = true
      prime.initFocusableCell.call(this)
      this.applyTabStop()
      if (this.aisInitialFocus && this.overlay && !this.overlay.contains(document.activeElement)) this.overlay.querySelector<HTMLElement>('[data-pc-section=day][tabindex="0"]')?.focus()
    },
    // its overlay 4 px from the button, as ours (PrimeVue's gap is its anchor gutter, 2 px)
    alignOverlay(this: { overlay?: HTMLElement; inline: boolean }) {
      prime.alignOverlay.call(this)
      if (this.overlay && !this.inline) this.overlay.style.marginTop = this.overlay.style.transformOrigin === 'bottom' ? '-4px' : '4px'
    },
    applyTabStop(this: { overlay?: HTMLElement; aisTabStop?: string }) {
      const days = [...(this.overlay?.querySelectorAll<HTMLElement>('[data-pc-section=day][tabindex]') ?? [])]
      const stop = days.find((d) => d.dataset.value === this.aisTabStop && !d.hasAttribute('data-outside-view')) ?? days.find((d) => d.tabIndex === 0) ?? days.find((d) => !d.hasAttribute('data-outside-view'))
      if (stop) days.forEach((d) => (d.tabIndex = d === stop ? 0 : -1))
      tidy(this.overlay)
    },
    // the arrows and Page keys go to the day ours would (a day, a week, a month or a year on): on show, straight there;
    // else PrimeVue pages and that day takes the focus, where PrimeVue's would focus the new month's first or last day;
    // a day of another month not on show brings its month
    onDateCellKeydown(this: Self, event: KeyboardEvent, date: { year: number; month: number; day: number }, groupIndex: number) {
      // PrimeVue cancels Tab before checking whether it has an overlay to trap focus in.
      // An inline calendar must let the browser move to the next or previous control.
      if (this.inline && event.key === 'Tab') return
      const d = dayOf(date)
      const by = ({ ArrowDown: { days: 7 }, ArrowUp: { days: -7 }, ArrowRight: { days: 1 }, ArrowLeft: { days: -1 }, PageDown: event.shiftKey ? { years: 1 } : { months: 1 }, PageUp: event.shiftKey ? { years: -1 } : { months: -1 } } as Record<string, object>)[event.code]
      this.aisTarget = by ? d.add(by).toString() : undefined
      // on show already (the next row, the month beside): there, where PrimeVue's would page at the end of a row or table
      const there = this.aisTarget && this.overlay?.querySelector<HTMLElement>(`[data-value='${this.aisTarget}']:not([data-outside-view]):not([data-p-disabled=true])`)
      if (there) {
        event.preventDefault()
        ;(event.currentTarget as HTMLElement).tabIndex = -1
        there.tabIndex = 0
        return there.focus()
      }
      prime.onDateCellKeydown.call(this, event, date, groupIndex)
      const a = document.activeElement as HTMLElement | null
      const value = a?.dataset.value
      if (!this.navigationState && value && a?.hasAttribute('data-outside-view') && !this.overlay?.querySelector(`[data-value='${value}']:not([data-outside-view])`)) {
        this.aisTarget = value
        this.navigationState = { backward: value < d.toString() }
        if (this.navigationState.backward) this.navBackward(event)
        else this.navForward(event)
      }
    },
    updateFocus(this: Self) {
      const target = this.navigationState && !this.navigationState.button ? this.aisTarget : undefined
      prime.updateFocus.call(this)
      const cell = target ? this.overlay?.querySelector<HTMLElement>(`[data-value='${target}']:not([data-outside-view])`) : null
      if (cell) {
        this.aisTarget = undefined
        cell.tabIndex = 0
        cell.focus()
      }
    },
    // PrimeVue looks for the month before or after among its panel's children, where its months are inside a container
    navigateToMonth(this: { overlay?: HTMLElement }, ...args: unknown[]) {
      const panel = this.overlay
      this.overlay = panel?.querySelector<HTMLElement>('[data-pc-section=calendarcontainer]') ?? panel
      try {
        prime.navigateToMonth.call(this, ...args)
      } finally {
        this.overlay = panel
      }
    },
  },
})

/**
 * After PrimeVue redraws its months (a press on a day of another month, the previous or next button), the focus left
 * on an element gone or hidden goes to `selector` in the new ones, as ours keeps it.
 */
export const refocus = (root: () => HTMLElement | undefined, selector: string) =>
  nextTick(() => {
    const a = document.activeElement
    if (a === document.body || (a instanceof HTMLElement && !a.offsetParent)) root()?.querySelector<HTMLElement>(selector)?.focus()
  })

/** Days of other months and disabled days are no tab stops, as ours (PrimeVue gives every day -1 on a press). */
export const tidy = (root?: Element | null) => root?.querySelectorAll('[data-pc-section=day]:is([data-outside-view], [data-disabled])[tabindex]').forEach((d) => d !== document.activeElement && d.removeAttribute('tabindex'))

/**
 * A day the keyboard reaches is the table's one tab stop, as ours; a day of another month that is on show in its own
 * table hands the focus to it, as ours never focuses a day out of its month.
 */
export function rove(e: FocusEvent) {
  const day = e.currentTarget as HTMLElement
  if (!day.matches(':focus-visible')) return
  const months = day.closest('[data-pc-section=calendarcontainer]')
  const twin = day.hasAttribute('data-outside-view') ? months?.querySelector<HTMLElement>(`[data-value='${day.dataset.value}']:not([data-outside-view])`) : null
  if (twin) {
    twin.tabIndex = 0
    return twin.focus()
  }
  months?.querySelectorAll<HTMLElement>('[data-pc-section=day][tabindex]').forEach((d) => (d.tabIndex = d === day ? 0 : -1))
}

/** What a day's state is in ours: chosen, disabled (limits, rule, the whole calendar) or unavailable. */
export interface DayRules {
  locale: string
  selected: (d: CalendarDate) => boolean
  disabled: (d: CalendarDate) => boolean
  unavailable: (d: CalendarDate) => boolean
  /** a range calendar's states of the day (selection start, end, highlighted) */
  more?: (d: CalendarDate) => Record<string, unknown>
  months: number
}
type DayContext = { context: { date: { year: number; month: number; day: number; otherMonth: boolean }; today: boolean; otherMonth: boolean; selected: boolean; disabled: boolean } }

/**
 * PrimeVue's DatePicker sections drawn as ours' Calendar or RangeCalendar (`kind`): its panel and each month are
 * display: contents, its months a grid under one header (the first month's; the others are hidden), its tables ours.
 */
export function calendarPt(kind: 'calendar' | 'range-calendar', rules: () => DayRules, extra: { cell?: (d: CalendarDate) => Record<string, unknown>; day?: (d: CalendarDate, on: DayContext['context']) => Record<string, unknown> } = {}) {
  const P = kind === 'calendar' ? 'Calendar' : 'RangeCalendar'
  const C = (part: string) => classes[`${kind}/${P}${part}`] ?? []
  const day = ({ context }: DayContext) => {
    const r = rules()
    const d = dayOf(context.date)
    const off = r.disabled(d)
    const unavailable = r.unavailable(d)
    const selected = r.selected(d)
    const more = extra.day?.(d, context) ?? {}
    return {
      'data-slot': kind === 'calendar' ? 'calendar-cell-trigger' : 'range-calendar-trigger',
      role: 'button',
      'aria-label': dayLabel(r.locale, d),
      'aria-selected': undefined,
      'aria-disabled': off || unavailable ? true : undefined,
      'data-reka-calendar-cell-trigger': '',
      'data-selected': selected ? true : undefined,
      'data-value': d.toString(),
      'data-disabled': off ? '' : undefined,
      'data-unavailable': unavailable ? '' : undefined,
      'data-today': isTodayDate(d) ? '' : undefined,
      'data-outside-view': context.otherMonth ? '' : undefined,
      tabindex: context.otherMonth || off ? undefined : -1,
      ...r.more?.(d),
      ...more,
      onFocusin: (e: FocusEvent) => (rove(e), (more.onFocusin as ((e: FocusEvent) => void) | undefined)?.(e)),
      onClick: (e: MouseEvent) => ((more.onClick as ((e: MouseEvent) => void) | undefined)?.(e), tidy((e.currentTarget as Element).closest('[data-pc-section=calendarcontainer]'))),
      onKeydown: (e: KeyboardEvent) => ((more.onKeydown as ((e: KeyboardEvent) => void) | undefined)?.(e), tidy((e.currentTarget as Element).closest('[data-pc-section=calendarcontainer]'))),
      class: cn(buttonVariants({ variant: 'ghost' }), ...C('CellTrigger')),
    }
  }
  const cell = ({ context }: DayContext) => {
    const r = rules()
    const d = dayOf(context.date)
    return {
      'data-slot': `${kind}-cell`,
      role: 'gridcell',
      'aria-label': undefined,
      'aria-selected': r.selected(d) ? true : undefined,
      'aria-disabled': r.disabled(d) || r.unavailable(d),
      'data-disabled': r.disabled(d) ? '' : undefined,
      ...extra.cell?.(d),
      class: cn(C('Cell')[0]),
    }
  }
  return {
    panel: { class: 'contents' },
    calendarContainer: () => ({ style: { '--months': rules().months }, class: 'grid gap-y-4 sm:gap-x-4 sm:grid-cols-[repeat(var(--months),auto)]' }),
    // each month's header but the first is hidden: the first is ours' one header over all months
    calendar: { class: 'contents [&:not(:first-child)>[data-pc-section=header]]:hidden' },
    header: { 'data-slot': `${kind}-header`, class: cn(C('Header')[0], kind === 'calendar' && 'pt-0', 'col-span-full') },
    title: { class: 'hidden' },
    dayView: { 'data-slot': `${kind}-grid`, role: 'application', tabindex: -1, class: cn(C('Grid')[0]) },
    tableHeader: { 'data-slot': `${kind}-grid-head`, 'aria-hidden': 'true' },
    tableHeaderRow: { 'data-slot': `${kind}-grid-row`, class: 'flex' },
    tableHeaderCell: { 'data-slot': `${kind}-head-cell`, abbr: undefined, scope: undefined, class: cn(C('HeadCell')[0]) },
    tableBody: { 'data-slot': `${kind}-grid-body` },
    tableBodyRow: { 'data-slot': `${kind}-grid-row`, class: 'flex mt-2 w-full' },
    dayCell: cell,
    day,
    // ours announces no choice: PrimeVue's live region of the chosen day goes
    hiddenSelectedDay: { class: 'hidden' },
  }
}

/** Ours' previous and next buttons (outline, 28 px) and their chevrons. */
const navList = (kind: 'calendar' | 'range-calendar', which: 'Prev' | 'Next') => classes[`${kind}/${kind === 'calendar' ? 'Calendar' : 'RangeCalendar'}${which}Button`] ?? []
export const navClass = (kind: 'calendar' | 'range-calendar', which: 'Prev' | 'Next') => cn(buttonVariants({ variant: 'outline' }), ...navList(kind, which).slice(0, -1))
export const navIconClass = (kind: 'calendar' | 'range-calendar', which: 'Prev' | 'Next') => navList(kind, which).at(-1)
