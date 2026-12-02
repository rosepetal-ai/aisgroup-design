<script setup lang="ts">
// The item that opens a submenu, with a chevron on the right; on the accent surface while its submenu is open.
import type { HTMLAttributes } from 'vue'
import { usePart } from '../collect'

const props = withDefaults(defineProps<{ disabled?: boolean; inset?: boolean; textValue?: string; class?: HTMLAttributes['class'] }>(), { disabled: false, inset: false, textValue: undefined, class: undefined })
usePart('sub-trigger', props)
</script>

<template>
  <span v-if="false" />
</template>
