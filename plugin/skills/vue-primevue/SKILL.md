---
name: vue-primevue
description: "Use PrimeVue, AisPreset, Ais* blocks and Lucide icons."
---

# vue-primevue

Apply the [writing essentials: use «» for prose quotes, UI labels and section names in every language; no decorative separators or English contractions](../communications/references/writing-essentials.md) to this reply and artifact; preserve syntax in code, JSON and raw file excerpts. [Production rules](../_shared/references/production-rules.md): no glow or gradients; Rosepetal and Cubit are the only public mascots; illustrations stay held; no public machine CAD or meshes.

Rule [AIS-cba1a88e1cbf: Keep it simple: one purpose, the plainest layout, design and implementation that serve it.](../ais-brand-guidelines/references/retained-rules-01.md#ais-cba1a88e1cbf).

1. [Check, then ask](../_shared/references/frameworks.md): PrimeVue in package.json, or the owner chose it for a new app. The app stays on PrimeVue: our design comes in through the kit of `@aisgroup/design/primevue`, never by replacing PrimeVue with our shadcn-vue components.
2. Stay on PrimeVue 4 with `@primeuix/themes@^2`, both MIT. PrimeVue 5 and `@primeuix/themes` 3 are under PrimeUI's commercial licence: never install or upgrade to them.
3. Kit not installed yet: install it as [frameworks.md, PrimeVue](../_shared/references/frameworks.md#primevue) says, in the same change (the packages in package.json when npm cannot run, AisPreset with `.dark` in place of the app's preset, the kit's theme.css after Tailwind, the Lucide classes, the services). Never write a screen in plain PrimeVue because the kit is missing.
4. Build every screen from the kit's `Ais*` components and blocks, written as a screen on our components with the names from `@aisgroup/design/primevue` (adapter.md). `design_code kind=primevue name=<item>` gives an item's source and examples; plain PrimeVue only where the kit's README says so.
5. Brand, in the same change: `AisTopBar` with `AisBrandLogo` and the product name alone, the app favicons, `AisLoginPage` with the full logo, names spelled exactly ([brand in the app](../product-ui/references/brand-in-the-app.md)).
6. Run ui-audit (`node <plugin root>/scripts/ui-contract.mjs audit src`) on the changed screens and check both themes in the app.

Read only the reference needed for this task.

- [adapter](references/adapter.md)
