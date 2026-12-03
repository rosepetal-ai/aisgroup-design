<script setup lang="ts">
// What the tooltip names: a button, or with as-child the one element in its slot, with PrimeVue's Tooltip directive.
// It shows on hover and, as ours, on keyboard focus too; a press or Escape hides it.
import { unrefElement } from '@vueuse/core'
import Tooltip from 'primevue/tooltip'
import { computed, onMounted, ref, watch } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { Primitive, type PrimitiveProps } from '../primitive'
import { useTooltip } from './context'

withDefaults(defineProps<PrimitiveProps>(), { as: 'button' })
const vTooltip = Tooltip
const ctx = useTooltip()
const C = classes['tooltip/TooltipContent']
const el = ref()
// reka-ui's arrow: a 10 × 5 SVG at the middle of the side that faces the trigger (theme.css places it)
const arrow = `<span data-ais-tooltip-arrow aria-hidden="true"><svg class="${C[1]}" width="10" height="5" viewBox="0 0 30 10" preserveAspectRatio="none"><polygon points="0,0 30,0 15,10"></polygon></svg></span>`
const tip = computed(() => {
  const c = ctx.content.value
  return {
    value: c?.html.trim() ? c.html + arrow : '',
    escape: false,
    unstyled: true,
    disabled: ctx.disabled.value || !!c?.hidden,
    showDelay: ctx.delay(),
    pt: {
      root: {
        'data-slot': 'tooltip-content',
        'data-state': ctx.delay() ? 'delayed-open' : 'instant-open',
        'data-side': c?.side,
        // PrimeVue's Tooltip sets display inline-block; ours is a flex row. 5 px from the trigger: room for the arrow
        class: cn(C[0], 'absolute inline-flex! data-[p-position=top]:-mt-[5px] data-[p-position=bottom]:mt-[5px] data-[p-position=left]:-ml-[5px] data-[p-position=right]:ml-[5px]', c?.class),
      },
      arrow: { class: 'hidden' },
      text: { class: 'contents' },
    },
  }
})
const at = computed(() => ({ position: ctx.content.value?.side ?? 'top' }))
// keyboard focus and the open prop show it as a hover does; the directive has one event at a time
const target = () => unrefElement(el) as HTMLElement | undefined
const show = (v: boolean) => target()?.dispatchEvent(new MouseEvent(v ? 'mouseenter' : 'mouseleave'))
onMounted(() => {
  if (ctx.open.value ?? ctx.defaultOpen) show(true)
  watch(ctx.open, (v) => v !== undefined && show(v))
})
</script>

<template>
  <Primitive
    ref="el"
    v-tooltip:[at]="tip"
    :as="as"
    :as-child="asChild"
    data-slot="tooltip-trigger"
    @pointerenter="ctx.setOpen(true)"
    @pointerleave="ctx.setOpen(false)"
    @focus="(show(true), ctx.setOpen(true))"
    @blur="(show(false), ctx.setOpen(false))"
  >
    <slot />
  </Primitive>
</template>
