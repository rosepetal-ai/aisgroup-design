# The PrimeVue kit

Our design for an app that stays on PrimeVue 4: a PrimeVue preset, the Tailwind theme, Lucide icons and every component and block of this package built on PrimeVue. An app on PrimeVue keeps PrimeVue; this kit is how it takes the AIS Group guide, never a step towards replacing it with the shadcn-vue components of this package.

```bash
npm install @aisgroup/design primevue@^4 @primeuix/themes@^2 lucide-static
```

PrimeVue 4 and `@primeuix/themes` 2 are MIT (`@primevue/themes` 4 wraps the latter). PrimeVue 5 and `@primeuix/themes` 3 are under PrimeUI's commercial licence: never install or upgrade to them.

## Setup

```js
// main.ts
import PrimeVue from 'primevue/config'
import { AisPreset } from '@aisgroup/design/primevue'

app.use(PrimeVue, { theme: { preset: AisPreset, options: { darkModeSelector: '.dark' } } })
```

```css
/* the app's CSS */
@import 'tailwindcss';
@import '@aisgroup/design/primevue/theme.css';
@import './assets/ais-icons.css';
```

```js
// vite.config.js: the package ships as source
optimizeDeps: { exclude: ['@aisgroup/design'] }
```

Put `.dark` on `<html>` in dark mode: PrimeVue, the roles and Tailwind's `dark:` variant all follow it. Use AisPreset as it is: corners and colours come only from our tokens, so the app writes no preset of its own (`definePreset`) and no `--p-*` colours.

## What it holds

| File | What it is |
| --- | --- |
| `theme/preset.ts` | `AisPreset`: Aura with the guide's official PrimeVue adapter, each component measured on its counterpart in this package |
| `theme.css` | The app's import: the roles, the `dark:` variant on `.dark`, the top bar buttons (`.ais-topbar`) and the separator between items on a line (`.ais-separator`) |
| `theme/tokens.css` | Generated: the roles `--ais-*` in light and dark, their utilities (`bg-ais-card`, `text-ais-muted-foreground`, `border-ais-border`) and the brand scales (`bg-ais-blue-700`) |
| `theme/palette.ts` | Generated: the blue and neutral scales the preset gives PrimeVue (`primary`, `surface`) |
| `icons/ais-icons.mjs` | Writes the icon CSS the app uses and migrates PrimeIcons to Lucide |
| `icons/primeicons-to-lucide.json` | Generated: the official PrimeIcons to Lucide map (`design_code kind=migration name=icons`) |
| `components/` | Every component and block of this package as `Ais<Name>`, built on PrimeVue |
| `to-primevue.mjs` | Writes the components and blocks that need no behaviour of their own from ours (`--components`), and turns an example of ours into the kit's (`node to-primevue.mjs Example.vue`) |

The generated files come from `packages/design/styles.css`, the icon migration map and this package's components: `node packages/vue-themes/generate.mjs` and `node packages/design/primevue/to-primevue.mjs --components` write them, and `--check` (run by `npm test`) fails when they drift. Never edit them by hand: a file the kit writes itself has no «Generated» header.

## Components and blocks

Each component and block of this package is in the kit under its name with `Ais` in front, from `@aisgroup/design/primevue`, with the same props, slots, events and variants. An app built with the kit is written as one built with ours, and looks the same: `npm test` runs `scripts/check-primevue-parity.mjs`, which renders every example of the guide with both and fails on any difference in size, colour, type, radius, border, shadow, focus ring or icon, in light and dark, at 1440 and 390 px, open states included.

```vue
<script setup lang="ts">
import { AisButton, AisDialog, AisDialogContent, AisDialogTrigger, useConfirm, toast } from '@aisgroup/design/primevue'
</script>
```

Each component is PrimeVue's: `AisCheckbox` is PrimeVue's `Checkbox`, `AisSelect…` PrimeVue's `Select`, `AisDialog…` PrimeVue's `Dialog`. Our look comes from its `pt` (our classes and `data-slot`s on its parts, `unstyled` where AisPreset's own styles would get in the way), AisPreset and `theme.css`; our API sits on top, mapped onto PrimeVue's props, models and events. Where PrimeVue's component takes a model (a Select's options, a Menu's model, a Breadcrumb's items), our parts inside it (SelectItem, DropdownMenuItem…) register through `collect.ts` and render nothing; PrimeVue draws each with our classes and the part's own slot. Only what PrimeVue has no counterpart for is our markup (Empty, Field, Item, Kbd, Label, Spinner, StatusLabel, Table, Sidebar), with the kit's colour utilities and Lucide icons (`components/<id>/`, generated from ours where it is markup alone).

