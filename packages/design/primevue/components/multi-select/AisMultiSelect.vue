<script setup lang="ts">
// The package's MultiSelect on PrimeVue's AutoComplete with `multiple`: several values from a list, shown as tags in
// the field (our TagsInput's box, tags and input); type to search, Enter or a click adds (a click on a chosen one
// removes it), Backspace or the cross removes. Only listed options can be added. The list is our Combobox's.
// PrimeVue's MultiSelect keeps its search in its panel and a checkbox on each option; ours is typed in the field,
// which is what AutoComplete does.
import AutoComplete from 'primevue/autocomplete'
import { computed, ref, type HTMLAttributes } from 'vue'
import type { MultiSelectOption } from '.'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'

const props = withDefaults(defineProps<{ id?: string; options: MultiSelectOption[]; placeholder?: string; emptyText?: string; disabled?: boolean; class?: HTMLAttributes['class'] }>(), {
  id: undefined,
  placeholder: 'Select',
  emptyText: 'No results',
  disabled: false,
  class: undefined,
})
const model = defineModel<string[]>({ default: () => [] })
const T = (name: string) => classes[`tags-input/TagsInput${name}`] ?? []
const L = (name: string) => classes[`combobox/Combobox${name}`] ?? []

const chosen = computed(() => model.value.map((v) => props.options.find((o) => o.value === v) ?? { value: v, label: v }))
const suggestions = ref<MultiSelectOption[]>([])
const onComplete = (e: { originalEvent: Event; query: string }) => {
  const q = e.originalEvent.type === 'input' ? e.query.toLowerCase() : ''
  suggestions.value = props.options.filter((o) => o.label.toLowerCase().includes(q))
}
const toggle = (v: string) => (model.value = model.value.includes(v) ? model.value.filter((x) => x !== v) : [...model.value, v])
const remove = (v: string) => (model.value = model.value.filter((x) => x !== v))
// the list under the field (ours' anchor: the tags input), at its width
const width = ref(0)
const ac = ref<{ $el: HTMLElement }>()
const measure = () => (width.value = ac.value?.$el.querySelector('[data-slot=combobox-anchor]')?.getBoundingClientRect().width ?? 0)
type OptionContext = { context: { option?: MultiSelectOption; focused: boolean } }
</script>

<template>
  <div data-slot="multi-select" :data-disabled="disabled ? '' : undefined" :class="cn('w-full', props.class)">
    <AutoComplete
      ref="ac"
      unstyled
      multiple
      :model-value="chosen"
      :suggestions="suggestions"
      option-label="label"
      data-key="value"
      :delay="0"
      :min-length="0"
      auto-option-focus
      scroll-height=""
      :input-id="id"
      :placeholder="model.length ? undefined : placeholder"
      :disabled="disabled"
      :pt="{
        root: { class: 'contents' },
        inputMultiple: { 'data-slot': 'combobox-anchor', 'data-disabled': disabled ? '' : undefined, class: cn(T('')[0], T('')[1], T('')[2], 'min-h-9 w-full gap-1.5 px-1.5') },
        chipItem: { class: 'contents' },
        inputChip: { class: 'contents' },
        input: { 'data-slot': 'tags-input-input', class: cn(T('Input')[0], 'min-w-24') },
        overlay: { 'data-slot': 'combobox-content', 'data-state': 'open', 'data-side': 'bottom', 'data-empty': suggestions.length ? undefined : '', tabindex: '-1', style: { '--reka-combobox-trigger-width': `${width}px` }, class: L('List')[0] },
        listContainer: { 'data-slot': 'combobox-viewport', 'data-empty': suggestions.length ? undefined : '', class: L('Viewport')[0] },
        option: ({ context }: OptionContext) => ({
          'data-slot': 'combobox-item',
          'data-state': context.option && model.includes(context.option.value) ? 'checked' : 'unchecked',
          'aria-selected': !!context.option && model.includes(context.option.value),
          'data-highlighted': context.focused ? '' : undefined,
          tabindex: '-1',
          class: L('Item')[0],
        }),
        emptyMessage: { 'data-slot': 'combobox-empty', class: L('Empty')[0] },
      }"
      @complete="onComplete"
      @option-select="toggle($event.value.value)"
      @option-unselect="remove($event.value.value)"
      @before-show="measure"
    >
      <template #chip="{ value }">
        <div data-slot="tags-input-item" data-state="inactive" :class="T('Item')[0]">
          <span data-slot="tags-input-item-text" :class="T('ItemText')[0]">{{ value.label }}</span>
          <button type="button" tabindex="-1" aria-label="Remove" data-slot="tags-input-item-delete" :class="T('ItemDelete')[0]" @click.stop="remove(value.value)">
            <i :class="['li li-x', T('ItemDelete')[1]]" aria-hidden="true" />
          </button>
        </div>
      </template>
      <template #option="{ option }">
        {{ option.label }}
        <span v-if="model.includes(option.value)" data-slot="combobox-item-indicator" data-state="checked" :class="L('ItemIndicator')[0]"><i class="li li-check" aria-hidden="true" /></span>
      </template>
      <template #empty>{{ emptyText }}</template>
    </AutoComplete>
  </div>
</template>
