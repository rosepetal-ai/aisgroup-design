<script setup lang="ts">
// The package's Textarea on PrimeVue's Textarea (unstyled): our classes on its textarea, which grows with its content
// (field-sizing), as ours. v-model as ours.
import Textarea from 'primevue/textarea'
import { useVModel } from '@vueuse/core'
import type { HTMLAttributes, Ref } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'

const props = defineProps<{
  class?: HTMLAttributes['class']
  defaultValue?: string | number
  modelValue?: string | number
}>()
const emits = defineEmits<{ (e: 'update:modelValue', payload: string | number): void }>()
// PrimeVue types Textarea's value as a string; a number is shown as its text, as in ours
const modelValue = useVModel(props, 'modelValue', emits, { passive: true, defaultValue: props.defaultValue }) as Ref<string | undefined>
</script>

<template>
  <Textarea v-model="modelValue" unstyled data-slot="textarea" :class="cn(classes['textarea/Textarea'][0], props.class)" />
</template>
