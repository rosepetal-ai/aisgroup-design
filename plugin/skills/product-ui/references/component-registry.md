# Rosepetal design system: component index

Every component and brand block of `@aisgroup/design` 0.0.0 (`rosepetal-ai/aisgroup-design@dev:packages/design`), the Node-RED widgets and the Profiler's parts. Each entry gives what it is for and its source as `owner/repo@branch:path`. Apps install the package (`npm i @aisgroup/design@npm:@rosepetal/design`, public on npmjs) and import `@aisgroup/design/styles.css` after Tailwind. The code of every component and block is also a shadcn-vue registry item: install it with `npx shadcn-vue@latest add https://design.aisgroup.ai/r/<id>.json` (the tokens are `r/theme.json`), read it with the MCP tool design_code, or open `brand/registry/<id>.json` in the AIS Group Design plugin. Live examples: /en/components/<id>/. When this index and the code disagree, the code is right about how a part works and the guide is right about how to use it. Brand rules: /en/brand.md.

## Components

Stock shadcn-vue in the Rosepetal look. Import: `import { Button } from '@aisgroup/design/ui/button'`.

- **Alert** (`alert`): A status message inside a section: icon and text take the tone, the surface stays the card. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/alert/`; PrimeVue: `AisAlert` from `@aisgroup/design/primevue`, on PrimeVue's Message (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/alert`)
- **Alert dialog** (`alert-dialog`): A question that interrupts: it has to be answered to go on. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/alert-dialog/`; PrimeVue: `AisAlertDialog` from `@aisgroup/design/primevue`, on PrimeVue's Dialog (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/alert-dialog`)
- **Avatar** (`avatar`): The person signed in, as a picture or initials. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/avatar/`; PrimeVue: `AisAvatar` from `@aisgroup/design/primevue`, on PrimeVue's Avatar (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/avatar`)
- **Badge** (`badge`): Counts and short neutral labels. Status is an icon and a word, not a badge. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/badge/`; PrimeVue: `AisBadge` from `@aisgroup/design/primevue`, on PrimeVue's Tag (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/badge`)
- **Breadcrumb** (`breadcrumb`): Where a page sits. Every crumb navigates to its own page. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/breadcrumb/`; PrimeVue: `AisBreadcrumb` from `@aisgroup/design/primevue`, on PrimeVue's Breadcrumb (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/breadcrumb`)
- **Button** (`button`): Primary, secondary, outline, ghost, destructive and link, in every size. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/button/`; PrimeVue: `AisButton` from `@aisgroup/design/primevue`, on PrimeVue's Button (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/button`)
- **Calendar** (`calendar`): One date from a month view, in the locale's language and first weekday. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/calendar/`; PrimeVue: `AisCalendar` from `@aisgroup/design/primevue`, on PrimeVue's DatePicker (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/calendar`)
- **Card** (`card`): Only for clickable entities, summaries and floating panels. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/card/`; PrimeVue: `AisCard` from `@aisgroup/design/primevue`, on PrimeVue's Card (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/card`)
- **Carousel** (`carousel`): A row of items that moves one at a time. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/carousel/`; PrimeVue: `AisCarousel` from `@aisgroup/design/primevue`, on PrimeVue's Carousel (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/carousel`)
- **Chart** (`chart`): Area, bar, line and donut charts on Unovis, in the data colours, with tooltips and a legend. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/chart/`; PrimeVue: `AisChartContainer` from `@aisgroup/design/primevue`, on no PrimeVue component (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/chart`)
- **Checkbox** (`checkbox`): One option on or off, or several options from a list. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/checkbox/`; PrimeVue: `AisCheckbox` from `@aisgroup/design/primevue`, on PrimeVue's Checkbox (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/checkbox`)
- **Collapsible** (`collapsible`): A section that opens and closes. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/collapsible/`; PrimeVue: `AisCollapsible` from `@aisgroup/design/primevue`, on PrimeVue's Accordion, AccordionContent, AccordionHeader and AccordionPanel (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/collapsible`)
- **Combobox** (`combobox`): Choosing from a long list, with search. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/combobox/`; PrimeVue: `AisCombobox` from `@aisgroup/design/primevue`, on PrimeVue's AutoComplete (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/combobox`)
- **Command** (`command`): A searchable list of options or actions, inline or as a palette. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/command/`; PrimeVue: `AisCommand` from `@aisgroup/design/primevue`, on PrimeVue's Listbox (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/command`)
- **Context menu** (`context-menu`): An object's actions on right-click, as well as on a visible button. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/context-menu/`; PrimeVue: `AisContextMenu` from `@aisgroup/design/primevue`, on PrimeVue's ContextMenu, Menu and TieredMenu (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/context-menu`)
- **Data table** (`data-table`): A table from columns and data: sorting, search, filters, pages, column visibility and selection. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/data-table/`; PrimeVue: `AisDataTable` from `@aisgroup/design/primevue`, on PrimeVue's Column and DataTable (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/data-table`)
- **Date picker** (`date-picker`): A date or a range in a button with the formatted date, and a calendar in a popover. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/date-picker/`; PrimeVue: `AisDatePicker` from `@aisgroup/design/primevue`, on PrimeVue's DatePicker (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/date-picker`)
- **Dialog** (`dialog`): Header band, body and full-width footer buttons: Cancel first, the action second. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/dialog/`; PrimeVue: `AisDialog` from `@aisgroup/design/primevue`, on PrimeVue's Dialog (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/dialog`)
- **Dropdown menu** (`dropdown-menu`): Row actions behind the more button, with named items. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/dropdown-menu/`; PrimeVue: `AisDropdownMenu` from `@aisgroup/design/primevue`, on PrimeVue's ContextMenu, Menu and TieredMenu (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/dropdown-menu`)
- **Empty** (`empty`): An empty container, with a clear action. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/empty/`; PrimeVue: `AisEmpty` from `@aisgroup/design/primevue`, on no PrimeVue component (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/empty`)
- **Field** (`field`): Label above the control, description and error under it. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/field/`; PrimeVue: `AisField` from `@aisgroup/design/primevue`, on no PrimeVue component (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/field`)
- **File upload** (`file-upload`): A dashed drop zone with a button, and the list of files with progress and remove. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/file-upload/`; PrimeVue: `AisFileUpload` from `@aisgroup/design/primevue`, on PrimeVue's FileUpload (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/file-upload`)
- **Input** (`input`): Text, numbers and search, with units as input group addons. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/input/`; PrimeVue: `AisInput` from `@aisgroup/design/primevue`, on PrimeVue's InputText (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/input`)
- **Input group** (`input-group`): A field with icons, text or buttons inside. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/input-group/`; PrimeVue: `AisInputGroup` from `@aisgroup/design/primevue`, on PrimeVue's InputGroup and InputGroupAddon (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/input-group`)
- **Item** (`item`): Clickable entities: datasets, models, images. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/item/`; PrimeVue: `AisItem` from `@aisgroup/design/primevue`, on no PrimeVue component (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/item`)
- **Kbd** (`kbd`): Keyboard shortcuts. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/kbd/`; PrimeVue: `AisKbd` from `@aisgroup/design/primevue`, on no PrimeVue component (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/kbd`)
- **Label** (`label`): The name of a field. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/label/`; PrimeVue: `AisLabel` from `@aisgroup/design/primevue`, on no PrimeVue component (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/label`)
- **Multi select** (`multi-select`): Several options from a list, shown as tags in the field. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/multi-select/`; PrimeVue: `AisMultiSelect` from `@aisgroup/design/primevue`, on PrimeVue's AutoComplete (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/multi-select`)
- **Navigation menu** (`navigation-menu`): A menu of links, with dropdown groups. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/navigation-menu/`; PrimeVue: `AisNavigationMenu` from `@aisgroup/design/primevue`, on PrimeVue's Menubar (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/navigation-menu`)
- **Number field** (`number-field`): A number with minus and plus buttons, formatted for the locale. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/number-field/`; PrimeVue: `AisNumberField` from `@aisgroup/design/primevue`, on PrimeVue's InputNumber (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/number-field`)
- **Pagination** (`pagination`): Numbered pages under a table. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/pagination/`; PrimeVue: `AisPagination` from `@aisgroup/design/primevue`, on PrimeVue's Paginator (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/pagination`)
- **Pin input** (`pin-input`): A short code, one character per box. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/pin-input/`; PrimeVue: `AisPinInput` from `@aisgroup/design/primevue`, on PrimeVue's InputOtp and InputText (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/pin-input`)
- **Popover** (`popover`): A panel anchored to its control. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/popover/`; PrimeVue: `AisPopover` from `@aisgroup/design/primevue`, on PrimeVue's Popover (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/popover`)
- **Progress** (`progress`): How far a task has gone. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/progress/`; PrimeVue: `AisProgress` from `@aisgroup/design/primevue`, on PrimeVue's ProgressBar (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/progress`)
- **Radio group** (`radio-group`): A choice between a few modes, as choice cards. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/radio-group/`; PrimeVue: `AisRadioGroup` from `@aisgroup/design/primevue`, on PrimeVue's RadioButton and RadioButtonGroup (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/radio-group`)
- **Range calendar** (`range-calendar`): A start and an end date across one or more months. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/range-calendar/`; PrimeVue: `AisRangeCalendar` from `@aisgroup/design/primevue`, on PrimeVue's DatePicker (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/range-calendar`)
- **Scroll area** (`scroll-area`): A region with its own scroll. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/scroll-area/`; PrimeVue: `AisScrollArea` from `@aisgroup/design/primevue`, on PrimeVue's ScrollPanel (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/scroll-area`)
- **Select** (`select`): Choosing from a short list. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/select/`; PrimeVue: `AisSelect` from `@aisgroup/design/primevue`, on PrimeVue's Select (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/select`)
- **Separator** (`separator`): Between rows and in toolbars only. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/separator/`; PrimeVue: `AisSeparator` from `@aisgroup/design/primevue`, on PrimeVue's Divider (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/separator`)
- **Sheet** (`sheet`): A side panel over the page. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/sheet/`; PrimeVue: `AisSheet` from `@aisgroup/design/primevue`, on PrimeVue's Drawer (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/sheet`)
- **Sidebar** (`sidebar`): The side navigation of a page. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/sidebar/`; PrimeVue: `AisSidebar` from `@aisgroup/design/primevue`, on PrimeVue's Drawer (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/sidebar`)
- **Skeleton** (`skeleton`): Content loading, in the shape of the content. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/skeleton/`; PrimeVue: `AisSkeleton` from `@aisgroup/design/primevue`, on PrimeVue's Skeleton (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/skeleton`)
- **Slider** (`slider`): A value in a range. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/slider/`; PrimeVue: `AisSlider` from `@aisgroup/design/primevue`, on PrimeVue's Slider (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/slider`)
- **Toast** (`sonner`): Short feedback after an action. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/sonner/`; PrimeVue: `AisToaster` from `@aisgroup/design/primevue`, on PrimeVue's Toast and ToastEventBus (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/sonner`)
- **Spinner** (`spinner`): Something working: in its button, or filling an empty area. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/spinner/`; PrimeVue: `AisSpinner` from `@aisgroup/design/primevue`, on no PrimeVue component (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/spinner`)
- **Status label** (`status-label`): A status as a toned icon and the word, in muted text. Never colour alone, never a badge. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/status-label/`; PrimeVue: `AisStatusLabel` from `@aisgroup/design/primevue`, on no PrimeVue component (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/status-label`)
- **Stepper** (`stepper`): The steps of a task in order, with the current one marked. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/stepper/`; PrimeVue: `AisStepper` from `@aisgroup/design/primevue`, on PrimeVue's Step and Stepper (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/stepper`)
- **Switch** (`switch`): A setting on or off, in a switch row. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/switch/`; PrimeVue: `AisSwitch` from `@aisgroup/design/primevue`, on PrimeVue's ToggleSwitch (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/switch`)
- **Table** (`table`): Rows of facts with sortable headers. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/table/`; PrimeVue: `AisTable` from `@aisgroup/design/primevue`, on no PrimeVue component (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/table`)
- **Tabs** (`tabs`): Views of the same thing. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/tabs/`; PrimeVue: `AisTabs` from `@aisgroup/design/primevue`, on PrimeVue's Tab, TabList, TabPanel and Tabs (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/tabs`)
- **Tags input** (`tags-input`): Free values typed as tags. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/tags-input/`; PrimeVue: `AisTagsInput` from `@aisgroup/design/primevue`, on PrimeVue's AutoComplete (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/tags-input`)
- **Textarea** (`textarea`): Longer text. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/textarea/`; PrimeVue: `AisTextarea` from `@aisgroup/design/primevue`, on PrimeVue's Textarea (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/textarea`)
- **Timeline** (`timeline`): Events in time order, each with its marker, title, details and time. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/timeline/`; PrimeVue: `AisTimeline` from `@aisgroup/design/primevue`, on PrimeVue's Timeline (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/timeline`)
- **Toggle** (`toggle`): One button that stays on or off. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/toggle/`; PrimeVue: `AisToggle` from `@aisgroup/design/primevue`, on PrimeVue's ToggleButton (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/toggle`)
- **Toggle group** (`toggle-group`): One tool or option out of a few. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/toggle-group/`; PrimeVue: `AisToggleGroup` from `@aisgroup/design/primevue`, on PrimeVue's ToggleButton (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/toggle-group`)
- **Tooltip** (`tooltip`): The name of an icon-only button. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/tooltip/`; PrimeVue: `AisTooltip` from `@aisgroup/design/primevue`, on PrimeVue's Tooltip (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/tooltip`)
- **Tree** (`tree`): Nested items as list rows that open and close, with optional checkboxes. `rosepetal-ai/aisgroup-design@dev:packages/design/ui/tree/`; PrimeVue: `AisTree` from `@aisgroup/design/primevue`, on PrimeVue's Tree (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/tree`)

