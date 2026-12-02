<script setup lang="ts">
import type { Component } from 'vue'
// reka-ui's ListboxItem: role option, highlighted on hover (highlight-on-hover) and with the keys; a click or Space
// selects it unless its `select` event is prevented.
import { computed, onBeforeUnmount, onMounted, ref, useAttrs } from 'vue'
import { useId } from '../primitive'
import { isSelected, provideListboxItem, useListbox } from './context'

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{ value?: unknown; disabled?: boolean; as?: string | Component }>(), { as: 'div' })
const emit = defineEmits<{ select: [e: CustomEvent] }>()
const ctx = useListbox()
const attrs = useAttrs()
const el = ref<HTMLElement>()
const id = useId(undefined, 'ais-listbox-item')
const selected = computed(() => isSelected(ctx.model.value, props.value, ctx.by))
const highlighted = computed(() => !!el.value && ctx.highlighted.value === el.value)
provideListboxItem({ selected })
const off = computed(() => ctx.disabled.value || !!props.disabled)
onMounted(() => ctx.items.set(el.value!, props.value))
onBeforeUnmount(() => ctx.items.delete(el.value!))
function choose(original: Event) {
  const e = new CustomEvent('listbox.select', { bubbles: false, cancelable: true, detail: { originalEvent: original, value: props.value } })
  emit('select', e)
  if (e.defaultPrevented || off.value) return
  ctx.select(props.value)
  ctx.highlight(el.value)
}
function move() {
  if (ctx.highlighted.value === el.value) return
  if (ctx.highlightOnHover.value) ctx.highlight(el.value, false, false)
}
</script>

<template>
  <component
    :is="as"
    :id="id"
    v-bind="attrs"
    ref="el"
    role="option"
    :tabindex="ctx.focusable.value ? (highlighted ? '0' : '-1') : -1"
    :aria-selected="selected"
    :disabled="off ? '' : undefined"
    :data-disabled="off ? '' : undefined"
    :data-highlighted="highlighted ? '' : undefined"
    :data-state="selected ? 'checked' : 'unchecked'"
    @click="choose"
    @keydown.space.prevent="choose"
    @pointermove="move"
  >
    <slot :selected="selected" />
  </component>
</template>
