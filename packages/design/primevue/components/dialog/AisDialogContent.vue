<script setup lang="ts">
// The dialog itself on PrimeVue's Dialog: the popover surface 470 px wide from sm, 50 px from the top, over a 60 %
// scrim, with a close button at the top right (`showCloseButton`). Escape and a click on the scrim close it;
// escapeKeyDown, pointerDownOutside and openAutoFocus can be prevented, as in ours.
import Dialog from 'primevue/dialog'
import { useAttrs, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { AisButton } from '../button'
import { classes } from '../classes'
import { useDialog, useDismiss } from '../overlay'

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{ showCloseButton?: boolean; class?: HTMLAttributes['class'] }>(), { showCloseButton: true, class: undefined })
const emit = defineEmits<{ escapeKeyDown: [e: Event]; pointerDownOutside: [e: Event]; interactOutside: [e: Event]; openAutoFocus: [e: Event]; closeAutoFocus: [e: Event] }>()
const ctx = useDialog()
const attrs = useAttrs()
const { onMask, onShown, onHidden } = useDismiss(ctx.open, () => ctx.setOpen(false), (e, ev) => emit(e as 'escapeKeyDown', ev))
const C = classes['dialog/DialogContent']
const shown = () => onShown(document.getElementById(ctx.contentId))
</script>

<template>
  <Dialog
    unstyled
    :visible="ctx.open.value"
    :modal="ctx.modal.value"
    :closable="false"
    :close-on-escape="false"
    :dismissable-mask="false"
    :focus-on-show="false"
    block-scroll
    :pt="{
      mask: { 'data-slot': 'dialog-overlay', 'data-state': ctx.open.value ? 'open' : 'closed', class: classes['dialog/DialogOverlay'][0], onClick: onMask },
      root: {
        ...attrs,
        id: ctx.contentId,
        role: ctx.role,
        'aria-labelledby': ctx.titleId,
        'aria-describedby': ctx.descriptionId,
        'data-slot': 'dialog-content',
        'data-state': ctx.open.value ? 'open' : 'closed',
        class: cn(C[0], props.class),
      },
      transition: { enterActiveClass: 'ais-enter', leaveActiveClass: 'ais-leave' },
    }"
    @show="shown"
    @after-hide="onHidden"
  >
    <template #container>
      <slot />
      <AisButton v-if="showCloseButton" data-slot="dialog-close" variant="ghost" :class="C[1]" size="icon-sm" @click="ctx.setOpen(false)">
        <i class="li li-x" aria-hidden="true" />
        <span :class="C[2]">Close</span>
      </AisButton>
    </template>
  </Dialog>
</template>
