<script setup lang="ts">
// The field that opens the list: 36 px (32 px `size="sm"`), the chosen text or the muted placeholder, a chevron.
import { onMounted, ref, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { useSelect } from './context'

const props = withDefaults(defineProps<{ size?: 'sm' | 'default'; disabled?: boolean; class?: HTMLAttributes['class'] }>(), { size: 'default', disabled: false, class: undefined })
const ctx = useSelect()
const el = ref<HTMLElement>()
onMounted(() => (ctx.trigger.value = el.value))
const C = classes['select/SelectTrigger']
const empty = () => ctx.value.value === undefined || ctx.value.value === '' || (Array.isArray(ctx.value.value) && !ctx.value.value.length)
function onKeydown(e: KeyboardEvent) {
  if (['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(e.key)) {
    e.preventDefault()
    ctx.setOpen(true)
  }
}
</script>

<template>
  <button
    ref="el"
    type="button"
    role="combobox"
    data-slot="select-trigger"
    :data-size="size"
    :data-state="ctx.open.value ? 'open' : 'closed'"
    :data-placeholder="empty() ? '' : undefined"
    :data-disabled="disabled || ctx.disabled.value ? '' : undefined"
    :disabled="disabled || ctx.disabled.value"
    aria-autocomplete="none"
    :aria-expanded="ctx.open.value"
    :aria-controls="ctx.contentId"
    :class="cn(C[0], props.class)"
    @click="ctx.setOpen(!ctx.open.value)"
    @keydown="onKeydown"
  >
    <slot />
    <i :class="['li li-chevron-down', C[1]]" aria-hidden="true" />
  </button>
</template>
