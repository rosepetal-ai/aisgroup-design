<script setup lang="ts">
// The package's Tabs on PrimeVue's Tabs: views of the same thing. v-model is the value of the open tab
// (defaultValue on its own); `orientation` horizontal or vertical.
import Tabs from 'primevue/tabs'
import { computed, ref, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'

const props = withDefaults(
  defineProps<{ modelValue?: string | number; defaultValue?: string | number; orientation?: 'horizontal' | 'vertical'; activationMode?: 'automatic' | 'manual'; class?: HTMLAttributes['class'] }>(),
  { modelValue: undefined, defaultValue: undefined, orientation: 'horizontal', activationMode: 'automatic', class: undefined },
)
const emit = defineEmits<{ 'update:modelValue': [value: string | number] }>()
const inner = ref(props.defaultValue)
const value = computed(() => props.modelValue ?? inner.value ?? '')
function update(v: string | number) {
  inner.value = v
  emit('update:modelValue', v)
}
</script>

<template>
  <Tabs
    unstyled
    :value="value"
    :select-on-focus="activationMode === 'automatic'"
    :show-navigators="false"
    :pt="{ root: { 'data-slot': 'tabs', 'data-orientation': orientation, class: cn(classes['tabs/Tabs'][0], props.class) } }"
    @update:value="update"
  >
    <slot :model-value="value" />
  </Tabs>
</template>
