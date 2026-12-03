<script setup lang="ts">
// The package's Stepper on PrimeVue's Stepper (unstyled): its root is ours (role group), v-model the current step
// (from 1) as its value, and each AisStepperItem one of its Steps. `linear` (by default) lets a step be reached only
// once the one before it is, as ours (PrimeVue's linear would close every step but the current one). The slot gets
// reka-ui's helpers: nextStep, prevStep, goToStep…
import Stepper from 'primevue/stepper'
import { computed, ref, toRef, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { provideStepper } from './context'

const props = withDefaults(defineProps<{ modelValue?: number; defaultValue?: number; linear?: boolean; orientation?: 'horizontal' | 'vertical'; dir?: 'ltr' | 'rtl'; class?: HTMLAttributes['class'] }>(), {
  modelValue: undefined,
  defaultValue: 1,
  linear: true,
  orientation: 'horizontal',
  dir: 'ltr',
  class: undefined,
})
const emit = defineEmits<{ 'update:modelValue': [value: number] }>()
const inner = ref(props.defaultValue)
const step = computed({
  get: () => props.modelValue ?? inner.value,
  set: (v) => {
    inner.value = v
    emit('update:modelValue', v)
  },
})
const triggers = ref<HTMLElement[]>([])
const total = computed(() => triggers.value.length)
function goToStep(to: number) {
  if (to > total.value || to < 1) return
  if (triggers.value[to] && triggers.value[to].hasAttribute('disabled') && triggers.value[to].getAttribute('disabled')) return
  if (props.linear && to > (step.value ?? 1) + 1) return
  step.value = to
}
const next = computed(() => (step.value < total.value ? triggers.value[step.value] : null))
const prev = computed(() => (step.value > 1 ? triggers.value[step.value - 2] : null))
provideStepper({ step, linear: toRef(props, 'linear'), orientation: toRef(props, 'orientation'), dir: toRef(props, 'dir'), triggers })
const C = classes['stepper/Stepper']
const helpers = computed(() => ({
  modelValue: step.value,
  totalSteps: total.value,
  isNextDisabled: next.value ? next.value.getAttribute('disabled') === '' : true,
  isPrevDisabled: prev.value ? prev.value.getAttribute('disabled') === '' : true,
  isFirstStep: step.value === 1,
  isLastStep: step.value === total.value,
  goToStep,
  nextStep: () => goToStep(step.value + 1),
  prevStep: () => goToStep(step.value - 1),
  hasNext: () => step.value < total.value,
  hasPrev: () => step.value > 1,
}))
defineExpose({ goToStep, nextStep: () => goToStep(step.value + 1), prevStep: () => goToStep(step.value - 1), modelValue: step, totalSteps: total })
</script>

<template>
  <Stepper
    unstyled
    :value="step"
    :pt="{ root: { role: 'group', 'aria-label': 'progress', dir, 'data-linear': linear ? '' : undefined, 'data-orientation': orientation, class: cn(C[0], props.class) } }"
    @update:value="(v: string | number) => (step = Number(v))"
  >
    <slot v-bind="helpers" />
    <!-- reka-ui's announcement of the current step, for screen readers -->
    <div aria-live="polite" aria-atomic="true" role="status" style="transform: translateX(-100%); position: absolute; pointer-events: none; opacity: 0; margin: 0px">Step {{ step }} of {{ total }}</div>
  </Stepper>
</template>
