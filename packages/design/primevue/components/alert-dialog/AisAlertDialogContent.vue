<script setup lang="ts">
// The alert dialog on PrimeVue's Dialog, role alertdialog: centred on a blurred 10 % scrim, 512 px wide from sm
// (`size="sm"`: 320 px). Only its buttons and Escape close it; a click outside does not.
import Dialog from 'primevue/dialog'
import { useAttrs, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { useDialog, useDismiss } from '../overlay'

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{ size?: 'default' | 'sm'; class?: HTMLAttributes['class'] }>(), { size: 'default', class: undefined })
const emit = defineEmits<{ escapeKeyDown: [e: Event]; openAutoFocus: [e: Event]; closeAutoFocus: [e: Event] }>()
const ctx = useDialog()
const attrs = useAttrs()
const { onShown, onHidden } = useDismiss(ctx.open, () => ctx.setOpen(false), (e, ev) => emit(e as 'escapeKeyDown', ev), { dismissable: false })
const C = classes['alert-dialog/AlertDialogContent']
const shown = () => onShown(document.getElementById(ctx.contentId))
</script>

<template>
  <Dialog
    unstyled
    :visible="ctx.open.value"
    modal
    :closable="false"
    :close-on-escape="false"
    :dismissable-mask="false"
    :focus-on-show="false"
    block-scroll
    :pt="{
      // a press outside does nothing, and keeps the focus where it is, as reka-ui's alert dialog
      mask: { 'data-slot': 'alert-dialog-overlay', 'data-state': ctx.open.value ? 'open' : 'closed', class: C[0], onMousedown: (e: MouseEvent) => e.target === e.currentTarget && e.preventDefault() },
      root: {
        ...attrs,
        id: ctx.contentId,
        role: 'alertdialog',
        'aria-labelledby': ctx.titleId,
        'aria-describedby': ctx.descriptionId,
        'data-slot': 'alert-dialog-content',
        'data-size': size,
        'data-state': ctx.open.value ? 'open' : 'closed',
        class: cn(C[1], props.class),
      },
      transition: { enterActiveClass: 'ais-enter', leaveActiveClass: 'ais-leave' },
    }"
    @show="shown"
    @after-hide="onHidden"
  >
    <template #container><slot /></template>
  </Dialog>
</template>
