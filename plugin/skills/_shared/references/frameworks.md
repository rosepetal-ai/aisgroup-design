# The app's UI framework

Our design reaches every app through the UI framework it already has. No skill moves an app to another framework.

## Check, then ask

Every product-UI task starts here, before any code.

1. **Read the app's package.json and components.json.**
2. **Route by what they list:**
   - `reka-ui` with a `components.json`, or `@aisgroup/design` used without `/primevue`: our components, shadcn-vue ([install](#shadcn-vue)).
   - `primevue`: the PrimeVue kit, `@aisgroup/design/primevue` ([install](#primevue), [vue-primevue](../../vue-primevue/SKILL.md)).
   - `vuetify`: the Vuetify adapter, with our blocks composed from Vuetify components ([vue-vuetify](../../vue-vuetify/SKILL.md)).
   - Another kit (Element Plus, Naive UI, Quasar…): our tokens (`design_code kind=tailwind` or `design_standards kind=tokens`) in its own theming, and our blocks composed from its components.
   - **No UI kit yet** (a new Vue app, or one on its own styles): ask the owner «shadcn-vue or PrimeVue?», with shadcn-vue as the recommendation unless the team works in PrimeVue, and wait for the answer. Then install that one.
3. **Set up what is missing in the same change.** A kit the app needs but has not installed yet is installed as [Install](#install) says, its packages written into package.json when npm cannot run; never fall back to plain PrimeVue or hand-made parts because the package is missing. The first screen also brings the brand surfaces in line: a top bar, tab icon or name that breaks [brand in the app](../../product-ui/references/brand-in-the-app.md) is fixed in the same change.
4. **Never move an app to the other kit.** Moving is the owner's decision, asked for explicitly; never a step of a redesign, a fix or a review. The migration maps (`design_code kind=migration`) serve that decision; read the other way, they tell which of our components a framework's component stands for.

## Install

### shadcn-vue

```bash
npm install @aisgroup/design @fontsource-variable/inter
```

```css
/* after @import 'tailwindcss' */
@import '@aisgroup/design/styles.css';
```

```js
// vite.config: the package ships as source
optimizeDeps: { exclude: ['@aisgroup/design'] }
// main: import '@fontsource-variable/inter'
```

Components come from `@aisgroup/design/ui/<id>` and blocks from `@aisgroup/design/blocks/<Name>.vue`. An app that copies components in instead uses the registry: `components.json` with the aliases `components` `@/components`, `ui` `@/components/ui`, `utils` `@/lib/utils`, then `npx shadcn-vue@latest add https://design.aisgroup.ai/r/theme.json` (imported as `src/assets/theme.css` after Tailwind) and `https://design.aisgroup.ai/r/<name>.json` for each item (`design_code kind=components` finds the names). A Vite app with project references needs `"@/*": ["./src/*"]` in the root tsconfig.json `paths`; a pnpm workspace runs the CLI with `npm_config_ignore_workspace_root_check=true`.

### PrimeVue

PrimeVue 4 with `@primeuix/themes` 2, both MIT. Never PrimeVue 5 or `@primeuix/themes` 3: they are under PrimeUI's commercial licence.

```bash
npm install @aisgroup/design primevue@^4 @primeuix/themes@^2 lucide-static @tanstack/vue-table@^9 @fontsource-variable/inter
npm install -D typescript@^5   # the Vue compiler reads the kit's types with it; TypeScript 7 cannot
```

```js
// main
import '@fontsource-variable/inter'
import PrimeVue from 'primevue/config'
import ToastService from 'primevue/toastservice'
import ConfirmationService from 'primevue/confirmationservice'
import Tooltip from 'primevue/tooltip'
import { AisPreset } from '@aisgroup/design/primevue'

app.use(PrimeVue, { theme: { preset: AisPreset, options: { darkModeSelector: '.dark' } } })
  .use(ToastService).use(ConfirmationService).directive('tooltip', Tooltip)
```

```css
/* the app's CSS */
@import 'tailwindcss';
@import '@aisgroup/design/primevue/theme.css';
@import './assets/ais-icons.css';
```

```bash
# vite.config: optimizeDeps: { exclude: ['@aisgroup/design'] }
node node_modules/@aisgroup/design/primevue/icons/ais-icons.mjs build src --out src/assets/ais-icons.css   # again after adding an icon
```

`.dark` on `<html>` switches the theme. `<AisToaster />` and `<AisConfirmHost />` go once in App. Every item of the catalogue is its `Ais*` component from `@aisgroup/design/primevue` (`design_code kind=primevue name=<item>`); plain PrimeVue only where the kit's README says so (`design_code kind=primevue name=readme`). Charts also need `@unovis/vue @unovis/ts`.

## Everywhere

- **Adapt, never replace.** The app keeps its framework, and our design comes in through it: our tokens in its theme, our blocks composed from its components, Lucide icons, the page system and the product UI rules. Never add a second UI kit, ours included, and never remove the app's own to make room for ours.
- **Brand in the app**, the same in every kit: the app mark beside the product name alone («Nexus ERP»), the app favicons, the full logo on sign-in, names spelled exactly ([brand in the app](../../product-ui/references/brand-in-the-app.md)).
- **Icons** are Lucide in every framework; a brand logo is the brand's official file, never a library glyph.
- **Gaps:** when our system has nothing for a part of the app's framework, compose it from that framework's components with our tokens and write the gap in the report («MCP corrections»), instead of bringing in another kit.
- The audit follows the same rule: the kit in package.json is the app's own, and only a second kit is a `foreign-ui` finding.
