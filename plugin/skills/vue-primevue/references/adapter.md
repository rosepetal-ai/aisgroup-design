# PrimeVue + Tailwind

A PrimeVue app stays on PrimeVue. The kit of `@aisgroup/design/primevue` gives it our design: AisPreset, the theme CSS, Lucide icons and every component and block of ours built on real PrimeVue 4. It is the redesign of a PrimeVue app, not a bridge to another framework ([the app's UI framework](../../_shared/references/frameworks.md)). Setup: [frameworks.md, PrimeVue](../../_shared/references/frameworks.md#primevue).

## Rules

- Use AisPreset as it is: no `definePreset` of the app's own and no `--p-*` colours; corners and colours come only from our tokens.
- Every catalogue item is its `Ais*` component, with our props, slots, events and variants: `AisButton`, `AisSelect…`, `AisDataTable`, `AisDialog…`, `AisPageLayout`, `AisTopBar`, `AisLoginPage`, `toast()` with `<AisToaster />`, `useConfirm().ask()` with `<AisConfirmHost />`. The API map, ours to the kit to plain PrimeVue, is the kit's README (`design_code kind=primevue name=readme`).
- A guide example turns into the kit's with `node node_modules/@aisgroup/design/primevue/to-primevue.mjs Example.vue`; `design_code kind=primevue name=<item>` already gives them converted.
- Plain PrimeVue components keep working beside the kit, with our measures from AisPreset; use them only where the README's «Plain PrimeVue» table says so, or where existing code already does.
- Icons: `<i class="li li-bell" />`, or `icon="li li-bell"` in any PrimeVue icon prop. `ais-icons.mjs build` writes the classes the app uses; `migrate src` turns `pi pi-*` into `li li-*`. A brand logo is the brand's official file, not a PrimeIcons glyph.
- A piece the kit does not have is composed from its components and the `ais-*` utilities, following the guide's example, and named in the report as a gap. `design_code kind=migration name=primevue`, read the other way, tells which of our components a PrimeVue component stands for.
- Read product-ui/references/using-components.md for interaction and target rules.
