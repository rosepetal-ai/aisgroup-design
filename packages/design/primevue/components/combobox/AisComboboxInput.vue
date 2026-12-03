<script setup lang="ts">
// The search field, on PrimeVue's AutoComplete (its root our input group, with a search icon), and the list under the anchor at
// its width. Its suggestions are the items of AisComboboxList that contain the text typed (all of them when the list
// opens), with the groups' headings and the separators as lines that cannot be chosen; each drawn with our classes
// and its own slot. PrimeVue's keyboard model: the focus stays in the input and the arrows highlight the options.
import AutoComplete from 'primevue/autocomplete'
import { computed, nextTick, onMounted, ref, useAttrs, watch, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { PartSlot, partText, type Part } from '../collect'
import { AisInputGroupAddon } from '../input-group'
import { useCombobox } from './context'

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{ displayValue?: (v: any) => string; autoFocus?: boolean; disabled?: boolean; class?: HTMLAttributes['class'] }>(), { displayValue: undefined, autoFocus: false, disabled: false, class: undefined })
const ctx = useCombobox()
const attrs = useAttrs()
const ac = ref<InstanceType<typeof AutoComplete> & { show: (f?: boolean) => void; hide: (f?: boolean) => void; overlayVisible: boolean; $el: HTMLElement }>()
const find = (kind: string) => ctx.parts.value.find((p) => p.kind === kind)
const chosen = (p: Part) => (Array.isArray(ctx.value.value) ? (ctx.value.value as unknown[]).includes(p.props.value) : ctx.value.value === p.props.value)

// the suggestions: the items that contain the search, a group's heading over its items, the separators between
interface Option { key: string; part: Part; label: string; disabled: boolean }
function options(parts: Part[], q: string): Option[] {
  return parts.flatMap((p): Option[] => {
    if (p.kind === 'item') return !q || ctx.ignoreFilter.value || partText(p).toLowerCase().includes(q.toLowerCase()) ? [{ key: String(p.props.value), part: p, label: partText(p), disabled: !!p.props.disabled }] : []
    if (p.kind === 'separator') return [{ key: '', part: p, label: '', disabled: true }]
    if (p.kind !== 'group') return []
    const inner = options(p.parts?.value ?? [], q)
    return inner.length ? [...(p.props.heading ? [{ key: '', part: p, label: p.props.heading, disabled: true }] : []), ...inner] : []
  })
}
const suggestions = ref<Option[]>([])
const fill = (q: string) => {
  const list = options(ctx.parts.value, q)
  suggestions.value = list.some((o) => o.part.kind === 'item') ? list : []
}
// the list opens with every item; typing searches them
const onComplete = (e: { originalEvent: Event; query: string }) => {
  ctx.search.value = e.originalEvent.type === 'input' ? e.query : ''
  fill(ctx.search.value)
}
watch(ctx.parts, () => fill(ctx.search.value))

// the open state of ours on PrimeVue's
onMounted(() => {
  ctx.panel.value = ac.value
  watch(
    ctx.open,
    (open) => {
      if (open && !ac.value?.overlayVisible) {
        fill((ctx.search.value = ''))
        nextTick(() => ac.value?.show(true))
      }
      if (!open && ac.value?.overlayVisible) ac.value?.hide()
    },
    { immediate: true },
  )
})
// the list under the anchor, at its width
const box = ref({ width: 0, shift: 0 })
function beforeShow() {
  const a = ctx.anchor.value?.getBoundingClientRect()
  // PrimeVue places it at its input's start, after the search icon
  const i = (ac.value?.$el as HTMLElement | undefined)?.querySelector('input')?.getBoundingClientRect()
  if (a && i) box.value = { width: a.width, shift: i.left - a.left }
}
const shown = () => ctx.open.value || ctx.setOpen(true)
const hidden = () => ctx.open.value && ctx.setOpen(false)
// an emptied input shows every item, as ours (PrimeVue closes the list, after a tick)
const reopen = () => setTimeout(() => (fill(''), ac.value?.show()))
// the chosen value as PrimeVue's model (its text in the input), matched to the options by key
const text = computed(() => {
  const v = ctx.value.value
  if (props.displayValue) return props.displayValue(v)
  return v == null || ctx.multiple ? '' : String(v)
})
const model = computed(() => (ctx.value.value == null || ctx.multiple ? null : { key: String(ctx.value.value), label: text.value }))
// Escape and leaving the input show the chosen value again, as reka-ui resets the search
function reset(e: Event) {
  if (e instanceof KeyboardEvent && e.key !== 'Escape') return
  const input = e.target as HTMLInputElement
  if (input.value !== text.value) input.value = text.value
  ctx.search.value = ''
}
function select(e: { value: Option }) {
  const p = e.value.part
  const ev = new CustomEvent('select', { cancelable: true })
  p.emit?.('select', ev)
  if (!ev.defaultPrevented) ctx.update(p.props.value)
  ctx.search.value = ''
}

