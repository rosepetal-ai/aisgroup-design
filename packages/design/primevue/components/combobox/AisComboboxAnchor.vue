<script setup lang="ts">
// What the list lines up with and takes its width from: the input and its trigger.
import { unrefElement } from '@vueuse/core'
import { onMounted, ref, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { Primitive, type PrimitiveProps } from '../primitive'
import { useCombobox } from './context'

const props = withDefaults(defineProps<PrimitiveProps & { class?: HTMLAttributes['class'] }>(), { as: 'div', class: undefined })
const ctx = useCombobox()
const el = ref()
onMounted(() => (ctx.anchor.value = unrefElement(el) as HTMLElement))
</script>

<template>
  <Primitive ref="el" :as="as" :as-child="asChild" data-slot="combobox-anchor" :class="cn('', props.class)"><slot /></Primitive>
</template>
