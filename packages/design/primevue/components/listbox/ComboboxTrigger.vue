<script setup lang="ts">
import type { Component } from 'vue'
// reka-ui's ComboboxTrigger: the button that opens and closes the list.
import { computed, ref, watch } from 'vue'
import { useCombobox } from './combobox'

const props = withDefaults(defineProps<{ disabled?: boolean; as?: string | Component }>(), { as: 'button' })
const ctx = useCombobox()
const el = ref<HTMLElement>()
watch(el, (v) => (ctx.trigger.value = v))
const off = computed(() => props.disabled || ctx.disabled.value || false)
</script>

<template>
  <component
    :is="as"
    ref="el"
    :type="as === 'button' ? 'button' : undefined"
    tabindex="-1"
    aria-label="Show popup"
    aria-haspopup="listbox"
    :aria-expanded="ctx.open.value"
    :aria-controls="ctx.contentId"
    :data-state="ctx.open.value ? 'open' : 'closed'"
    :disabled="off"
    :data-disabled="off ? '' : undefined"
    :aria-disabled="off || undefined"
    @click="ctx.setOpen(!ctx.open.value)"
  >
    <slot />
  </component>
</template>
