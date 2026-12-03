<script setup lang="ts">
// The package's InputGroup on PrimeVue's InputGroup (unstyled): our field box around its addons and control (the kit's
// Input or Textarea on PrimeVue's), with the control's focus and invalid ring on the box.
import InputGroup from 'primevue/inputgroup'
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
</script>

<template>
  <InputGroup unstyled data-slot="input-group" role="group" :class="cn(classes['input-group/InputGroup'][0], props.class)"><slot /></InputGroup>
</template>
