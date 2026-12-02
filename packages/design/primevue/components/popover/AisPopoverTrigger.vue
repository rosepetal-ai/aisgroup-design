<script setup lang="ts">
// Opens and closes the popover: a button, or with as-child the one element in its slot.
import { unrefElement } from '@vueuse/core'
import { onMounted, ref } from 'vue'
import { Primitive, type PrimitiveProps } from '../primitive'
import { usePopover } from './context'

const props = withDefaults(defineProps<PrimitiveProps>(), { as: 'button' })
const ctx = usePopover()
const el = ref()
onMounted(() => (ctx.trigger.value = unrefElement(el) as Element))
</script>

<template>
  <Primitive
    ref="el"
    :as="as"
    :as-child="asChild"
    :type="as === 'button' && !asChild ? 'button' : undefined"
    data-slot="popover-trigger"
    aria-haspopup="dialog"
    :aria-expanded="ctx.open.value"
    :aria-controls="ctx.contentId"
    :data-state="ctx.open.value ? 'open' : 'closed'"
    @click="ctx.setOpen(!ctx.open.value)"
  >
    <slot />
  </Primitive>
</template>
