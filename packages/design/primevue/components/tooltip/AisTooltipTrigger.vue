<script setup lang="ts">
// What the tooltip names: a button, or with as-child the one element in its slot.
import { unrefElement } from '@vueuse/core'
import { onMounted, ref } from 'vue'
import { Primitive, type PrimitiveProps } from '../primitive'
import { useTooltip } from './context'

withDefaults(defineProps<PrimitiveProps>(), { as: 'button' })
const ctx = useTooltip()
const el = ref()
onMounted(() => (ctx.trigger.value = unrefElement(el) as Element))
// a layout change that moves the trigger from under a still pointer is not the pointer leaving it
let at = { x: -1, y: -1 }
const moved = (e: PointerEvent) => (at = { x: e.clientX, y: e.clientY })
function leave(e: PointerEvent) {
  if (e.clientX !== at.x || e.clientY !== at.y) ctx.hide()
}
</script>

<template>
  <Primitive
    ref="el"
    :as="as"
    :as-child="asChild"
    data-slot="tooltip-trigger"
    :data-state="ctx.state.value"
    :aria-describedby="ctx.open.value ? ctx.contentId : undefined"
    @pointerenter="(moved($event), ctx.show(true))"
    @pointermove="moved"
    @pointerleave="leave"
    @pointerdown="ctx.hide()"
    @focus="ctx.show(false)"
    @blur="ctx.hide()"
  >
    <slot />
  </Primitive>
</template>
