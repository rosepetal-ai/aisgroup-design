<script setup lang="ts">
// The package's Breadcrumb on PrimeVue's Breadcrumb (unstyled): its nav and list are ours (AisBreadcrumbList's class),
// its model our AisBreadcrumbItem parts in order, each drawn through its item slot with the part's content
// (AisBreadcrumbLink, AisBreadcrumbPage, AisBreadcrumbEllipsis). PrimeVue puts the separator between the items: ours'
// AisBreadcrumbSeparator (its class and slot) or the chevron.
import Breadcrumb from 'primevue/breadcrumb'
import type { MenuItem } from 'primevue/menuitem'
import { computed, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { provideParts, type Part } from '../collect'
import { lucide } from '../lucide'

const ChevronRightIcon = lucide('chevron-right')
const props = defineProps<{ class?: HTMLAttributes['class'] }>()
const parts = provideParts()
const list = computed(() => parts.value.find((p) => p.kind === 'list'))
const inList = computed(() => list.value?.parts?.value ?? [])
const items = computed(() => inList.value.filter((p) => p.kind === 'item'))
const separator = computed(() => inList.value.find((p) => p.kind === 'separator'))
// PrimeVue types its model's items as MenuItem; ours are the parts
const Render = (p: { part: Part | MenuItem }) => (p.part as Part).slots.default?.()
type ItemContext = { context: { item: Part } }
</script>

<template>
  <Breadcrumb
    unstyled
    :model="items"
    aria-label="breadcrumb"
    data-slot="breadcrumb"
    :class="cn('', props.class)"
    :pt="{
      list: { 'data-slot': 'breadcrumb-list', class: cn(classes['breadcrumb/BreadcrumbList'][0], list?.props.class) },
      item: ({ context }: ItemContext) => ({ 'data-slot': 'breadcrumb-item', class: cn(classes['breadcrumb/BreadcrumbItem'][0], context.item.props.class) }),
      separator: { 'data-slot': 'breadcrumb-separator', role: 'presentation', 'aria-hidden': 'true', class: cn(classes['breadcrumb/BreadcrumbSeparator'][0], separator?.props.class) },
    }"
  >
    <template #item="{ item }"><Render :part="item" /></template>
    <template #separator>
      <Render v-if="separator?.slots.default" :part="separator" />
      <ChevronRightIcon v-else class="cn-rtl-flip" />
    </template>
  </Breadcrumb>
  <slot />
</template>
