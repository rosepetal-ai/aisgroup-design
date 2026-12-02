<script setup lang="ts">
// reka-ui's ToggleGroupItem for the kit: a toggle button in the group, pressed when its value is the group's.
import type { Component } from 'vue'
import { computed } from 'vue'
import { Primitive } from '../primitive'
import { useRovingItem } from '../roving'
import { useToggleGroup } from './context'

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{ value?: unknown; disabled?: boolean; as?: string | Component; asChild?: boolean }>(), { as: 'button' })
const group = useToggleGroup()
const disabled = computed(() => group.disabled.value || props.disabled)
const pressed = computed(() => group.isOn(props.value))
const roving = useRovingItem({ focusable: () => !disabled.value, active: () => pressed.value })
const rovingOn = computed(() => (group.rovingFocus.value ? roving.on : {}))
</script>

<template>
  <Primitive
    v-bind="{ ...(group.rovingFocus.value ? roving.attrs.value : {}), value, ...$attrs }"
    :type="as === 'button' ? 'button' : undefined"
    :as-child="asChild"
    :as="as"
    :aria-pressed="pressed"
    :data-state="pressed ? 'on' : 'off'"
    :data-disabled="disabled ? '' : undefined"
    :disabled="disabled"
    v-on="rovingOn"
    @click="group.change(value)"
  >
    <slot :model-value="pressed" :disabled="disabled" :pressed="pressed" :state="pressed ? 'on' : 'off'" />
  </Primitive>
</template>
