<script setup lang="ts">
// The package's RadioGroupItem on PrimeVue's RadioButton (unstyled) in our 16 px circle: PrimeVue's root is display:
// contents and its input lies transparent over the circle (as large as ours' hit area). RadioButton has no slot, so our
// indicator (the dot, or the default slot) sits beside its input, in the circle. Focus and invalid show on the circle
// through the input.
import RadioButton from 'primevue/radiobutton'
import { computed, inject, useAttrs, type HTMLAttributes } from 'vue'
import { cn } from '../../../lib/utils'
import { lucide } from '../lucide'
import { radioGroupKey } from './context'

const CircleIcon = lucide('circle')
defineOptions({ inheritAttrs: false })
const props = defineProps<{ value: any; id?: string; disabled?: boolean; required?: boolean; class?: HTMLAttributes['class'] }>()
const attrs = useAttrs()
const group = inject(radioGroupKey, undefined)
const disabled = computed(() => !!(props.disabled || group?.disabled.value))
const checked = computed(() => group?.model.value != null && JSON.stringify(group.model.value) === JSON.stringify(props.value))
const input = ['aria-label', 'aria-labelledby', 'aria-invalid']
const rootAttrs = computed(() => Object.fromEntries(Object.entries(attrs).filter(([k]) => !input.includes(k))))
</script>

<template>
  <span
    v-bind="rootAttrs"
    data-slot="radio-group-item"
    :data-state="checked ? 'checked' : 'unchecked'"
    :data-disabled="disabled ? '' : undefined"
    :class="
      cn(
        'border-ais-input dark:bg-ais-input/30 data-checked:bg-ais-primary data-checked:text-ais-primary-foreground dark:data-checked:bg-ais-primary data-checked:border-ais-primary has-[[aria-invalid=true]]:data-checked:border-ais-primary has-[[aria-invalid=true]]:border-ais-destructive has-[:focus-visible]:border-ais-ring has-[:focus-visible]:ring-ais-ring/15 has-[[aria-invalid=true]]:ring-ais-destructive/20 dark:has-[[aria-invalid=true]]:ring-ais-destructive/40 dark:has-[[aria-invalid=true]]:border-ais-destructive/50 flex size-4 rounded-full has-[:focus-visible]:ring-3 has-[[aria-invalid=true]]:ring-3 group/radio-group-item peer relative aspect-square shrink-0 border outline-none after:absolute after:-inset-x-3 after:-inset-y-2 data-disabled:cursor-not-allowed data-disabled:opacity-50',
        props.class,
      )
    "
  >
    <RadioButton
      unstyled
      :value="value"
      :disabled="disabled"
      :input-id="id"
      :aria-label="attrs['aria-label'] as string | undefined"
      :aria-labelledby="attrs['aria-labelledby'] as string | undefined"
      :invalid="attrs['aria-invalid'] === true || attrs['aria-invalid'] === 'true' || undefined"
      :pt="{
        root: { class: 'contents' },
        input: { required: required || group?.required.value, class: 'absolute -inset-x-3 -inset-y-2 z-10 m-0 cursor-pointer appearance-none opacity-0 disabled:cursor-not-allowed' },
        box: { class: 'hidden' },
      }"
    />
    <span v-if="checked" data-slot="radio-group-indicator" data-state="checked" class="flex size-4 items-center justify-center">
      <slot>
        <CircleIcon class="bg-ais-primary-foreground absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full" />
      </slot>
    </span>
  </span>
</template>
