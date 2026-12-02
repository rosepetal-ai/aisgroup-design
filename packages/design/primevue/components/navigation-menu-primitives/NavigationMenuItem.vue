<script setup lang="ts">
// reka-ui's NavigationMenuItem: one entry, a link or a trigger with its content. Space toggles it, the arrows, Home
// and End move between the menu's entries.
import type { Component } from 'vue'
import { ref } from 'vue'
import { Primitive, useId } from '../primitive'
import { arrowTarget, contentId, focusFirst, items, provideNavigationMenuItem, removeFromTabOrder, tabbables, useNavigationMenu } from './context'

const props = withDefaults(defineProps<{ value?: string; as?: string | Component; asChild?: boolean }>(), { value: undefined, as: 'li' })
const ctx = useNavigationMenu()
const value = useId(props.value, 'reka')
const id = contentId(ctx.baseId, value)
const trigger = ref<HTMLElement>()
const focusProxy = ref<HTMLElement>()
const wasEscapeClose = ref(false)
let restoreTabOrder = () => {}

function onEntryKeyDown(side: 'start' | 'end' = 'start') {
  const el = document.getElementById(id)
  if (!el) return
  restoreTabOrder()
  const candidates = tabbables(el)
  if (candidates.length) focusFirst(side === 'start' ? candidates : candidates.reverse())
}
function onContentExit() {
  const el = document.getElementById(id)
  if (!el) return
  const candidates = tabbables(el)
  if (candidates.length) restoreTabOrder = removeFromTabOrder(candidates)
}
provideNavigationMenuItem({ value, contentId: id, trigger, focusProxy, wasEscapeClose, onEntryKeyDown, onContentFocusOutside: onContentExit, onRootContentClose: onContentExit })

function onKeydown(e: KeyboardEvent) {
  if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End', ' '].includes(e.key)) return
  if (e.key === ' ') {
    if (ctx.modelValue.value === value) {
      ctx.onItemDismiss()
      trigger.value?.focus()
    } else (e.target as HTMLElement).click()
    e.preventDefault()
    return
  }
  const list = items(ctx.root.value).filter((el) => el.parentElement?.hasAttribute('data-menu-item'))
  if (!list.includes(document.activeElement as HTMLElement)) return
  arrowTarget(e, document.activeElement, list, ctx.dir.value)?.focus()
  e.preventDefault()
  e.stopPropagation()
}
</script>

<template>
  <Primitive :as-child="asChild" :as="as" data-menu-item="" @keydown="onKeydown">
    <slot />
  </Primitive>
</template>
