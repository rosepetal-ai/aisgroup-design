<script setup lang="ts">
// The tag's text, which labels it.
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { useTagsInputItem } from './context'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
const item = useTagsInputItem()
const C = classes['tags-input/TagsInputItemText']
</script>

<template>
  <span :id="item.textId" :class="cn(C[0], props.class)"><slot>{{ item.displayValue.value }}</slot></span>
</template>
