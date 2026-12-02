<script setup lang="ts">
// reka-ui's NavigationMenuRoot for the kit: the open item as v-model ('' when none), opened by a click or, after
// `delayDuration`, by the pointer; once one is open the next opens at once (150 ms), and after closing the pointer
// skips the delay for `skipDelayDuration`.
import type { Component } from 'vue'
import { onBeforeUnmount, onMounted, ref, toRef, watch, watchEffect } from 'vue'
import { Primitive, useId } from '../primitive'
import { items, provideNavigationMenu, ROOT_CONTENT_DISMISS } from './context'

const props = withDefaults(
  defineProps<{
    modelValue?: string
    defaultValue?: string
    dir?: 'ltr' | 'rtl'
    orientation?: 'horizontal' | 'vertical'
    delayDuration?: number
    skipDelayDuration?: number
    disableClickTrigger?: boolean
    disableHoverTrigger?: boolean
    disablePointerLeaveClose?: boolean
    unmountOnHide?: boolean
    as?: string | Component
    asChild?: boolean
  }>(),
  { modelValue: undefined, defaultValue: undefined, dir: undefined, orientation: 'horizontal', delayDuration: 200, skipDelayDuration: 300, unmountOnHide: true, as: 'nav' },
)
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

// v-model, or its own value without one
const modelValue = ref(props.modelValue ?? props.defaultValue ?? '')
watch(() => props.modelValue, (v) => v !== undefined && (modelValue.value = v))
const set = (v: string) => {
  modelValue.value = v
  emit('update:modelValue', v)
}
const previousValue = ref('')
const root = ref<HTMLElement>()
const viewport = ref<HTMLElement>()
const indicatorTrack = ref<HTMLElement>()
const activeTrigger = ref<HTMLElement>()
const dir = ref<'ltr' | 'rtl'>(props.dir ?? 'ltr')

// useDebounceFn with a delay that depends on the state: 150 ms while one is open or just closed
let timer: ReturnType<typeof setTimeout> | undefined
let skipped = false
let skipTimer: ReturnType<typeof setTimeout> | undefined
let skipNextClose = false
function debounced(val?: string) {
  clearTimeout(timer)
  const delay = modelValue.value !== '' || skipped ? 150 : props.delayDuration
  timer = setTimeout(() => {
    if (typeof val !== 'string') return
    if (val === '' && skipNextClose) {
      skipNextClose = false
      return
    }
    previousValue.value = modelValue.value
    set(val)
    if (val === '') {
      skipped = true
      clearTimeout(skipTimer)
      skipTimer = setTimeout(() => (skipped = false), props.skipDelayDuration)
    }
  }, delay)
}
onBeforeUnmount(() => {
  clearTimeout(timer)
  clearTimeout(skipTimer)
})

watchEffect(() => {
  if (!modelValue.value) return
  activeTrigger.value = items(root.value).find((el) => el.id.includes(modelValue.value))
})

function onItemDismiss() {
  previousValue.value = modelValue.value
  set('')
}
onMounted(() => root.value?.addEventListener(ROOT_CONTENT_DISMISS, onItemDismiss))
onBeforeUnmount(() => root.value?.removeEventListener(ROOT_CONTENT_DISMISS, onItemDismiss))

provideNavigationMenu({
  modelValue,
  previousValue,
  baseId: useId(undefined, 'reka-navigation-menu'),
  dir,
  orientation: props.orientation,
  disableClickTrigger: toRef(props, 'disableClickTrigger'),
  disableHoverTrigger: toRef(props, 'disableHoverTrigger'),
  unmountOnHide: toRef(props, 'unmountOnHide'),
  root,
  viewport,
  indicatorTrack,
  activeTrigger,
  onTriggerEnter: (val) => {
    if (modelValue.value !== '') {
      skipNextClose = true
      previousValue.value = modelValue.value
      set(val)
    } else debounced(val)
  },
  onTriggerLeave: () => {
    skipNextClose = false
    debounced('')
  },
  onContentEnter: () => debounced(),
  onContentLeave: () => {
    if (props.disablePointerLeaveClose) return
    skipNextClose = false
    debounced('')
  },
  onItemSelect: (val) => {
    previousValue.value = modelValue.value
    set(val)
  },
  onItemDismiss,
})
const setRoot = (el: unknown) => (root.value = ((el as { $el?: HTMLElement })?.$el ?? el) as HTMLElement | undefined)
</script>

<template>
  <Primitive :ref="setRoot" :as="as" :as-child="asChild" :data-orientation="orientation" :dir="dir" data-reka-navigation-menu="">
    <slot :model-value="modelValue" />
  </Primitive>
</template>
