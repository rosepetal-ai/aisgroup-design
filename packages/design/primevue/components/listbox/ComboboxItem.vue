<script setup lang="ts">
import type { Component } from 'vue'
// reka-ui's ComboboxItem: an option that hides when the search does not match it; choosing it sets the value and
// closes the list (one value) or keeps it open (`multiple`).
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useId } from '../primitive'
import { useCombobox, useComboboxGroup } from './combobox'
import ListboxItem from './ListboxItem.vue'

const props = withDefaults(defineProps<{ value?: unknown; disabled?: boolean; textValue?: string; as?: string | Component }>(), { textValue: undefined, as: 'div' })
const emit = defineEmits<{ select: [e: CustomEvent] }>()
if (props.value === '') throw new Error('A <ComboboxItem /> must have a value prop that is not an empty string.')
const ctx = useCombobox()
const group = useComboboxGroup(null)
const id = useId(undefined, 'ais-combobox-item')
const item = ref<InstanceType<typeof ListboxItem>>()
const show = computed(() => {
  if (ctx.ignoreFilter.value || !ctx.search.value) return true
  const hit = ctx.filtered.value.items.get(id)
  return hit === undefined || hit > 0
})
onMounted(() => {
  const el = item.value?.$el as HTMLElement | undefined
  ctx.items.value.set(id, props.textValue || el?.textContent || el?.innerText || '')
  if (group?.id) {
    if (!ctx.groups.value.has(group.id)) ctx.groups.value.set(group.id, new Set([id]))
    else ctx.groups.value.get(group.id)?.add(id)
  }
})
onBeforeUnmount(() => ctx.items.value.delete(id))
function onSelect(e: CustomEvent) {
  emit('select', e)
  if (e.defaultPrevented) return
  if (!ctx.multiple.value && !props.disabled && !ctx.disabled.value) {
    e.preventDefault()
    ctx.setOpen(false)
    ctx.model.value = props.value
  } else if (ctx.multiple.value) ctx.input.value?.focus()
}
</script>

<template>
  <ListboxItem v-if="show" :id="id" ref="item" :value="value" :as="as" :disabled="ctx.disabled.value || disabled" @select="onSelect">
    <template #default="slotProps"><slot v-bind="slotProps">{{ value }}</slot></template>
  </ListboxItem>
</template>
