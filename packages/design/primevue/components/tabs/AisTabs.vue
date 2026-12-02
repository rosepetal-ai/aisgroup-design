<script setup lang="ts">
// The package's Tabs on PrimeVue's Tabs (unstyled): its root is ours, v-model (or defaultValue) its value. With
// activationMode «automatic» (ours' default) a tab is chosen as the arrows reach it, PrimeVue's selectOnFocus;
// unmountOnHide is its lazy.
import Tabs from 'primevue/tabs'
import { computed, ref, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'

type Value = string | number
const props = withDefaults(
  defineProps<{ modelValue?: Value; defaultValue?: Value; orientation?: 'horizontal' | 'vertical'; dir?: 'ltr' | 'rtl'; activationMode?: 'automatic' | 'manual'; unmountOnHide?: boolean; class?: HTMLAttributes['class'] }>(),
  { modelValue: undefined, defaultValue: undefined, orientation: 'horizontal', dir: undefined, activationMode: 'automatic', unmountOnHide: true, class: undefined },
)
const emit = defineEmits<{ 'update:modelValue': [value: Value] }>()
const inner = ref(props.defaultValue)
const model = computed(() => props.modelValue ?? inner.value)
function update(v: Value) {
  inner.value = v
  emit('update:modelValue', v)
}
</script>

<template>
  <Tabs
    unstyled
    :value="model as Value"
    :select-on-focus="activationMode === 'automatic'"
    :lazy="unmountOnHide"
    data-slot="tabs"
    :data-orientation="orientation"
    :dir="dir"
    :class="cn(classes['tabs/Tabs'][0], props.class)"
    @update:value="update"
  >
    <slot :model-value="model" />
  </Tabs>
</template>
