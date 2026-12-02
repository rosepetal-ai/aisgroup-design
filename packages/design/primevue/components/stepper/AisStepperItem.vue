<script setup lang="ts">
// One step: completed before the current one, active, or inactive after it; its slot gets `state`.
import { computed, toRef, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { useId } from '../primitive'
import { provideStepperItem, useStepper } from './context'

const props = withDefaults(defineProps<{ step: number; disabled?: boolean; completed?: boolean; class?: HTMLAttributes['class'] }>(), { disabled: false, completed: false, class: undefined })
const root = useStepper()
const state = computed(() => (props.completed || root.step.value > props.step ? 'completed' : root.step.value === props.step ? 'active' : 'inactive'))
const reachable = computed(() => !props.disabled && (!root.linear.value || props.step <= root.step.value || props.step === root.step.value + 1))
const off = computed(() => props.disabled || !reachable.value)
provideStepperItem({ step: toRef(props, 'step'), state, disabled: computed(() => props.disabled), reachable, titleId: useId(undefined, 'ais-stepper-item-title'), descriptionId: useId(undefined, 'ais-stepper-item-description') })
const C = classes['stepper/StepperItem']
</script>

<template>
  <div
    :aria-current="state === 'active' ? 'true' : undefined"
    :data-state="state"
    :disabled="off ? '' : undefined"
    :data-disabled="off ? '' : undefined"
    :data-orientation="root.orientation.value"
    :class="cn(C[0], props.class)"
  >
    <slot :state="state" />
  </div>
</template>
