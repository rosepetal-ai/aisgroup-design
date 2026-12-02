<script setup lang="ts">
// The tag's cross: removes it.
import { computed, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { same, useTagsInput, useTagsInputItem } from './context'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
const ctx = useTagsInput()
const item = useTagsInputItem()
const disabled = computed(() => item.disabled.value || ctx.disabled.value)
function remove() {
  if (!disabled.value) ctx.remove(ctx.values.value.findIndex((v) => same(v, item.value.value)))
}
const C = classes['tags-input/TagsInputItemDelete']
</script>

<template>
  <button
    tabindex="-1"
    type="button"
    :aria-labelledby="item.textId"
    :aria-current="item.selected.value"
    :data-state="item.selected.value ? 'active' : 'inactive'"
    :data-disabled="disabled ? '' : undefined"
    :class="cn(C[0], props.class)"
    @click="remove"
  >
    <slot><i :class="['li li-x', C[1]]" aria-hidden="true" /></slot>
  </button>
</template>
