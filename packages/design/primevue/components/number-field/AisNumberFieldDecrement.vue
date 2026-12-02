<script setup lang="ts">
// The minus button, at the left end of the box; held down it keeps stepping. Disabled at the bottom of the range.
import { computed, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { pressAndHold, useNumberFieldContext } from './context'

const props = defineProps<{ disabled?: boolean; class?: HTMLAttributes['class'] }>()
const ctx = useNumberFieldContext()
const off = computed(() => !!(ctx.props.disabled || ctx.props.readonly || props.disabled || ctx.decreaseDisabled.value))
const press = pressAndHold(() => {
  if (off.value) return false
  ctx.change('decrease')
  return true
})
const C = classes['number-field/NumberFieldDecrement']
</script>

<template>
  <button
    type="button"
    data-slot="decrement"
    tabindex="-1"
    aria-label="Decrease"
    :disabled="off || undefined"
    :data-disabled="off ? '' : undefined"
    :class="cn(C[0], props.class)"
    @pointerdown="press"
    @contextmenu.prevent
  >
    <slot><i :class="['li li-minus', C[1]]" aria-hidden="true" /></slot>
  </button>
</template>
