<script setup lang="ts">
// The package's Slider on PrimeVue's Slider: a 6 px track, the range in the primary colour and a 16 px thumb that
// stays inside the track at both ends. v-model is an array: one value, or two for a range.
import Slider from 'primevue/slider'
import { computed, ref, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'

const props = withDefaults(
  defineProps<{
    modelValue?: number[]
    defaultValue?: number[]
    min?: number
    max?: number
    step?: number
    disabled?: boolean
    orientation?: 'horizontal' | 'vertical'
    name?: string
    class?: HTMLAttributes['class']
  }>(),
  { modelValue: undefined, defaultValue: () => [0], min: 0, max: 100, step: 1, disabled: false, orientation: 'horizontal', name: undefined, class: undefined },
)
const emit = defineEmits<{ 'update:modelValue': [value: number[]]; valueCommit: [value: number[]] }>()
const inner = ref(props.defaultValue)
const values = computed(() => props.modelValue ?? inner.value)
const range = computed(() => values.value.length > 1)
function update(v: number | number[]) {
  const next = Array.isArray(v) ? v : [v]
  inner.value = next
  emit('update:modelValue', next)
}
const vertical = computed(() => props.orientation === 'vertical')
// reka-ui's big steps, which PrimeVue's Slider lacks: Page Up and Down, or Shift with an arrow, move ten steps
function onKeydown(e: KeyboardEvent) {
  const thumb = e.target as HTMLElement
  const page = e.key === 'PageUp' || e.key === 'PageDown'
  const arrow = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)
  if (props.disabled || !thumb.matches?.('[data-slot=slider-thumb]') || !(page || (e.shiftKey && arrow))) return
  e.preventDefault()
  e.stopPropagation()
  const i = thumb.dataset.pcSection === 'endhandler' ? 1 : 0
  const next = [...values.value]
  const dir = ['PageUp', 'ArrowUp', 'ArrowRight'].includes(e.key) ? 1 : -1
  next[i] = Math.min(props.max, Math.max(props.min, (next[i] ?? props.min) + props.step * 10 * dir))
  if (range.value && next[0] > next[1]) return
  update(next)
  emit('valueCommit', next)
}
// reka-ui's thumb position: the thumb's centre moves 8 px inwards at each end, so it never leaves the track
const at = (v: number) => {
  const percent = ((v - props.min) / (props.max - props.min)) * 100
  const offset = 8 - (8 * percent) / 50
  return vertical.value ? { bottom: `calc(${percent}% + ${offset}px)`, left: '50%', transform: 'translate(-50%, 50%)' } : { left: `calc(${percent}% + ${offset}px)`, top: '50%', transform: 'translate(-50%, -50%)' }
}
const thumb =
  'border-ais-primary ring-ais-ring/15 size-4 rounded-full border bg-ais-control-thumb shadow-sm transition-[color,box-shadow] hover:ring-4 focus-visible:ring-4 focus-visible:outline-hidden block shrink-0 select-none absolute z-[1] cursor-grab'
</script>

<template>
  <div
    data-slot="slider"
    :data-vertical="vertical ? '' : undefined"
    :data-disabled="disabled ? '' : undefined"
    :data-orientation="orientation"
    @keydown.capture="onKeydown"
    :class="cn('data-vertical:min-h-40 relative flex w-full cursor-pointer touch-none items-center select-none data-disabled:cursor-not-allowed data-disabled:opacity-50 data-vertical:h-full data-vertical:w-auto data-vertical:flex-col', props.class)"
  >
    <Slider
      unstyled
      :model-value="range ? values : values[0]"
      :range="range"
      :min="min"
      :max="max"
      :step="step"
      :disabled="disabled"
      :orientation="orientation"
      :pt="{
        root: {
          'data-slot': 'slider-track',
          'data-orientation': orientation,
          'data-horizontal': vertical ? undefined : '',
          'data-vertical': vertical ? '' : undefined,
          class: 'bg-ais-primary/15 rounded-full data-horizontal:h-1.5 data-vertical:w-1.5 relative grow data-horizontal:w-full data-vertical:h-full',
        },
        range: {
          'data-slot': 'slider-range',
          'data-orientation': orientation,
          'data-horizontal': vertical ? undefined : '',
          'data-vertical': vertical ? '' : undefined,
          // ours is clipped by its track; here the thumb is inside the track, so the range clips its own start
          class: 'bg-ais-primary absolute select-none data-horizontal:h-full data-vertical:w-full data-horizontal:[clip-path:inset(0_round_9999px_0_0_9999px)] data-vertical:[clip-path:inset(0_round_0_0_9999px_9999px)]',
        },
        handle: { 'data-slot': 'slider-thumb', class: thumb, style: at(values[0]) },
        startHandler: { 'data-slot': 'slider-thumb', class: thumb, style: at(values[0]) },
        endHandler: { 'data-slot': 'slider-thumb', class: thumb, style: at(values[1] ?? values[0]) },
      }"
      @update:model-value="update"
      @slideend="emit('valueCommit', values)"
    />
  </div>
</template>
