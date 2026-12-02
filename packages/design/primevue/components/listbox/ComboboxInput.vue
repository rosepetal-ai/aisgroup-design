<script setup lang="ts">
import type { Component } from 'vue'
// reka-ui's ComboboxInput: role combobox; typing opens the list and filters it, the arrows open it, and the text
// goes back to the chosen value when the list closes.
import { nextTick, onMounted, ref, watch } from 'vue'
import { useCombobox } from './combobox'
import { useListbox } from './context'
import ListboxFilter from './ListboxFilter.vue'

const props = withDefaults(defineProps<{ modelValue?: string; displayValue?: (v: any) => string; autoFocus?: boolean; disabled?: boolean; as?: string | Component; asChild?: boolean }>(), { modelValue: undefined, displayValue: undefined, as: 'input' })
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
const ctx = useCombobox()
const listbox = useListbox()
const text = ref(props.modelValue ?? '')
watch(() => props.modelValue, (v) => v !== undefined && (text.value = v))
const set = (v: string) => {
  text.value = v
  emit('update:modelValue', v)
}
const filter = ref<InstanceType<typeof ListboxFilter>>()
onMounted(() => (ctx.input.value = (filter.value?.$el as HTMLInputElement) ?? undefined))
function process(value: string) {
  if (!ctx.open.value) {
    ctx.setOpen(true)
    nextTick(() => {
      if (!value) return
      ctx.search.value = value
      listbox.highlightFirst()
    })
  } else ctx.search.value = value
}
function onKey(e: KeyboardEvent) {
  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
  e.preventDefault()
  if (!ctx.open.value) ctx.setOpen(true)
}
function onBlur(e: FocusEvent) {
  if (!ctx.open.value) return
  const next = e.relatedTarget as Node | null
  if (!next) return
  const inside = (n: Node | null) => !!n && (ctx.root.value?.contains(n) || document.getElementById(ctx.contentId)?.contains(n))
  if (!inside(next)) requestAnimationFrame(() => ctx.open.value && !inside(document.activeElement) && ctx.setOpen(false))
}
function reset() {
  const v = ctx.model.value
  if (props.displayValue) set(props.displayValue(v))
  else set(!ctx.multiple.value && v && !Array.isArray(v) && typeof v !== 'object' ? String(v) : '')
}
ctx.onReset(reset)
watch(ctx.model, () => !ctx.userInput.value && ctx.resetOnSelect.value && reset(), { immediate: true, deep: true })
watch(ctx.filtered, (_, old) => old?.count === 0 && listbox.highlightFirst())
</script>

<template>
  <ListboxFilter
    ref="filter"
    :model-value="text"
    :as="as"
    :as-child="asChild"
    :auto-focus="autoFocus"
    :disabled="disabled"
    :aria-expanded="ctx.open.value"
    :aria-controls="ctx.contentId"
    aria-autocomplete="list"
    role="combobox"
    autocomplete="off"
    @update:model-value="(v: string) => { set(v); process(v) }"
    @click="ctx.openOnClick.value && !ctx.open.value && ctx.setOpen(true)"
    @keydown="onKey"
    @focus="ctx.openOnFocus.value && !ctx.open.value && ctx.setOpen(true)"
    @blur="onBlur"
  >
    <slot />
  </ListboxFilter>
</template>
