<script setup lang="ts">
// The tooltip, in PrimeVue's Portal on the body: inverted (the text colour as its surface), 14 px, above its trigger
// by default with a small arrow (`side`, `align`, `sideOffset` as ours).
import Portal from 'primevue/portal'
import { computed, ref, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { useFloating, type Align, type Side } from '../floating'
import { useTooltip } from './context'

defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{ side?: Side; align?: Align; sideOffset?: number; alignOffset?: number; avoidCollisions?: boolean; collisionPadding?: number; class?: HTMLAttributes['class'] }>(),
  { side: 'top', align: 'center', sideOffset: 0, alignOffset: 0, avoidCollisions: true, collisionPadding: 0, class: undefined },
)
const ctx = useTooltip()
const el = ref<HTMLElement>()
// reka-ui leaves room for the 5 px arrow between the tooltip and its trigger
useFloating(ctx.open, () => ctx.trigger.value, el, 'tooltip', () => ({ ...props, sideOffset: props.sideOffset + 5 }))
const C = classes['tooltip/TooltipContent']
const arrowAt = computed(() => el.value?.dataset.side ?? props.side)
</script>

<template>
  <Portal append-to="body">
    <div
      v-if="ctx.open.value"
      :id="ctx.contentId"
      ref="el"
      v-bind="$attrs"
      role="tooltip"
      data-slot="tooltip-content"
      :data-state="ctx.state.value"
      :class="cn(C[0], props.class)"
    >
      <slot />
      <span
        aria-hidden="true"
        class="absolute"
        :style="{ top: { top: '100%', bottom: '0', left: '50%', right: '50%' }[arrowAt], left: { top: '50%', bottom: '50%', left: '100%', right: '0' }[arrowAt], transform: { top: 'translateX(-50%)', bottom: 'translate(-50%, -100%) rotate(180deg)', left: 'translateY(-50%) rotate(-90deg)', right: 'translate(-100%, -50%) rotate(90deg)' }[arrowAt] }"
      >
        <svg :class="C[1]" width="10" height="5" viewBox="0 0 30 10" preserveAspectRatio="none"><polygon points="0,0 30,0 15,10" /></svg>
      </span>
    </div>
  </Portal>
</template>
