<script setup lang="ts">
// The package's Tooltip: the name of an icon-only control, shown on hover and on keyboard focus by PrimeVue's Tooltip
// directive on its trigger, with the content of its TooltipContent.
import { computed, ref, toRef } from 'vue'
import { provideTooltip, useTooltipProvider, type Side } from './context'

const props = withDefaults(defineProps<{ open?: boolean; defaultOpen?: boolean; delayDuration?: number; disabled?: boolean }>(), { open: undefined, defaultOpen: false, delayDuration: undefined, disabled: false })
const emit = defineEmits<{ 'update:open': [value: boolean] }>()
const provider = useTooltipProvider(null)
provideTooltip({
  content: ref<{ html: string; side: Side; hidden: boolean }>(),
  open: computed(() => props.open),
  defaultOpen: props.defaultOpen,
  disabled: toRef(props, 'disabled'),
  delay: () => props.delayDuration ?? provider?.delayDuration.value ?? 0,
  setOpen: (v) => emit('update:open', v),
})
</script>

<template>
  <slot />
</template>
