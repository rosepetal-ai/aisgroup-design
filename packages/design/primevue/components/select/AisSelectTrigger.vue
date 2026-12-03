<script setup lang="ts">
// The field that opens the list, on PrimeVue's Select: 36 px (32 px `size="sm"`), the chosen text or the muted
// placeholder, a chevron. Its options are the items, labels and separators of AisSelectContent, each drawn with our
// classes and its own slot. PrimeVue's keyboard model: the focus stays on the field (its ring shows while the list is
// closed, as ours, whose focus moves into the list) and the arrows highlight the options.
import Select from 'primevue/select'
import { computed, onMounted, ref, useAttrs, watch, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import type { Part } from '../collect'
import { useSelect } from './context'

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{ size?: 'sm' | 'default'; disabled?: boolean; class?: HTMLAttributes['class'] }>(), { size: 'default', disabled: false, class: undefined })
const ctx = useSelect()
const attrs = useAttrs()
const sel = ref<InstanceType<typeof Select> & { overlayVisible: boolean; show: (focus?: boolean) => void; hide: (focus?: boolean) => void }>()
const C = classes['select/SelectTrigger']
const SC = classes['select/SelectContent']
const SI = classes['select/SelectItem']

const content = computed(() => ctx.parts.value.find((p) => p.kind === 'content'))
const options = computed(() =>
  ctx.parts.value
    .filter((p) => p.kind !== 'content')
    .map((part) => ({ part, value: part.kind === 'item' ? part.props.value : undefined, label: part.kind === 'item' ? ctx.label(part.props.value) : '', disabled: part.kind !== 'item' || !!part.props.disabled })),
)
const chosen = (p: Part) => p.kind === 'item' && (Array.isArray(ctx.value.value) ? (ctx.value.value as unknown[]).includes(p.props.value) : ctx.value.value === p.props.value)
const empty = computed(() => ctx.value.value === undefined || ctx.value.value === '' || (Array.isArray(ctx.value.value) && !ctx.value.value.length))
const off = computed(() => props.disabled || ctx.disabled.value)
const rest = computed(() => Object.fromEntries(Object.entries(attrs).filter(([k]) => !['id', 'aria-label', 'aria-labelledby'].includes(k))))

// each option as ours: an item, a label or a separator
const optionPt = ({ context }: { context: { option: { part: Part }; focused: boolean } }) => {
  const p = context.option.part
  if (p.kind === 'label') return { 'data-slot': 'select-label', class: cn(classes['select/SelectLabel'][0], p.props.class) }
  if (p.kind === 'separator') return { 'data-slot': 'select-separator', 'aria-hidden': 'true', class: cn(classes['select/SelectSeparator'][0], p.props.class) }
  return {
    'data-slot': 'select-item',
    'data-state': chosen(p) ? 'checked' : 'unchecked',
    'data-highlighted': context.focused ? '' : undefined,
    'data-disabled': p.props.disabled ? '' : undefined,
    class: cn(SI[0], 'data-highlighted:bg-ais-accent data-highlighted:text-ais-accent-foreground not-data-[variant=destructive]:data-highlighted:**:text-ais-accent-foreground', p.props.class),
  }
}

// the open state of ours on PrimeVue's: v-model:open and defaultOpen
onMounted(() =>
  watch(
    ctx.open,
    (open) => {
      if (open && !sel.value?.overlayVisible) sel.value?.show(true)
      if (!open && sel.value?.overlayVisible) sel.value?.hide(true)
    },
    { immediate: true },
  ),
)
</script>

<template>
  <Select
    ref="sel"
    unstyled
    :model-value="ctx.value.value"
    :options="options"
    option-label="label"
    option-value="value"
    option-disabled="disabled"
    :disabled="off"
    :input-id="attrs.id as string | undefined"
    :aria-label="attrs['aria-label'] as string | undefined"
    :aria-labelledby="attrs['aria-labelledby'] as string | undefined"
    :invalid="attrs['aria-invalid'] === true || attrs['aria-invalid'] === 'true'"
    :pt="{
      root: {
        ...rest,
        'data-slot': 'select-trigger',
        'data-size': size,
        'data-state': ctx.open.value ? 'open' : 'closed',
        'data-placeholder': empty ? '' : undefined,
        'data-disabled': off ? '' : undefined,
        class: cn(C[0], 'not-data-[state=open]:has-focus-visible:border-ais-ring not-data-[state=open]:has-focus-visible:ring-ais-ring/15 not-data-[state=open]:has-focus-visible:ring-3 data-disabled:cursor-not-allowed data-disabled:opacity-50', props.class),
      },
      label: { 'data-slot': 'select-value', class: 'outline-none' },
      dropdown: { class: 'contents' },
      overlay: {
        'data-slot': 'select-content',
        'data-state': 'open',
        'data-side': 'bottom',
        'data-align-trigger': content?.props.position === 'item-aligned',
        ...content?.attrs,
        class: cn(SC[0], content?.props.position !== 'item-aligned' && SC[1], content?.props.class),
      },
      listContainer: { 'data-position': content?.props.position ?? 'popper', class: SC[2] },
      option: optionPt,
    }"
    @update:model-value="ctx.update"
    @show="ctx.setOpen(true)"
    @hide="ctx.setOpen(false)"
  >
    <template #value><slot /></template>
    <template #dropdownicon><i :class="['li li-chevron-down', C[1]]" aria-hidden="true" /></template>
    <template #option="{ option }">
      <template v-if="option.part.kind === 'item'">
        <span :class="SI[1]"><component :is="option.part.slots['indicator-icon']" v-if="option.part.slots['indicator-icon']" /><i v-else-if="chosen(option.part)" :class="['li li-check', SI[2]]" aria-hidden="true" /></span>
        <span data-slot="select-item-text"><component :is="option.part.slots.default" /></span>
      </template>
      <component :is="option.part.slots.default" v-else-if="option.part.kind === 'label'" />
    </template>
  </Select>
</template>