## Blocks

Brand pieces built from the components, with no app logic: texts and data come from each app. Import: `import TopBar from '@aisgroup/design/blocks/TopBar.vue'`.

- **Top bar** (`top-bar`): The brand bar: colour, height and logo. Each app gives its links and actions. `rosepetal-ai/aisgroup-design@dev:packages/design/blocks/TopBar.vue`; PrimeVue: `AisTopBar` from `@aisgroup/design/primevue`, on PrimeVue's Divider (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/AisTopBar.vue`)
- **Login page** (`login-page`): The sign-in page. Each app gives its logo, its texts and its sign-in. `rosepetal-ai/aisgroup-design@dev:packages/design/blocks/LoginPage.vue`; PrimeVue: `AisLoginPage` from `@aisgroup/design/primevue`, on PrimeVue's Button, Checkbox, InputGroup, InputGroupAddon, InputText and Message (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/AisLoginPage.vue`)
- **Confirm dialog** (`confirm-dialog`): A question before an action: it runs the action, shows its progress and errors, and offers Retry. Each app gives its texts and the action. `rosepetal-ai/aisgroup-design@dev:packages/design/blocks/ConfirmDialog.vue`; PrimeVue: `AisConfirmDialog` from `@aisgroup/design/primevue`, on PrimeVue's Button, Dialog, InputText and Message (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/AisConfirmDialog.vue`)
- **Confirm host** (`confirm-host`): Confirmations asked from code: useConfirm().ask() opens the confirm dialog in the one host App mounts. `rosepetal-ai/aisgroup-design@dev:packages/design/blocks/ConfirmHost.vue`; PrimeVue: `AisConfirmHost` from `@aisgroup/design/primevue`, on no PrimeVue component (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/AisConfirmHost.vue`)
- **Figure cards** (`figure-cards`): The figures of an overview as cards: label, value and an optional detail line, up to four in a row. `rosepetal-ai/aisgroup-design@dev:packages/design/blocks/FigureCards.vue`; PrimeVue: `AisFigureCards` from `@aisgroup/design/primevue`, on no PrimeVue component (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/AisFigureCards.vue`)
- **Page layout** (`page-layout`): A page under the top bar: its width, title and actions, and an optional side menu that stays while the content scrolls. `rosepetal-ai/aisgroup-design@dev:packages/design/blocks/PageLayout.vue`; PrimeVue: `AisPageLayout` from `@aisgroup/design/primevue`, on no PrimeVue component (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/AisPageLayout.vue`)
- **Brand loader** (`brand-loader`): The Rosepetal «o» turning, for long processes running in the background. Anything else that loads uses Spinner or Skeleton. `rosepetal-ai/aisgroup-design@dev:packages/design/blocks/BrandLoader.vue`; PrimeVue: `AisBrandLoader` from `@aisgroup/design/primevue`, on no PrimeVue component (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/AisBrandLoader.vue`)
- **Log terminal** (`log-terminal`): A console for logs. Each app gives its lines. `rosepetal-ai/aisgroup-design@dev:packages/design/blocks/LogTerminal.vue`; PrimeVue: `AisLogTerminal` from `@aisgroup/design/primevue`, on PrimeVue's Button (`rosepetal-ai/aisgroup-design@dev:packages/design/primevue/components/AisLogTerminal.vue`)

