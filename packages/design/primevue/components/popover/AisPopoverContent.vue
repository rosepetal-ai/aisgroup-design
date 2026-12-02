<script setup lang="ts">
// The popover's panel, in PrimeVue's Portal on the body: 288 px on the popover surface with a fine ring, 4 px under
// its trigger and centred on it (`side`, `align`, `sideOffset` as ours). A click outside or Escape closes it.
import Portal from 'primevue/portal'
import { nextTick, ref, watch, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { useFloating, useOutside, type Align, type Side } from '../floating'
import { firstTabbable } from '../overlay'
import { usePopover } from './context'

defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{ side?: Side; align?: Align; sideOffset?: number; alignOffset?: number; avoidCollisions?: boolean; collisionPadding?: number; class?: HTMLAttributes['class'] }>(),
  { side: 'bottom', align: 'center', sideOffset: 4, alignOffset: 0, avoidCollisions: true, collisionPadding: 0, class: undefined },
)
const emit = defineEmits<{ escapeKeyDown: [e: KeyboardEvent]; pointerDownOutside: [e: Event]; interactOutside: [e: Event]; openAutoFocus: [e: Event]; closeAutoFocus: [e: Event] }>()
const ctx = usePopover()
const el = ref<HTMLElement>()
useFloating(ctx.open, () => ctx.anchor.value ?? ctx.trigger.value, el, 'popover', () => props)
useOutside(
  ctx.open,
  () => [el.value, ctx.trigger.value],
  (e) => {
    emit('pointerDownOutside', e)
    emit('interactOutside', e)
    if (!e.defaultPrevented) ctx.setOpen(false)
  },
  (e) => {
    emit('escapeKeyDown', e)
    if (e.defaultPrevented) return
    ctx.setOpen(false)
    ;(ctx.trigger.value as HTMLElement | undefined)?.focus()
  },
)
// as reka-ui's FocusScope: on open the focus goes in, unless it is there already (a calendar's initial-focus day); on
// close it goes back to the trigger, unless it moved to something else outside
watch(ctx.open, async (open, was) => {
  await nextTick()
  if (!open && was === undefined) return
  const e = new Event(open ? 'openAutoFocus' : 'closeAutoFocus', { cancelable: true })
  if (open) emit('openAutoFocus', e)
  else emit('closeAutoFocus', e)
  if (e.defaultPrevented) return
  if (open && !el.value?.contains(document.activeElement)) (firstTabbable(el.value) ?? el.value)?.focus({ preventScroll: true })
  if (!open && (!document.activeElement || document.activeElement === document.body)) (ctx.trigger.value as HTMLElement | undefined)?.focus({ preventScroll: true })
}, { immediate: true })
</script>

<template>
  <Portal append-to="body">
    <div
      v-if="ctx.open.value"
      :id="ctx.contentId"
      ref="el"
      v-bind="$attrs"
      role="dialog"
      tabindex="-1"
      data-slot="popover-content"
      data-state="open"
      :class="cn(classes['popover/PopoverContent'][0], props.class)"
    >
      <slot />
    </div>
  </Portal>
</template>
