---
name: vue-vuetify
description: "Build Vuetify screens with AIS themes and blocks."
---

# vue-vuetify

Apply the [writing essentials: use «» for prose quotes, UI labels and section names in every language; no decorative separators or English contractions](../communications/references/writing-essentials.md) to this reply and artifact; preserve syntax in code, JSON and raw file excerpts. [Production rules](../_shared/references/production-rules.md): no glow or gradients; Rosepetal and Cubit are the only public mascots; illustrations stay held; no public machine CAD or meshes.

Rule [AIS-cba1a88e1cbf: Keep it simple: one purpose, the plainest layout, design and implementation that serve it.](../ais-brand-guidelines/references/retained-rules-01.md#ais-cba1a88e1cbf).

1. Confirm Vuetify in package.json. The app stays on Vuetify ([the app's UI framework](../_shared/references/frameworks.md)): our design comes in through Vuetify, never by replacing it with our shadcn-vue components.
2. Get the files with design_code kind=vuetify (name: preset, base, readme, tokens) and read adapter.md. Switch between aisLight and aisDark.
3. Build each screen from Vuetify components with our blocks composed from them, the page system and the product UI rules ([using-components](../product-ui/references/using-components.md), [pages](../product-ui/references/pages.md)). design_code kind=migration name=vuetify, read the other way, tells which of our components a Vuetify component stands for. Geometry, typography, density and icons need the app adapter (adapter.md); theme colours alone do not make a screen compliant. What our system lacks for Vuetify goes in the report as a gap.
4. Run ui-audit (`node <plugin root>/scripts/ui-contract.mjs audit src`) on the changed screens and check both themes in the app.

Read only the reference needed for this task.

- [adapter](references/adapter.md)
