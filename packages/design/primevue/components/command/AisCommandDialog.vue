<script setup lang="ts">
// The command palette: the kit's Dialog (PrimeVue's Dialog) holding a Command, with its title for screen readers.
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { AisDialog, AisDialogContent, AisDialogDescription, AisDialogHeader, AisDialogTitle } from '../dialog'
import AisCommand from './AisCommand.vue'

const props = withDefaults(defineProps<{ open?: boolean; defaultOpen?: boolean; modal?: boolean; title?: string; description?: string; class?: HTMLAttributes['class']; showCloseButton?: boolean }>(), {
  open: undefined,
  defaultOpen: false,
  modal: true,
  title: 'Command palette',
  description: 'Search for a command to run',
  class: undefined,
  showCloseButton: false,
})
const emit = defineEmits<{ 'update:open': [value: boolean] }>()
</script>

<template>
  <AisDialog v-slot="slotProps" :open="open" :default-open="defaultOpen" :modal="modal" @update:open="emit('update:open', $event)">
    <AisDialogContent :class="cn('overflow-hidden p-0', props.class)" :show-close-button="showCloseButton">
      <AisDialogHeader class="sr-only">
        <AisDialogTitle>{{ title }}</AisDialogTitle>
        <AisDialogDescription>{{ description }}</AisDialogDescription>
      </AisDialogHeader>
      <AisCommand>
        <slot v-bind="slotProps" />
      </AisCommand>
    </AisDialogContent>
  </AisDialog>
</template>
