<script setup lang="ts">
// The package's Card on PrimeVue's Card (unstyled): our classes on its root; its body and content wrappers are
// display: contents, so the parts of ours inside (CardHeader, CardContent, CardFooter) lay out on the root's grid.
import Card from 'primevue/card'
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'

const props = withDefaults(defineProps<{ class?: HTMLAttributes['class']; size?: 'default' | 'sm' }>(), { size: 'default', class: undefined })
</script>

<template>
  <Card unstyled data-slot="card" :data-size="size" :class="cn(classes['card/Card'][0], props.class)" :pt="{ body: { class: 'contents' }, content: { class: 'contents' } }">
    <template #content><slot /></template>
  </Card>
</template>
