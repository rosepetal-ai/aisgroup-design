# The PrimeVue kit

Our design for an app that stays on PrimeVue 4: a PrimeVue preset, the Tailwind theme, Lucide icons and our blocks built on PrimeVue components. An app on PrimeVue keeps PrimeVue; this kit is how it takes the AIS Group guide, never a step towards replacing it with the shadcn-vue components of this package.

```bash
npm install @aisgroup/design primevue@^4 @primeuix/themes@^2 lucide-static
```

PrimeVue 4 and `@primeuix/themes` 2 are MIT (`@primevue/themes` 4 wraps the latter). PrimeVue 5 and `@primeuix/themes` 3 are under PrimeUI's commercial licence: never install or upgrade to them.

## Setup

```js
// main.ts
import PrimeVue from 'primevue/config'
import { AisPreset } from '@aisgroup/design/primevue'

app.use(PrimeVue, { theme: { preset: AisPreset, options: { darkModeSelector: '.dark' } } })
```

```css
/* the app's CSS */
@import 'tailwindcss';
@import '@aisgroup/design/primevue/theme.css';
@import './assets/ais-icons.css';
```

```js
// vite.config.js: the package ships as source
optimizeDeps: { exclude: ['@aisgroup/design'] }
```

Put `.dark` on `<html>` in dark mode: PrimeVue, the roles and Tailwind's `dark:` variant all follow it. Use AisPreset as it is: corners and colours come only from our tokens, so the app writes no preset of its own (`definePreset`) and no `--p-*` colours.

## What it holds

| File | What it is |
| --- | --- |
| `theme/preset.ts` | `AisPreset`: Aura with the guide's official PrimeVue adapter (8 px controls, 12 px dialogs) and each component measured on its counterpart in this package |
| `theme.css` | The app's import: the roles, the `dark:` variant on `.dark`, the top bar buttons (`.ais-topbar`) and the separator between items on a line (`.ais-separator`) |
| `theme/tokens.css` | Generated: the roles `--ais-*` in light and dark, their utilities (`bg-ais-card`, `text-ais-muted-foreground`, `border-ais-border`) and the brand scales (`bg-ais-blue-700`) |
| `theme/palette.ts` | Generated: the blue and neutral scales the preset gives PrimeVue (`primary`, `surface`) |
| `icons/ais-icons.mjs` | Writes the icon CSS the app uses and migrates PrimeIcons to Lucide |
| `icons/primeicons-to-lucide.json` | Generated: the official PrimeIcons to Lucide map (`design_code kind=migration name=icons`) |
| `components/` | Our blocks built on PrimeVue |

The generated files come from `packages/design/styles.css` and the icon migration map: `node packages/vue-themes/generate.mjs` writes them and `--check` (run by the build) fails when they drift. Never edit them by hand.

## Blocks

They use only PrimeVue, Vue and the `*-ais-*` utilities.

| Block | Counterpart in this package | What it does |
| --- | --- | --- |
| `AisTopBar` | `TopBar` | The 52 px bar: `#brand`, `#nav`, `#actions`, with round text buttons |
| `AisPageHeader` | the `PageLayout` header | 24 px title, `#status`, `#description`, `#actions`; `compact` for a sticky header |
| `AisEmpty` | `Empty` | An empty state with no box: icon, title, description and actions |
| `AisFigureCard`, `AisFigureCards` | `figure-cards` | The figures of a summary on PrimeVue's `Card` |
| `AisStatusLabel` | `StatusLabel` | Status as an icon in the tone and a muted word |
| `AisLoginPage` | `LoginPage` | Sign-in: brand panel (`#panel-art`, by default `AisInspectionGrid`), `#controls`, `#mark`, a default PrimeVue form or the app's own in `#form`, `#legal`, `#footer` |
| `AisInspectionGrid` | `InspectionGrid` | The animated inspection grid of the login panel |

Everything else is a PrimeVue component, which AisPreset already gives our measures: 36 px controls, line Tabs, flat cards with a border, the dialog's grey header band and full-width footer, the toast and the tooltip. A `Tag` with severity `success`, `warn` or `danger` is drawn as a StatusLabel. Notices and confirmations are PrimeVue's `ToastService` and `ConfirmationService`. A block this kit lacks is composed from PrimeVue components and the `ais-*` utilities, following the block's example in the guide.

## Icons

`<i class="li li-bell" />`, or `icon="li li-bell"` in any PrimeVue icon prop; `li-spin` turns it. The size follows `--p-icon-size`. PrimeVue's own icons (the select chevron, sort arrows, the dialog close) become Lucide as well.

```bash
node node_modules/@aisgroup/design/primevue/icons/ais-icons.mjs build src --out src/assets/ais-icons.css   # after adding an icon
node node_modules/@aisgroup/design/primevue/icons/ais-icons.mjs migrate src                                # pi pi-<x> → li li-<lucide>
node node_modules/@aisgroup/design/primevue/icons/ais-icons.mjs glyphs src                                 # middle-dot separators and typed arrows in templates
```

`build` writes the classes the app and the kit use, from the app's `lucide-static`. A brand logo (Google, GitHub) is not a Lucide icon: use the brand's official file, not a PrimeIcons glyph.
