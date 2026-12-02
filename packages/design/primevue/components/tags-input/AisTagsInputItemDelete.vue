<script setup lang="ts">
// The tag's cross: removes it, through AutoComplete's remove.
import { inject, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { tagsInputItemKey } from './context'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
const item = inject(tagsInputItemKey)!
const C = classes['tags-input/TagsInputItemDelete']
</script>

<template>
  <button
    tabindex="-1"
    type="button"
    :aria-labelledby="item.textId"
    :aria-current="item.selected.value"
    :data-state="item.selected.value ? 'active' : 'inactive'"
    :data-disabled="item.disabled.value ? '' : undefined"
    :class="cn(C[0], props.class)"
    @click="item.remove"
  >
    <slot><i :class="['li li-x', C[1]]" aria-hidden="true" /></slot>
  </button>
</template>
