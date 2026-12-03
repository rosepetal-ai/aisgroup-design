<script setup lang="ts">
// The button that opens and closes the list, with every item.
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { Primitive, type PrimitiveProps } from '../primitive'
import { useCombobox } from './context'

const props = withDefaults(defineProps<PrimitiveProps & { disabled?: boolean; class?: HTMLAttributes['class'] }>(), { as: 'button', disabled: false, class: undefined })
const ctx = useCombobox()
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :type="as === 'button' && !asChild ? 'button' : undefined"
    data-slot="combobox-trigger"
    tabindex="0"
    aria-haspopup="listbox"
    :aria-expanded="ctx.open.value"
    :data-state="ctx.open.value ? 'open' : 'closed'"
    :disabled="disabled || ctx.disabled.value || undefined"
    :class="cn('[&_:is(svg,.li):not([class*=size-])]:size-4', props.class)"
    @click="ctx.setOpen(!ctx.open.value)"
  >
    <slot />
  </Primitive>
</template>
