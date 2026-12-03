<script setup lang="ts">
// The step's round mark: outlined, or filled in the primary colour when active or completed. «Step n» unless the
// slot gives a number or an icon.
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { useStepperItem } from './context'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
const item = useStepperItem()
const C = classes['stepper/StepperIndicator']
</script>

<template>
  <span :class="cn(...C, props.class)"><slot :step="item.step.value">Step {{ item.step.value }}</slot></span>
</template>
