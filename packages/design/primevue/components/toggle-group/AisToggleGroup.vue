<script setup lang="ts">
// The package's ToggleGroup: a group of PrimeVue ToggleButtons (AisToggleGroupItem), one pressed (type single, pressed
// again it clears) or several (multiple). Not PrimeVue's SelectButton: it draws its ToggleButtons from `options` and
// binds each one's aria-label from a prop it leaves empty, so our items (an icon with its aria-label, their own classes
// and slot) are ToggleButtons of their own. With rovingFocus, as ours, the group is one tab stop: the arrows move
// between the items (along `orientation`, looping when `loop`), Home and End go to the ends, Tab lands on the pressed one.
import type { VariantProps } from 'class-variance-authority'
import { computed, provide, ref, toRef, watch, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import type { toggleVariants } from '../toggle'
import { toggleGroupKey } from './context'

type ToggleGroupVariants = VariantProps<typeof toggleVariants>
const props = withDefaults(
  defineProps<{
    type?: 'single' | 'multiple'
    modelValue?: any
    defaultValue?: any
    rovingFocus?: boolean
    loop?: boolean
    disabled?: boolean
    orientation?: 'horizontal' | 'vertical'
    dir?: 'ltr' | 'rtl'
    class?: HTMLAttributes['class']
    variant?: ToggleGroupVariants['variant']
    size?: ToggleGroupVariants['size']
    spacing?: number
  }>(),
  { type: undefined, modelValue: undefined, defaultValue: undefined, rovingFocus: true, loop: true, orientation: undefined, dir: undefined, class: undefined, variant: undefined, size: undefined, spacing: 0 },
)
const emit = defineEmits<{ 'update:modelValue': [value: any] }>()

const multiple = computed(() => (props.type ?? (Array.isArray(props.modelValue ?? props.defaultValue) ? 'multiple' : 'single')) === 'multiple')
const value = ref(props.modelValue ?? props.defaultValue ?? (multiple.value ? [] : undefined))
watch(() => props.modelValue, (v) => v !== undefined && (value.value = v), { deep: true })
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b)
const list = (): unknown[] => (Array.isArray(value.value) ? value.value : [])
const current = ref<string>()
provide(toggleGroupKey, {
  variant: props.variant,
  size: props.size,
  spacing: props.spacing,
  isOn: (v) => (multiple.value ? list().some((x) => same(x, v)) : same(value.value, v)),
  change(v) {
    if (multiple.value) value.value = list().some((x) => same(x, v)) ? list().filter((x) => !same(x, v)) : [...list(), v]
    else value.value = same(v, value.value) ? undefined : v
    emit('update:modelValue', value.value)
  },
  disabled: toRef(props, 'disabled'),
  rovingFocus: toRef(props, 'rovingFocus'),
  orientation: toRef(props, 'orientation'),
  current,
})

// reka-ui's roving focus on the group
const root = ref<HTMLElement>()
const backOut = ref(false)
let clicking = false
const items = () => [...(root.value?.querySelectorAll<HTMLElement>('[data-slot=toggle-group-item]:not([data-disabled])') ?? [])]
const on = {
  focus: onFocus,
  mousedown: () => (clicking = true),
  mouseup: () => setTimeout(() => (clicking = false), 1),
  blur: () => (backOut.value = false),
  keydown: onKeydown,
}
function onFocus(e: FocusEvent) {
  if (e.target === e.currentTarget && !clicking && !backOut.value) (items().find((i) => i.hasAttribute('data-active')) ?? items()[0])?.focus()
  clicking = false
}
const STEP: Record<string, number> = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }
function onKeydown(e: KeyboardEvent) {
  const item = e.target as HTMLElement
  if (item.getAttribute('data-slot') !== 'toggle-group-item') return
  if (e.key === 'Tab' && e.shiftKey) return void (backOut.value = true)
  let key = e.key
  if (props.dir === 'rtl') key = key === 'ArrowLeft' ? 'ArrowRight' : key === 'ArrowRight' ? 'ArrowLeft' : key
  if ((props.orientation === 'vertical' && /Left|Right/.test(key)) || (props.orientation === 'horizontal' && /Up|Down/.test(key))) return
  const edge = /^(Home|PageUp)$/.test(key) ? 'first' : /^(End|PageDown)$/.test(key) ? 'last' : null
  if ((!(key in STEP) && !edge) || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return
  e.preventDefault()
  const l = items()
  const i = l.indexOf(item) + (STEP[key] ?? 0)
  ;(edge === 'first' ? l[0] : edge === 'last' ? l.at(-1) : props.loop ? l[(i + l.length) % l.length] : l[i])?.focus()
}
</script>

<template>
  <div
    ref="root"
    role="group"
    data-slot="toggle-group"
    :data-size="size"
    :data-variant="variant"
    :data-spacing="spacing"
    :data-orientation="orientation"
    :dir="dir ?? 'ltr'"
    :tabindex="rovingFocus ? (backOut || disabled ? -1 : 0) : undefined"
    :style="{ '--gap': spacing, outline: rovingFocus ? 'none' : undefined }"
    :class="cn(classes['toggle-group/ToggleGroup'][0], props.class)"
    v-on="rovingFocus ? on : {}"
  >
    <slot :model-value="value" />
  </div>
</template>
