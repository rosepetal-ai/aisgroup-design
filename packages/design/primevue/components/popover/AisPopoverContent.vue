<script setup lang="ts">
// The popover's panel on PrimeVue's Popover: 288 px on the popover surface with a fine ring, 4 px under its trigger
// (above it when there is no room below), where PrimeVue places it: at the trigger's start edge. A click outside or
// Escape closes it; the focus goes in on open and back to the trigger on close.
import Popover from 'primevue/popover'
import { nextTick, onBeforeUnmount, onMounted, ref, useAttrs, watch, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { firstTabbable } from '../overlay'
import { usePopover } from './context'

defineOptions({ inheritAttrs: false })
// side, align and the offsets of ours are taken and left to PrimeVue's placement
const props = defineProps<{ side?: string; align?: string; sideOffset?: number; alignOffset?: number; avoidCollisions?: boolean; collisionPadding?: number; class?: HTMLAttributes['class'] }>()
const emit = defineEmits<{ escapeKeyDown: [e: KeyboardEvent]; openAutoFocus: [e: Event]; closeAutoFocus: [e: Event] }>()
const ctx = usePopover()
const attrs = useAttrs()
const pop = ref<InstanceType<typeof Popover>>()

const sync = (open: boolean) => {
  const target = (ctx.anchor.value ?? ctx.trigger.value) as HTMLElement | undefined
  if (open && target) pop.value?.show({ currentTarget: ctx.trigger.value ?? target } as unknown as Event, target)
  else if (!open) pop.value?.hide()
}
onMounted(() => watch(ctx.open, sync, { immediate: true }))

// Escape as reka-ui's: escapeKeyDown can prevent it
const onKey = (e: KeyboardEvent) => {
  if (e.key !== 'Escape' || !ctx.open.value) return
  emit('escapeKeyDown', e)
  if (!e.defaultPrevented) ctx.setOpen(false)
}
watch(ctx.open, (v) => (v ? document.addEventListener('keydown', onKey) : document.removeEventListener('keydown', onKey)), { immediate: true })
onBeforeUnmount(() => document.removeEventListener('keydown', onKey))

// as reka-ui's FocusScope: on open the focus goes in, unless it is there already (a calendar's initial-focus day); on
// close it goes back to the trigger, unless it moved to something else outside
async function shown() {
  await nextTick()
  const el = document.getElementById(ctx.contentId)
  const e = new Event('openAutoFocus', { cancelable: true })
  emit('openAutoFocus', e)
  if (!e.defaultPrevented && el && !el.contains(document.activeElement)) (firstTabbable(el) ?? el).focus({ preventScroll: true })
}
function hidden() {
  const inside = !document.activeElement || document.activeElement === document.body || !document.activeElement.isConnected
  if (ctx.open.value) ctx.setOpen(false)
  const e = new Event('closeAutoFocus', { cancelable: true })
  emit('closeAutoFocus', e)
  if (!e.defaultPrevented && inside) nextTick(() => (ctx.trigger.value as HTMLElement | undefined)?.focus({ preventScroll: true }))
}
</script>

<template>
  <Popover
    ref="pop"
    unstyled
    :close-on-escape="false"
    :pt="{
      root: {
        ...attrs,
        id: ctx.contentId,
        tabindex: '-1',
        'data-slot': 'popover-content',
        'data-state': 'open',
        'data-side': 'bottom',
        class: cn(classes['popover/PopoverContent'][0], 'mt-1 data-[p-popover-flipped=true]:-mt-1', props.class),
      },
      content: { class: 'contents' },
    }"
    @show="shown"
    @hide="hidden"
  >
    <slot />
  </Popover>
</template>
