<script setup lang="ts">
// The package's Collapsible: a section that opens and closes (v-model:open or defaultOpen).
import { toRef } from 'vue'
import { uid, useOpen } from '../overlay'
import { Primitive, type PrimitiveProps } from '../primitive'
import { provideCollapsible } from './context'

const props = withDefaults(defineProps<PrimitiveProps & { open?: boolean; defaultOpen?: boolean; disabled?: boolean }>(), { as: 'div', open: undefined, defaultOpen: false, disabled: false })
const emit = defineEmits<{ 'update:open': [value: boolean] }>()
const { open, setOpen } = useOpen(props, emit)
provideCollapsible({ open, toggle: () => !props.disabled && setOpen(!open.value), disabled: toRef(props, 'disabled'), contentId: uid('ais-collapsible') })
</script>

<template>
  <Primitive :as="as" :as-child="asChild" data-slot="collapsible" :data-state="open ? 'open' : 'closed'" :data-disabled="disabled ? '' : undefined">
    <slot :open="open" />
  </Primitive>
</template>
