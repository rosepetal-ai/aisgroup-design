<script setup lang="ts">
// One tab: PrimeVue's Tab through as-child, drawn as our button with ours' classes and states (data-state, data-active).
// PrimeVue's keyboard model: Left and Right move along the row (looping only with the list's `loop`), Home and End
// to its ends, Enter or Space choose; the active tab is the row's tab stop.
import Tab from 'primevue/tab'
import { inject, ref, type HTMLAttributes, type Ref, type VNode } from 'vue'
import { cn } from '../../../lib/utils'
import { classes } from '../classes'
import { Primitive, type PrimitiveProps } from '../primitive'

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<PrimitiveProps & { value: string | number; disabled?: boolean; class?: HTMLAttributes['class'] }>(), { as: 'button', class: undefined })
const tabs = inject<{ orientation?: string }>('$pcTabs')
const loop = inject<Ref<boolean>>('aisTabsLoop', ref(true))
const C = classes['tabs/TabsTrigger']
// PrimeVue's Tab gives its as-child slot { active, a11yAttrs, onClick }; its types give that slot no scope
type AsChildScope = { active: boolean; a11yAttrs: Record<string, any>; onClick: (e: Event) => void }
const AsChildTab = Tab as unknown as new () => Omit<InstanceType<typeof Tab>, '$slots'> & { $slots: { default(scope: AsChildScope): VNode[] } }
// without loop, an arrow at the end of the row stays there
function keydown(e: KeyboardEvent, prime: (e: KeyboardEvent) => void) {
  const el = e.currentTarget as HTMLElement
  const row = [...(el.parentElement?.querySelectorAll<HTMLElement>('[data-pc-name=tab]:not([data-p-disabled=true])') ?? [])]
  const end = e.code === 'ArrowRight' ? row.at(-1) : e.code === 'ArrowLeft' ? row[0] : undefined
  if (!loop.value && end === el) return e.preventDefault()
  prime(e)
}
</script>

<template>
  <AsChildTab unstyled as-child :value="value" :disabled="disabled">
    <template #default="{ active, a11yAttrs, onClick }">
      <Primitive
        :as="as"
        :as-child="asChild"
        v-bind="{ ...a11yAttrs, onKeydown: undefined, ...$attrs }"
        :type="as === 'button' && !asChild ? 'button' : undefined"
        :disabled="disabled || undefined"
        data-slot="tabs-trigger"
        :data-state="active ? 'active' : 'inactive'"
        :data-active="active ? '' : undefined"
        :data-disabled="disabled ? '' : undefined"
        :data-orientation="tabs?.orientation ?? 'horizontal'"
        :class="cn(...C, props.class)"
        @click="onClick"
        @keydown="keydown($event, a11yAttrs.onKeydown)"
      >
        <slot />
      </Primitive>
    </template>
  </AsChildTab>
</template>
