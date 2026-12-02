<script setup lang="ts">
// What the section shows while open: PrimeVue's AccordionContent; closed, it stays in the page, hidden.
import AccordionContent from 'primevue/accordioncontent'
</script>

<template>
  <AccordionContent unstyled :pt="{ root: ({ context }: { context: { active: boolean } }) => ({ 'data-slot': 'collapsible-content', 'data-state': context.active ? 'open' : 'closed' }), contentWrapper: { class: 'contents' }, content: { class: 'contents' } }">
    <slot />
  </AccordionContent>
</template>
