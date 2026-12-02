<script setup lang="ts">
// One choice of a menu's radio group, with a check on the right when chosen.
import { computed, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { partClasses, useMenu, useMenuRadio } from './context'

const props = withDefaults(defineProps<{ value: unknown; disabled?: boolean; textValue?: string; class?: HTMLAttributes['class'] }>(), { disabled: false, textValue: undefined, class: undefined })
const emit = defineEmits<{ select: [e: Event] }>()
const menu = useMenu()
const group = useMenuRadio()
const C = partClasses(menu.kind, 'RadioItem')
const checked = computed(() => group.value.value === props.value)
function select(e: Event) {
  if (props.disabled) return
  group.update(props.value)
  const ev = new CustomEvent('menu.itemSelect', { cancelable: true, detail: { originalEvent: e } })
  emit('select', ev)
  if (!ev.defaultPrevented) menu.setOpen(false)
}
</script>

<template>
  <div
    role="menuitemradio"
    tabindex="-1"
    :aria-checked="checked"
    :data-state="checked ? 'checked' : 'unchecked'"
    :data-slot="`${menu.kind}-radio-item`"
    :data-disabled="disabled ? '' : undefined"
    :class="cn(C[0], props.class)"
    @pointermove="!disabled && ($event.currentTarget as HTMLElement).focus({ preventScroll: true })"
    @click="select"
    @keydown.enter.prevent="select"
    @keydown.space.prevent="select"
  >
    <span :class="C[1]" :data-slot="`${menu.kind}-radio-item-indicator`"><i v-if="checked" class="li li-check" aria-hidden="true" /></span>
    <slot />
  </div>
</template>
