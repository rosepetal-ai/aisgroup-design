---
name: product-ui
description: "Design Rosepetal Vue screens, forms and tables."
---

# product-ui

Apply the [writing essentials: use «» for prose quotes, UI labels and section names in every language; no decorative separators or English contractions](../communications/references/writing-essentials.md) to this reply and artifact; preserve syntax in code, JSON and raw file excerpts. [Production rules](../_shared/references/production-rules.md): no glow or gradients; Rosepetal and Cubit are the only public mascots; illustrations stay held; no public machine CAD or meshes.

Rule [AIS-cba1a88e1cbf: Keep it simple: one purpose, the plainest layout, design and implementation that serve it.](../ais-brand-guidelines/references/retained-rules-01.md#ais-cba1a88e1cbf).

1. [check, then ask](../_shared/references/frameworks.md) first: read package.json and components.json. shadcn-vue goes on with our components, PrimeVue with the PrimeVue kit (vue-primevue), Vuetify with vue-vuetify. A Vue app with no UI kit yet: ask the owner «shadcn-vue or PrimeVue?» before any code, then install that one as frameworks.md says. Never a second kit, never a move to the other. Any change to a screen also brings its brand surfaces in line, in the same change: the app mark and the product name alone in the top bar, the app favicons, names spelled exactly ([brand in the app](references/brand-in-the-app.md)).
2. Search design_code (kind=primevue on PrimeVue), read the item and its examples before composing a screen. Never scrape a deployed screen for source.
3. Read [brand in the app](references/brand-in-the-app.md) before the top bar, sidebar, favicons, sign-in or any brand name: the app mark, the product name alone («Nexus ERP»), app favicons, names spelled exactly. Read using-components.md for async states, tables, dialogs and dataset colours, and pages.md before composing or reviewing a whole page (header, sections, states, dashboards); design-language owns the general chart rules.
4. Redesigning an existing app (PrimeVue, Vuetify or its own styles) is ui-unify, whose redesign procedure covers setup, brand surfaces and every view, on the framework the app already has. For review or theme comparison use ui-audit or ui-theme-diff.

Read only the reference needed for this task. Use [the generated component registry](references/component-registry.md) for package source paths.

- [brand in the app](references/brand-in-the-app.md)
- [components](references/components.md)
- [node-red-widgets](references/node-red-widgets.md)
- [using-components](references/using-components.md)
- [pages](references/pages.md)

Source rules, loaded only when needed:

- [Retained rules 01](references/retained-rules-01.md)
- [Retained rules 02](references/retained-rules-02.md)
- [Retained updates 01](references/retained-updates-01.md)
- [Retained resolutions](references/retained-resolutions.md)
