<script setup lang="ts">
// What the section shows while open; closed, it stays in the page, hidden.
import { Primitive, type PrimitiveProps } from '../primitive'
import { useCollapsible } from './context'

withDefaults(defineProps<PrimitiveProps & { forceMount?: boolean }>(), { as: 'div', forceMount: false })
const ctx = useCollapsible()
</script>

<template>
  <Primitive
    :id="ctx.contentId"
    :as="as"
    :as-child="asChild"
    data-slot="collapsible-content"
    :data-state="ctx.open.value ? 'open' : 'closed'"
    :hidden="!ctx.open.value || undefined"
  >
    <slot />
  </Primitive>
</template>
