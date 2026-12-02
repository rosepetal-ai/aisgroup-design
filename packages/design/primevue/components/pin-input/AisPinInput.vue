<script setup lang="ts">
// The package's PinInput: a short code, one character per box (AisPinInputSlot). Typing moves to the next box, a
// paste fills them all; v-model is the array of characters, numbers with type="number". `complete` fires when every
// box is filled. The `id` goes to a hidden input that hands the focus to the first box, so a label points at it.
import { computed, ref, toRef, watch, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { providePinInput, type PinValue } from './context'

defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{ modelValue?: PinValue; defaultValue?: PinValue; type?: 'text' | 'number'; otp?: boolean; mask?: boolean; placeholder?: string; disabled?: boolean; id?: string; name?: string; required?: boolean; dir?: 'ltr' | 'rtl'; class?: HTMLAttributes['class'] }>(),
  { modelValue: undefined, defaultValue: () => [], type: 'text', otp: true, mask: false, placeholder: '', class: undefined },
)
const emit = defineEmits<{ 'update:modelValue': [value: PinValue]; complete: [value: PinValue] }>()
const inner = ref<PinValue>([...props.defaultValue])
const values = computed(() => (Array.isArray(props.modelValue) ? [...props.modelValue] : props.modelValue === undefined ? [...inner.value] : []))
const set = (v: PinValue) => {
  inner.value = v
  emit('update:modelValue', v)
}
const inputs = ref<HTMLInputElement[]>([])
const numeric = computed(() => props.type === 'number')
const complete = computed(() => values.value.filter((v) => !!v || (numeric.value && v === 0)).length === inputs.value.length)
watch(values, (v) => complete.value && emit('complete', v), { deep: true })
providePinInput({ values, set, numeric, otp: toRef(props, 'otp'), mask: toRef(props, 'mask'), placeholder: toRef(props, 'placeholder'), disabled: computed(() => !!props.disabled), complete, inputs })
const C = classes['pin-input/PinInput']
</script>

<template>
  <div v-bind="$attrs" data-slot="pin-input" :dir="dir ?? 'ltr'" :data-complete="complete ? '' : undefined" :data-disabled="disabled ? '' : undefined" :class="cn(C[0], props.class)">
    <slot :model-value="values" />
    <input
      :id="id"
      aria-hidden="true"
      tabindex="-1"
      :value="values.join('')"
      :name="name ?? ''"
      :disabled="disabled"
      :required="required"
      style="position: absolute; border: 0; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); clip-path: inset(50%); white-space: nowrap; word-wrap: normal"
      @focus="inputs[0]?.focus()"
    />
  </div>
</template>
