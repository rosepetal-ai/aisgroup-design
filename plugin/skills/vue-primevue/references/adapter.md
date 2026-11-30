# PrimeVue + Tailwind

A PrimeVue app stays on PrimeVue. The kit of `@aisgroup/design/primevue` gives it our design: the theme, our blocks built on PrimeVue components and Lucide icons. It is the redesign of a PrimeVue app, not a bridge to another framework ([the app's UI framework](../../_shared/references/frameworks.md)).

Install `@aisgroup/design`, `primevue@^4` and `@primeuix/themes@^2` (all MIT), Tailwind 4, and `lucide-static` for the icons. PrimeVue 5 and `@primeuix/themes` 3 are under PrimeUI's commercial licence.

## Setup

- `app.use(PrimeVue, { theme: { preset: AisPreset, options: { darkModeSelector: '.dark' } } })`, with `AisPreset` from `@aisgroup/design/primevue`. Put `.dark` on `<html>` in dark mode. Use the preset as it is: no `definePreset` of the app's own and no `--p-*` colours, since corners and colours come only from our tokens.
- In the app's CSS, after `@import "tailwindcss"`: `@import "@aisgroup/design/primevue/theme.css"`. It brings the roles (`--ais-*`) in both themes, their utilities (`bg-ais-card`, `text-ais-muted-foreground`, `border-ais-border`), the brand scales (`bg-ais-blue-700`), the `dark:` variant on `.dark` and the top bar and separator classes.
- Icons: `<i class="li li-bell" />`, or `icon="li li-bell"` in any PrimeVue icon prop. `node node_modules/@aisgroup/design/primevue/icons/ais-icons.mjs build src --out src/assets/ais-icons.css` writes the classes the app uses (import that file); `migrate src` turns `pi pi-*` into `li li-*`. A brand logo is the brand's official file, not a PrimeIcons glyph.

## Blocks

`AisTopBar` (TopBar), `AisPageHeader` (the PageLayout header), `AisEmpty` (Empty), `AisFigureCard` and `AisFigureCards` (figure-cards), `AisStatusLabel` (StatusLabel), `AisLoginPage` (LoginPage) and `AisInspectionGrid` (its panel art). The rest of a screen is PrimeVue components, which AisPreset already gives our measures: 36 px controls, 8 px corners, 12 px dialogs with the grey header band and full-width footer, line Tabs, flat cards, status as a toned icon and a word.

A block the kit does not have is composed from PrimeVue components and the `ais-*` utilities, following the block's example in the guide, and named in the report as a gap. Read product-ui/references/using-components.md for interaction and target rules.
