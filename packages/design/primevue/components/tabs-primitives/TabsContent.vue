<script setup lang="ts">
// reka-ui's TabsContent for the kit: the panel of one tab, its content mounted while the tab is open.
import type { Component } from 'vue'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { Primitive } from '../primitive'
import { contentId, triggerId, useTabs } from './context'

const props = withDefaults(defineProps<{ value: string | number; forceMount?: boolean; as?: string | Component; asChild?: boolean }>(), { as: 'div' })
const tabs = useTabs()
const selected = computed(() => props.value === tabs.modelValue.value)
const present = computed(() => props.forceMount || selected.value)
// no enter animation for the panel open on the first render
const still = ref(selected.value)
onMounted(() => {
  tabs.contentIds.value = new Set([...tabs.contentIds.value, props.value])
  requestAnimationFrame(() => (still.value = false))
})
onBeforeUnmount(() => {
  const ids = new Set(tabs.contentIds.value)
  ids.delete(props.value)
  tabs.contentIds.value = ids
})
</script>

<template>
  <Primitive
    :id="contentId(tabs.baseId, value)"
    :as-child="asChild"
    :as="as"
    role="tabpanel"
    :data-state="selected ? 'active' : 'inactive'"
    :data-orientation="tabs.orientation.value"
    :aria-labelledby="triggerId(tabs.baseId, value)"
    :hidden="!present"
    tabindex="0"
    :style="{ animationDuration: still ? '0s' : undefined }"
  >
    <slot v-if="tabs.unmountOnHide.value ? present : true" />
  </Primitive>
</template>
