<script setup lang="ts">
// The line between two steps, in the primary colour once the step before it is completed.
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { useStepper, useStepperItem } from './context'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
const root = useStepper()
const item = useStepperItem()
const C = classes['stepper/StepperSeparator']
</script>

<template>
  <div role="none" :data-orientation="root.orientation.value" :data-state="item.state.value" :class="cn(...C, props.class)" />
</template>
