<script setup lang="ts">
// The step's name, which labels its trigger.
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { useStepperItem } from './context'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
const item = useStepperItem()
const C = classes['stepper/StepperTitle']
</script>

<template>
  <h4 :id="item.titleId" :class="cn(C[0], props.class)"><slot /></h4>
</template>
