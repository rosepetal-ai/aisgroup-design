<script setup lang="ts">
// Opens and closes the section: PrimeVue's AccordionHeader, drawn as a button, or with as-child as the one element in
// its slot (ours' Button). Enter and Space toggle it, as PrimeVue's header.
import AccordionHeader from 'primevue/accordionheader'
import type { VNode } from 'vue'
import { Primitive, type PrimitiveProps } from '../primitive'

withDefaults(defineProps<PrimitiveProps>(), { as: 'button' })
// PrimeVue's AccordionHeader gives its as-child slot { active, a11yAttrs, onClick }; its types give that slot { active } only
type AsChildScope = { active: boolean; a11yAttrs: Record<string, any>; onClick: (e: Event) => void }
const AsChildHeader = AccordionHeader as unknown as new () => Omit<InstanceType<typeof AccordionHeader>, '$slots'> & { $slots: { default(scope: AsChildScope): VNode[] } }
</script>

<template>
  <AsChildHeader unstyled as-child>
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
  </AsChildHeader>
</template>
