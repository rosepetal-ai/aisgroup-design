<script setup lang="ts">
// reka-ui's CheckboxIndicator: shown while the checkbox is checked or indeterminate.
import type { Component, ComputedRef } from 'vue'
import { inject } from 'vue'
import { Primitive } from '../primitive'

withDefaults(defineProps<{ forceMount?: boolean; as?: string | Component; asChild?: boolean }>(), { as: 'span' })
const box = inject<{ state: ComputedRef<string>; disabled: ComputedRef<boolean> }>('aisCheckbox')!
</script>

<template>
  <Primitive v-if="forceMount || box.state.value !== 'unchecked'" :data-state="box.state.value" :data-disabled="box.disabled.value ? '' : undefined" style="pointer-events: none" :as-child="asChild" :as="as">
    <slot />
  </Primitive>
</template>
