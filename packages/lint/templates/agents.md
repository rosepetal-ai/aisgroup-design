## UI

Screens use `@aisgroup/design` and the AIS Group product UI rules, on the app's own UI framework: an app on PrimeVue or Vuetify stays on it (`@aisgroup/design/primevue`, the Vuetify adapter) and never takes a second UI kit. With the AIS Group Design plugin, build or change a view with its `product-ui` skill and redesign a whole app with `ui-unify`. Before you finish a UI change, run `__RUN__ lint:ui`; for a changed screen, also `__RUN__ check:ui`. A finding names its fix; if one is a false positive, say so instead of working around the rule.
