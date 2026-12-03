<script setup lang="ts">
// The dialog's footer: its buttons share the width, Cancel first. `showCloseButton` adds an outline Close.
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { AisButton } from '../button'
import { classes } from '../classes'
import AisDialogClose from './AisDialogClose.vue'

const props = withDefaults(defineProps<{ showCloseButton?: boolean; class?: HTMLAttributes['class'] }>(), { showCloseButton: false, class: undefined })
</script>

<template>
  <div data-slot="dialog-footer" :class="cn(classes['dialog/DialogFooter'][0], props.class)">
    <slot />
    <AisDialogClose v-if="showCloseButton" as-child><AisButton variant="outline">Close</AisButton></AisDialogClose>
  </div>
</template>