## Node-RED dashboard widgets

Stock FlowFuse widgets in the Rosepetal theme.

- **Button**: ui-button: text, icon left or right, icon only, disabled.
- **Button group**: ui-button-group: one value out of a few, with text or icons.
- **Text input**: ui-text-input in every mode: text, password, email, textarea, date, time, colour.
- **Number input**: ui-number-input with its three button layouts and an icon.
- **Dropdown**: ui-dropdown: one option, with search, several options.
- **Switch**: ui-switch in its layouts, with icons, the whole row clickable.
- **Slider**: ui-slider with ticks, a number field and icons.
- **Radio group**: ui-radio-group in one column or in a row.
- **File input**: ui-file-input for one file or several.
- **Form**: ui-form with every field type, in one or two columns.
- **Text**: ui-text: a label and a live value, in each layout.
- **Markdown**: ui-markdown: headings, lists, tables, code and quotes.
- **Table**: ui-table with search, row click and checkbox selection.
- **Chart**: ui-chart: line, area, scatter, bar, stacked, pie, doughnut and histogram, on the chart tokens.
- **Gauge**: ui-gauge: half, three quarters, tile, battery and tank.
- **Progress**: ui-progress with live values.
- **Notification**: ui-notification: press a button to show one.
- **Template**: ui-template: a widget written in Vue.

