# PrimeVue + Tailwind

A PrimeVue app stays on PrimeVue. The kit of `@aisgroup/design/primevue` gives it our design: the theme, every component and block of ours built on PrimeVue, and Lucide icons. It is the redesign of a PrimeVue app, not a bridge to another framework ([the app's UI framework](../../_shared/references/frameworks.md)).

Install `@aisgroup/design`, `primevue@^4` and `@primeuix/themes@^2` (all MIT), Tailwind 4, and `lucide-static` for the icons. PrimeVue 5 and `@primeuix/themes` 3 are under PrimeUI's commercial licence.

## Setup

- `app.use(PrimeVue, { theme: { preset: AisPreset, options: { darkModeSelector: '.dark' } } })`, with `AisPreset` from `@aisgroup/design/primevue`. Put `.dark` on `<html>` in dark mode. Use the preset as it is: no `definePreset` of the app's own and no `--p-*` colours, since corners and colours come only from our tokens.
- In the app's CSS, after `@import "tailwindcss"`: `@import "@aisgroup/design/primevue/theme.css"`. It brings the roles (`--ais-*`) in both themes, their utilities (`bg-ais-card`, `text-ais-muted-foreground`, `border-ais-border`), the brand scales (`bg-ais-blue-700`), the `dark:` variant on `.dark` and the top bar and separator classes.
- Icons: `<i class="li li-bell" />`, or `icon="li li-bell"` in any PrimeVue icon prop. `node node_modules/@aisgroup/design/primevue/icons/ais-icons.mjs build src --out src/assets/ais-icons.css` writes the classes the app uses (import that file); `migrate src` turns `pi pi-*` into `li li-*`. A brand logo is the brand's official file, not a PrimeIcons glyph.

## Components and blocks

Every component and block of ours is in the kit as `Ais<Name>`, with the same props, slots, events and variants: `AisButton`, `AisDialog` with its parts, `AisSelect`, `AisDataTable`, `AisPagination`, `AisTopBar`, `AisPageLayout`, `AisLoginPage`, `AisConfirmHost` with `useConfirm().ask()`, `AisToaster` with `toast()`, and so on (the API map is in the kit's README, `node_modules/@aisgroup/design/primevue/README.md`; `design_code` gives each component's counterpart in `meta.primevue`). A screen is written as one on our components, with the names from `@aisgroup/design/primevue`; the guide's examples turn into the kit's with `node node_modules/@aisgroup/design/primevue/to-primevue.mjs Example.vue`. PrimeVue's own components keep working beside them, with our measures from AisPreset: 36 px controls, 8 px corners, 12 px dialogs with the grey header band and full-width footer, line Tabs, flat cards, status as a toned icon and a word.

A piece the kit does not have is composed from its components and the `ais-*` utilities, following the example in the guide, and named in the report as a gap. Read product-ui/references/using-components.md for interaction and target rules.
