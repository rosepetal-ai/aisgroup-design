<script setup lang="ts">
// A link: an item of the bar (PrimeVue's Menubar draws it), or a link inside an item's content. `active` marks the
// current page.
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { usePart, usePartState } from '../collect'
import { Primitive, type PrimitiveProps } from '../primitive'

const props = withDefaults(defineProps<PrimitiveProps & { active?: boolean; class?: HTMLAttributes['class'] }>(), { as: 'a', active: false, class: undefined })
const emit = defineEmits<{ select: [e: Event] }>()
const inContent = !!usePartState().value.content
if (!inContent) usePart('link', props, { emit })
</script>

<template>
  <Primitive
    v-if="inContent"
    :as="as"
    :as-child="asChild"
    data-slot="navigation-menu-link"
    :data-active="active ? '' : undefined"
    :aria-current="active ? 'page' : undefined"
    :class="cn(classes['navigation-menu/NavigationMenuLink'][0], props.class)"
    @click="emit('select', $event)"
  >
    <slot />
  </Primitive>
</template>
