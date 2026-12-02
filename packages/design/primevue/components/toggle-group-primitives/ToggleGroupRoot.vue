<script setup lang="ts">
// reka-ui's ToggleGroupRoot for the kit: one pressed item (type single, pressed again it clears) or several (multiple);
// with rovingFocus the group is one tab stop and the arrows move between its items.
import type { Component } from 'vue'
import { computed, ref, toRef, watch } from 'vue'
import { Primitive } from '../primitive'
import { useRovingGroup } from '../roving'
import { provideToggleGroup, same } from './context'

const props = withDefaults(
  defineProps<{ type?: 'single' | 'multiple'; modelValue?: unknown; defaultValue?: unknown; rovingFocus?: boolean; loop?: boolean; disabled?: boolean; orientation?: 'horizontal' | 'vertical'; dir?: 'ltr' | 'rtl'; name?: string; required?: boolean; as?: string | Component; asChild?: boolean }>(),
  { type: undefined, modelValue: undefined, defaultValue: undefined, rovingFocus: true, loop: true, orientation: undefined, dir: undefined, name: undefined, as: 'div' },
)
const emit = defineEmits<{ 'update:modelValue': [value: unknown] }>()
const type = computed(() => props.type ?? (Array.isArray(props.modelValue ?? props.defaultValue) ? 'multiple' : 'single'))
const value = ref<unknown>(props.modelValue ?? props.defaultValue ?? (type.value === 'single' ? undefined : []))
watch(() => props.modelValue, (v) => v !== undefined && (value.value = v), { deep: true })
const list = () => (Array.isArray(value.value) ? value.value : [value.value].filter(Boolean))
provideToggleGroup({
  isOn: (v) => (type.value === 'single' ? same(value.value, v) : list().some((x) => same(x, v))),
  change: (v) => {
    if (type.value === 'single') value.value = same(v, value.value) ? undefined : v
    else value.value = list().some((x) => same(x, v)) ? list().filter((x) => !same(x, v)) : [...list(), v]
    emit('update:modelValue', value.value)
  },
  disabled: toRef(props, 'disabled'),
  rovingFocus: toRef(props, 'rovingFocus'),
})
const dir = ref<'ltr' | 'rtl'>(props.dir ?? 'ltr')
const roving = useRovingGroup({ orientation: toRef(props, 'orientation'), dir, loop: toRef(props, 'loop') })
</script>

<template>
  <Primitive :ref="roving.setRoot" v-bind="rovingFocus ? roving.attrs.value : { dir }" role="group" :as-child="asChild" :as="as" v-on="rovingFocus ? roving.on : {}">
    <slot :model-value="value" />
  </Primitive>
</template>
