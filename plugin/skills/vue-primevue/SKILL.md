---
name: vue-primevue
description: "04. PrimeVue apps: AisPreset, Ais* blocks, Lucide icons; licence and setup."
---

# vue-primevue

Apply the [writing essentials: use «» for prose quotes, UI labels and section names in every language; no decorative separators or English contractions](../communications/references/writing-essentials.md) to this reply and artifact; preserve syntax in code, JSON and raw file excerpts. [Production rules](../_shared/references/production-rules.md): no glow or gradients; mascots and illustrations stay held; no public CAD or mesh downloads.

Rule [AIS-cba1a88e1cbf: Keep it simple: one purpose, the plainest layout, design and implementation that serve it.](../ais-brand-guidelines/references/retained-rules-01.md#ais-cba1a88e1cbf).

1. Confirm PrimeVue in package.json. The app stays on PrimeVue ([the app's UI framework](../_shared/references/frameworks.md)): our design comes in through the kit of `@aisgroup/design/primevue`, never by replacing PrimeVue with our shadcn-vue components.
2. Stay on PrimeVue 4 with `@primeuix/themes@^2` (`@primevue/themes@^4` wraps it), both MIT. PrimeVue 5 and `@primeuix/themes` 3 are under PrimeUI's commercial licence: never install or upgrade to them.
3. Set up the kit as adapter.md says: AisPreset with the `.dark` selector, the kit's theme CSS after Tailwind, and the Lucide classes. design_code kind=primevue name=readme gives the same setup.
4. Build each screen from PrimeVue components and the Ais* blocks, with the page system and the product UI rules ([using-components](../product-ui/references/using-components.md), [pages](../product-ui/references/pages.md)). A block the kit lacks is composed from PrimeVue components and our tokens, and written in the report as a gap. design_code kind=migration name=primevue, read the other way, tells which of our components a PrimeVue component stands for.
5. Run ui-audit (`node <plugin root>/scripts/ui-contract.mjs audit src`) on the changed screens and check both themes in the app.

Read only the reference needed for this task.

- [adapter](references/adapter.md)
