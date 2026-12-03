<script setup lang="ts">
// What the popover lines up with, when it is not its trigger.
import { unrefElement } from '@vueuse/core'
import { onMounted, ref } from 'vue'
import { Primitive, type PrimitiveProps } from '../primitive'
import { usePopover } from './context'

withDefaults(defineProps<PrimitiveProps>(), { as: 'div' })
const ctx = usePopover()
const el = ref()
onMounted(() => (ctx.anchor.value = unrefElement(el) as Element))
</script>

<template>
  <Primitive ref="el" :as="as" :as-child="asChild"><slot /></Primitive>
</template>
