<script setup lang="ts">
// The package's NumberFieldContent on PrimeVue's InputNumber (unstyled): its root is our box, its input our
// NumberFieldInput and its increment and decrement slots our plus and minus buttons, with PrimeVue's own listeners (a
// press steps, held down it repeats). The arrow keys, Home and End are PrimeVue's; Page Up and Down step ten times and
// the wheel steps once, as ours. A percentage (`formatOptions.style: 'percent'`) is shown as PrimeVue's number with
// the locale's percent sign, so the value 0.85 is shown as 85%.
import InputNumber from 'primevue/inputnumber'
import type { RoundingMode } from 'primevue/inputnumber'
import { computed, inject, ref, type FunctionalComponent, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { provideParts, type Part } from '../collect'
import { numberFieldKey } from './context'

defineOptions({ inheritAttrs: false })
const props = defineProps<{ class?: HTMLAttributes['class'] }>()
const field = inject(numberFieldKey)!
const f = field.props
const parts = provideParts()
const part = (kind: string) => parts.value.find((p) => p.kind === kind)
const input = ref<{ spin: (e: Event, dir: number) => void }>()

const o = computed(() => f.formatOptions ?? {})
const k = computed(() => (o.value.style === 'percent' ? 100 : 1))
// a number scaled, and no number left as it is
function scale(n: number, by: number): number
function scale(n: number | undefined, by: number): number | undefined
function scale(n: number | null | undefined, by: number): number | null | undefined
function scale(n: number | null | undefined, by: number) {
  return n == null ? n : Math.round(n * by * 1e9) / 1e9
}
const affix = computed(() => {
  if (k.value === 1) return {}
  const s = new Intl.NumberFormat(f.locale, { style: 'percent' }).format(1)
  return { prefix: s.slice(0, s.indexOf('1')) || undefined, suffix: s.slice(s.lastIndexOf('0') + 1) || undefined }
})
const value = computed(() => field.value.value)
const off = (kind: 'increment' | 'decrement') => {
  const v = value.value
  const end = kind === 'increment' ? f.max : f.min
  return !!(f.disabled || f.readonly || part(kind)?.props.disabled || (v != null && end != null && (kind === 'increment' ? v >= end : v <= end)))
}
const C = { increment: classes['number-field/NumberFieldIncrement'], decrement: classes['number-field/NumberFieldDecrement'] }
const PartSlot: FunctionalComponent<{ part: Part }> = (p) => p.part.slots.default?.()

function onKeydown(e: KeyboardEvent) {
  if (e.key !== 'PageUp' && e.key !== 'PageDown') return
  e.preventDefault()
  input.value?.spin(e, e.key === 'PageUp' ? 10 : -10)
}
function onWheel(e: WheelEvent) {
  if (f.disableWheelChange || e.target !== document.activeElement || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return
  e.preventDefault()
  input.value?.spin(e, e.deltaY > 0 !== !!f.invertWheelChange ? 1 : -1)
}
// Intl's roundingMode (ES2023), PrimeVue's RoundingMode
type WithRounding = { roundingMode?: RoundingMode }
</script>

<template>
  <InputNumber
    ref="input"
    unstyled
    :model-value="scale(value, k)"
    :min="scale(f.min, k)"
    :max="scale(f.max, k)"
    :step="scale(f.step ?? 1, k)"
    :locale="f.locale"
    :mode="o.style === 'currency' ? 'currency' : 'decimal'"
    :currency="o.currency"
    :currency-display="o.currencyDisplay"
    :use-grouping="(o.useGrouping ?? 'auto') as boolean"
    :min-fraction-digits="o.minimumFractionDigits"
    :max-fraction-digits="o.maximumFractionDigits ?? (k === 100 ? 0 : undefined)"
    :rounding-mode="(o as WithRounding).roundingMode"
    :prefix="affix.prefix"
    :suffix="affix.suffix"
    :disabled="f.disabled"
    :readonly="f.readonly"
    :input-id="f.id"
    :name="f.name"
    :required="f.required"
    button-layout="horizontal"
    :pt="{
      root: { ...$attrs, class: cn(classes['number-field/NumberFieldContent'][0], props.class) },
      pcInputText: { root: { 'data-slot': 'input', tabindex: 0, autocomplete: 'off', class: cn(classes['number-field/NumberFieldInput'][0], part('input')?.props.class), onKeydown, onWheel } },
    }"
    @update:model-value="(v: number | null) => (field.value.value = scale(v, 1 / k))"
  >
    <template v-for="kind in (['increment', 'decrement'] as const)" :key="kind" #[`${kind}button`]="{ listeners }">
      <button
        v-if="part(kind)"
        type="button"
        :data-slot="kind"
        tabindex="-1"
        :aria-label="kind === 'increment' ? 'Increase' : 'Decrease'"
        :disabled="off(kind) || undefined"
        :data-disabled="off(kind) ? '' : undefined"
        :class="cn(C[kind][0], part(kind)!.props.class)"
        v-on="listeners"
        @contextmenu.prevent
      >
        <PartSlot v-if="part(kind)!.slots.default" :part="part(kind)!" />
        <i v-else :class="['li', kind === 'increment' ? 'li-plus' : 'li-minus', C[kind][1]]" aria-hidden="true" />
      </button>
    </template>
  </InputNumber>
  <slot />
</template>
