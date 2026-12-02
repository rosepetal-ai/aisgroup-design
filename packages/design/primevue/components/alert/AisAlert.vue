<script setup lang="ts">
// The package's Alert on PrimeVue's Message (unstyled), its parts in Message's container slot. The root (role alert) is
// display: contents and our variant's classes sit on its content wrapper, the parent of the icon, title, description
// and action, as ours' root is.
import Message from 'primevue/message'
import type { HTMLAttributes } from 'vue'
import type { AlertVariants } from '.'
import { cn } from '../../../lib/utils'
import { alertVariants } from '.'

defineOptions({ inheritAttrs: false })
const props = defineProps<{ class?: HTMLAttributes['class']; variant?: AlertVariants['variant'] }>()
</script>

<template>
  <Message
    unstyled
    :pt="{
      root: { class: 'contents', role: undefined, 'aria-live': undefined, 'aria-atomic': undefined },
      contentWrapper: { ...$attrs, 'data-slot': 'alert', role: 'alert', class: cn(alertVariants({ variant }), props.class) },
    }"
  >
    <template #container><slot /></template>
  </Message>
</template>
