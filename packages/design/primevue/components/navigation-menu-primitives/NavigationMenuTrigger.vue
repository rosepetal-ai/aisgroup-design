<script setup lang="ts">
// reka-ui's NavigationMenuTrigger: opens its item's content on click or hover; while it is open a hidden focus proxy
// after it lets Tab enter the content.
import type { Component } from 'vue'
import { computed, onMounted, ref } from 'vue'
import { Primitive } from '../primitive'
import { contentId, openState, triggerId, useNavigationMenu, useNavigationMenuItem } from './context'

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{ disabled?: boolean; as?: string | Component; asChild?: boolean }>(), { as: 'button' })
const ctx = useNavigationMenu()
const item = useNavigationMenuItem()
const tid = ref('')
const cid = ref('')
const open = computed(() => item.value === ctx.modelValue.value)
let pointerOpened = false
let pointerTimer: ReturnType<typeof setTimeout> | undefined
let wasClickClose = false
onMounted(() => {
  tid.value = triggerId(ctx.baseId, item.value)
  cid.value = contentId(ctx.baseId, item.value)
})
const setTrigger = (el: unknown) => (item.trigger.value = ((el as { $el?: HTMLElement })?.$el ?? el) as HTMLElement | undefined)

function onPointerenter() {
  if (ctx.disableHoverTrigger.value) return
  wasClickClose = false
  item.wasEscapeClose.value = false
}
function onPointermove(e: PointerEvent) {
  if (e.defaultPrevented || ctx.disableHoverTrigger.value || e.pointerType !== 'mouse') return
  if (props.disabled || wasClickClose || item.wasEscapeClose.value || pointerOpened) return
  ctx.onTriggerEnter(item.value)
  pointerOpened = true
  clearTimeout(pointerTimer)
  pointerTimer = setTimeout(() => (pointerOpened = false), 300)
}
function onPointerleave(e: PointerEvent) {
  if (ctx.disableHoverTrigger.value || e.pointerType !== 'mouse' || props.disabled) return
  ctx.onTriggerLeave()
  pointerOpened = false
}
function onClick(e: MouseEvent) {
  if (e.defaultPrevented) return
  if ((!('pointerType' in e) || (e as PointerEvent).pointerType === 'mouse') && ctx.disableClickTrigger.value) return
  if (pointerOpened) return
  ctx.onItemSelect(open.value ? '' : item.value)
  wasClickClose = open.value
}
function onKeydown(e: KeyboardEvent) {
  if (e.defaultPrevented) return
  const entry = ctx.orientation === 'horizontal' ? 'ArrowDown' : ctx.dir.value === 'rtl' ? 'ArrowLeft' : 'ArrowRight'
  if (open.value && e.key === entry) {
    item.onEntryKeyDown()
    e.preventDefault()
    e.stopPropagation()
  }
}
function onProxyFocus(e: FocusEvent) {
  const content = document.getElementById(item.contentId)
  const from = e.relatedTarget as Node | null
  const fromTrigger = from === item.trigger.value
  if (fromTrigger || !content?.contains(from)) item.onEntryKeyDown(fromTrigger ? 'start' : 'end')
}
const setProxy = (el: unknown) => (item.focusProxy.value = ((el as { $el?: HTMLElement })?.$el ?? el) as HTMLElement | undefined)
const hidden = 'position: absolute; border: 0px; width: 1px; height: 1px; padding: 0px; margin: -1px; overflow: hidden; clip: rect(0px, 0px, 0px, 0px); clip-path: inset(50%); white-space: nowrap; overflow-wrap: normal; top: -1px; left: -1px;'
</script>

<template>
  <Primitive
    :id="tid"
    :ref="setTrigger"
    :disabled="disabled"
    :data-disabled="disabled ? '' : undefined"
    :data-state="openState(open)"
    data-navigation-menu-trigger=""
    :aria-expanded="open"
    :aria-controls="cid"
    :as-child="asChild"
    :as="as"
    v-bind="$attrs"
    data-reka-collection-item=""
    @pointerenter="onPointerenter"
    @pointermove="onPointermove"
    @pointerleave="onPointerleave"
    @click="onClick"
    @keydown="onKeydown"
  >
    <slot />
  </Primitive>
  <template v-if="open">
    <span :ref="setProxy" tabindex="0" :style="hidden" @focus="onProxyFocus" />
    <span v-if="ctx.viewport.value" :aria-owns="cid" />
  </template>
</template>
