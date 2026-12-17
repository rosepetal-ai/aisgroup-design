# Brand in the app

The same in both kits: our components and the PrimeVue kit carry the same files (`TopBar` and `AisTopBar`, `BrandLogo` and `AisBrandLogo`, `LoginPage` and `AisLoginPage`). Sources: [brands](../../ais-brand-guidelines/references/brands.md#writing-the-names) and [logos](../../ais-brand-guidelines/references/logos.md#app-marks).

## Top bar and sidebar

- **The app mark, never the full logo.** AIS software: `<BrandLogo brand="ais" alt="" />` (`AisBrandLogo` on PrimeVue), the white Λ, 24 px tall, in the link home. The Rosepetal app: the block's default, the Rosepetal wordmark.
- **Beside it, the product name as live text**, 14 to 16 px semibold (`text-base font-semibold`): the product and what it is, «Nexus ERP». No company in front, never «AIS Nexus ERP» or «AIS Group Nexus»: the mark already signs it. Example: `design_code name=top-bar`, `03-group-app`.
- Once per screen; no row of company logos.

## Tab and install icons

- **App files only:** the white mark on the blue `#17356E` tile, from `logos/app/ais/` (or `logos/app/rosepetal/`): `design_assets kind=favicon query="ais app"` and `kind=app-icon`. Never `logos/favicons/`: those bare marks are the websites'.
- The plugin carries the same files in `<plugin root>/brand/logos/app/ais/` (and `…/rosepetal/`). Copy `favicon.svg`, `favicon.ico`, `favicon-16.png`, `favicon-32.png`, `favicon-48.png` (drawn for each size; never a shrunk 512 px icon), `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `maskable-512.png` and `site.webmanifest` into `public/`, unchanged; without a shell, write `favicon.svg` and `site.webmanifest` (they are text) and name the PNGs left to copy. In the manifest, `name` and `short_name` are the product name.
- Replace the app's old icon links (a framework's default such as `vite.svg` included) in the same change:

```html
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<title>Nexus ERP</title>
```

## Sign-in and loading

The full logo, never the mark alone: the `login-page` block (`AisLoginPage`) with the official logo file (`design_assets kind=logo`); AIS Group software passes the white AIS Group logo (`login-page`, `03-group-app`). A long background process turns the «o» with the `brand-loader` block; anything else loads with Spinner or Skeleton.

## Names

Exactly as [Writing the names](../../ais-brand-guidelines/references/brands.md#writing-the-names), in every language, never translated.

| Write | Never |
| --- | --- |
| AIS Group | Ais Group, AiS Group, AIS GROUP, AIS group, A.I.S. |
| AIS Vision Systems; AIS Vision after the first mention on its own site | AISVision, AIS-Vision, Ais Vision, AIS VISION, AIS vision |
| AIS Vision Automation | AIS Automation, Ais Vision Automation |
| AIS Scanology | Ais Scanology, AIS SCANOLOGY |
| Rosepetal | RosePetal, Rose Petal, ROSEPETAL, Rosepetal AI |

**AIS** is never alone. `ui-contract.mjs audit` flags these spellings and a top-bar name with a company in front (`brand-name`), and redrawn logo files (`logo-file`).
