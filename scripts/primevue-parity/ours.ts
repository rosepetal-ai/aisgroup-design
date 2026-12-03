import '@fontsource-variable/inter'
import './ours.css'
import { createApp, h } from 'vue'
import { TooltipProvider } from '@aisgroup/design/ui/tooltip'
import { Toaster } from '@aisgroup/design/ui/sonner'
import Harness from './Harness.vue'

if (new URLSearchParams(location.search).get('theme') === 'dark') document.documentElement.classList.add('dark')
const examples = import.meta.glob('../../packages/design/examples/*/*.vue', { eager: true, import: 'default' })
createApp({ render: () => h(TooltipProvider, null, () => [h(Harness, { examples }), h(Toaster)]) }).mount('#app')
