import '@fontsource-variable/inter'
import './prime.css'
import { createApp, h } from 'vue'
import PrimeVue from 'primevue/config'
import ConfirmationService from 'primevue/confirmationservice'
import ToastService from 'primevue/toastservice'
import Tooltip from 'primevue/tooltip'
import { AisPreset, AisToaster } from '@aisgroup/design/primevue'
import Harness from './Harness.vue'

if (new URLSearchParams(location.search).get('theme') === 'dark') document.documentElement.classList.add('dark')
const examples = import.meta.glob('./prime-examples/*/*.vue', { eager: true, import: 'default' })
createApp({ render: () => [h(Harness, { examples }), h(AisToaster)] })
  .use(PrimeVue, { theme: { preset: AisPreset, options: { darkModeSelector: '.dark' } } })
  .use(ToastService)
  .use(ConfirmationService)
  .directive('tooltip', Tooltip)
  .mount('#app')
