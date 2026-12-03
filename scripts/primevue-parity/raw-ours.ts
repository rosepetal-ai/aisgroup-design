// The comparison page with our components (raw/Ours.vue)
import '@fontsource-variable/inter'
import './raw-ours.css'
import { createApp, h } from 'vue'
import { Toaster } from '@aisgroup/design/ui/sonner'
import Page from './raw/Ours.vue'

if (new URLSearchParams(location.search).get('theme') === 'dark') document.documentElement.classList.add('dark')
createApp({ render: () => [h(Page), h(Toaster)] }).mount('#app')
