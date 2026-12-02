<script setup lang="ts">
// The package's Badge on PrimeVue's Tag (unstyled): our variants as classes on its root, the content in its default
// slot. Tag only draws a span, so a Badge given `as` or `asChild` (a link styled as a Badge) is the kit's Primitive
// with the same classes.
import Tag from 'primevue/tag'
import type { HTMLAttributes } from 'vue'
import type { BadgeVariants } from '.'
import { cn } from '../../../lib/utils'
import { Primitive, type PrimitiveProps } from '../primitive'
import { badgeVariants } from '.'

const props = defineProps<PrimitiveProps & { variant?: BadgeVariants['variant']; class?: HTMLAttributes['class'] }>()
</script>

<template>
  <Primitive v-if="as || asChild" :as="as" :as-child="asChild" data-slot="badge" :data-variant="variant" :class="cn(badgeVariants({ variant }), props.class)"><slot /></Primitive>
  <Tag v-else unstyled data-slot="badge" :data-variant="variant" :class="cn(badgeVariants({ variant }), props.class)"><slot /></Tag>
</template>