const list = computed(() => find('list'))
const viewport = computed(() => find('viewport'))
const empty = computed(() => find('empty'))
const optionPt = ({ context }: { context: { option: Option; focused: boolean } }) => {
  const p = context.option.part
  if (p.kind === 'separator') return { 'data-slot': 'combobox-separator', role: 'separator', 'aria-selected': undefined, 'aria-hidden': 'true', class: cn(classes['combobox/ComboboxSeparator'][0], p.props.class) }
  if (p.kind === 'group') return { 'data-slot': 'combobox-label', role: 'presentation', 'aria-selected': undefined, class: 'text-ais-muted-foreground px-2 py-1.5 text-sm' }
  return {
    'data-slot': 'combobox-item',
    'data-state': chosen(p) ? 'checked' : 'unchecked',
    'aria-selected': chosen(p),
    'aria-label': context.option.label,
    tabindex: '-1',
    'data-highlighted': context.focused ? '' : undefined,
    'data-disabled': p.props.disabled ? '' : undefined,
    class: cn(classes['combobox/ComboboxItem'][0], p.props.class),
  }
}
// the cast on :tabindex: PrimeVue types AutoComplete's tabindex without null, which leaves its input without one (undefined
// would give its default, 0)
</script>

<template>
  <AutoComplete
    ref="ac"
    unstyled
    :model-value="model"
    data-key="key"
    :suggestions="suggestions"
    option-label="label"
    option-disabled="disabled"
    :delay="0"
    :min-length="0"
    auto-option-focus
    scroll-height=""
    :complete-on-focus="ctx.openOnFocus.value"
    :disabled="disabled || ctx.disabled.value"
    :placeholder="attrs.placeholder as string | undefined"
    :input-id="attrs.id as string | undefined"
    :aria-label="attrs['aria-label'] as string | undefined"
    :tabindex="null as unknown as number"
    :pt="{
      // the input group: its box, the search icon first (an addon) and the input
      root: { 'data-slot': 'input-group', role: 'group', class: classes['input-group/InputGroup'][0] },
      pcInputText: {
        root: {
          ...attrs,
          'data-slot': 'input-group-control',
          onKeydown: reset,
          onBlur: reset,
          class: cn('h-full min-w-0 flex-1 bg-transparent px-2.5 py-1 text-base outline-none placeholder:text-ais-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 md:text-sm', props.class),
        },
      },
      overlay: {
        ...list?.attrs,
        'data-slot': 'combobox-content',
        'data-state': 'open',
        tabindex: '-1',
        'data-side': 'bottom',
        'data-empty': suggestions.length ? undefined : '',
        style: { '--reka-combobox-trigger-width': `${box.width}px`, marginInlineStart: `${-box.shift}px` },
        class: cn(classes['combobox/ComboboxList'][0], list?.props.class),
      },
      listContainer: { 'data-slot': 'combobox-viewport', 'data-empty': suggestions.length ? undefined : '', class: cn(classes['combobox/ComboboxViewport'][0], viewport?.props.class) },
      option: optionPt,
      emptyMessage: { 'data-slot': 'combobox-empty', class: cn(classes['combobox/ComboboxEmpty'][0], empty?.props.class) },
    }"
    @complete="onComplete"
    @option-select="select"
    @before-show="beforeShow"
    @show="shown"
    @hide="hidden"
    @clear="reopen"
    @click="ctx.openOnClick.value && !ctx.open.value && ctx.setOpen(true)"
  >
    <template #dropdown><AisInputGroupAddon><i class="li li-search" aria-hidden="true" /></AisInputGroupAddon></template>
    <template #option="{ option }">
      <PartSlot v-if="option.part.kind === 'item'" :part="option.part" :state="{ selected: chosen(option.part) }" />
      <template v-else-if="option.part.kind === 'group'">{{ option.label }}</template>
    </template>
    <template #empty><PartSlot v-if="empty" :part="empty" /></template>
  </AutoComplete>
</template>
