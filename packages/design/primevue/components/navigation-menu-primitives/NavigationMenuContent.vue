<script setup lang="ts">
// reka-ui's NavigationMenuContent: its item's panel, in the viewport when the menu has one or in place without. It
// says where it slides from (data-motion), and closes on Escape, a click outside the menu or focus leaving it.
import type { Component } from 'vue'
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { Primitive } from '../primitive'
import { contentId as makeContentId, focusFirst, items, openState, ROOT_CONTENT_DISMISS, tabbables, triggerId, useNavigationMenu, useNavigationMenuItem } from './context'

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{ forceMount?: boolean; disableOutsidePointerEvents?: boolean; as?: string | Component; asChild?: boolean }>(), { as: 'div' })
const emit = defineEmits<{ escapeKeyDown: [e: KeyboardEvent]; pointerDownOutside: [e: Event]; focusOutside: [e: Event]; interactOutside: [e: Event] }>()
const ctx = useNavigationMenu()
const item = useNavigationMenuItem()
const el = ref<HTMLElement>()
const setEl = (v: unknown) => (el.value = ((v as { $el?: HTMLElement })?.$el ?? v) as HTMLElement | undefined)

const open = computed(() => item.value === ctx.modelValue.value)
const lastActive = computed(() => !!ctx.viewport.value && !ctx.modelValue.value && !!ctx.previousValue.value && ctx.previousValue.value === item.value)
const present = computed(() => props.forceMount || open.value || lastActive.value)
const mounted = computed(() => present.value || !ctx.unmountOnHide.value)

// the direction it comes from or goes to, against the item open before
let prevMotion: string | null = null
const motion = computed(() => {
  const values = items(ctx.root.value).map((i) => i.id.split('trigger-')[1])
  if (ctx.dir.value === 'rtl') values.reverse()
  const index = values.indexOf(ctx.modelValue.value)
  const prevIndex = values.indexOf(ctx.previousValue.value)
  const selected = item.value === ctx.modelValue.value
  const wasSelected = prevIndex === values.indexOf(item.value)
  if (!selected && !wasSelected) return prevMotion
  let m: string | null = null
  if (index !== prevIndex) {
    if (selected && prevIndex !== -1) m = index > prevIndex ? 'from-end' : 'from-start'
    else if (wasSelected && index !== -1) m = index > prevIndex ? 'to-start' : 'to-end'
  }
  prevMotion = m
  return m
})

function dismiss() {
  if (ctx.modelValue.value !== item.value) return
  el.value?.dispatchEvent(new Event(ROOT_CONTENT_DISMISS, { bubbles: true, cancelable: true }))
}
const onRootClose = () => {
  ctx.onItemDismiss()
  item.onRootContentClose()
  if (el.value?.contains(document.activeElement)) item.trigger.value?.focus()
}
watch(el, (now, before) => {
  before?.removeEventListener(ROOT_CONTENT_DISMISS, onRootClose)
  now?.addEventListener(ROOT_CONTENT_DISMISS, onRootClose)
})

// reka-ui's DismissableLayer while it is open
function onKey(e: KeyboardEvent) {
  if (e.key !== 'Escape' || !open.value) return
  emit('escapeKeyDown', e)
  if (e.defaultPrevented) return
  ctx.onItemDismiss()
  item.trigger.value?.focus()
  item.wasEscapeClose.value = true
}
function onPointerDown(e: PointerEvent) {
  const target = e.target as Node
  if (!open.value || !el.value || el.value.contains(target)) return
  emit('pointerDownOutside', e)
  emit('interactOutside', e)
  if (e.defaultPrevented) return
  const isTrigger = items(ctx.root.value).some((i) => i.contains(target))
  if (isTrigger || ctx.viewport.value?.contains(target)) return
  dismiss()
}
function onFocusIn(e: FocusEvent) {
  const target = e.target as HTMLElement
  if (!open.value || !el.value || el.value.contains(target)) return
  const ev = new CustomEvent('focusOutside', { cancelable: true, detail: { originalEvent: e } })
  emit('focusOutside', ev)
  emit('interactOutside', ev)
  if (target.hasAttribute?.('data-navigation-menu-trigger')) return
  if (ev.defaultPrevented) return
  item.onContentFocusOutside()
  if (ctx.root.value?.contains(target)) return
  dismiss()
}
watch(
  open,
  (v) => {
    if (v) {
      document.addEventListener('keydown', onKey)
      document.addEventListener('pointerdown', onPointerDown, true)
      document.addEventListener('focusin', onFocusIn)
    } else {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointerDown, true)
      document.removeEventListener('focusin', onFocusIn)
    }
  },
  { immediate: true },
)
onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKey)
  document.removeEventListener('pointerdown', onPointerDown, true)
  document.removeEventListener('focusin', onFocusIn)
})

const onLeave = (e: PointerEvent) => e.pointerType === 'mouse' && ctx.onContentLeave()

function onKeydown(e: KeyboardEvent) {
  if ((e.target as HTMLElement).closest('[data-reka-navigation-menu]') !== ctx.root.value) return
  const candidates = tabbables(e.currentTarget as HTMLElement)
  if (e.key === 'Tab' && !e.altKey && !e.ctrlKey && !e.metaKey) {
    const i = candidates.indexOf(document.activeElement as HTMLElement)
    const next = e.shiftKey ? candidates.slice(0, i).reverse() : candidates.slice(i + 1)
    if (focusFirst(next)) e.preventDefault()
    else item.focusProxy.value?.focus()
    return
  }
  const keys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End']
  if (!keys.includes(e.key)) return
  const i = candidates.indexOf(document.activeElement as HTMLElement)
  if (i < 0) return
  const back = e.key === 'ArrowUp' || e.key === (ctx.dir.value === 'rtl' ? 'ArrowRight' : 'ArrowLeft')
  const to = e.key === 'Home' ? candidates[0] : e.key === 'End' ? candidates[candidates.length - 1] : candidates[back ? i - 1 : i + 1]
  to?.focus()
  e.preventDefault()
}
</script>

<template>
  <Teleport :to="ctx.viewport.value ?? 'body'" :disabled="!ctx.viewport.value">
    <Primitive
      v-if="mounted"
      :id="makeContentId(ctx.baseId, item.value)"
      :ref="setEl"
      :aria-labelledby="triggerId(ctx.baseId, item.value)"
      :data-motion="motion ?? undefined"
      :data-state="openState(ctx.modelValue.value === item.value)"
      :data-orientation="ctx.orientation"
      v-bind="$attrs"
      :as="as"
      :as-child="asChild"
      data-dismissable-layer=""
      :style="{ pointerEvents: !open ? 'none' : undefined }"
      :hidden="!present || undefined"
      @pointerenter="ctx.onContentEnter()"
      @pointerleave="onLeave"
      @keydown="onKeydown"
    >
      <slot />
    </Primitive>
  </Teleport>
</template>
