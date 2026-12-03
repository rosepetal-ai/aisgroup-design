<script setup lang="ts">
// The package's PinInput: a short code, one character per box. Each AisPinInputGroup is PrimeVue's InputOtp: typing
// moves to the next box, Backspace to the box before, a paste fills them. v-model is the array of characters, numbers
// with type="number"; `complete` fires when every box is filled. The `id` goes to the first box, so a label points at it.
import { computed, provide, ref, toRef, watch, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { pinInputKey, type PinValue } from './context'

const props = withDefaults(
  defineProps<{ modelValue?: PinValue; defaultValue?: PinValue; type?: 'text' | 'number'; otp?: boolean; mask?: boolean; placeholder?: string; disabled?: boolean; id?: string; name?: string; required?: boolean; dir?: 'ltr' | 'rtl'; class?: HTMLAttributes['class'] }>(),
  { modelValue: undefined, defaultValue: () => [], type: 'text', otp: true, mask: false, placeholder: '', id: undefined, name: undefined, dir: undefined, class: undefined },
)
const emit = defineEmits<{ 'update:modelValue': [value: PinValue]; complete: [value: PinValue] }>()
const inner = ref<PinValue>([...props.defaultValue])
const values = computed(() => (props.modelValue === undefined ? inner.value : props.modelValue))
function set(v: PinValue) {
  inner.value = v
  emit('update:modelValue', v)
}
const root = ref<HTMLElement>()
const complete = computed(() => {
  const boxes = root.value?.querySelectorAll('[data-slot=pin-input-slot]').length ?? 0
  return boxes > 0 && values.value.filter((v) => v !== undefined && v !== '').length >= boxes
})
watch(complete, (now) => now && emit('complete', values.value))
provide(pinInputKey, {
  values,
  set,
  numeric: computed(() => props.type === 'number'),
  otp: toRef(props, 'otp'),
  mask: toRef(props, 'mask'),
  placeholder: toRef(props, 'placeholder'),
  disabled: computed(() => !!props.disabled),
  id: toRef(props, 'id'),
})
</script>

<template>
  <div ref="root" data-slot="pin-input" :dir="dir ?? 'ltr'" :data-complete="complete ? '' : undefined" :data-disabled="disabled ? '' : undefined" :class="cn(classes['pin-input/PinInput'][0], props.class)">
    <slot :model-value="values" />
    <input v-if="name" type="hidden" :name="name" :value="values.join('')" :disabled="disabled" :required="required" />
  </div>
</template>
