# The app's UI framework

Our design reaches every app through the UI framework it already has. No skill moves an app to another framework.

- **Read package.json first.** The UI kit it lists is the app's framework: PrimeVue, Vuetify, Element Plus, Naive UI, Quasar or another. `reka-ui` with a `components.json` means our components (`@aisgroup/design`, shadcn-vue).
- **Adapt, never replace.** The app keeps its framework, and our design comes in through it: our tokens in its theme, our blocks composed from its components, Lucide icons, the page system and the product UI rules. Never add a second UI kit, ours included, and never remove the app's own to make room for ours.
- **PrimeVue:** the kit of `@aisgroup/design/primevue`: AisPreset, the Ais* blocks and the Lucide classes ([vue-primevue](../../vue-primevue/SKILL.md)).
- **Vuetify:** the Vuetify adapter, with our blocks composed from Vuetify components ([vue-vuetify](../../vue-vuetify/SKILL.md)).
- **Another framework:** our tokens (`design_code kind=tailwind`, or `tokens.json` from `design_code kind=primevue name=tokens`) in its own theming, and our blocks composed from its components.
- **No framework yet** (a new app, or one on its own styles): our components, `@aisgroup/design`.
- **Icons** are Lucide in every framework; a brand logo is the brand's official file, never a library glyph.
- **Gaps:** when our system has nothing for a part of the app's framework, compose it from that framework's components with our tokens and write the gap in the report («MCP corrections»), instead of bringing in another kit.
- **Moving to another framework** is the owner's decision, asked for explicitly. It is never a step of a redesign, a fix or a review. The migration maps (`design_code kind=migration`) serve that decision; read the other way, they tell which of our components a framework's component stands for.
- The audit follows the same rule: the kit in package.json is the app's own, and only a second kit is a `foreign-ui` finding.
