<script setup lang="ts">
// The package's Command on PrimeVue's Listbox with its filter: the search (AisCommandInput) as our input group, the
// list (AisCommandList) with its groups' headings, items and separators as the Listbox's options (through collect.ts),
// each drawn with our classes and its own slot; a search that leaves no item shows AisCommandEmpty. What else the
// Command holds (a button under the list) follows the list. PrimeVue's keyboard model: the focus stays in the search
// and the arrows highlight the options.
import Listbox from 'primevue/listbox'
import { computed, nextTick, onMounted, ref, useAttrs, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { PartSlot, partText, provideParts, type Part } from '../collect'
import { inputGroupAddonVariants } from '../input-group'

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{ modelValue?: unknown; defaultValue?: unknown; multiple?: boolean; disabled?: boolean; highlightOnHover?: boolean; class?: HTMLAttributes['class'] }>(), {
  modelValue: undefined,
  defaultValue: undefined,
  multiple: false,
  disabled: false,
  highlightOnHover: true,
  class: undefined,
})
const emit = defineEmits<{ 'update:modelValue': [value: unknown] }>()
const attrs = useAttrs()
const parts = provideParts()
const inner = ref<unknown>(props.defaultValue ?? (props.multiple ? [] : ''))
const value = computed(() => (props.modelValue === undefined ? inner.value : props.modelValue))
const lb = ref<InstanceType<typeof Listbox> & { filterValue: string | null; focusedOptionIndex: number; $el: HTMLElement }>()
const C = (name: string) => classes[`command/Command${name}`] ?? []

const find = (kind: string) => parts.value.find((p) => p.kind === kind)
const input = computed(() => find('input'))
const list = computed(() => find('list'))
const empty = computed(() => list.value && parts.value.find((p) => p.kind === 'empty'))

// the options: a group's heading and its items (inside the group's padding), the separators between; a heading and a
// separator are found by the text of the items they stand with, so the filter hides them with those
interface Option { key: string; kind: 'item' | 'heading' | 'separator'; value?: unknown; label: string; search: string; disabled: boolean; part: Part; class?: string }
const items = (list: Part[]): Part[] => list.flatMap((p) => (p.kind === 'item' ? [p] : p.kind === 'group' ? items(p.parts?.value ?? []) : []))
const options = computed(() => {
  const all = items(parts.value).map(partText).join('\n')
  return parts.value.flatMap((p, i): Option[] => {
    if (p.kind === 'item') return [{ key: `i${i}`, kind: 'item', value: p.props.value, label: partText(p), search: partText(p), disabled: !!p.props.disabled, part: p }]
    if (p.kind === 'separator') return [{ key: `s${i}`, kind: 'separator', label: '', search: all, disabled: true, part: p }]
    if (p.kind !== 'group') return []
    const own = items(p.parts?.value ?? [])
    const lines: Option[] = [
      ...(p.props.heading ? [{ key: `h${i}`, kind: 'heading' as const, label: p.props.heading, search: own.map(partText).join('\n'), disabled: true, part: p }] : []),
      ...own.map((q, j) => ({ key: `i${i}-${j}`, kind: 'item' as const, value: q.props.value, label: partText(q), search: partText(q), disabled: !!q.props.disabled, part: q })),
    ]
    return lines.map((o, j) => ({ ...o, class: cn('mx-1', j === 0 && 'mt-1', j === lines.length - 1 && 'mb-1') }))
  })
})
const chosen = (v: unknown) => (Array.isArray(value.value) ? (value.value as unknown[]).includes(v) : value.value === v)

// PrimeVue gives the pass-through of its options no option, so each is drawn inside its option (which adds no box):
// the highlighted one as PrimeVue's highlighted index (the arrow keys in the search); under the pointer an item takes
// the same surface, as PrimeVue's own Listbox paints its hover
const highlighted = (i: number) => lb.value?.focusedOptionIndex === i

function update(v: unknown) {
  inner.value = v
  emit('update:modelValue', v)
}
// a choice emits the item's select and clears the search, as ours
function change(e: { originalEvent: Event; value: unknown }) {
  const was = Array.isArray(value.value) ? (value.value as unknown[]) : [value.value]
  const now = Array.isArray(e.value) ? e.value : [e.value]
  const picked = options.value.find((o) => o.kind === 'item' && (now.includes(o.value) !== was.includes(o.value) || o.value === e.value))
  picked?.part.emit?.('select', new CustomEvent('select', { cancelable: true, detail: { originalEvent: e.originalEvent } }))
  if (lb.value) lb.value.filterValue = ''
}
// the search takes the focus when it appears, as ours
onMounted(() => nextTick(() => input.value && lb.value?.$el.querySelector<HTMLInputElement>('[data-slot=command-input]')?.focus()))
</script>

<template>
  <Listbox
    ref="lb"
    unstyled
    :model-value="value"
    :options="options"
    option-label="label"
    option-value="value"
    option-disabled="disabled"
    data-key="key"
    :multiple="multiple"
    :disabled="disabled"
    :focus-on-hover="highlightOnHover"
    :filter="!!input"
    :filter-fields="['search']"
    :filter-placeholder="input?.attrs.placeholder as string | undefined"
    scroll-height=""
    :pt="{
      root: { ...attrs, 'data-slot': 'command', class: cn(C('')[0], props.class) },
      header: { 'data-slot': 'command-input-wrapper', class: C('Input')[0] },
      pcFilterContainer: { root: { 'data-slot': 'input-group', role: 'group', class: cn(classes['input-group/InputGroup'][0], C('Input')[1]) } },
      pcFilter: { root: { ...input?.attrs, 'data-slot': 'command-input', class: cn(C('Input')[2], input?.props.class) } },
      pcFilterIconContainer: { root: { 'data-slot': 'input-group-addon', 'data-align': 'inline-start', class: inputGroupAddonVariants({ align: 'inline-start' }) } },
      listContainer: { 'data-slot': 'command-list', tabindex: '-1', class: cn(C('List')[0], list?.props.class) },
      list: { class: 'flex flex-col outline-none' },
      option: { class: 'contents' },
      emptyMessage: { 'data-slot': 'command-empty', class: cn(C('Empty')[0], empty?.props.class) },
    }"
    @update:model-value="update"
    @change="change"
  >
    <template #option="{ option, index }">
      <div
        v-if="option.kind === 'item'"
        data-slot="command-item"
        :data-state="chosen(option.value) ? 'checked' : 'unchecked'"
        :data-highlighted="highlighted(index) ? '' : undefined"
        :data-disabled="option.disabled ? '' : undefined"
        tabindex="-1"
        :class="cn(C('Item')[0], 'hover:bg-ais-muted hover:text-ais-foreground', option.class, option.part.props.class)"
      >
        <PartSlot :part="option.part" />
        <i :class="['li li-check', C('Item')[1]]" aria-hidden="true" />
      </div>
      <div v-else-if="option.kind === 'heading'" data-slot="command-group-heading" :class="cn(C('Group')[1], option.class)">{{ option.label }}</div>
      <div v-else data-slot="command-separator" role="separator" :class="cn(C('Separator')[0], option.part.props.class)" />
    </template>
    <template #filtericon><i :class="['li li-search', C('Input')[3]]" aria-hidden="true" /></template>
    <template #emptyfilter><PartSlot v-if="empty" :part="empty" /></template>
    <template #empty><span /></template>
    <template #footer><slot /></template>
  </Listbox>
</template>
