<script setup lang="ts">
// The package's Collapsible on PrimeVue's Accordion with one panel (unstyled): Accordion's root is our section, its
// panel is display: contents, AisCollapsibleTrigger is the panel's AccordionHeader and AisCollapsibleContent its
// AccordionContent. Not Panel: its header draws its own title and toggle button, where ours' trigger is any element
// (a Button through as-child). v-model:open or defaultOpen, as ours.
import Accordion from 'primevue/accordion'
import AccordionPanel from 'primevue/accordionpanel'
import { useOpen } from '../overlay'

const props = withDefaults(defineProps<{ open?: boolean; defaultOpen?: boolean; disabled?: boolean }>(), { open: undefined, defaultOpen: false, disabled: false })
const emit = defineEmits<{ 'update:open': [value: boolean] }>()
const { open, setOpen } = useOpen(props, emit)
</script>

<template>
  <Accordion
    unstyled
    :value="open ? 'open' : null"
    data-slot="collapsible"
    :data-state="open ? 'open' : 'closed'"
    :data-disabled="disabled ? '' : undefined"
    @update:value="(v: unknown) => setOpen(v === 'open')"
  >
    <AccordionPanel unstyled value="open" :disabled="disabled" class="contents"><slot :open="open" /></AccordionPanel>
  </Accordion>
</template>
