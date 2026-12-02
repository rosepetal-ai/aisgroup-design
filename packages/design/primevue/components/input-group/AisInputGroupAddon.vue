<script setup lang="ts">
// The package's InputGroupAddon on PrimeVue's InputGroupAddon (unstyled): our addon at its `align`; a click on it (not on
// a button in it) focuses the group's input, as ours.
import InputGroupAddon from 'primevue/inputgroupaddon'
import type { HTMLAttributes } from 'vue'
import type { InputGroupVariants } from '.'
import { cn } from '../../../lib/utils'
import { inputGroupAddonVariants } from '.'

const props = withDefaults(defineProps<{ align?: InputGroupVariants['align']; class?: HTMLAttributes['class'] }>(), { align: 'inline-start', class: undefined })
function focusInput(e: MouseEvent) {
  if ((e.target as HTMLElement | null)?.closest('button')) return
  ;(e.currentTarget as HTMLElement | null)?.parentElement?.querySelector('input')?.focus()
}
</script>

<template>
  <InputGroupAddon unstyled role="group" data-slot="input-group-addon" :data-align="align" :class="cn(inputGroupAddonVariants({ align }), props.class)" @click="focusInput"><slot /></InputGroupAddon>
</template>
