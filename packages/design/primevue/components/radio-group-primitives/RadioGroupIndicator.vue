<script setup lang="ts">
// reka-ui's RadioGroupIndicator: shown inside the checked radio.
import type { Component } from 'vue'
import { Primitive } from '../primitive'
import { useRadioItem } from './context'

withDefaults(defineProps<{ forceMount?: boolean; as?: string | Component; asChild?: boolean }>(), { as: 'span' })
const item = useRadioItem()
</script>

<template>
  <Primitive v-if="forceMount || item.checked.value" :data-state="item.checked.value ? 'checked' : 'unchecked'" :data-disabled="item.disabled.value ? '' : undefined" :as-child="asChild" :as="as">
    <slot />
  </Primitive>
</template>
