<script setup lang="ts">
// The package's Button on PrimeVue's Button: our variants and sizes as classes on its root (unstyled), the content in
// its default slot. `as` gives the tag; `asChild` hands the classes to the one element in the slot (a link styled as a
// Button), through PrimeVue's own as-child.
import Button from 'primevue/button'
import type { HTMLAttributes } from 'vue'
import type { ButtonVariants } from '.'
import { cn } from '../../../lib/utils'
import { Primitive, type PrimitiveProps } from '../primitive'
import { buttonVariants } from '.'

interface Props extends PrimitiveProps {
  variant?: ButtonVariants['variant']
  size?: ButtonVariants['size']
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<Props>(), { as: 'button' })
</script>

<template>
  <Button
    unstyled
    :as="typeof as === 'string' ? as.toUpperCase() : as"
    :as-child="asChild"
    data-slot="button"
    :data-variant="variant"
    :data-size="size"
    :class="cn(buttonVariants({ variant, size }), props.class)"
  >
    <template #default="{ a11yAttrs }">
      <Primitive v-if="asChild" as-child v-bind="{ ...a11yAttrs, ...$attrs }" data-slot="button" :data-variant="variant" :data-size="size" :class="cn(buttonVariants({ variant, size }), props.class)"><slot /></Primitive>
      <slot v-else />
    </template>
  </Button>
</template>
