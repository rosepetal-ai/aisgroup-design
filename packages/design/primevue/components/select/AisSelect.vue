<script setup lang="ts">
// The package's Select: one value from a short list. v-model is the chosen item's value (an array with `multiple`);
// v-model:open the list. The list renders in PrimeVue's Portal under the trigger, as ours.
import { computed, ref, toRef } from 'vue'
import { uid, useOpen } from '../overlay'
import { provideSelect } from './context'

const props = withDefaults(
  defineProps<{ modelValue?: unknown; defaultValue?: unknown; open?: boolean; defaultOpen?: boolean; disabled?: boolean; name?: string; required?: boolean; multiple?: boolean }>(),
  { modelValue: undefined, defaultValue: undefined, open: undefined, defaultOpen: false, disabled: false, name: undefined, required: false, multiple: false },
)
const emit = defineEmits<{ 'update:modelValue': [value: unknown]; 'update:open': [value: boolean] }>()
const inner = ref(props.defaultValue)
const value = computed(() => (props.modelValue === undefined ? inner.value : props.modelValue))
const { open, setOpen } = useOpen(props, emit as (e: 'update:open', v: boolean) => void)
provideSelect({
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
  texts: new Map(),
  version: ref(0),
  trigger: ref(),
  disabled: toRef(props, 'disabled'),
  contentId: uid('ais-select'),
  multiple: props.multiple,
})
</script>

<template>
  <slot :model-value="value" :open="open" />
  <select v-if="name" :name="name" :required="required" :multiple="multiple" aria-hidden="true" tabindex="-1" hidden>
    <option v-for="v in multiple ? (value as unknown[]) ?? [] : [value]" :key="String(v)" :value="v" selected />
  </select>
</template>
