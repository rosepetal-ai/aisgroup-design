<script setup lang="ts">
// reka-ui's NavigationMenuIndicator: in the list's track, under the open trigger
// (--reka-navigation-menu-indicator-size and -position).
import type { Component } from 'vue'
import { computed, onBeforeUnmount, ref, watch, watchEffect } from 'vue'
import { Primitive } from '../primitive'
import { useNavigationMenu } from './context'

defineOptions({ inheritAttrs: false })
withDefaults(defineProps<{ forceMount?: boolean; as?: string | Component; asChild?: boolean }>(), { as: 'div' })
const ctx = useNavigationMenu()
const horizontal = ctx.orientation === 'horizontal'
const visible = computed(() => !!ctx.modelValue.value)
const at = ref<{ size: number; position: number }>()
function update() {
  const t = ctx.activeTrigger.value
  if (t) at.value = { size: horizontal ? t.offsetWidth : t.offsetHeight, position: horizontal ? t.offsetLeft : t.offsetTop }
}
watchEffect(() => ctx.modelValue.value && update())
const observer = new ResizeObserver(update)
watch([ctx.activeTrigger, ctx.indicatorTrack], (els) => {
  observer.disconnect()
  for (const el of els) if (el) observer.observe(el)
}, { immediate: true })
onBeforeUnmount(() => observer.disconnect())
</script>

<template>
  <Teleport v-if="ctx.indicatorTrack.value" :to="ctx.indicatorTrack.value">
    <Primitive
      v-if="forceMount || visible"
      aria-hidden="true"
      :data-state="visible ? 'visible' : 'hidden'"
      :data-orientation="ctx.orientation"
      :as-child="asChild"
      :as="as"
      :style="at ? { '--reka-navigation-menu-indicator-size': `${at.size}px`, '--reka-navigation-menu-indicator-position': `${at.position}px` } : {}"
      v-bind="$attrs"
    >
      <slot />
    </Primitive>
  </Teleport>
</template>
