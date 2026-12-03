<script setup lang="ts">
// The package's TagsInput on PrimeVue's AutoComplete (unstyled, `multiple` without suggestions, PrimeVue 4's
// replacement for InputChips): its root is our box, its list lays out the tags (its items are display: contents), each chip is our
// AisTagsInputItem (its slot: the text and the cross) and its input our AisTagsInputInput. PrimeVue's keys: Enter adds
// what is typed, Backspace in the empty box removes the last tag, Left from there picks a tag and Backspace (or Delete, as ours) removes it.
// As ours: the delimiter (a comma by default) adds too, and `max`, `duplicate`, `add-on-paste`, `add-on-blur`,
// `add-on-tab`, `convert-value` and `display-value`.
import AutoComplete from 'primevue/autocomplete'
import { computed, defineComponent, h, provide, ref, type HTMLAttributes, type PropType } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { provideParts, type Part } from '../collect'
import { same, tagsInputItemKey } from './context'

defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{
    modelValue?: unknown[] | null
    defaultValue?: unknown[]
    addOnPaste?: boolean
    addOnBlur?: boolean
    addOnTab?: boolean
    duplicate?: boolean
    disabled?: boolean
    delimiter?: string | RegExp
    max?: number
    id?: string
    dir?: 'ltr' | 'rtl'
    name?: string
    required?: boolean
    convertValue?: (value: string) => unknown
    displayValue?: (value: any) => string
    class?: HTMLAttributes['class']
  }>(),
  { modelValue: undefined, defaultValue: () => [], delimiter: ',', max: 0, id: undefined, dir: 'ltr', name: undefined, convertValue: undefined, displayValue: (v: any) => v.toString(), class: undefined },
)
const emit = defineEmits<{ 'update:modelValue': [value: unknown[]]; addTag: [value: unknown]; removeTag: [value: unknown]; invalid: [value: unknown] }>()
const inner = ref<unknown[]>([...props.defaultValue])
const values = computed(() => (Array.isArray(props.modelValue) ? props.modelValue : props.modelValue === undefined ? inner.value : []))
const parts = provideParts()
const input = computed(() => parts.value.find((p) => p.kind === 'input'))
const ac = ref<{ focused: boolean; focusedMultipleOptionIndex: number }>()

function set(next: unknown[]) {
  inner.value = next
  emit('update:modelValue', next)
}
// AutoComplete's model change: a tag added (Enter) or removed (Backspace, the cross)
function update(next: unknown[]) {
  if (next.length < values.value.length) {
    emit('removeTag', values.value.find((v) => !next.some((n) => same(n, v))))
    return set(next)
  }
  add(String(next.at(-1)))
}
function add(text: string) {
  if (!text.trim()) return false
  const value = props.convertValue ? props.convertValue(text.trim()) : text.trim()
  if ((!props.duplicate && values.value.some((v) => same(v, value))) || (props.max > 0 && values.value.length >= props.max)) {
    emit('invalid', value)
    return false
  }
  set([...values.value, value])
  emit('addTag', value)
  return true
}
const take = (box: HTMLInputElement) => add(box.value) && (box.value = '')
function onInput(e: InputEvent) {
  const d = props.delimiter
  if (e.data == null || (d !== e.data && !(d instanceof RegExp && d.test(e.data)))) return
  const box = e.target as HTMLInputElement
  box.value = box.value.replace(d, '')
  take(box)
}
function onPaste(e: ClipboardEvent) {
  if (!props.addOnPaste) return
  e.preventDefault()
  e.clipboardData?.getData('text').split(props.delimiter).forEach(add)
}
const onBlur = (e: FocusEvent) => props.addOnBlur && take(e.target as HTMLInputElement)
const onKeydown = (e: KeyboardEvent) => e.key === 'Tab' && props.addOnTab && (e.target as HTMLInputElement).value && (take(e.target as HTMLInputElement), e.preventDefault())

// Delete removes the picked tag too, as ours (AutoComplete takes Backspace only)
function onListKeydown(e: KeyboardEvent) {
  const i = ac.value?.focusedMultipleOptionIndex ?? -1
  if (e.key !== 'Delete' || i < 0 || i >= values.value.length || props.disabled) return
  emit('removeTag', values.value[i])
  set(values.value.filter((_, j) => j !== i))
}

// One chip: the tag of this value (its part's class, data-state active while PrimeVue's Left and Right pick it), its
// slot given the tag's value, text and remove
let ids = 0
const Tag = defineComponent({
  props: { part: Object as PropType<Part>, value: null, index: Number, remove: Function as PropType<(e: Event) => void> },
  setup(p) {
    const textId = `ais-tags-input-item-text-${++ids}`
    const selected = computed(() => !!ac.value?.focused && ac.value.focusedMultipleOptionIndex === p.index)
    const disabled = computed(() => !!(props.disabled || p.part?.props.disabled))
    provide(tagsInputItemKey, { value: p.value, text: props.displayValue(p.value), textId, selected, disabled, remove: (e) => !disabled.value && p.remove?.(e) })
    return () =>
      p.part &&
      h('div', { 'aria-labelledby': textId, 'aria-current': selected.value, 'data-disabled': disabled.value ? '' : undefined, 'data-state': selected.value ? 'active' : 'inactive', class: cn(classes['tags-input/TagsInputItem'][0], p.part.props.class) }, p.part.slots.default?.())
  },
})
const tagOf = (value: unknown) => parts.value.find((p) => p.kind === 'item' && same(p.props.value, value))
</script>

<template>
  <AutoComplete
    ref="ac"
    unstyled
    multiple
    :typeahead="false"
    :model-value="values"
    :disabled="disabled"
    :input-id="id"
    :placeholder="input?.props.placeholder"
    :pt="{
      root: { ...$attrs, dir, 'data-disabled': disabled ? '' : undefined, class: cn(...classes['tags-input/TagsInput'], props.class) },
      inputMultiple: { class: 'flex flex-1 flex-wrap items-center gap-2 outline-none', onKeydown: onListKeydown },
      chipItem: { class: 'contents' },
      inputChip: { class: 'contents' },
      // a plain text box, as ours: no suggestions open from it
      input: { role: undefined, 'aria-haspopup': undefined, 'aria-autocomplete': undefined, 'aria-expanded': undefined, 'aria-controls': undefined, maxlength: input?.props.maxLength, autocorrect: 'off', autocapitalize: 'off', class: cn(classes['tags-input/TagsInputInput'][0], input?.props.class), onInput, onPaste, onBlur, onKeydown },
    }"
    @update:model-value="update"
  >
    <template #chip="{ value, index, removeCallback }"><Tag :part="tagOf(value)" :value="value" :index="index" :remove="removeCallback" /></template>
  </AutoComplete>
  <input v-if="name" type="hidden" :name="name" :value="values" :required="required" :disabled="disabled" />
  <slot :model-value="values" />
</template>
