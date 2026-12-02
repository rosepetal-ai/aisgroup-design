<script setup lang="ts">
// The list's classes and its items: PrimeVue's Select (in AisSelectTrigger) draws it, at least the trigger's width
// and 144 px, under the trigger on the popover surface.
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'

defineOptions({ inheritAttrs: false })
// side, align and the offsets of ours are taken and left to PrimeVue's placement
const props = withDefaults(defineProps<{ position?: 'popper' | 'item-aligned'; side?: string; align?: string; sideOffset?: number; alignOffset?: number; avoidCollisions?: boolean; collisionPadding?: number; class?: HTMLAttributes['class'] }>(), { position: 'popper', side: undefined, align: undefined, sideOffset: undefined, alignOffset: undefined, collisionPadding: undefined, class: undefined })
usePart('content', props)
</script>

<template>
  <slot />
</template>
