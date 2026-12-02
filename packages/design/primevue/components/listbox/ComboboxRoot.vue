<script setup lang="ts">
import type { Component } from 'vue'
// reka-ui's ComboboxRoot on the kit: the value, the open list and the search that filters its options.
import { computed, nextTick, ref, toRef } from 'vue'
import { useId } from '../primitive'
import { provideCombobox } from './combobox'
import { useFilter } from './context'
import ListboxRoot from './ListboxRoot.vue'

defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{
    modelValue?: unknown
    defaultValue?: unknown
    open?: boolean
    defaultOpen?: boolean
    multiple?: boolean
    disabled?: boolean
    ignoreFilter?: boolean
    resetSearchTermOnBlur?: boolean
    resetSearchTermOnSelect?: boolean
    openOnFocus?: boolean
    openOnClick?: boolean
    resetModelValueOnClear?: boolean
    highlightOnHover?: boolean
    loop?: boolean
    by?: string | ((a: any, b: any) => boolean)
    dir?: 'ltr' | 'rtl'
    name?: string
    required?: boolean
    as?: string | Component
  }>(),
  { modelValue: undefined, defaultValue: undefined, open: undefined, resetSearchTermOnBlur: true, resetSearchTermOnSelect: true, highlightOnHover: true, by: undefined, dir: 'ltr', as: 'div' },
)
const emit = defineEmits<{ 'update:modelValue': [value: unknown]; 'update:open': [value: boolean]; highlight: [payload: unknown] }>()
const innerModel = ref<unknown>(props.defaultValue ?? (props.multiple ? [] : undefined))
const model = computed({
  get: () => (props.modelValue === undefined ? innerModel.value : props.modelValue),
  set: (v) => {
    innerModel.value = v
    emit('update:modelValue', v)
  },
})
const innerOpen = ref(!!props.defaultOpen)
const open = computed({
  get: () => props.open ?? innerOpen.value,
  set: (v) => {
    innerOpen.value = v
    emit('update:open', v)
  },
})
const listbox = ref<InstanceType<typeof ListboxRoot>>()
const input = ref<HTMLInputElement>()
const trigger = ref<HTMLElement>()
const anchor = ref<HTMLElement>()
const root = ref<HTMLElement>()
const userInput = ref(false)
const search = ref('')
const resets: (() => void)[] = []
async function setOpen(v: boolean) {
  open.value = v
  search.value = ''
  if (v) {
    // the list renders a tick after it opens (in its portal): the chosen option is highlighted once it is there,
    // after the first one, as reka-ui's does
    await nextTick()
    await nextTick()
    const list = [...document.querySelectorAll<HTMLElement>(`#${CSS.escape(contentId)} [role=option]:not([data-disabled])`)]
    const el = list.find((i) => i.dataset.state === 'checked') ?? list[0]
    if (el) listbox.value?.highlight?.(el)
    userInput.value = true
    input.value?.focus()
  } else {
    userInput.value = false
    setTimeout(() => props.resetSearchTermOnBlur && resets.forEach((fn) => fn()), 1)
  }
}
const items = ref(new Map<string, string>())
const groups = ref(new Map<string, Set<string>>())
const { contains } = useFilter({ sensitivity: 'base' })
const filtered = computed(() => {
  if (!search.value || props.ignoreFilter) return { count: items.value.size, items: new Map<string, number>(), groups: new Set(groups.value.keys()) }
  const found = new Map<string, number>()
  const inGroups = new Set<string>()
  let count = 0
  for (const [id, text] of items.value) {
    const hit = contains(text, search.value)
    found.set(id, hit ? 1 : 0)
    if (hit) count++
  }
  for (const [g, ids] of groups.value) for (const id of ids) if (found.get(id)) inGroups.add(g)
  return { count, items: found, groups: inGroups }
})
const contentId = useId(undefined, 'ais-combobox-content')
provideCombobox({
  model,
  multiple: computed(() => !!props.multiple),
  disabled: computed(() => !!props.disabled),
  open,
  setOpen,
  contentId,
  userInput,
  input,
  trigger,
  anchor,
  root,
  resetOnSelect: toRef(props, 'resetSearchTermOnSelect'),
  onReset: (fn) => resets.push(fn),
  items,
  groups,
  search,
  filtered,
  ignoreFilter: computed(() => !!props.ignoreFilter),
  openOnFocus: computed(() => !!props.openOnFocus),
  openOnClick: computed(() => !!props.openOnClick),
  resetModelValueOnClear: computed(() => !!props.resetModelValueOnClear),
})
defineExpose({ filtered, highlightedElement: computed(() => listbox.value?.highlightedElement) })
</script>

<template>
  <ListboxRoot
    ref="listbox"
    v-bind="$attrs"
    v-model="model"
    :as="as"
    :dir="dir"
    :multiple="multiple"
    :name="name"
    :required="required"
    :disabled="disabled"
    :highlight-on-hover="highlightOnHover"
    :loop="loop"
    :by="by"
    :style="{ pointerEvents: open ? 'auto' : undefined }"
    :root-ref="(el: HTMLElement) => (root = el)"
    @highlight="emit('highlight', $event)"
  >
    <slot :open="open" :model-value="model" />
  </ListboxRoot>
</template>
