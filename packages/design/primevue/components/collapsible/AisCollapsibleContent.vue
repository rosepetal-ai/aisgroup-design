<script setup lang="ts">
// What the section shows while open: PrimeVue's AccordionContent; closed, it stays in the page, hidden.
import AccordionContent from 'primevue/accordioncontent'
type PanelContext = { context: { active: boolean } }
</script>

<template>
  <AccordionContent unstyled :pt="{ root: ({ context }: PanelContext) => ({ 'data-slot': 'collapsible-content', 'data-state': context.active ? 'open' : 'closed' }), contentWrapper: { class: 'contents' }, content: { class: 'contents' } }">
    <slot />
  </AccordionContent>
</template>
