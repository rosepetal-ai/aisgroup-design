<script setup lang="ts">
// The package's Checkbox on PrimeVue's Checkbox (unstyled, binary): our 16 px box on its root, PrimeVue's input over it
// (transparent, as large as ours' hit area) and our indicator in its icon slot. v-model is true, false or
// 'indeterminate', as ours; a click from indeterminate checks it. Focus and invalid show on the box through its input.
import Checkbox from 'primevue/checkbox'
import { computed, ref, useAttrs, watch, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { lucide } from '../lucide'

const CheckIcon = lucide('check')
const MinusIcon = lucide('minus')
defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{ modelValue?: boolean | 'indeterminate' | null; defaultValue?: boolean | 'indeterminate'; disabled?: boolean; value?: string; id?: string; name?: string; required?: boolean; class?: HTMLAttributes['class'] }>(),
  { modelValue: undefined, defaultValue: false, value: 'on', id: undefined, name: undefined, class: undefined },
)
const emit = defineEmits<{ 'update:modelValue': [value: boolean | 'indeterminate'] }>()
const attrs = useAttrs()

const model = ref(props.modelValue ?? props.defaultValue)
watch(() => props.modelValue, (v) => v != null && (model.value = v))
const state = computed(() => (model.value === 'indeterminate' ? 'indeterminate' : model.value ? 'checked' : 'unchecked'))
function update(value: boolean) {
  model.value = value
  emit('update:modelValue', value)
}
const input = ['aria-label', 'aria-labelledby', 'aria-invalid', 'tabindex']
const rootAttrs = computed(() => Object.fromEntries(Object.entries(attrs).filter(([k]) => !input.includes(k))))
</script>

<template>
  <Checkbox
    unstyled
    binary
    :model-value="model === true"
    :indeterminate="model === 'indeterminate'"
    :disabled="disabled"
    :name="name"
    :value="value"
    :required="required"
    :input-id="id"
    :tabindex="attrs.tabindex === undefined ? undefined : Number(attrs.tabindex)"
    :aria-label="attrs['aria-label'] as string | undefined"
    :aria-labelledby="attrs['aria-labelledby'] as string | undefined"
    :invalid="attrs['aria-invalid'] === true || attrs['aria-invalid'] === 'true' || undefined"
    :pt="{
      root: {
        ...rootAttrs,
        'data-slot': 'checkbox',
        'data-state': state,
        'data-disabled': disabled ? '' : undefined,
        class: cn(
          'border-ais-input dark:bg-ais-input/30 data-checked:bg-ais-primary data-checked:text-ais-primary-foreground dark:data-checked:bg-ais-primary data-checked:border-ais-primary data-[state=indeterminate]:bg-ais-primary dark:data-[state=indeterminate]:bg-ais-primary data-[state=indeterminate]:text-ais-primary-foreground data-[state=indeterminate]:border-ais-primary has-[[aria-invalid=true]]:data-checked:border-ais-primary has-[[aria-invalid=true]]:border-ais-destructive dark:has-[[aria-invalid=true]]:border-ais-destructive/50 has-[:focus-visible]:border-ais-ring has-[:focus-visible]:ring-ais-ring/15 has-[[aria-invalid=true]]:ring-ais-destructive/20 dark:has-[[aria-invalid=true]]:ring-ais-destructive/40 flex size-4 items-center justify-center rounded-sm border shadow-xs transition-shadow group-has-disabled/field:opacity-50 has-[:focus-visible]:ring-3 has-[[aria-invalid=true]]:ring-3 peer relative shrink-0 outline-none after:absolute after:-inset-x-3 after:-inset-y-2 data-disabled:cursor-not-allowed data-disabled:opacity-50',
          props.class,
        ),
      },
      // role: ours' table and field classes find a checkbox by its role
      input: { role: 'checkbox', class: 'absolute -inset-x-3 -inset-y-2 z-10 m-0 cursor-pointer appearance-none opacity-0 disabled:cursor-not-allowed' },
      box: { class: 'contents' },
    }"
    @update:model-value="update"
  >
    <template #icon>
      <span v-if="state !== 'unchecked'" data-slot="checkbox-indicator" :data-state="state" class="[&>:is(svg,.li)]:size-3.5 grid place-content-center text-current transition-none">
        <slot :model-value="model" :state="model">
          <MinusIcon v-if="state === 'indeterminate'" />
          <CheckIcon v-else />
        </slot>
      </span>
    </template>
  </Checkbox>
</template>
