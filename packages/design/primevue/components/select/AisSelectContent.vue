<script setup lang="ts">
// The list, in PrimeVue's Portal on the body: at least the trigger's width and 144 px, 4 px under it (`position`
// popper, ours), on the popover surface. Arrow keys, Home and End move through the items, Enter chooses; a click
// outside or Escape closes it. Closed, its items stay mounted out of sight so the trigger can show the chosen text.
import Portal from 'primevue/portal'
import { nextTick, ref, watch, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { useFloating, useOutside, type Align, type Side } from '../floating'
import { useSelect } from './context'

defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{ position?: 'popper' | 'item-aligned'; side?: Side; align?: Align; sideOffset?: number; alignOffset?: number; avoidCollisions?: boolean; collisionPadding?: number; class?: HTMLAttributes['class'] }>(),
  { position: 'popper', side: 'bottom', align: 'start', sideOffset: 0, alignOffset: 0, avoidCollisions: true, collisionPadding: 10, class: undefined },
)
const emit = defineEmits<{ escapeKeyDown: [e: KeyboardEvent]; pointerDownOutside: [e: Event] }>()
const ctx = useSelect()
const el = ref<HTMLElement>()
const C = classes['select/SelectContent']
useFloating(ctx.open, () => ctx.trigger.value, el, 'select', () => props)
useOutside(
  ctx.open,
  () => [el.value, ctx.trigger.value],
  (e) => {
    emit('pointerDownOutside', e)
    if (!e.defaultPrevented) ctx.setOpen(false)
  },
  (e) => {
    emit('escapeKeyDown', e)
    if (e.defaultPrevented) return
    ctx.setOpen(false)
    ctx.trigger.value?.focus()
  },
)
const options = () => [...(el.value?.querySelectorAll<HTMLElement>('[role="option"]:not([data-disabled])') ?? [])]
watch(ctx.open, async (open) => {
  if (!open) return
  await nextTick()
  const list = options()
  ;(list.find((o) => o.getAttribute('aria-selected') === 'true') ?? list[0] ?? el.value)?.focus({ preventScroll: true })
})
function onKeydown(e: KeyboardEvent) {
  const list = options()
  const at = list.indexOf(document.activeElement as HTMLElement)
  const to = { ArrowDown: Math.min(at + 1, list.length - 1), ArrowUp: Math.max(at - 1, 0), Home: 0, End: list.length - 1 }[e.key]
  if (to !== undefined) {
    e.preventDefault()
    list[to]?.focus()
  } else if (e.key === 'Tab') ctx.setOpen(false)
}
</script>

<template>
  <Portal v-if="ctx.open.value" append-to="body">
    <div
      :id="ctx.contentId"
      ref="el"
      v-bind="$attrs"
      role="listbox"
      tabindex="-1"
      style="outline: none"
      data-slot="select-content"
      data-state="open"
      :data-align-trigger="position === 'item-aligned'"
      :class="cn(C[0], position === 'popper' && C[1], props.class)"
      @keydown="onKeydown"
    >
      <div :data-position="position" :class="C[2]" style="position: relative; flex: 1 1 0%; overflow: hidden auto">
        <slot />
      </div>
    </div>
  </Portal>
  <div v-else hidden><slot /></div>
</template>
