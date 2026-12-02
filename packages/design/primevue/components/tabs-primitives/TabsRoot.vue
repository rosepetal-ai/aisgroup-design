<script setup lang="ts">
// reka-ui's TabsRoot for the kit: the open tab as v-model; `activationMode` automatic opens a tab when it takes the
// focus, manual on Enter, Space or a click.
import type { Component } from 'vue'
import { ref, shallowRef, toRef, watch } from 'vue'
import { Primitive, useId } from '../primitive'
import { provideTabs } from './context'

const props = withDefaults(
  defineProps<{ modelValue?: string | number; defaultValue?: string | number; orientation?: 'horizontal' | 'vertical'; dir?: 'ltr' | 'rtl'; activationMode?: 'automatic' | 'manual'; unmountOnHide?: boolean; as?: string | Component; asChild?: boolean }>(),
  { modelValue: undefined, defaultValue: undefined, orientation: 'horizontal', dir: undefined, activationMode: 'automatic', unmountOnHide: true, as: 'div' },
)
const emit = defineEmits<{ 'update:modelValue': [value: string | number | undefined] }>()
const value = ref(props.modelValue ?? props.defaultValue)
watch(() => props.modelValue, (v) => v !== undefined && (value.value = v))
const dir = ref<'ltr' | 'rtl'>(props.dir ?? 'ltr')
provideTabs({
  modelValue: value,
  change: (v) => {
    value.value = v
    emit('update:modelValue', v)
  },
  orientation: toRef(props, 'orientation'),
  dir,
  unmountOnHide: toRef(props, 'unmountOnHide'),
  activationMode: props.activationMode,
  baseId: useId(undefined, 'reka-tabs'),
  contentIds: shallowRef(new Set()),
})
</script>

<template>
  <Primitive :dir="dir" :data-orientation="orientation" :as-child="asChild" :as="as">
    <slot :model-value="value" />
  </Primitive>
</template>
