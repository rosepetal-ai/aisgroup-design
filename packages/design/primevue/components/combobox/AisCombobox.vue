<script setup lang="ts">
// The package's Combobox: an input that searches a list, on PrimeVue's AutoComplete (rendered by AisComboboxInput,
// with the items of AisComboboxList as its suggestions). v-model is the chosen item's value; v-model:open the list.
import { computed, ref, toRef } from 'vue'
import { provideParts } from '../collect'
import { useOpen } from '../overlay'
import { provideCombobox } from './context'

const props = withDefaults(
  defineProps<{
    modelValue?: unknown
    defaultValue?: unknown
    open?: boolean
    defaultOpen?: boolean
    multiple?: boolean
    disabled?: boolean
    ignoreFilter?: boolean
    openOnFocus?: boolean
    openOnClick?: boolean
    resetSearchTermOnBlur?: boolean
    resetSearchTermOnSelect?: boolean
    by?: string | ((a: any, b: any) => boolean)
    name?: string
    required?: boolean
  }>(),
  { modelValue: undefined, defaultValue: undefined, open: undefined, defaultOpen: false, by: undefined, name: undefined },
)
const emit = defineEmits<{ 'update:modelValue': [value: unknown]; 'update:open': [value: boolean] }>()
const inner = ref<unknown>(props.defaultValue ?? (props.multiple ? [] : undefined))
const value = computed(() => (props.modelValue === undefined ? inner.value : props.modelValue))
const { open, setOpen } = useOpen(props, emit)
provideCombobox({
  value,
  update: (v) => {
    let next = v
    if (props.multiple) {
      const list = Array.isArray(value.value) ? (value.value as unknown[]) : []
      next = list.includes(v) ? list.filter((x) => x !== v) : [...list, v]
    }
    inner.value = next
    emit('update:modelValue', next)
  },
  open,
  setOpen,
  parts: provideParts(),
  anchor: ref(),
  disabled: toRef(props, 'disabled'),
  multiple: props.multiple,
  openOnClick: toRef(props, 'openOnClick'),
  openOnFocus: toRef(props, 'openOnFocus'),
  ignoreFilter: toRef(props, 'ignoreFilter'),
  panel: ref(),
  search: ref(''),
})
</script>

<template>
  <div data-slot="combobox" :data-disabled="disabled ? '' : undefined">
    <slot :model-value="value" :open="open" />
    <input v-if="name" type="hidden" :name="name" :required="required" :value="multiple ? undefined : value" />
  </div>
</template>
