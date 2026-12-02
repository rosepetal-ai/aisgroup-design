<script setup lang="ts">
// The number, centred in the field's input box; typing is checked as reka-ui's (digits, the decimal mark, a minus)
// and Enter or leaving the box applies it.
import { ref, watch, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { useNumberFieldContext } from './context'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
const ctx = useNumberFieldContext()
const shown = ref(ctx.text.value)
watch(ctx.text, (t) => (shown.value = t))
const C = classes['number-field/NumberFieldInput']

function onKey(e: KeyboardEvent) {
  if (e.isComposing) return
  const keys: Record<string, () => void> = {
    ArrowUp: () => ctx.change('increase'),
    ArrowDown: () => ctx.change('decrease'),
    PageUp: () => ctx.change('increase', 10),
    PageDown: () => ctx.change('decrease', 10),
    Home: () => ctx.edge('min'),
    End: () => ctx.edge('max'),
  }
  if (e.key === 'Enter') return ctx.apply((e.target as HTMLInputElement).value)
  if (!keys[e.key]) return
  e.preventDefault()
  keys[e.key]()
}
function onWheel(e: WheelEvent) {
  if (ctx.props.disableWheelChange || e.target !== document.activeElement || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return
  e.preventDefault()
  const up = e.deltaY > 0 !== !!ctx.props.invertWheelChange
  ctx.change(up ? 'increase' : 'decrease')
}
function onBeforeInput(e: InputEvent) {
  if (e.isComposing || e.inputType.startsWith('delete') || e.inputType.startsWith('history')) return
  const t = e.target as HTMLInputElement
  const next = t.value.slice(0, t.selectionStart ?? undefined) + (e.data ?? '') + t.value.slice(t.selectionEnd ?? undefined)
  if (!/^[\s\d.,\-−+%€$£¥'  \p{L}]*$/u.test(next)) e.preventDefault()
}
</script>

<template>
  <input
    :ref="(el) => (ctx.input.value = el as HTMLInputElement)"
    data-slot="input"
    :id="ctx.props.id"
    :value="shown"
    role="spinbutton"
    type="text"
    tabindex="0"
    :inputmode="ctx.inputMode.value"
    :disabled="ctx.props.disabled || undefined"
    :data-disabled="ctx.props.disabled ? '' : undefined"
    :readonly="ctx.props.readonly || undefined"
    :data-readonly="ctx.props.readonly ? '' : undefined"
    autocomplete="off"
    autocorrect="off"
    spellcheck="false"
    aria-roledescription="Number field"
    :aria-valuenow="ctx.value.value ?? undefined"
    :aria-valuemin="ctx.props.min"
    :aria-valuemax="ctx.props.max"
    :class="cn(C[0], props.class)"
    @keydown="onKey"
    @wheel="onWheel"
    @beforeinput="onBeforeInput"
    @input="shown = ($event.target as HTMLInputElement).value"
    @change="ctx.apply(($event.target as HTMLInputElement).value)"
    @blur="ctx.apply(($event.target as HTMLInputElement).value)"
  />
</template>
