<script setup lang="ts">
// The menu's panel: PrimeVue's Menu as a popup (TieredMenu when it holds a submenu; ContextMenu in a context menu),
// its model the items declared inside, each drawn with our classes and its own slot. At least 128 px and the
// trigger's width, on the popover surface; PrimeVue places it at the trigger's start edge (`align` is taken and left
// to it). A click outside or Escape closes it.
import ContextMenu from 'primevue/contextmenu'
import Menu from 'primevue/menu'
import TieredMenu from 'primevue/tieredmenu'
import { computed, onMounted, ref, useAttrs, watch, type HTMLAttributes } from 'vue'
import { provideParts } from '../collect'
import { menuPt, renderEntry, toModel, useMenu } from '../menus'

defineOptions({ inheritAttrs: false })
const props = defineProps<{ side?: string; align?: string; sideOffset?: number; alignOffset?: number; avoidCollisions?: boolean; collisionPadding?: number; loop?: boolean; class?: HTMLAttributes['class'] }>()
const menu = useMenu()
const attrs = useAttrs()
const parts = provideParts()
const sub = computed(() => parts.value.some((p) => p.kind === 'sub'))
// the three take the same model and slots; typed as Menu, whose slots include the submenu label that only Menu draws
const component = computed(() => (menu.kind === 'context-menu' ? ContextMenu : sub.value ? TieredMenu : Menu) as typeof Menu)
const model = computed(() => toModel(menu.kind, parts.value, component.value === Menu))
const width = ref<number>()
const pt = computed(() => menuPt(menu.kind, { class: props.class, attrs, triggerWidth: width.value, sub: sub.value }))
const panel = ref<{ show: (e: unknown, target?: HTMLElement) => void; hide: () => void }>()
const shown = ref(false)

// the open state of ours on PrimeVue's: v-model:open, or the right-click a context menu opens at
onMounted(() =>
  watch(
    [menu.open, menu.event],
    ([open]) => {
      if (menu.kind === 'context-menu') {
        if (open && menu.event.value) panel.value?.show(menu.event.value)
      } else if (open && !shown.value && menu.trigger.value) {
        width.value = menu.trigger.value.offsetWidth
        panel.value?.show({ currentTarget: menu.trigger.value }, menu.trigger.value)
      }
      if (!open && shown.value) panel.value?.hide()
    },
    { immediate: true },
  ),
)
const onShow = () => ((shown.value = true), menu.setOpen(true))
const onHide = () => ((shown.value = false), menu.setOpen(false))
// PrimeVue types its model's items as MenuItem; ours are Entries
type EntryScope = Parameters<typeof renderEntry>[1]
</script>

<template>
  <slot />
  <component :is="component" ref="panel" unstyled v-bind="menu.kind === 'dropdown-menu' ? { popup: true } : {}" :model="model" :pt="pt" @show="onShow" @hide="onHide">
    <template #item="scope"><component :is="() => renderEntry(menu.kind, scope as unknown as EntryScope)" /></template>
    <template #submenulabel="{ item }"><component :is="item.part.slots.default" /></template>
  </component>
</template>