## Rosepetal widgets

Source: `rosepetal-ai/rosepetal-node-red-dashboard-contrib`.

- **Session status** (`rp-session-status`): The batch state as a large status block, such as Batch running.
- **Session info** (`rp-session-info`): Last result, totals and NOKs of the running batch.
- **Confirm button** (`rp-btn-confirm`): A button that asks before an action with effects, such as ending a batch.
- **Button switch** (`rp-btn-switch`): Two states as a joined pair, such as bypass active or inactive.
- **Last error** (`rp-last-error`): The last NOK image with its boxes and its class.
- **Image queue** (`rp-image-queue`): The latest inspected images as thumbnails with OK or NOK.
- **Live view canvas** (`rp-canvas-fabric`): The live camera image with its result, boxes and view controls.
- **Bar chart** (`rp-chart-bar`): Classes and OK and NOK counts, on the chart tokens.
- **Line chart** (`rp-chart-line`): A value over time with its average, minimum and maximum, such as inference time.
- **Image grid** (`rp-image-grid`): Captured images in a grid that grows with the screen.
- **Image log** (`rp-image-log`): The inspected images with their result and time, newest first.
- **Dataset save menu** (`rp-dataset-save-menu`): Where each kind of image is saved: its suffix and its dataset.
- **Sessions header** (`rp-sessions-header`): The Sessions page header: session history and image saving.
- **Session details** (`rp-session-details`): The facts of one session: recipe, times and counts.

