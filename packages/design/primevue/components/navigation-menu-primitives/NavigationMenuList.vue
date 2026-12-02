<script setup lang="ts">
// reka-ui's NavigationMenuList: the items' list in a relative wrapper, which the indicator follows.
import type { Component } from 'vue'
import { Primitive } from '../primitive'
import { useNavigationMenu } from './context'

defineOptions({ inheritAttrs: false })
withDefaults(defineProps<{ as?: string | Component; asChild?: boolean }>(), { as: 'ul' })
const ctx = useNavigationMenu()
const setTrack = (el: unknown) => (ctx.indicatorTrack.value = ((el as { $el?: HTMLElement })?.$el ?? el) as HTMLElement | undefined)
</script>

<template>
  <Primitive :ref="setTrack" style="position: relative">
    <Primitive v-bind="$attrs" :as-child="asChild" :as="as" :data-orientation="ctx.orientation">
      <slot />
    </Primitive>
  </Primitive>
</template>
