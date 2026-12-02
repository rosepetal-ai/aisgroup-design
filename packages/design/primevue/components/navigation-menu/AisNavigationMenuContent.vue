<script setup lang="ts">
// What a trigger opens, under its item on the popover surface: PrimeVue's Menubar's submenu, holding this content.
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'

const props = defineProps<{ forceMount?: boolean; class?: HTMLAttributes['class'] }>()
usePart('content', props)
</script>

<template>
  <span v-if="false" />
</template>
