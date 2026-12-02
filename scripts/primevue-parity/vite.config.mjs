// The parity fixture: every example of packages/design/examples rendered with our components (ours.html) and, written
// for the PrimeVue kit by primevue/to-primevue.mjs, with the kit (prime.html); and the review's page of PR 68 with ours
// (raw-ours.html) and in plain PrimeVue with AisPreset (raw-prime.html). check-primevue-parity.mjs builds it.
import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

const here = (p) => fileURLToPath(new URL(p, import.meta.url))

export default {
  root: here('.'),
  logLevel: 'warn',
  plugins: [vue(), tailwindcss()],
  build: {
    emptyOutDir: true,
    chunkSizeWarningLimit: 100000,
    // a component the kit lacks renders as an unknown element, and the check reports its slots as missing
    rollupOptions: { input: { ours: here('ours.html'), prime: here('prime.html'), 'raw-ours': here('raw-ours.html'), 'raw-prime': here('raw-prime.html') }, shimMissingExports: true },
  },
}
