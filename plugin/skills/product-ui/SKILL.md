---
name: product-ui
description: "04. Load before planning Rosepetal Vue tables, forms or product screens."
---

# product-ui

Apply the [writing essentials: use «» for prose quotes, UI labels and section names in every language; no decorative separators or English contractions](../communications/references/writing-essentials.md) to this reply and artifact; preserve syntax in code, JSON and raw file excerpts. [Production rules](../_shared/references/production-rules.md): no glow or gradients; mascots and illustrations stay held; no public CAD or mesh downloads.

Rule [AIS-cba1a88e1cbf: Keep it simple: one purpose, the plainest layout, design and implementation that serve it.](../ais-brand-guidelines/references/retained-rules-01.md#ais-cba1a88e1cbf).

1. Read components.json and package.json to identify the actual stack, and keep it ([the app's UI framework](../_shared/references/frameworks.md)): an app on PrimeVue uses vue-primevue, one on Vuetify vue-vuetify, and no app gets a second UI kit. For an app on our components or with no framework yet, @aisgroup/design is the source for shadcn-vue components and styles.css is the Tailwind v4 theme.
2. Search design_code, read the registry item and existing package examples before composing a screen. Never scrape a deployed screen for source. Installing with the shadcn-vue CLI: a Vite app with project references needs `paths` (`"@/*": ["./src/*"]`) in the root tsconfig.json, and a pnpm workspace needs `npm_config_ignore_workspace_root_check=true`.
3. Read using-components.md for async states, tables, dialogs and dataset colours, and pages.md before composing or reviewing a whole page (header, sections, states, dashboards); design-language owns the general chart rules.
4. Redesigning an existing app (PrimeVue, Vuetify or its own styles) is ui-unify, whose redesign procedure covers setup, brand surfaces and every view, on the framework the app already has. For review or theme comparison use ui-audit or ui-theme-diff.

Read only the reference needed for this task. Use [the generated component registry](references/component-registry.md) for package source paths.

- [components](references/components.md)
- [node-red-widgets](references/node-red-widgets.md)
- [using-components](references/using-components.md)
- [pages](references/pages.md)

Source rules, loaded only when needed:

- [Retained rules 01](references/retained-rules-01.md)
- [Retained rules 02](references/retained-rules-02.md)
- [Retained updates 01](references/retained-updates-01.md)
- [Retained resolutions](references/retained-resolutions.md)
