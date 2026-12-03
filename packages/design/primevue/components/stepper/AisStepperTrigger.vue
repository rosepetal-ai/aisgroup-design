<script setup lang="ts">
// The step's button: PrimeVue's Step header (its id and aria-controls), our button. A press goes to the step through
// PrimeVue's Step when it can be reached, Enter or Space too; the arrows move between steps, as ours.
import { onBeforeUnmount, onMounted, ref, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { useStepper, useStepperItem } from './context'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
const root = useStepper()
const item = useStepperItem()
const el = ref<HTMLButtonElement>()
const C = classes['stepper/StepperTrigger']
onMounted(() => {
  root.triggers.value = [...root.triggers.value, el.value!].sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
})
onBeforeUnmount(() => (root.triggers.value = root.triggers.value.filter((t) => t !== el.value)))
function down(e: MouseEvent) {
  if (e.button !== 0 || item.disabled.value) return
  if (item.reachable.value && !e.ctrlKey) return item.activate()
  e.preventDefault()
}
function key(e: KeyboardEvent) {
  const arrows = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown']
  if (!['Enter', ' ', ...arrows].includes(e.key)) return
  e.preventDefault()
  if (item.disabled.value) return
  if ((e.key === 'Enter' || e.key === ' ') && !e.ctrlKey && !e.shiftKey && item.reachable.value) item.activate()
  if (!arrows.includes(e.key)) return
  const vertical = root.orientation.value === 'vertical'
  if (vertical ? e.key === 'ArrowLeft' || e.key === 'ArrowRight' : e.key === 'ArrowUp' || e.key === 'ArrowDown') return
  const rtl = root.dir.value === 'rtl' && !vertical
  const forward = e.key === 'ArrowDown' || e.key === (rtl ? 'ArrowLeft' : 'ArrowRight')
  const list = root.triggers.value.filter((t) => !t.hasAttribute('disabled'))
  const at = list.indexOf(el.value!)
  list[Math.min(Math.max(at + (forward ? 1 : -1), 0), list.length - 1)]?.focus()
}
</script>

<template>
  <button
    ref="el"
    :id="item.header.value.id as string"
    :aria-controls="item.header.value['aria-controls'] as string"
    type="button"
    :data-state="item.state.value"
    :disabled="item.disabled.value || !item.reachable.value || undefined"
    :data-disabled="item.disabled.value || !item.reachable.value ? '' : undefined"
    :data-orientation="root.orientation.value"
    :tabindex="item.reachable.value ? 0 : -1"
    :aria-describedby="item.descriptionId"
    :aria-labelledby="item.titleId"
    :class="cn(C[0], props.class)"
    @mousedown="down"
    @keydown="key"
  >
    <slot />
  </button>
</template>