Where PrimeVue's DOM or behaviour cannot be ours (its keyboard model in menus and lists, its ARIA where ours has `data-state`, its overlays closing when a desktop window is resized), the kit keeps PrimeVue's way: `scripts/primevue-parity/known.mjs` lists each such difference with its reason, and the parity check fails on everything else.

### reka-ui left

None: no file of the kit imports reka-ui or a copy of its parts, and `scripts/check-primevue-kit.mjs` (run by `npm test`) fails when one does without a row here.

| File | Why |
| --- | --- |

### API map

Ours on the left, the kit on the right. Every prop, slot and event of ours keeps its name and type.

| Ours | The kit | Built on |
| --- | --- | --- |
| `ui/<id>` component `X` | `AisX` | |
| `ui/button` | `AisButton` | PrimeVue `Button` (`as`, and `asChild` through PrimeVue's own) |
| `ui/empty`, `field`, `item`, `kbd`, `label`, `spinner`, `status-label`, `table` | the same markup | our markup, generated (no PrimeVue counterpart; Spinner is a Lucide icon, ours' Table is markup where PrimeVue's DataTable is data) |
| `ui/sidebar` | the same markup | generated, on the kit's `AisSheet` (a phone's sidebar), `AisTooltip`, `AisButton`, `AisInput`, `AisSeparator` and `AisSkeleton` |
| `ui/chart` | `AisChart…`, and Unovis' `VisTooltip` and `VisCrosshair` as `AisChartTooltip` and `AisChartCrosshair` | Unovis, as ours (generated): ours takes Unovis' components in its slots and PrimeVue's `Chart` is a Chart.js configuration, so the two cannot share an API |
| `ui/carousel` | `AisCarousel…` (`opts.loop`, `slidesToScroll` and `startIndex`; `init-api` and the slot's `carouselApi` with Embla's `scrollPrev`, `scrollNext`, `scrollTo`, `canScrollPrev`, `canScrollNext`, `selectedScrollSnap`, `scrollSnapList`, `on` and `off`) | PrimeVue `Carousel`: our items are its value (`collect.ts`), Previous and Next its navigators; the slides shown come from the items' width; Embla's other options and its `plugins` have no PrimeVue counterpart |
| `ui/data-table` (TanStack) | `AisDataTable` (TanStack's columns, state and slots as ours), `AisDataTableColumnHeader`, `AisDataTableFacetedFilter`, `AisDataTableViewOptions` | PrimeVue `DataTable`, a `Column` per visible column drawing ours' header and cells; TanStack keeps the state and hands it the page's rows; one header row (a column group's own headers are not drawn); the filter on `AisPopover` and `AisCommand`, the view options on `AisDropdownMenu` |
| `ui/calendar` | `AisCalendar` (ours' parts are its DatePicker's sections, not components of their own) | PrimeVue `DatePicker` (`inline`): ours' dates as its Date and back, ours' locale as its own |
| `ui/range-calendar` | `AisRangeCalendar` (as AisCalendar, no parts of its own) | PrimeVue `DatePicker` (`inline`, `selectionMode="range"`, `numberOfMonths`); ours' range picks, highlight and Escape |
| `ui/date-picker` | `AisDatePicker`, `AisDateRangePicker` | PrimeVue `DatePicker` with its own overlay (AisCalendar or AisRangeCalendar, not inline): ours' button its dropdown button, the overlay ours' popover content |
| `ui/combobox`, `multi-select` | `AisCombobox…`, `AisMultiSelect` | PrimeVue `AutoComplete` (its root our input group), `AutoComplete multiple` (ours is typed in the field: PrimeVue's MultiSelect keeps its search in its panel) |
| `ui/command` | `AisCommand…` | PrimeVue `Listbox` with `filter`; `AisCommandDialog` on `AisDialog` |
| `ui/navigation-menu` | `AisNavigationMenu…` | PrimeVue `Menubar`: a trigger's content is its submenu (no shared viewport) |
| `ui/tabs` | `AisTabs…` (`AisTabsList` `variant` default, a segmented track, line or nav) | PrimeVue `Tabs`, `TabList`, `Tab` and `TabPanel` |
| `ui/input`, `textarea`, `badge`, `alert`, `card`, `separator`, `skeleton`, `input-group` | `AisInput`, `AisTextarea`, `AisBadge`, `AisAlert…`, `AisCard…`, `AisSeparator`, `AisSkeleton`, `AisInputGroup…` | PrimeVue `InputText`, `Textarea`, `Tag`, `Message`, `Card`, `Divider`, `Skeleton`, `InputGroup` and `InputGroupAddon`; the parts inside Alert, Card and InputGroup are our markup |
| `ui/checkbox`, `radio-group`, `toggle-group`, `collapsible` | `AisCheckbox`, `AisRadioGroup…`, `AisToggleGroup…`, `AisCollapsible…` | PrimeVue `Checkbox`, `RadioButton` in a `RadioButtonGroup`, a `ToggleButton` per item (the group keeps our roving focus), `Accordion` with one panel |
| `ui/number-field`, `pin-input`, `tags-input`, `scroll-area`, `file-upload` | `AisNumberField…`, `AisPinInput…`, `AisTagsInput…`, `AisScrollArea`, `AisFileUpload` | PrimeVue `InputNumber`, `InputOtp` (one per group), `AutoComplete` (`multiple`, no suggestions), `ScrollPanel`, `FileUpload` |
| `ui/breadcrumb`, `timeline` | `AisBreadcrumb…`, `AisTimeline…` | PrimeVue `Breadcrumb`, `Timeline`: our items are their model (`collect.ts`) |
| `ui/dialog`, `alert-dialog` | `AisDialog…`, `AisAlertDialog…` | PrimeVue `Dialog` |
| `ui/sheet` | `AisSheet…` (`side`) | PrimeVue `Drawer` (`position`) |
| `ui/pagination` | `AisPagination…` (v-model:page from 1, `total`, `itemsPerPage`, `siblingCount`, `showEdges`) | PrimeVue `Paginator` |
| `ui/switch`, `slider`, `progress`, `avatar`, `toggle` | `AisSwitch`, `AisSlider`, `AisProgress`, `AisAvatar…`, `AisToggle` | PrimeVue `ToggleSwitch`, `Slider`, `ProgressBar`, `Avatar`, `ToggleButton` |
| `ui/select`, `popover`, `tooltip` | `AisSelect…`, `AisPopover…`, `AisTooltip…` | PrimeVue `Select`, `Popover` (placed by PrimeVue: at the trigger's start edge), the `v-tooltip` directive on the trigger (TooltipContent's content as its value) |
| `ui/dropdown-menu`, `context-menu` | `AisDropdownMenu…`, `AisContextMenu…` | PrimeVue `Menu` as a popup (`TieredMenu` with a submenu), `ContextMenu` |
| `ui/tree` | `AisTree…` (the slot's `flattenItems` and `AisTreeItem` rows, as ours) | PrimeVue `Tree`: our items are its nodes, each row drawn by its part (`collect.ts`); checkbox selection with `multiple`, `propagate-select` and `bubble-select` |
| `ui/stepper` | `AisStepper…` | PrimeVue `Stepper`, a `Step` per item (its header our trigger); ours' arrow keys and reachable steps |
| `ui/sonner`: `Toaster`, and `toast()` from `vue-sonner` | `AisToaster`, `toast()` from the kit | PrimeVue `Toast`; a PrimeVue `useToast().add()` shows the same |
| `blocks/X.vue` | `AisX` | generated from the block on the kit's components (`AisBrandLoader`, `AisBrandLogo`, `AisConfirmDialog`, `AisConfirmHost`, `AisInspectionGrid`, `AisLogTerminal`, `AisLoginPage`, `AisPageLayout`) |
| `blocks/confirm.ts`: `useConfirm().ask()` | `useConfirm().ask()` from the kit | `AisConfirmHost` |
| `blocks/TopBar.vue` | `AisTopBar` (also `#brand` and `#nav`, the kit's first names for `#logo` and the default slot) | our markup with the kit's `AisSeparator` (PrimeVue `Divider`) |
| `blocks/FigureCards.vue` | `AisFigureCards`, and `AisFigureCard` for one figure with `#label`, `#value` and content | the kit's `AisCard` (PrimeVue `Card`) and `AisSkeleton` |
| the `PageLayout` header | `AisPageHeader` (`compact` for a header that sticks) | our markup |
| `StatusLabel` | `AisStatusLabel` | our markup |

`node packages/design/primevue/to-primevue.mjs Example.vue` prints an example of ours written with the kit: the same file, its imports and tags renamed.

### Plain PrimeVue

A screen that keeps PrimeVue's own components gets our look from AisPreset. What each takes, measured on the comparison page (`scripts/primevue-parity/raw/`):

| Ours | PrimeVue with AisPreset |
| --- | --- |
| `Button` (`variant` default, secondary, outline, ghost, destructive, link; `size` sm, lg, icon) | `Button` (no severity, `severity="secondary"`, `outlined`, `text`, `severity="danger"`, `link`; `size` small, large, `icon` only) |
| `Button` with `Spinner` and `disabled` | `Button loading` |
| `Input`, `Textarea`, `SelectTrigger` | `InputText`, `Textarea`, `Select` |
| `MultiSelect` | `MultiSelect display="chip"` |
| `Checkbox`, `RadioGroupItem`, `Switch` | `Checkbox binary`, `RadioButton`, `ToggleSwitch` |
| `DatePicker` | `DatePicker show-icon` |
| `Tabs` (line) | `Tabs`, `TabList`, `Tab` |
| `Card`, `CardTitle` | `Card` with `#title` |
| `Badge` (default, secondary, outline) | `Tag` (no severity, `severity="secondary"`, `severity="contrast"`) |
| `StatusLabel` (success, warning) | `Tag severity="success"` and `"warn"` |
| `Alert` (info, success, warning, destructive) with `AlertTitle` | `Message` (`severity` info, success, warn, error) with the title in `<b>` |
| `Table` with `Pagination` | `DataTable paginator`, `Paginator` |
| `Skeleton`, `Breadcrumb`, `Avatar`, `Progress` | `Skeleton`, `Breadcrumb`, `Avatar shape="circle"`, `ProgressBar` |
| `Dialog` with its footer | `Dialog modal` with Cancel as a `text` Button and the action |
| `Sheet` | `Drawer position="right"` |
| `DropdownMenu` | `Menu popup` |
| `Tooltip` | `v-tooltip` |
| `toast()` | `useToast().add()` |

`packages/vue-themes/migration/primevue.json` maps the rest, prop by prop, both ways. A `Tag` with severity `success`, `warn` or `danger` is drawn as a StatusLabel; Message and Toast `secondary` and `contrast` are the default Alert and the one toast look. Notices and confirmations can also be PrimeVue's `ToastService` and `ConfirmationService`. What stays apart from ours, measured (`RAW_KNOWN` in the parity check, with the reasons): a radio's dot and a tooltip's arrow are PrimeVue's elements, the select list marks the chosen option with a check drawn in CSS, a MultiSelect lays its chips in its own label, a disabled Button has no hover, and a table's columns size to PrimeVue's layout. The kit's components have none of these: they are PrimeVue's with our parts in their slots.

## Brand

`AisBrandLogo`, `AisTopBar` and `AisLoginPage` draw the same official files as ours (`blocks/ais-mark-white.svg`, `blocks/rosepetal.svg`): the app mark beside the product name alone («Nexus ERP»), the full logo on sign-in. Favicons, app icons and how the names are written: «Brand in the app» (`design_standards kind=guidelines section=product-ui page=brand-in-the-app`).

## Icons

`<i class="li li-bell" />`, or `icon="li li-bell"` in any PrimeVue icon prop; `li-spin` turns it. The size follows `--p-icon-size`. PrimeVue's own icons (the select chevron, sort arrows, the dialog close) become Lucide as well.

```bash
node node_modules/@aisgroup/design/primevue/icons/ais-icons.mjs build src --out src/assets/ais-icons.css   # after adding an icon
node node_modules/@aisgroup/design/primevue/icons/ais-icons.mjs migrate src                                # pi pi-<x> → li li-<lucide>
node node_modules/@aisgroup/design/primevue/icons/ais-icons.mjs glyphs src                                 # middle-dot separators and typed arrows in templates
```

`build` writes the classes the app and the kit use, from the app's `lucide-static`. A brand logo (Google, GitHub) is not a Lucide icon: use the brand's official file, not a PrimeIcons glyph.
