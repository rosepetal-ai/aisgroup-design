<script setup lang="ts">
// A dialog taller than the screen on PrimeVue's Dialog: it scrolls with its scrim, which centres it.
import Dialog from 'primevue/dialog'
import { useAttrs, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { useDialog, useDismiss } from '../overlay'

defineOptions({ inheritAttrs: false })
const props = defineProps<{ class?: HTMLAttributes['class'] }>()
const emit = defineEmits<{ escapeKeyDown: [e: Event]; pointerDownOutside: [e: Event]; interactOutside: [e: Event]; openAutoFocus: [e: Event]; closeAutoFocus: [e: Event] }>()
const ctx = useDialog()
const attrs = useAttrs()
const { onMask, onShown, onHidden } = useDismiss(ctx.open, () => ctx.setOpen(false), (e, ev) => emit(e as 'escapeKeyDown', ev))
const C = classes['dialog/DialogScrollContent']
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
      mask: { 'data-slot': 'dialog-overlay', 'data-state': ctx.open.value ? 'open' : 'closed', class: C[0], onClick: onMask },
      root: {
        ...attrs,
        id: ctx.contentId,
        role: ctx.role,
        'aria-labelledby': ctx.titleId,
        'aria-describedby': ctx.descriptionId,
        'data-slot': 'dialog-content',
        'data-state': ctx.open.value ? 'open' : 'closed',
        class: cn(C[1], props.class),
      },
      transition: { enterActiveClass: 'ais-enter', leaveActiveClass: 'ais-leave' },
    }"
    @show="shown"
    @after-hide="onHidden"
  >
    <template #container>
      <slot />
      <button type="button" data-slot="dialog-close" :class="C[2]" @click="ctx.setOpen(false)">
        <i :class="['li li-x', C[3]]" aria-hidden="true" />
        <span :class="C[4]">Close</span>
      </button>
    </template>
  </Dialog>
</template>
