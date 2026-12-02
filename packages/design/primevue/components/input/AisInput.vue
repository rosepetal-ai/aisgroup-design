<script setup lang="ts">
// The package's Input on PrimeVue's InputText (unstyled): our classes on its input. v-model as ours: it follows
// `modelValue` when given and keeps its own value from `defaultValue` otherwise.
import InputText from 'primevue/inputtext'
import { useVModel } from '@vueuse/core'
import type { HTMLAttributes, Ref } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'

const props = defineProps<{
  defaultValue?: string | number
  modelValue?: string | number
  class?: HTMLAttributes['class']
}>()
const emits = defineEmits<{ (e: 'update:modelValue', payload: string | number): void }>()
// PrimeVue types InputText's value as a string; a number is shown as its text, as in ours
const modelValue = useVModel(props, 'modelValue', emits, { passive: true, defaultValue: props.defaultValue }) as Ref<string | undefined>
</script>

<template>
  <InputText v-model="modelValue" unstyled data-slot="input" :class="cn(classes['input/Input'][0], props.class)" />
</template>
