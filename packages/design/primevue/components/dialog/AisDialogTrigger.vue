<script setup lang="ts">
// Opens the dialog: a button, or with as-child the one element in its slot.
import { Primitive, type PrimitiveProps } from '../primitive'
import { useDialog } from '../overlay'

const props = withDefaults(defineProps<PrimitiveProps & { slotName?: string }>(), { as: 'button', slotName: 'dialog-trigger' })
const ctx = useDialog()
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :type="as === 'button' && !asChild ? 'button' : undefined"
    :data-slot="props.slotName"
    aria-haspopup="dialog"
    :aria-expanded="ctx.open.value"
    :aria-controls="ctx.contentId"
    :data-state="ctx.open.value ? 'open' : 'closed'"
    @click="ctx.setOpen(true)"
  >
    <slot />
  </Primitive>
</template>
