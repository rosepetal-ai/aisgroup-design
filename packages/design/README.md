# @aisgroup/design

Rosepetal's design: the shadcn-vue components (`ui/`), the brand blocks with no app logic (`blocks/`) and the tokens (`styles.css`), and the PrimeVue kit (`primevue/`) for apps that stay on PrimeVue. Edit them from the playground of this repo; a tag `vX.Y.Z` publishes a version.

An app keeps the UI framework it already has: an app on PrimeVue takes `@aisgroup/design/primevue` ([its README](primevue/README.md)), never the shadcn-vue components on top of PrimeVue or in its place.

It ships as source, so the app's Vite compiles it.

Published on npmjs as `@aisgroup/design`:

```bash
npm install @aisgroup/design
```

```css
/* after Tailwind's theme and utilities */
@import '@aisgroup/design/styles.css';
```

```js
// vite.config.js
optimizeDeps: { exclude: ['@aisgroup/design'] }
```

```vue
<script setup>
import { Button } from '@aisgroup/design/ui/button'
import TopBar from '@aisgroup/design/blocks/TopBar.vue'
</script>
```

`examples/<id>/` has working examples of each component and block, ready to copy.

`BrandLogo`, `TopBar` and `LoginPage` draw the same official files as the PrimeVue kit (`blocks/ais-mark-white.svg`, `blocks/rosepetal.svg`): the app mark beside the product name alone («Nexus ERP»), the full logo on sign-in. Favicons, app icons and how the names are written: «Brand in the app» (`design_standards kind=guidelines section=product-ui page=brand-in-the-app`).

The app loads its own font and gives `--font-family` if it is not Inter. `--page-width` sets the width of the top bar's content.

Under the TopBar, the app's content area (`main`, `min-h-0 flex-1 overflow-y-auto`) holds a `PageLayout` per page. With a side menu (`#nav`) the layout takes the area's height and only its content column scrolls; that column has the class `scrollbar-visible`, for apps that hide the other scrollbars. Beside the title, `#status` holds the state of what the page shows; `#description` replaces the `description` text when the facts under the title need more than plain text (figures, a mono id).