## Profiler

Source: `rosepetal-ai/rosepetal-node-red-profiler:src/domains/configurator/components/<file>`.

- **Format gallery** (`gallery`): Every product format as a card, with search, copy format and the first-use tour. `gallery/ConfigGalleryView.vue`
- **Format card** (`config-card`): One format in the gallery: its image, name and actions. `gallery/ConfigCard.vue`
- **Image picker** (`gallery-selector`): Choosing the reference image from the captured ones, as image items. `gallery/GallerySelector.vue`
- **Version history** (`recipe-history`): A sheet with the saved versions of a format. `gallery/RecipeHistoryDrawer.vue`
- **Tour step** (`tour`): A popover that points at one control during the first-use tour. `gallery/TourPopover.vue`
- **Format editor** (`configurator`): The whole editor: top bar, canvas and side panel for one format. `editor/ConfiguratorApp.vue`
- **Editor top bar** (`editor-topbar`): The format name, the profile and the save actions. `editor/EditorTopbar.vue`
- **Editor canvas** (`editor-canvas`): The reference image with the element boxes and the overlays. `editor/EditorCanvas.vue`
- **Editor side panel** (`editor-sidebar`): Line tabs for elements, distances and rules beside the canvas. `editor/EditorSidebar.vue`
- **Editor warnings** (`editor-dialogs`): Dialogs the editor raises, such as missing models. `editor/EditorDialogs.vue`
- **Additional rules** (`basic-rules`): Rule groups built from conditions, with delete confirmation. `editor/BasicRuleBuilder.vue`
- **Add product type** (`format-dialog`): The multi-step dialog that creates a format: onboarding, models and the form. `dialogs/FormatDialog.vue`
- **Reference image field** (`creation-image`): Drop or browse the image a new format starts from. `dialogs/CreationImageField.vue`
- **Model selection** (`model-selection`): Line tabs per model type, choosing the models a format uses. `dialogs/ModelSelectionPanel.vue`
- **Model configuration** (`models-dialog`): The models of an existing format. `dialogs/ModelsDialog.vue`
- **New element** (`label-dialog`): Creating an element: its name, type and thresholds. `dialogs/LabelDialog.vue`
- **Select element** (`label-selector`): Choosing one element from the format. `dialogs/LabelSelectorDialog.vue`
- **Evaluation rules** (`rules-dialog`): Every check of a format and its thresholds, including top-view presence. `dialogs/RulesDialog.vue`
- **Apply NOK rules** (`batch-nok`): Applying the NOK rules to several elements at once. `dialogs/BatchNokDialog.vue`
- **Delete elements** (`batch-delete`): Confirming the deletion of the selected elements, naming how many. `dialogs/BatchDeleteDialog.vue`
- **Review cleaned image** (`inpainting`): Comparing the reference image before and after cleaning. `dialogs/InpaintingDialog.vue`
- **Notification** (`notification`): Short feedback after an action in the Profiler. `dialogs/NotificationSnackbar.vue`
- **Bottle mode panel** (`bottle-mode`): Settings of one element on a bottle: measurement, unwrapped view and OCR regions. `modes/BottleModePanel.vue`
- **Unwrap alignment** (`unwrap-viewer`): Aligning the unwrapped image of a round product. `canvas/UnwrapViewer.vue`
- **Element canvas** (`label-canvas`): The image with the element boxes, their thresholds and their labels. `canvas/LabelCanvas.vue`
- **Distance rules** (`link-overlay`): Selecting two elements to create a distance rule, with its popover. `canvas/LinkOverlay.vue`
- **Rulers** (`ruler`): Rulers along the canvas edges, in the image units. `canvas/RulerOverlay.vue`
- **Grid** (`grid`): The alignment grid over the canvas. `canvas/GridOverlay.vue`
- **Guides** (`guides`): Alignment guides while moving an element. `canvas/GuidesOverlay.vue`
- **Origin** (`origin`): The origin point the distances are measured from. `canvas/OriginOverlay.vue`
- **Custom rules panel** (`custom-rules`): The format's custom rules in the side panel. `rules/CustomRulesPanel.vue`
- **Distance rule preview** (`link-rule-preview`): A distance rule drawn on a thumbnail of the image. `rules/LinkRulePreview.vue`
- **Rule preview image** (`rule-preview`): One rule drawn on a thumbnail of the image. `rules/RulePreviewImage.vue`

## Websites

The website components and the site assets: /en/web-components/, /en/assets/. Brand rules for the sites: /en/brand.md.
