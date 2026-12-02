<script setup lang="ts">
// The step's line under the name, which describes its trigger.
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { useStepperItem } from './context'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
const item = useStepperItem()
const C = classes['stepper/StepperDescription']
</script>

<template>
  <p :id="item.descriptionId" :class="cn(C[0], props.class)"><slot /></p>
</template>
