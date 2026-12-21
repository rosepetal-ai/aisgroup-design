# Changelog

## 1.10.4

- Studio now shares one media library across projects when the folder path includes quotes, spaces or a home shortcut. For relative paths, Studio warns and uses the shared cache. Existing files stay in place.

## 1.10.3

- Presentation checks and print box updates now use pypdfium2. Studio picks up a newly installed Python environment without restarting.

## 1.10.2

- The connection guide explains how to find AIS skills through the design server in compatible clients. The server supplies instructions and supporting references on demand. Studio still renders locally. Existing connections can pick up the hosted skills after deployment without a plugin update.

## 1.10.1

- When the publishing brand is missing or ambiguous, the skills ask once in the user’s language and keep the answer across formats, translations and revisions of the same piece.
- Shorter skill descriptions reduce the context needed to select a workflow.

## 1.10.0

- Walkthrough videos (`brand-video`, `templates/video-walkthrough.json`): a recording shown whole in a frame on ink, or on the lightest neutral with `"theme": "light"`, with a band under it holding each chapter's title, subtitle and the logo for the whole film. One source a shot, the band never repeats what the recording shows, chapters hold their reading time, and the agent asks for recordings, chapters, title and theme instead of guessing. Title cards take an optional `subtitle`.
- Films over 60 s open with the brand intro, added by the engine whenever the brand publishes one.
- One list of text rules for product apps, web apps and every studio piece: middle dots, a bar or slash in their place, typed arrows, ticks, bullets and emoji. Web apps (Astro sites, static HTML, Svelte) now get these from the hooks on their pages, site content and i18n files; inline code, «…» quotes and the page title are not findings.

## 1.9.0

- Product UI checks the app's kit first and, for a Vue app with none yet, asks «shadcn-vue or PrimeVue?»; each kit has one install recipe (`skills/_shared/references/frameworks.md`), vue-primevue covers the complete `Ais*` kit, and «Brand in the app» (`product-ui`) sets the app mark, favicons, sign-in logo and name spelling for both. The UI audit no longer flags the PrimeVue kit's own files as `foreign-ui`, and flags `AIS-Vision` and a company in front of the top bar's product name.
