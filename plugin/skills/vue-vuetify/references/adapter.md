# Vuetify

A Vuetify app stays on Vuetify ([the app's UI framework](../../_shared/references/frameworks.md)). Our design comes in through it: the AIS themes, our blocks composed from Vuetify components, Lucide icons, the page system and the product UI rules. It is the redesign of a Vuetify app, not a bridge to another framework.

The files come from design_code kind=vuetify: `name=preset` (vuetify.mjs), `base` (base.css), `readme` (setup and the component mapping), `tokens`. Configure createVuetify with the exported theme options and switch between aisLight and aisDark. Read product-ui/references/using-components.md for behaviour.

The themes adapt colours only. The app adapter brings the rest with Vuetify's own means: `defaults` for geometry and density (36 px controls, 8 px corners from the exported radius variables, 12 px dialogs, flat cards with `elevation: 0`), the type scale of the guide, and Lucide as the icon set (an `IconSet` over `@lucide/vue`, in place of MDI). Our blocks (TopBar, PageLayout header, Empty, figure cards, StatusLabel, LoginPage) are composed from Vuetify components following their examples in the guide. Check every screen in both themes; what Vuetify cannot match goes in the report as a gap.
