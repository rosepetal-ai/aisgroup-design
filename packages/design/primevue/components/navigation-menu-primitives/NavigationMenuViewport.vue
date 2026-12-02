<script setup lang="ts">
// reka-ui's NavigationMenuViewport: the box the open content goes into, sized to it through
// --reka-navigation-menu-viewport-width/height and placed under its trigger (`align`).
import type { Component } from 'vue'
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { Primitive } from '../primitive'
import { openState, useNavigationMenu } from './context'

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{ forceMount?: boolean; align?: 'start' | 'center' | 'end'; as?: string | Component; asChild?: boolean }>(), { align: 'center', as: 'div' })
const ctx = useNavigationMenu()
const open = computed(() => !!ctx.modelValue.value)
const size = ref<{ width: number; height: number }>()
const position = ref<{ left: number; top: number }>()
const content = ref<HTMLElement>()
const setEl = (v: unknown) => (ctx.viewport.value = ((v as { $el?: HTMLElement })?.$el ?? v) as HTMLElement | undefined)

function place() {
  const root = ctx.root.value
  const trigger = ctx.activeTrigger.value
  if (!content.value || !trigger || !root) return
  const bodyWidth = document.documentElement.offsetWidth
  const bodyHeight = document.documentElement.offsetHeight
  const r = root.getBoundingClientRect()
  const t = trigger.getBoundingClientRect()
  const { offsetWidth: w, offsetHeight: h } = content.value
  const x0 = t.left - r.left
  const y0 = t.top - r.top
  let left = props.align === 'start' ? x0 : props.align === 'end' ? x0 - w + t.width : x0 - w / 2 + t.width / 2
  let top = props.align === 'start' ? y0 : props.align === 'end' ? y0 - h + t.height : y0 - h / 2 + t.height / 2
  const gap = 10
  if (left + r.left < gap) left = gap - r.left
  const right = left + r.left + w
  if (right > bodyWidth - gap) left = Math.max(left - (right - bodyWidth + gap), gap - r.left)
  if (top + r.top < gap) top = gap - r.top
  const bottom = top + r.top + h
  if (bottom > bodyHeight - gap) top = Math.max(top - (bottom - bodyHeight + gap), gap - r.top)
  position.value = { left: Math.round(left), top: Math.round(top) }
}
const observer = new ResizeObserver(() => {
  if (content.value) size.value = { width: content.value.offsetWidth, height: content.value.offsetHeight }
  place()
})
watch(
  [ctx.modelValue, open],
  () =>
    nextTick(() =>
      requestAnimationFrame(() => {
        observer.disconnect()
        content.value = ctx.viewport.value?.querySelector<HTMLElement>('[data-state=open]') ?? undefined
        if (content.value) observer.observe(content.value)
        observer.observe(document.body)
        if (ctx.root.value) observer.observe(ctx.root.value)
        if (!open.value) {
          size.value = undefined
          position.value = undefined
        }
      }),
    ),
  { immediate: true },
)
onBeforeUnmount(() => observer.disconnect())
const onLeave = (e: PointerEvent) => e.pointerType === 'mouse' && ctx.onContentLeave()
</script>

<template>
  <Primitive
    v-if="forceMount || open || !ctx.unmountOnHide.value"
    v-bind="$attrs"
    :ref="setEl"
    :as="as"
    :as-child="asChild"
    :data-state="openState(open)"
    :data-orientation="ctx.orientation"
    :style="{
      pointerEvents: !open ? 'none' : undefined,
      '--reka-navigation-menu-viewport-width': size ? `${size.width}px` : undefined,
      '--reka-navigation-menu-viewport-height': size ? `${size.height}px` : undefined,
      '--reka-navigation-menu-viewport-left': position ? `${position.left}px` : undefined,
      '--reka-navigation-menu-viewport-top': position ? `${position.top}px` : undefined,
    }"
    :hidden="!(forceMount || open) || undefined"
    @pointerenter="ctx.onContentEnter()"
    @pointerleave="onLeave"
  >
    <slot />
  </Primitive>
</template>
