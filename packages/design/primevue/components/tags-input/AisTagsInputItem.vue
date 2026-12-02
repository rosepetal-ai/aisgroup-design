<script setup lang="ts">
// One tag: a small pill in the secondary colour, ringed when picked with the arrow keys.
import { computed, onBeforeUnmount, onMounted, ref, toRef, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { useId } from '../primitive'
import { provideTagsInputItem, useTagsInput } from './context'

const props = defineProps<{ value: unknown; disabled?: boolean; class?: HTMLAttributes['class'] }>()
const ctx = useTagsInput()
const el = ref<HTMLElement>()
const selected = computed(() => !!el.value && ctx.selected.value === el.value)
const disabled = computed(() => !!props.disabled || ctx.disabled.value)
const textId = useId(undefined, 'ais-tags-input-item-text')
provideTagsInputItem({ value: toRef(props, 'value'), selected, disabled, textId, displayValue: computed(() => ctx.displayValue(props.value)) })
onMounted(() => ctx.tags.set(el.value!, { get value() { return props.value }, disabled: () => disabled.value }))
onBeforeUnmount(() => ctx.tags.delete(el.value!))
const C = classes['tags-input/TagsInputItem']
</script>

<template>
  <div
    ref="el"
    :aria-labelledby="textId"
    :aria-current="selected"
    :data-disabled="disabled ? '' : undefined"
    :data-state="selected ? 'active' : 'inactive'"
    :class="cn(C[0], props.class)"
  >
    <slot />
  </div>
</template>
