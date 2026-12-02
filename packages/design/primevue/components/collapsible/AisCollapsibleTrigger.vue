<script setup lang="ts">
// Opens and closes the section: PrimeVue's AccordionHeader, drawn as a button, or with as-child as the one element in
// its slot (ours' Button). Enter and Space toggle it, as PrimeVue's header.
import AccordionHeader from 'primevue/accordionheader'
import { Primitive, type PrimitiveProps } from '../primitive'

withDefaults(defineProps<PrimitiveProps>(), { as: 'button' })
</script>

<template>
  <AccordionHeader unstyled as-child>
    <template #default="{ active, a11yAttrs, onClick }">
      <Primitive
        :as="as"
        :as-child="asChild"
        v-bind="{ ...a11yAttrs, tabindex: undefined }"
        :type="as === 'button' && !asChild ? 'button' : undefined"
        data-slot="collapsible-trigger"
        :data-state="active ? 'open' : 'closed'"
        :data-disabled="a11yAttrs['data-p-disabled'] ? '' : undefined"
        :disabled="a11yAttrs['data-p-disabled'] || undefined"
        @click="onClick"
      >
        <slot />
      </Primitive>
    </template>
  </AccordionHeader>
</template>
