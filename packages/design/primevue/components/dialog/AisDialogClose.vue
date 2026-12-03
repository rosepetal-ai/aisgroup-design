<script setup lang="ts">
// Closes the dialog: a button, or with as-child the one element in its slot.
import { Primitive, type PrimitiveProps } from '../primitive'
import { useDialog } from '../overlay'

const props = withDefaults(defineProps<PrimitiveProps & { slotName?: string }>(), { as: 'button', slotName: 'dialog-close' })
const ctx = useDialog()
</script>

<template>
  <Primitive :as="as" :as-child="asChild" :type="as === 'button' && !asChild ? 'button' : undefined" :data-slot="props.slotName" @click="ctx.setOpen(false)">
    <slot />
  </Primitive>
</template>
