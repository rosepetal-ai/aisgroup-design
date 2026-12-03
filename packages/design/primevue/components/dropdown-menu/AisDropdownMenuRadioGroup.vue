<script setup lang="ts">
// Radio items that share one value (v-model).
import { computed, ref } from 'vue'
import { provideMenuRadio } from '../menus'

const props = withDefaults(defineProps<{ modelValue?: unknown }>(), { modelValue: undefined })
const emit = defineEmits<{ 'update:modelValue': [value: unknown] }>()
const inner = ref(props.modelValue)
provideMenuRadio({
  value: computed(() => props.modelValue ?? inner.value),
  update: (v) => ((inner.value = v), emit('update:modelValue', v)),
})
</script>

<template>
  <slot />
</template>
