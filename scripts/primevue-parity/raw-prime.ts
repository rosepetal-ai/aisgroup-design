// The comparison page in plain PrimeVue with AisPreset (raw/Prime.vue): what the preset alone gives an app
import '@fontsource-variable/inter'
import './raw-prime.css'
import { createApp } from 'vue'
import PrimeVue from 'primevue/config'
import ToastService from 'primevue/toastservice'
import Tooltip from 'primevue/tooltip'
import { AisPreset } from '@aisgroup/design/primevue'
import Page from './raw/Prime.vue'

if (new URLSearchParams(location.search).get('theme') === 'dark') document.documentElement.classList.add('dark')
createApp(Page)
  .use(PrimeVue, { theme: { preset: AisPreset, options: { darkModeSelector: '.dark' } } })
  .use(ToastService)
  .directive('tooltip', Tooltip)
  .mount('#app')
