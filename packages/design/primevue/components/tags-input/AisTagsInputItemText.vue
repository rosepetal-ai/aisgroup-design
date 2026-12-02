<script setup lang="ts">
// The tag's text, which labels it.
import { inject, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { tagsInputItemKey } from './context'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
const item = inject(tagsInputItemKey)!
</script>

<template>
  <span :id="item.textId" :class="cn(classes['tags-input/TagsInputItemText'][0], props.class)"><slot>{{ item.text }}</slot></span>
</template>
