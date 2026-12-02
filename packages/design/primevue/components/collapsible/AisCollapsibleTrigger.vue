<script setup lang="ts">
// Opens and closes the section: a button, or with as-child the one element in its slot.
import { Primitive, type PrimitiveProps } from '../primitive'
import { useCollapsible } from './context'

withDefaults(defineProps<PrimitiveProps>(), { as: 'button' })
const ctx = useCollapsible()
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :type="as === 'button' && !asChild ? 'button' : undefined"
    data-slot="collapsible-trigger"
    :aria-controls="ctx.contentId"
    :aria-expanded="ctx.open.value"
    :data-state="ctx.open.value ? 'open' : 'closed'"
    :data-disabled="ctx.disabled.value ? '' : undefined"
    :disabled="ctx.disabled.value || undefined"
    @click="ctx.toggle()"
  >
    <slot />
  </Primitive>
</template>
