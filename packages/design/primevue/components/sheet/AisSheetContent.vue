<script setup lang="ts">
// The side panel on PrimeVue's Drawer: on the popover surface, from the right by default (`side`), 24rem wide from sm
// (`size`: sm 24rem, md 28rem, lg 32rem, xl 36rem; three quarters of a phone), with a close button at the top right.
// Escape and a click outside close it; escapeKeyDown, pointerDownOutside and openAutoFocus can be prevented.
import Drawer from 'primevue/drawer'
import { useAttrs, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { AisButton } from '../button'
import { classes } from '../classes'
import { useDialog, useDismiss } from '../overlay'

defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{ side?: 'top' | 'right' | 'bottom' | 'left'; size?: 'sm' | 'md' | 'lg' | 'xl'; showCloseButton?: boolean; class?: HTMLAttributes['class'] }>(),
  { side: 'right', size: 'sm', showCloseButton: true, class: undefined },
)
const emit = defineEmits<{ escapeKeyDown: [e: Event]; pointerDownOutside: [e: Event]; interactOutside: [e: Event]; openAutoFocus: [e: Event]; closeAutoFocus: [e: Event] }>()
const ctx = useDialog()
const attrs = useAttrs()
const { onMask, onShown, onHidden } = useDismiss(ctx.open, () => ctx.setOpen(false), (e, ev) => emit(e as 'escapeKeyDown', ev))
const WIDTHS = { sm: 'sm:max-w-sm', md: 'sm:max-w-md', lg: 'sm:max-w-lg', xl: 'sm:max-w-xl' }
const C = classes['sheet/SheetContent']
const shown = () => onShown(document.getElementById(ctx.contentId))
</script>

<template>
  <Drawer
    unstyled
    :visible="ctx.open.value"
    :position="side"
    :modal="ctx.modal.value"
    :show-close-icon="false"
    :close-on-escape="false"
    :dismissable="false"
    block-scroll
    :pt="{
      mask: { 'data-slot': 'sheet-overlay', 'data-state': ctx.open.value ? 'open' : 'closed', class: classes['sheet/SheetOverlay'][0], onClick: onMask },
      root: {
        ...attrs,
        id: ctx.contentId,
        role: 'dialog',
        'aria-modal': ctx.modal.value ? 'true' : undefined,
        'aria-labelledby': ctx.titleId,
        'aria-describedby': ctx.descriptionId,
        'data-slot': 'sheet-content',
        'data-side': side,
        'data-state': ctx.open.value ? 'open' : 'closed',
        class: cn(C[0], (side === 'left' || side === 'right') && WIDTHS[size], props.class),
      },
      transition: { enterActiveClass: 'ais-enter', leaveActiveClass: 'ais-leave' },
    }"
    @show="shown"
    @after-hide="onHidden"
  >
    <template #container>
      <slot />
      <AisButton v-if="showCloseButton" data-slot="sheet-close" variant="ghost" :class="C[1]" size="icon-sm" @click="ctx.setOpen(false)">
        <i class="li li-x" aria-hidden="true" />
        <span :class="C[2]">Close</span>
      </AisButton>
    </template>
  </Drawer>
</template>
