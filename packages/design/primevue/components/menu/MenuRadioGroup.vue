<script setup lang="ts">
// Menu items of which one is chosen: v-model is the value of the chosen AisDropdownMenuRadioItem.
import { computed, ref } from 'vue'
import { provideMenuRadio, useMenu } from './context'

const props = withDefaults(defineProps<{ modelValue?: unknown; defaultValue?: unknown }>(), { modelValue: undefined, defaultValue: undefined })
const emit = defineEmits<{ 'update:modelValue': [value: unknown] }>()
const menu = useMenu()
const inner = ref(props.defaultValue)
const value = computed(() => (props.modelValue === undefined ? inner.value : props.modelValue))
provideMenuRadio({ value, update: (v) => ((inner.value = v), emit('update:modelValue', v)) })
</script>

<template>
  <div role="group" :data-slot="`${menu.kind}-radio-group`"><slot :model-value="value" /></div>
</template>
