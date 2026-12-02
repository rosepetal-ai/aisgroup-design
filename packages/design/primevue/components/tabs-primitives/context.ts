// reka-ui's Tabs state for the kit's parts: the open tab, the orientation and the ids that tie a tab to its panel.
import type { Ref } from 'vue'
import { createContext } from '../primitive'

export const [useTabs, provideTabs] = createContext<{
  modelValue: Ref<string | number | undefined>
  change: (v: string | number | undefined) => void
  orientation: Ref<'horizontal' | 'vertical'>
  dir: Ref<'ltr' | 'rtl'>
  unmountOnHide: Ref<boolean>
  activationMode: 'automatic' | 'manual'
  baseId: string
  contentIds: Ref<Set<string | number | undefined>>
}>('TabsRoot')
export const triggerId = (base: string, v: string | number | undefined) => `${base}-trigger-${v}`
export const contentId = (base: string, v: string | number | undefined) => `${base}-content-${v}`
