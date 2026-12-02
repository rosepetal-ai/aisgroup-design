// What AisNumberField's parts share, as reka-ui's NumberFieldRoot: the value, its limits and step, the locale's
// format, and the steps the buttons and keys take.
import { computed, ref, type Ref } from 'vue'
import { createContext } from '../primitive'

export interface NumberFieldProps {
  modelValue?: number | null
  defaultValue?: number
  min?: number
  max?: number
  step?: number
  stepSnapping?: boolean
  formatOptions?: Intl.NumberFormatOptions
  locale?: string
  disabled?: boolean
  readonly?: boolean
  disableWheelChange?: boolean
  invertWheelChange?: boolean
  focusOnChange?: boolean
  id?: string
  name?: string
  required?: boolean
}

export function useNumberField(props: NumberFieldProps, value: Ref<number | null | undefined>) {
  const locale = computed(() => props.locale ?? (typeof navigator === 'undefined' ? 'en-US' : navigator.language))
  const formatter = computed(() => new Intl.NumberFormat(locale.value, props.formatOptions))
  const symbols = computed(() => {
    const parts = new Intl.NumberFormat(locale.value, { useGrouping: true }).formatToParts(-12345.6)
    return { decimal: parts.find((p) => p.type === 'decimal')?.value ?? '.', minus: parts.find((p) => p.type === 'minusSign')?.value ?? '-' }
  })
  const percent = computed(() => props.formatOptions?.style === 'percent')
  // @internationalized/number's isValidPartialNumber, which reka-ui checks on every keystroke: once the format's
  // literals (currency, percent, spaces), a leading sign, the group marks, the digits and one decimal mark are taken
  // out, nothing may remain. ponytail: Latin digits only; other numbering systems if an app ever needs them
  const partial = computed(() => {
    const fmt = new Intl.NumberFormat(locale.value, props.formatOptions)
    const parts = fmt.formatToParts(-12345.6789)
    const of = (type: string) => parts.find((x) => x.type === type)?.value
    const literals = [...new Set(parts.filter((x) => !['decimal', 'fraction', 'integer', 'minusSign', 'plusSign', 'group'].includes(x.type)).map((x) => x.value))]
    const plus = new Intl.NumberFormat(locale.value, { ...props.formatOptions, signDisplay: 'always' }).formatToParts(1).find((x) => x.type === 'plusSign')?.value
    return { literals, group: of('group'), decimal: of('decimal'), minus: of('minusSign') ?? '-', plus, grouping: fmt.resolvedOptions().useGrouping !== false, noFraction: fmt.resolvedOptions().maximumFractionDigits === 0 }
  })
  function isValidPartial(text: string): boolean {
    const p = partial.value
    let v = text
    for (const l of p.literals) v = v.split(l).join('')
    v = v.replace('-', p.minus)
    if (v.startsWith(p.minus) && (props.min ?? -Infinity) < 0) v = v.slice(p.minus.length)
    else if (p.plus && v.startsWith(p.plus) && (props.max ?? Infinity) > 0) v = v.slice(p.plus.length)
    if (p.decimal && v.includes(p.decimal) && p.noFraction) return false
    if (p.group && p.grouping) v = v.split(p.group).join('')
    v = v.replace(/\d/g, '')
    if (p.decimal) v = v.replace(p.decimal, '')
    return v.length === 0
  }
  // ponytail: digits, the locale's decimal mark and a minus; enough for the decimal, percent and currency formats we use
  function parse(text: string): number {
    const { decimal, minus } = symbols.value
    let s = ''
    for (const ch of text) {
      if (/\d/.test(ch)) s += ch
      else if (ch === decimal) s += '.'
      else if (ch === minus || ch === '-') s = s.startsWith('-') ? s : `-${s}`
    }
    if (!/\d/.test(s)) return NaN
    const n = Number(s)
    return percent.value ? n / 100 : n
  }
  const round = (n: number) => parse(formatter.value.format(n))
  const decimals = (n: number) => (String(n).split('.')[1] ?? '').length
  const add = (a: number, b: number) => {
    const d = 10 ** Math.max(decimals(a), decimals(b))
    return Math.round(a * d + b * d) / d
  }
  const clamp = (n: number) => Math.min(Math.max(n, props.min ?? -Infinity), props.max ?? Infinity)
  // reka-ui's snapValueToStep: to the nearest step from `min`, inside the range
  function snap(n: number) {
    const step = props.step ?? 1
    if (props.stepSnapping === false || isNaN(step)) return clamp(n)
    const { min, max } = props
    const point = String(step).indexOf('.')
    const pow = point >= 0 ? 10 ** (String(step).length - point) : 1
    const precision = (x: number) => Math.round(x * pow) / pow
    const rest = (n - (min ?? 0)) % step
    let out = precision(Math.abs(rest) * 2 >= step ? n + Math.sign(rest) * (step - Math.abs(rest)) : n - rest)
    if (min !== undefined) {
      if (out < min) out = min
      else if (max !== undefined && out > max) out = min + Math.floor(precision((max - min) / step)) * step
    } else if (max !== undefined && out > max) out = Math.floor(precision(max / step)) * step
    return precision(out)
  }
  const fix = (n: number) => round(snap(n))
  function next(type: 'increase' | 'decrease', from: number, times = 1) {
    const step = props.step ?? 1
    const sign = type === 'increase' ? 1 : -1
    const snapped = props.stepSnapping === false ? from : snap(from)
    let to: number
    if (snapped === from) to = add(from, sign * step * times)
    else {
      const aligned = type === 'increase' ? (snapped > from ? snapped : add(snapped, step)) : snapped < from ? snapped : add(snapped, -step)
      to = times > 1 ? add(aligned, sign * step * (times - 1)) : aligned
    }
    return fix(to)
  }
  const input = ref<HTMLInputElement>()
  const text = computed(() => (value.value == null || isNaN(value.value) ? '' : formatter.value.format(value.value)))
  const current = () => value.value
  const decreaseDisabled = computed(() => current() != null && !isNaN(current()!) && next('decrease', current()!) >= current()!)
  const increaseDisabled = computed(() => current() != null && !isNaN(current()!) && next('increase', current()!) <= current()!)
  function change(type: 'increase' | 'decrease', times = 1) {
    if (props.focusOnChange !== false) input.value?.focus()
    if (props.disabled || props.readonly) return
    const now = parse(input.value?.value ?? '')
    if (isNaN(now)) {
      value.value = fix(props.min ?? 0)
      return
    }
    const to = next(type, now, times)
    if (type === 'increase' ? to < now : to > now) return
    value.value = to
  }
  function edge(type: 'min' | 'max') {
    const n = type === 'min' ? props.min : props.max
    if (n !== undefined) value.value = fix(n)
  }
  function apply(raw: string) {
    const n = parse(raw)
    value.value = isNaN(n) ? undefined : fix(n)
    if (input.value) input.value.value = raw.length ? text.value : raw
  }
  const inputMode = computed(() => ((formatter.value.resolvedOptions().maximumFractionDigits ?? 0) > 0 ? 'decimal' : 'numeric'))
  return { isValidPartial, input, text, inputMode, decreaseDisabled, increaseDisabled, change, edge, apply, value }
}

export const [useNumberFieldContext, provideNumberFieldContext] = createContext<ReturnType<typeof useNumberField> & { props: NumberFieldProps }>('AisNumberField')

/** A button held down: one step at once and then every 60 ms after 400 ms, as reka-ui's; a touch steps on release. */
export function pressAndHold(step: () => boolean) {
  let timer: number | undefined
  const stop = () => {
    window.clearTimeout(timer)
    timer = undefined
    window.removeEventListener('pointerup', stop)
    window.removeEventListener('pointercancel', stop)
  }
  const repeat = (delay: number) => {
    timer = window.setTimeout(() => step() && repeat(60), delay)
  }
  return (e: PointerEvent) => {
    if (e.button !== 0) return
    e.preventDefault()
    window.addEventListener('pointerup', stop)
    window.addEventListener('pointercancel', stop)
    if (e.pointerType === 'mouse') {
      if (step()) repeat(400)
    } else {
      window.addEventListener('pointerup', () => timer !== undefined && step(), { once: true })
      repeat(400)
    }
  }
}
