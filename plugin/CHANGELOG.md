# Changelog

## 1.9.0

- Product UI checks the app's kit first and, for a Vue app with none yet, asks «shadcn-vue or PrimeVue?»; each kit has one install recipe (`skills/_shared/references/frameworks.md`), vue-primevue covers the complete `Ais*` kit, and «Brand in the app» (`product-ui`) sets the app mark, favicons, sign-in logo and name spelling for both. The UI audit no longer flags the PrimeVue kit's own files as `foreign-ui`, and flags `AIS-Vision` and a company in front of the top bar's product name.
