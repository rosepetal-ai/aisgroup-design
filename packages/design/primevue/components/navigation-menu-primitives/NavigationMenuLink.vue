<script setup lang="ts">
// reka-ui's NavigationMenuLink: `active` marks the current page; a click emits select and, unless prevented, closes
// the open content.
import type { Component } from 'vue'
import { Primitive } from '../primitive'
import { LINK_SELECT, ROOT_CONTENT_DISMISS } from './context'

withDefaults(defineProps<{ active?: boolean; as?: string | Component; asChild?: boolean }>(), { as: 'a' })
const emit = defineEmits<{ select: [e: CustomEvent] }>()

function onClick(e: MouseEvent) {
  const select = new CustomEvent(LINK_SELECT, { bubbles: true, cancelable: true, detail: { originalEvent: e } })
  emit('select', select)
  if (!select.defaultPrevented && !e.metaKey) e.target?.dispatchEvent(new CustomEvent(ROOT_CONTENT_DISMISS, { bubbles: true, cancelable: true }))
}
</script>

<template>
  <Primitive :as="as" :data-active="active ? '' : undefined" :aria-current="active ? 'page' : undefined" :as-child="asChild" data-reka-collection-item="" @click="onClick">
    <slot />
  </Primitive>
</template>
