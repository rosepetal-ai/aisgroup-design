<script setup lang="ts">
// One box of the code at `index`: reka-ui's keys (arrows, Backspace to the box before, Delete), paste, and in OTP mode
// no box filled before the ones ahead of it.
import { computed, nextTick, onBeforeUnmount, onMounted, ref, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { usePinInput, type PinValue } from './context'

const props = defineProps<{ index: number; disabled?: boolean; class?: HTMLAttributes['class'] }>()
const ctx = usePinInput()
const el = ref<HTMLInputElement>()
const off = computed(() => props.disabled || ctx.disabled.value)
const value = computed(() => ctx.values.value[props.index])
const C = classes['pin-input/PinInputSlot']

onMounted(() => {
  const list = [...ctx.inputs.value, el.value!]
  ctx.inputs.value = list.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
})
onBeforeUnmount(() => (ctx.inputs.value = ctx.inputs.value.filter((i) => i !== el.value)))

function trim(v: PinValue) {
  while (v.length && v[v.length - 1] === '') v.pop()
  return v
}
function setAt(i: number, raw: string) {
  const v = [...ctx.values.value]
  v[i] = ctx.numeric.value ? (raw === '' || isNaN(+raw) ? undefined : +raw) : raw
  ctx.set(trim(v))
}
function many(raw: string) {
  const v = [...ctx.values.value]
  const n = ctx.inputs.value.length
  const from = raw.length >= n ? 0 : props.index
  const to = Math.min(from + raw.length, n)
  for (let i = from; i < to; i++) {
    const ch = raw[i - from]
    if (ctx.numeric.value) {
      const d = Number.parseInt(ch)
      if (!Number.isNaN(d)) v[i] = d
    } else v[i] = ch
    ctx.inputs.value[i].focus()
  }
  ctx.set(v)
  ctx.inputs.value[to]?.focus()
}
function onInput(e: InputEvent) {
  if (e.isComposing) return
  const t = e.target as HTMLInputElement
  if ((e.data?.length ?? 0) > 1) return many(t.value)
  if (ctx.numeric.value && !/^\d*$/.test(t.value)) {
    t.value = t.value.replace(/\D/g, '')
    return
  }
  t.value = e.data || t.value.slice(-1)
  setAt(props.index, t.value)
  ctx.inputs.value[props.index + 1]?.focus()
}
const firstEmpty = () => (ctx.otp.value ? ctx.inputs.value.findIndex((_, i) => ctx.values.value[i] === '' || ctx.values.value[i] === undefined) : -1)
const earlierEmpty = () => {
  const i = firstEmpty()
  return i !== -1 && i < props.index ? ctx.inputs.value[i] : undefined
}
function onKey(e: KeyboardEvent) {
  if (e.isComposing) return
  const list = ctx.inputs.value
  if (e.key === 'Backspace') {
    e.preventDefault()
    if ((e.target as HTMLInputElement).value) setAt(props.index, '')
    else if (list[props.index - 1]) {
      list[props.index - 1].focus()
      setAt(props.index - 1, '')
    }
  } else if (e.key === 'Delete') {
    e.preventDefault()
    setAt(props.index, '')
  } else if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) {
    const i = firstEmpty()
    const items = i === -1 ? list : list.slice(0, i + 1)
    const at = items.indexOf(e.target as HTMLInputElement)
    const rtl = (e.target as HTMLElement).closest('[dir=rtl]') !== null
    const forward = e.key === 'ArrowDown' || e.key === (rtl ? 'ArrowLeft' : 'ArrowRight')
    const to = e.key === 'Home' ? 0 : e.key === 'End' ? items.length - 1 : e.key === 'ArrowUp' || e.key === 'ArrowDown' ? at : Math.min(Math.max(at + (forward ? 1 : -1), 0), items.length - 1)
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') return
    e.preventDefault()
    items[to]?.focus()
  }
}
function onMouseDown(e: MouseEvent) {
  const earlier = earlierEmpty()
  if (!earlier) return
  e.preventDefault()
  earlier.focus()
}
function placeholder() {
  nextTick(() => {
    if (!el.value) return
    el.value.placeholder = !el.value.value && el.value === document.activeElement ? '' : ctx.placeholder.value
  })
}
function onFocus(e: FocusEvent) {
  if (!ctx.inputs.value.includes(e.relatedTarget as HTMLInputElement)) {
    const earlier = earlierEmpty()
    if (earlier) return earlier.focus()
  }
  ;(e.target as HTMLInputElement).setSelectionRange(1, 1)
  placeholder()
}
function onPaste(e: ClipboardEvent) {
  e.preventDefault()
  const raw = e.clipboardData?.getData('text') ?? ''
  many(ctx.numeric.value ? raw.replace(/\D/g, '') : raw)
}
</script>

<template>
  <input
    ref="el"
    data-slot="pin-input-slot"
    autocapitalize="none"
    :autocomplete="ctx.otp.value ? 'one-time-code' : 'false'"
    :type="ctx.mask.value ? 'password' : 'text'"
    :inputmode="ctx.numeric.value ? 'numeric' : 'text'"
    :pattern="ctx.numeric.value ? '[0-9]*' : undefined"
    :placeholder="ctx.placeholder.value"
    :value="value"
    :disabled="off"
    :data-disabled="off ? '' : undefined"
    :data-complete="ctx.complete.value ? '' : undefined"
    :aria-label="`pin input ${index + 1} of ${ctx.inputs.value.length}`"
    :class="cn(C[0], props.class)"
    @input="onInput"
    @keydown="onKey"
    @mousedown="onMouseDown"
    @focus="onFocus"
    @blur="placeholder"
    @paste="onPaste"
    @compositionend="(e: CompositionEvent) => many(ctx.numeric.value ? (e.data || (e.target as HTMLInputElement).value).replace(/\D/g, '') : e.data || (e.target as HTMLInputElement).value)"
  />
</template>
