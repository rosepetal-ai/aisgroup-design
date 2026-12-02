<script setup lang="ts">
// reka-ui's TabsList for the kit: the row of tabs, one tab stop, with the arrows between them.
import type { Component } from 'vue'
import { toRef } from 'vue'
import { Primitive } from '../primitive'
import { useRovingGroup } from '../roving'
import { useTabs } from './context'

const props = withDefaults(defineProps<{ loop?: boolean; as?: string | Component; asChild?: boolean }>(), { loop: true, as: 'div' })
const tabs = useTabs()
const roving = useRovingGroup({ orientation: tabs.orientation, dir: tabs.dir, loop: toRef(props, 'loop') })
</script>

<template>
  <Primitive :ref="roving.setRoot" v-bind="roving.attrs.value" role="tablist" :as-child="asChild" :as="as" :aria-orientation="tabs.orientation.value" v-on="roving.on">
    <slot />
  </Primitive>
</template>
