<script setup lang="ts">
// The package's NavigationMenu on PrimeVue's Menubar: its items (AisNavigationMenuItem) are the Menubar's model,
// through collect.ts. A link is an item; a trigger is an item whose submenu holds its content (one entry drawn as
// that content), under the item on the popover surface. Each drawn with our classes, data-slots and states.
// PrimeVue's model: a click opens a content, the pointer then moves between them, the arrows move the focus.
import Menubar from 'primevue/menubar'
import { computed, ref, type HTMLAttributes } from 'vue'
import { navigationMenuTriggerStyle } from '.'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { PartSlot, partText, provideParts, type Part } from '../collect'

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{ modelValue?: string; defaultValue?: string; delayDuration?: number; skipDelayDuration?: number; orientation?: 'horizontal' | 'vertical'; viewport?: boolean; class?: HTMLAttributes['class'] }>(), {
  modelValue: undefined,
  defaultValue: undefined,
  delayDuration: undefined,
  skipDelayDuration: undefined,
  orientation: 'horizontal',
  viewport: true,
  class: undefined,
})
const parts = provideParts()
const C = (name: string) => classes[`navigation-menu/NavigationMenu${name}`] ?? []

interface Entry { key: string; label: string; item?: Part; trigger?: Part; link?: Part; content?: Part; items?: Entry[]; disabled?: boolean }
const model = computed(() =>
  parts.value
    .filter((p) => p.kind === 'item')
    .map((item, i): Entry => {
      const inner = item.parts?.value ?? []
      const find = (kind: string) => inner.find((p) => p.kind === kind)
      const trigger = find('trigger')
      const content = find('content')
      const link = find('link')
      if (trigger) return { key: `n${i}`, label: partText(trigger), item, trigger, disabled: !!trigger.props.disabled, items: content ? [{ key: `n${i}c`, label: '', content }] : undefined }
      return { key: `n${i}`, label: link ? partText(link) : '', item, link }
    }),
)
const list = computed(() => parts.value.find((p) => p.kind === 'list'))
// a content is there only while its item is open, as ours (PrimeVue hides a closed submenu)
const bar = ref<{ activeItemPath: { item: Entry }[] }>()
const open = (e: Entry) => !!bar.value?.activeItemPath.some((p) => p.item.items?.includes(e))

// the element of a trigger or a link (PrimeVue's item link), with what PrimeVue knows of it
const linkPt = ({ context }: { context: { item: Entry; active: boolean } }) => {
  const e = context.item
  if (e.trigger)
    return {
      type: 'button',
      'data-slot': 'navigation-menu-trigger',
      'data-state': context.active ? 'open' : 'closed',
      'aria-expanded': context.active,
      'data-disabled': e.disabled ? '' : undefined,
      class: cn(navigationMenuTriggerStyle({ variant: e.trigger.props.variant }), 'group', e.trigger.props.class),
    }
  if (e.link)
    return {
      ...e.link.attrs,
      'data-slot': 'navigation-menu-link',
      'data-active': e.link.props.active ? '' : undefined,
      'aria-current': e.link.props.active ? 'page' : undefined,
      class: cn(C('Link')[0], e.link.props.class),
      onClick: (ev: Event) => e.link?.emit?.('select', ev),
    }
  return {}
}
type ItemContext = { context: { item: Entry } }
// PrimeVue's item slot types the model's items as MenuItem; ours are Entries
</script>

<template>
  <Menubar
    ref="bar"
    unstyled
    :model="model"
    :pt="{
      root: { ...$attrs, 'data-slot': 'navigation-menu', 'data-viewport': viewport, 'data-orientation': orientation, class: cn(C('')[0], props.class) },
      rootList: { 'data-slot': 'navigation-menu-list', 'data-orientation': orientation, class: cn(C('List')[0], list?.props.class) },
      item: ({ context }: ItemContext) => (context.item.item ? { 'data-slot': 'navigation-menu-item', class: cn('relative', context.item.item.props.class) } : { class: 'contents' }),
      itemContent: { class: 'contents' },
      itemLink: linkPt,
      // PrimeVue shows a submenu with display flex
      submenu: { 'data-slot': 'navigation-menu-content', 'data-state': 'open', class: cn(C('Content')[0], 'flex-col') },
      end: { class: 'contents' },
    }"
  >
    <template #button><span hidden /></template>
    <template #item="{ item, props: p }">
      <template v-if="item.content"><PartSlot v-if="open(item as Entry)" :part="item.content" :state="{ content: true }" /></template>
      <button v-else-if="item.trigger" v-bind="p.action">
        <PartSlot :part="item.trigger" />
        <i :class="['li li-chevron-down', C('Trigger')[0]]" aria-hidden="true" />
      </button>
      <component :is="item.link.props.as ?? 'a'" v-else-if="item.link" v-bind="p.action"><PartSlot :part="item.link" /></component>
    </template>
    <template #end><slot /></template>
  </Menubar>
</template>
