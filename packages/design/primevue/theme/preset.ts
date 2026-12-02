import { definePreset } from '@primeuix/themes'
import Aura from '@primeuix/themes/aura'
import { blue, darkNeutral, neutral } from './palette'

/**
 * PrimeVue preset that gives PrimeVue 4 components the look of this package's components: an app that writes plain
 * PrimeVue gets what our shadcn-vue components show, measured against them (scripts/check-primevue-parity.mjs, item
 * «raw»). It needs PrimeVue 4 and @primeuix/themes 2, both MIT. Each component takes the size, weight, corners,
 * shadow and colour of its counterpart:
 *
 *   Button ← Button (h-9, sm h-8, lg h-10, rounded-md, medium weight)   InputText/Textarea/Select ← Input/Textarea/
 *   SelectTrigger (h-9, shadow-xs, our focus ring: the border in the ring colour and a 3 px halo at 15 %)
 *   DataTable ← Table (rows with a line, header h-10 in medium weight)   Paginator ← Pagination (ghost; the active
 *   page outlined)   Tabs ← Tabs `line`   Dialog ← Dialog (rounded-xl, title text-lg, footer buttons h-10)   Drawer ←
 *   Sheet (24 rem)   Tag ← Badge (a pill; contrast is the outline Badge) and, for states (success/warn/danger),
 *   StatusLabel: the icon in the tone and the word in muted text   Message ← Alert (tinted by tone)   Toast ← Sonner
 *   Menu/Select overlay ← DropdownMenu/SelectContent   Tooltip ← Tooltip (inverted)   ToggleSwitch ← Switch
 *   Checkbox/RadioButton ← Checkbox/RadioGroup (16 px)   SelectButton ← ToggleGroup `outline`
 *
 * Colours come from the `--ais-*` roles of `theme/tokens.css`, which already switch with `.dark`, so every component
 * declares the same tokens for light and dark.
 */

const v = (name: string): string => `var(--ais-${name})`
/** A role mixed with transparent, like Tailwind's `bg-x/10`. */
const tint = (name: string, percent: number | string): string =>
  `color-mix(in srgb, var(--ais-${name}) ${typeof percent === 'number' ? `${percent}%` : percent}, transparent)`
/** A soft tone over the popover surface (Sonner). */
const onCard = (name: string, percent: number): string =>
  `color-mix(in oklab, var(--ais-${name}) ${percent}%, var(--ais-card))`
/** The colours read variables that already switch with `.dark`: the same tokens in both schemes. */
function both<T>(tokens: T): { light: T; dark: T } {
  return { light: tokens, dark: tokens }
}

const solid = (bg: string, hover: string, color: string) => ({
  background: bg,
  hoverBackground: hover,
  activeBackground: hover,
  borderColor: 'transparent',
  hoverBorderColor: 'transparent',
  activeBorderColor: 'transparent',
  color,
  hoverColor: color,
  activeColor: color,
  focusRing: { color: v('ring'), shadow: 'none' },
})

/** The package's `outline` Button: neutral (border, page background, main text). */
const outline = (color: string, hover = v('muted')) => ({
  hoverBackground: hover,
  activeBackground: hover,
  borderColor: v('outline-border'),
  color,
})

/** The package's `ghost` Button. */
const ghost = (color: string, hover = v('muted')) => ({
  hoverBackground: hover,
  activeBackground: hover,
  color,
})

const softTag = (bg: string, color: string) => ({ background: bg, color })

/** The package's Alert by tone: a tinted surface and border, the text in the tone (border-success/30 bg-success/10). */
const alert = (tone: string, color = v(tone), bg = 10, border = 30) => ({
  background: `color-mix(in oklab, var(--ais-${tone}) ${bg}%, transparent)`,
  borderColor: `color-mix(in oklab, var(--ais-${tone}) ${border}%, transparent)`,
  color,
  shadow: 'none',
  closeButton: { hoverBackground: tint(tone, 15), focusRing: { color: v('ring'), shadow: 'none' } },
  outlined: { color, borderColor: v('border') },
  simple: { color },
})

/** A Sonner toast as ours shows it (vue-sonner's default): the popover surface, its border, the main text. */
const sonner = () => ({
  background: v('popover'),
  borderColor: v('border'),
  color: v('popover-foreground'),
  detailColor: v('popover-foreground'),
  shadow: '0 4px 12px 0 rgb(0 0 0 / 0.1)',
  closeButton: { hoverBackground: tint('foreground', 8), focusRing: { color: v('ring'), shadow: 'none' } },
})

/**
 * CSS the tokens cannot reach. `:root` raises the specificity above each component's stylesheet, which PrimeVue
 * injects later. No `!important`. The `--li-*` icon masks come from the CSS that `icons/ais-icons.mjs build` writes.
 * Shadows are written as Tailwind writes ours (the same five layers), so a measure of ours and of PrimeVue agrees.
 */
const T = '0 0 #0000'
const XS = '0 1px 2px 0 rgb(0 0 0 / 0.05)'
const RING = '0 0 0 3px color-mix(in oklab, var(--ais-ring) 15%, transparent)'
const RING_INVALID = '0 0 0 3px color-mix(in oklab, var(--ais-destructive) 20%, transparent)'
const POPUP = `${T}, ${T}, ${T}, 0 0 0 1px color-mix(in oklab, var(--ais-foreground) 10%, transparent), 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)`
const MD = 'calc(var(--ais-radius) * 0.75)' // rounded-md: 6 px when --ais-radius is 8 px
// Lucide's check (lucide-static 1.69.0, ISC), for the Select's chosen option
const CHECK = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 6 9 17l-5-5'/%3E%3C/svg%3E")`
const PRESET_CSS = `
  /* 14 px product scale: the controls PrimeVue sets to 1rem */
  :root .p-button,
  :root .p-inputtext,
  :root .p-textarea,
  :root .p-togglebutton,
  :root .p-select .p-select-label,
  :root .p-multiselect .p-multiselect-label,
  :root .p-autocomplete-input-chip input,
  :root .p-inputchips-input-item input,
  :root .p-datepicker-day-view,
  :root .p-datepicker-time-picker span {
    font-size: 0.875rem;
  }

  /* Button: h-9 (sm h-8, lg h-10, icon 36 × 36), medium weight, a transparent border on the solid ones */
  :root .p-button {
    height: 2.25rem;
    padding-block: 0;
    font-weight: 500;
    line-height: 1.25rem;
  }
  :root .p-button-sm { height: 2rem; }
  :root .p-button-lg { height: 2.5rem; }
  :root .p-button-icon-only { width: 2.25rem; padding: 0; }
  :root .p-button-icon-only.p-button-sm { width: 2rem; }
  :root .p-button-icon-only.p-button-lg { width: 2.5rem; }
  :root .p-button-label { font-weight: 500; }
  :root .p-button-outlined { box-shadow: ${T}, ${T}, ${T}, ${T}, ${XS}; }
  /* Our focus ring: the border in the ring colour and a 3 px halo at 15 % */
  :root .p-button:focus-visible { outline: none; border-color: var(--ais-ring); box-shadow: ${T}, ${T}, ${T}, ${RING}, ${T}; }
  :root .p-button-outlined:focus-visible { box-shadow: ${T}, ${T}, ${T}, ${RING}, ${XS}; }
  :root.dark .p-button-outlined:focus-visible { border-color: var(--ais-input); }
  /* Outline Button: page background (input/30 in dark); in dark, hover input/50; ghost hover muted/50 */
  :root .p-button-outlined:not(:disabled):not(:hover):not(:active) { background: var(--ais-input-bg); }
  :root.dark .p-button-outlined:not(:disabled):hover { background: color-mix(in oklab, var(--ais-input) 50%, transparent); }
  :root.dark .p-button-text:not(:disabled):hover { background: color-mix(in oklab, var(--ais-muted) 50%, transparent); }
  /* No round or pill buttons except on the top bar (the variable is 9999px there) */
  :root .p-button-icon-only.p-button-rounded { border-radius: var(--p-button-rounded-border-radius); }

  /* Fields: Input/Textarea/SelectTrigger: h-9, px-2.5 py-1, shadow-xs, no border change on hover, our focus ring */
  :root .p-inputtext:not(textarea) { height: 2.25rem; }
  /* text-base under md, so phones do not zoom into the field */
  @media (max-width: 767.98px) {
    :root .p-inputtext, :root .p-textarea { font-size: 1rem; line-height: 1.5rem; }
  }
  :root .p-textarea { min-height: 4rem; padding: 0.5rem 0.625rem; }
  :root .p-select, :root .p-multiselect { height: 2.25rem; padding: 0.5rem 0.5rem 0.5rem 0.625rem; }
  :root .p-multiselect:has(.p-chip) { height: auto; min-height: 2.25rem; padding: 0.25rem 0.375rem; }
  :root .p-multiselect:has(.p-chip) .p-multiselect-label-container { display: flex; align-items: center; overflow: hidden; }
  :root .p-multiselect.p-multiselect-display-chip .p-multiselect-label { flex-wrap: wrap; gap: 0.375rem; padding: 0; }
  :root .p-multiselect .p-chip-remove-icon { color: inherit; width: 1rem; height: 1rem; }
  :root .p-multiselect .p-chip { height: 1.25rem; padding: 0 0.25rem 0 0.5rem; border-radius: ${MD}; gap: 0.25rem; }
  :root .p-select-label, :root .p-multiselect-label { padding: 0; line-height: 1.25rem; }
  :root .p-select-dropdown, :root .p-multiselect-dropdown { width: auto; padding-left: 0.5rem; }
  :root .p-inputtext,
  :root .p-textarea,
  :root .p-select,
  :root .p-multiselect,
  :root .p-checkbox-box,
  :root .p-toggleswitch-slider { box-shadow: ${T}, ${T}, ${T}, ${T}, ${XS}; }
  :root .p-inputtext:enabled:focus,
  :root .p-textarea:enabled:focus,
  :root .p-select:not(.p-disabled).p-focus,
  :root .p-multiselect:not(.p-disabled).p-focus,
  :root .p-checkbox.p-checkbox:not(.p-disabled):has(.p-checkbox-input:focus-visible) .p-checkbox-box,
  :root .p-radiobutton.p-radiobutton:not(.p-disabled):has(.p-radiobutton-input:focus-visible) .p-radiobutton-box {
    outline: none;
    border-color: var(--ais-ring);
    box-shadow: ${T}, ${T}, ${T}, ${RING}, ${XS};
  }
  :root .p-invalid:focus-visible, :root .p-invalid.p-focus { box-shadow: ${T}, ${T}, ${T}, ${RING_INVALID}, ${XS}; }
  :root.dark .p-select:not(.p-disabled):hover { background: color-mix(in oklab, var(--ais-input) 50%, transparent); }

  /* Checkbox and RadioButton: the mark in the primary foreground, a 14 px check */
  :root .p-checkbox-checked .p-checkbox-box,
  :root .p-radiobutton-checked .p-radiobutton-box { color: var(--ais-primary-foreground); }

  /* Card: flat, a border, py-6 with px-6 inside, shadow-xs as ours */
  :root .p-card { border: 1px solid var(--ais-border); padding-block: 1.5rem; box-shadow: ${T}, ${T}, ${T}, ${T}, ${XS}; }
  :root .p-card-body { padding: 0 1.5rem; gap: 1.5rem; }
  :root .p-card-caption { gap: 0.25rem; }
  :root .p-card-title { line-height: 1.5rem; }
  :root .p-card-subtitle, :root .p-card-content { line-height: 1.25rem; }

  /* Tabs (our «line» variant): the triggers py-1 px-3, rounded-md, with a transparent border; the inactive ones in
     foreground/60, muted in dark */
  :root .p-tab { border: 1px solid transparent; border-radius: ${MD}; line-height: 1.25rem; }
  :root .p-tab-active { box-shadow: ${T}, ${T}, ${T}, ${T}, ${T}; }
  :root.dark .p-tab:not(.p-tab-active):not(:hover) { color: var(--ais-muted-foreground); }

  /* Dialog: our DialogContent (rounded-xl, ring instead of border, shadow-xl); title text-lg; footer buttons size
     "modal" (h-10 px-6) at full width, Cancel (a text button) as the secondary Button */
  :root .p-dialog { border: 0; box-shadow: ${T}, ${T}, ${T}, ${T}, 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1); }
  :root.dark .p-dialog { box-shadow: ${T}, ${T}, ${T}, 0 0 0 1px var(--ais-border), 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1); }
  :root .p-dialog-header { position: relative; background: var(--ais-muted); border-bottom: 1px solid var(--ais-border); }
  :root .p-dialog-header-actions { position: absolute; top: 1rem; right: 0.875rem; }
  :root .p-dialog-title { flex: 1 1 auto; line-height: 1.75rem; }
  :root .p-dialog-footer > .p-button { flex: 1 1 0; min-width: 7.5rem; height: 2.5rem; padding-inline: 1.5rem; border-radius: var(--ais-radius); gap: 0.5rem; }
  :root .p-dialog-footer > .p-button,
  :root .p-dialog-footer > .p-button .p-button-label { font-weight: 400; }
  :root .p-dialog-footer > .p-button-text:not(.p-button-danger) { background: var(--ais-secondary); color: var(--ais-secondary-foreground); }
  :root .p-dialog-footer > .p-button-text:not(.p-button-danger):not(:disabled):hover { background: var(--ais-secondary-hover); color: var(--ais-foreground); }

  /* Drawer: our Sheet (24 rem, border, shadow-lg), title text-sm medium */
  :root .p-drawer-right .p-drawer, :root .p-drawer-left .p-drawer { width: 24rem; max-width: 100%; }
  :root .p-drawer { border-color: var(--ais-border); box-shadow: ${T}, ${T}, ${T}, ${T}, 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1); }
  :root .p-drawer-header { position: relative; }
  :root .p-drawer .p-drawer-close-button { position: absolute; top: 1rem; right: 1rem; color: var(--ais-foreground); }
  :root .p-drawer-title { flex: 1 1 auto; font-size: 0.875rem; line-height: 1.25rem; }

  /* Select, MultiSelect and Menu panels: our popups (ring-1 foreground/10, shadow-md, p-1, rounded-md) */
  :root .p-select-overlay, :root .p-multiselect-overlay, :root .p-menu-overlay, :root .p-tieredmenu-overlay, :root .p-contextmenu {
    border: 0;
    border-radius: ${MD};
    box-shadow: ${POPUP};
  }
  :root .p-select-option { padding-right: 2rem; line-height: 1.25rem; }
  :root .p-select-overlay .p-select-list { padding: 0; }
  /* the chosen option shows our check at the right, as SelectItem's indicator (PrimeVue draws it only with checkmark) */
  :root .p-select-option { position: relative; }
  :root .p-select-option-selected:not(:has(.p-select-option-check-icon))::after {
    content: '';
    position: absolute;
    right: 0.5rem;
    width: 1rem;
    height: 1rem;
    background-color: currentColor;
    -webkit-mask: ${CHECK} center / contain no-repeat;
    mask: ${CHECK} center / contain no-repeat;
  }
  :root .p-menu-overlay { min-width: 8rem; padding: 0.25rem; }
  :root .p-menu-overlay .p-menu-list { padding: 0; }
  :root .p-menu-item-content { display: flex; align-items: center; height: 2rem; padding: 0.375rem 0.5rem; line-height: 1.25rem; }
  :root .p-menu-item-link { gap: 0.5rem; }
  :root .p-menu-separator { margin: 0.25rem -0.25rem; border-color: var(--ais-border); }
  :root .p-menu-item-link { padding: 0; }
  :root .p-menu-item-icon { color: inherit; }

  /* Tooltip and Popover: rounded-md; Popover without an arrow, like PopoverContent */
  :root .p-tooltip-text { border-radius: ${MD}; }
  :root .p-popover::before, :root .p-popover::after { display: none; }

  /* Paginator: ghost pages, the active one outlined with shadow-xs, medium weight */
  :root .p-paginator-page, :root .p-paginator-first, :root .p-paginator-prev, :root .p-paginator-next, :root .p-paginator-last {
    border: 1px solid transparent;
    border-radius: ${MD};
    font-weight: 500;
    line-height: 1.25rem;
  }
  :root .p-paginator-page.p-paginator-page-selected {
    border-color: var(--ais-outline-border);
    background: var(--ais-input-bg);
    box-shadow: ${T}, ${T}, ${T}, ${T}, ${XS};
  }
  :root .p-paginator { justify-content: flex-end; }
  :root.dark .p-paginator-page:not(.p-paginator-page-selected):hover { background: color-mix(in oklab, var(--ais-muted) 50%, transparent); }

  /* Tag ← Badge: a pill with a transparent border; severity contrast is the outline Badge */
  :root .p-tag { height: 1.5rem; border: 1px solid transparent; border-radius: 9999px; }
  :root .p-tag-contrast { border-color: var(--ais-border); }

  /* A state Tag is a StatusLabel: the icon in the tone and the word in muted text, no chip. The transparent
     background and muted colour come from the tokens (colorScheme), so a Tag over a photo that redefines
     --p-tag-*-background|color by class keeps its opaque chip; the shape change only applies without an own icon */
  :root .p-tag-success:not(:has(.p-tag-icon)),
  :root .p-tag-warn:not(:has(.p-tag-icon)),
  :root .p-tag-danger:not(:has(.p-tag-icon)) {
    height: auto;
    padding: 0;
    border: 0;
    border-radius: 0;
    gap: 0.375rem;
    font-weight: 400;
    line-height: 1.25rem;
  }
  :root .p-tag-success:not(:has(.p-tag-icon))::before,
  :root .p-tag-warn:not(:has(.p-tag-icon))::before,
  :root .p-tag-danger:not(:has(.p-tag-icon))::before {
    content: '';
    width: 1rem;
    height: 1rem;
    flex-shrink: 0;
    -webkit-mask: var(--li) center / contain no-repeat;
    mask: var(--li) center / contain no-repeat;
  }
  /* StatusLabel icons (Lucide): CircleCheck, TriangleAlert, CircleX */
  :root .p-tag-success:not(:has(.p-tag-icon))::before { --li: var(--li-circle-check); background-color: var(--ais-success); }
  :root .p-tag-warn:not(:has(.p-tag-icon))::before { --li: var(--li-triangle-alert); background-color: var(--ais-warning); }
  :root .p-tag-danger:not(:has(.p-tag-icon))::before { --li: var(--li-circle-x); background-color: var(--ais-destructive); }
  :root .p-tag-success .p-tag-icon { color: var(--ais-success); }
  :root .p-tag-warn .p-tag-icon { color: var(--ais-warning); }
  :root .p-tag-danger .p-tag-icon { color: var(--ais-destructive); }

  /* Message ← Alert: px-4 py-3 with a 1 px border (not PrimeVue's outline), tinted by severity; a <strong> or <b>
     at the start is the AlertTitle, on its own line in medium weight */
  :root .p-message { border-width: 1px; border-style: solid; outline: 0; padding: 0.75rem 1rem; }
  :root .p-message-info { border-color: var(--p-message-info-border-color); }
  :root .p-message-success { border-color: var(--p-message-success-border-color); }
  :root .p-message-warn { border-color: var(--p-message-warn-border-color); }
  :root .p-message-error { border-color: var(--p-message-error-border-color); }
  :root .p-message-secondary { border-color: var(--p-message-secondary-border-color); }
  :root .p-message-contrast { border-color: var(--p-message-contrast-border-color); }
  :root .p-message-text { line-height: 1.25rem; }
  :root .p-message-warn .p-message-icon { color: var(--ais-warning); }
  :root .p-message-content { padding: 0; align-items: flex-start; }
  :root .p-message-icon { margin-top: 0.125rem; }
  :root .p-message-text strong, :root .p-message-text b { display: block; font-weight: 500; margin-bottom: 0.125rem; }

  /* Progress: thin 6 px bar without a label */
  :root .p-progressbar .p-progressbar-label { display: none; }

  /* DataTable ← Table: rows with a line, header cells h-10 px-2 in medium weight; the last row without a line */
  :root .p-datatable-thead > tr > th { height: 2.5rem; padding-block: 0; border-width: 0; font-weight: 500; }
  :root .p-datatable-tbody > tr:hover { background: color-mix(in oklab, var(--ais-muted) 50%, transparent); }
  :root .p-datatable-column-title { font-weight: 500; }
  :root .p-datatable-sort-icon { width: 1rem; height: 1rem; }
  :root .p-datatable-thead > tr { border-bottom: 1px solid var(--ais-border); }
  :root .p-datatable-tbody > tr > td { border-width: 0; }
  :root .p-datatable-tbody > tr { border-bottom: 1px solid var(--ais-border); }
  :root .p-datatable-tbody > tr:last-child { border-bottom-width: 0; }

  /* Breadcrumb: plain links, no field radius */
  :root .p-breadcrumb-item-link { border-radius: 0; }
  :root .p-breadcrumb-item:last-child .p-breadcrumb-item-link,
  :root .p-breadcrumb-item-link:hover,
  :root .p-breadcrumb-item-link:hover .p-breadcrumb-item-label { color: var(--ais-foreground); }

  /* Avatar: the fallback on the muted surface, no ring */
  :root .p-avatar { background: var(--ais-muted); }

  /* Toast ← Sonner (vue-sonner's look): the card surface, a border, the system font in 13 px */
  :root .p-toast-message {
    border: 1px solid var(--ais-border);
    background: var(--ais-popover);
    color: var(--ais-popover-foreground);
    box-shadow: 0 4px 12px 0 rgb(0 0 0 / 0.1);
    padding: 1rem;
    font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif;
    font-size: 0.8125rem;
    line-height: 1.5;
  }
  :root .p-toast-message-content { padding: 0; }
  :root .p-toast-summary, :root .p-toast-detail { font-size: 0.8125rem; line-height: 1.5; }
  :root .p-toast-message-icon { color: inherit; }
`

// Colour tokens shared by both schemes (they read `--ais-*`)
const SCHEME = {
  primary: {
    color: v('primary'),
    contrastColor: v('primary-foreground'),
    hoverColor: v('primary-hover'),
    activeColor: v('primary-hover'),
  },
  highlight: {
    background: v('accent'),
    focusBackground: v('secondary-hover'),
    color: v('foreground'),
    focusColor: v('foreground'),
  },
  mask: { background: tint('overlay', 60), color: v('foreground') },
  formField: {
    background: v('input-bg'),
    disabledBackground: v('muted'),
    filledBackground: v('muted'),
    filledHoverBackground: v('muted'),
    filledFocusBackground: v('muted'),
    borderColor: v('input'),
    hoverBorderColor: v('input'),
    focusBorderColor: v('ring'),
    invalidBorderColor: v('destructive'),
    color: v('foreground'),
    disabledColor: v('muted-foreground'),
    placeholderColor: v('muted-foreground'),
    invalidPlaceholderColor: v('destructive'),
    floatLabelColor: v('muted-foreground'),
    floatLabelFocusColor: v('ring'),
    floatLabelActiveColor: v('muted-foreground'),
    floatLabelInvalidColor: v('destructive'),
    iconColor: v('muted-foreground'),
    shadow: 'none',
  },
  text: {
    color: v('foreground'),
    hoverColor: v('foreground'),
    mutedColor: v('muted-foreground'),
    hoverMutedColor: v('foreground'),
  },
  content: {
    background: v('card'),
    hoverBackground: v('muted'),
    borderColor: v('border'),
    color: v('foreground'),
    hoverColor: v('foreground'),
  },
  overlay: {
    select: { background: v('card'), borderColor: v('border'), color: v('foreground') },
    popover: { background: v('card'), borderColor: v('border'), color: v('foreground') },
    modal: { background: v('card'), borderColor: v('modal-border'), color: v('foreground') },
  },
  list: {
    option: {
      focusBackground: v('accent'),
      selectedBackground: v('accent'),
      selectedFocusBackground: v('secondary-hover'),
      color: v('foreground'),
      focusColor: v('foreground'),
      selectedColor: v('foreground'),
      selectedFocusColor: v('foreground'),
      icon: { color: v('muted-foreground'), focusColor: v('foreground') },
    },
    optionGroup: { background: 'transparent', color: v('muted-foreground') },
  },
  navigation: {
    item: {
      focusBackground: v('accent'),
      activeBackground: v('accent'),
      color: v('foreground'),
      focusColor: v('foreground'),
      activeColor: v('foreground'),
      icon: { color: v('muted-foreground'), focusColor: v('foreground'), activeColor: v('foreground') },
    },
    submenuLabel: { background: 'transparent', color: v('muted-foreground') },
    submenuIcon: { color: v('muted-foreground'), focusColor: v('foreground'), activeColor: v('foreground') },
  },
}

/** Tokens per component: sizes at the root and colours in both schemes. */
const COMPONENTS: Record<string, Record<string, unknown>> = {
  button: {
    root: {
      borderRadius: MD,
      roundedBorderRadius: MD,
      gap: '0.375rem',
      paddingX: '0.625rem',
      paddingY: '0',
      iconOnlyWidth: '2.25rem',
      sm: { fontSize: '0.875rem', paddingX: '0.625rem', paddingY: '0', iconOnlyWidth: '2rem' },
      lg: { fontSize: '0.875rem', paddingX: '0.625rem', paddingY: '0', iconOnlyWidth: '2.5rem' },
      label: { fontWeight: '500' },
      raisedShadow: 'none',
    },
    colorScheme: both({
      root: {
        primary: solid(v('primary'), v('primary-hover'), v('primary-foreground')),
        secondary: solid(v('secondary'), v('secondary-hover'), v('secondary-foreground')),
        info: solid(v('info'), tint('info', 90), v('primary-foreground')),
        success: solid(v('success-solid'), 'color-mix(in srgb, var(--ais-success-solid) 90%, var(--ais-overlay))', v('success-foreground')),
        warn: solid(v('warning-solid'), v('warning-solid-hover'), v('warning-solid-foreground')),
        help: solid(v('secondary'), v('secondary-hover'), v('secondary-foreground')),
        danger: solid(v('destructive'), tint('destructive', 90), v('destructive-foreground')),
        contrast: solid(v('foreground'), tint('foreground', 85), v('background')),
      },
      outlined: {
        primary: outline(v('foreground')),
        secondary: outline(v('foreground')),
        success: outline(v('success'), tint('success', 10)),
        info: outline(v('info'), tint('info', 10)),
        warn: outline(v('warning'), tint('warning', 10)),
        help: outline(v('foreground')),
        danger: outline(v('destructive'), tint('destructive', 10)),
        contrast: outline(v('foreground')),
        plain: outline(v('foreground')),
      },
      text: {
        primary: ghost(v('foreground')),
        secondary: ghost(v('muted-foreground')),
        success: ghost(v('success'), tint('success', 10)),
        info: ghost(v('info'), tint('info', 10)),
        warn: ghost(v('warning'), tint('warning', 10)),
        help: ghost(v('foreground')),
        danger: ghost(v('destructive'), tint('destructive', 10)),
        contrast: ghost(v('foreground')),
        plain: ghost(v('foreground')),
      },
      link: { color: v('primary'), hoverColor: v('primary'), activeColor: v('primary') },
    }),
  },
  datatable: {
    header: { padding: '0 0 1rem 0', borderWidth: '0' },
    headerCell: { padding: '0.625rem 0.5rem', gap: '0.375rem' },
    columnTitle: { fontWeight: '500' },
    bodyCell: { padding: '0.5rem' },
    footerCell: { padding: '0.5rem' },
    columnFooter: { fontWeight: '500' },
    footer: { padding: '0.5rem', borderWidth: '1px 0 0 0' },
    sortIcon: { size: '0.75rem' },
    paginatorTop: { borderWidth: '0' },
    paginatorBottom: { borderWidth: '0' },
    colorScheme: both({
      root: { borderColor: v('border') },
      header: { background: 'transparent', borderColor: v('border'), color: v('foreground') },
      headerCell: {
        background: 'transparent',
        hoverBackground: tint('muted', 50),
        selectedBackground: v('muted'),
        borderColor: v('border'),
        color: v('foreground'),
        hoverColor: v('foreground'),
        selectedColor: v('foreground'),
      },
      row: {
        background: 'transparent',
        hoverBackground: 'color-mix(in srgb, var(--ais-muted) 50%, transparent)',
        selectedBackground: v('muted'),
        color: v('foreground'),
        hoverColor: v('foreground'),
        selectedColor: v('foreground'),
        stripedBackground: tint('muted', 50),
      },
      bodyCell: { borderColor: v('border'), selectedBorderColor: v('border') },
      footerCell: { background: tint('muted', 50), borderColor: v('border'), color: v('foreground') },
      footer: { background: 'transparent', borderColor: v('border'), color: v('foreground') },
      sortIcon: { color: v('muted-foreground'), hoverColor: v('foreground') },
    }),
  },
  treetable: {
    headerCell: { padding: '0.625rem 0.5rem', gap: '0.375rem' },
    columnTitle: { fontWeight: '500' },
    bodyCell: { padding: '0.5rem' },
    colorScheme: both({
      root: { borderColor: v('border') },
      header: { background: 'transparent', borderColor: v('border'), color: v('foreground') },
      headerCell: { background: 'transparent', borderColor: v('border'), color: v('foreground') },
      row: {
        background: 'transparent',
        hoverBackground: 'color-mix(in srgb, var(--ais-muted) 50%, transparent)',
        selectedBackground: v('muted'),
        color: v('foreground'),
      },
      bodyCell: { borderColor: v('border') },
    }),
  },
  paginator: {
    root: { padding: '0.75rem 0 0 0', gap: '0.25rem', background: 'transparent' },
    navButton: {
      width: '2.25rem',
      height: '2.25rem',
      borderRadius: MD,
      background: 'transparent',
      hoverBackground: v('muted'),
      selectedBackground: v('input-bg'),
      color: v('foreground'),
      hoverColor: v('foreground'),
      selectedColor: v('foreground'),
    },
    currentPageReport: { color: v('muted-foreground') },
  },
  tabs: {
    tablist: { borderWidth: '0', background: 'transparent' },
    tab: {
      background: 'transparent',
      hoverBackground: 'transparent',
      activeBackground: 'transparent',
      borderWidth: '0',
      padding: '0.25rem 0.75rem',
      fontWeight: '500',
      margin: '0',
      gap: '0.375rem',
      color: tint('foreground', 60),
      hoverColor: v('foreground'),
      activeColor: v('foreground'),
      borderColor: 'transparent',
      hoverBorderColor: 'transparent',
      activeBorderColor: 'transparent',
    },
    tabpanel: { background: 'transparent', padding: '1rem 0 0 0' },
    navButton: { background: v('background') },
    activeBar: { height: '2px', bottom: '0', background: v('foreground') },
  },
  dialog: {
    header: { padding: '1rem 3.5rem 1rem 1rem', gap: '0.5rem' },
    title: { fontSize: '1rem', fontWeight: '500' },
    content: { padding: '1.25rem 1.25rem 1rem 1.25rem' },
    footer: { padding: '0 1.25rem 1.25rem 1.25rem', gap: '0.75rem' },
  },
  drawer: {
    header: { padding: '1rem' },
    title: { fontSize: '1rem', fontWeight: '500' },
    content: { padding: '0 1rem 1rem 1rem' },
    footer: { padding: '1rem' },
  },
  card: {
    root: { borderRadius: '12px', shadow: 'none' },
    body: { padding: '1.5rem', gap: '1rem' },
    title: { fontSize: '1rem', fontWeight: '500' },
    colorScheme: both({ root: { background: v('card'), color: v('foreground') }, subtitle: { color: v('muted-foreground') } }),
  },
  panel: {
    root: { borderRadius: '12px' },
    header: { padding: '1rem 1.5rem', borderRadius: '12px 12px 0 0' },
    title: { fontWeight: '500' },
    content: { padding: '0 1.5rem 1.5rem 1.5rem' },
    colorScheme: both({
      root: { background: v('card'), borderColor: v('border'), color: v('foreground') },
      header: { background: 'transparent', color: v('foreground'), borderColor: 'transparent' },
    }),
  },
  tag: {
    root: {
      fontSize: '0.875rem',
      fontWeight: '500',
      padding: '0.125rem 0.5rem',
      gap: '0.25rem',
      borderRadius: '9999px',
      roundedBorderRadius: '9999px',
    },
    icon: { size: '0.875rem' },
    colorScheme: both({
      primary: softTag(v('primary'), v('primary-foreground')),
      secondary: softTag(v('secondary'), v('secondary-foreground')),
      info: softTag(tint('info', 'var(--ais-tint-weak)'), v('info')),
      success: softTag('transparent', v('muted-foreground')),
      warn: softTag('transparent', v('muted-foreground')),
      danger: softTag('transparent', v('muted-foreground')),
      contrast: softTag('transparent', v('foreground')),
    }),
  },
  badge: {
    root: { borderRadius: '6px', fontWeight: '500', fontSize: '0.75rem', minWidth: '1.25rem', height: '1.25rem', padding: '0 0.375rem' },
    colorScheme: both({
      primary: { background: v('primary'), color: v('primary-foreground') },
      secondary: { background: v('secondary'), color: v('secondary-foreground') },
      success: { background: v('success-solid'), color: v('success-foreground') },
      info: { background: v('info'), color: v('primary-foreground') },
      warn: { background: v('warning-solid'), color: v('warning-solid-foreground') },
      danger: { background: v('destructive'), color: v('destructive-foreground') },
      contrast: { background: v('foreground'), color: v('background') },
    }),
  },
  chip: {
    root: { borderRadius: '6px', paddingX: '0.5rem', paddingY: '0.125rem', gap: '0.25rem' },
    colorScheme: both({
      root: { background: v('secondary'), color: v('secondary-foreground') },
      icon: { color: v('secondary-foreground') },
      removeIcon: { color: v('secondary-foreground') },
    }),
  },
  message: {
    root: { borderRadius: '8px' },
    content: { padding: '0.75rem 1rem', gap: '0.625rem', sm: { padding: '0.5rem 0.75rem' }, lg: { padding: '1rem 1.25rem' } },
    text: { fontSize: '0.875rem', fontWeight: '400', sm: { fontSize: '0.875rem' }, lg: { fontSize: '0.875rem' } },
    icon: { size: '1rem', sm: { size: '1rem' }, lg: { size: '1rem' } },
    colorScheme: both({
      info: alert('info', v('info'), 8),
      success: alert('success'),
      warn: alert('warning', v('foreground'), 10, 40),
      error: alert('destructive'),
      secondary: {
        background: v('card'),
        borderColor: v('border'),
        color: v('foreground'),
        shadow: 'none',
        closeButton: { hoverBackground: v('muted'), focusRing: { color: v('ring'), shadow: 'none' } },
        outlined: { color: v('foreground'), borderColor: v('border') },
        simple: { color: v('muted-foreground') },
      },
      contrast: {
        background: v('foreground'),
        borderColor: v('foreground'),
        color: v('background'),
        shadow: 'none',
        closeButton: { hoverBackground: tint('background', 15), focusRing: { color: v('ring'), shadow: 'none' } },
        outlined: { color: v('foreground'), borderColor: v('foreground') },
        simple: { color: v('foreground') },
      },
    }),
  },
  toast: {
    root: { width: '22.25rem', borderRadius: '8px', borderWidth: '1px' },
    icon: { size: '1rem' },
    content: { padding: '1rem', gap: '0.5rem' },
    text: { gap: '0' },
    summary: { fontWeight: '500', fontSize: '0.875rem' },
    detail: { fontWeight: '400', fontSize: '0.875rem' },
    colorScheme: both({
      root: { blur: '0' },
      info: sonner(),
      success: sonner(),
      warn: sonner(),
      error: sonner(),
      secondary: {
        background: v('card'),
        borderColor: v('border'),
        color: v('foreground'),
        detailColor: v('foreground'),
        shadow: v('shadow-lg'),
        closeButton: { hoverBackground: tint('foreground', 8), focusRing: { color: v('ring'), shadow: 'none' } },
      },
      contrast: {
        background: v('foreground'),
        borderColor: v('foreground'),
        color: v('background'),
        detailColor: v('background'),
        shadow: v('shadow-lg'),
        closeButton: { hoverBackground: tint('background', 15), focusRing: { color: v('ring'), shadow: 'none' } },
      },
    }),
  },
  tooltip: {
    root: { maxWidth: '20rem', padding: '0.375rem 0.75rem', borderRadius: MD, shadow: 'none' },
    colorScheme: both({ root: { background: v('foreground'), color: v('background') } }),
  },
  skeleton: {
    root: { borderRadius: '6px' },
    colorScheme: both({ root: { background: v('muted'), animationBackground: tint('background', 40) } }),
  },
  progressbar: {
    root: { height: '0.375rem', borderRadius: '9999px', background: tint('primary', 15) },
    value: { background: v('primary') },
  },
  avatar: {
    root: { width: '2rem', height: '2rem', fontSize: '0.875rem', borderRadius: '9999px', background: v('muted'), color: v('muted-foreground') },
    group: { borderColor: v('background'), offset: '-0.5rem' },
    lg: { width: '2.5rem', height: '2.5rem', fontSize: '0.875rem' },
  },
  checkbox: {
    root: {
      width: '1rem',
      height: '1rem',
      borderRadius: '4px',
      sm: { width: '0.875rem', height: '0.875rem' },
      lg: { width: '1.25rem', height: '1.25rem' },
    },
    icon: { size: '0.875rem', sm: { size: '0.75rem' }, lg: { size: '1rem' } },
  },
  radiobutton: {
    root: { width: '1rem', height: '1rem', sm: { width: '0.875rem', height: '0.875rem' }, lg: { width: '1.25rem', height: '1.25rem' } },
    icon: { size: '0.5rem', sm: { size: '0.375rem' }, lg: { size: '0.625rem' } },
  },
  toggleswitch: {
    root: { width: '2rem', height: '1.15rem', borderRadius: '9999px', gap: '0.0625rem', borderWidth: '1px' },
    handle: { size: '0.9375rem' },
    colorScheme: both({
      root: {
        background: v('input'),
        disabledBackground: v('muted'),
        hoverBackground: v('input'),
        checkedBackground: v('primary'),
        checkedHoverBackground: v('primary-hover'),
      },
      handle: {
        background: v('switch-thumb'),
        hoverBackground: v('switch-thumb'),
        checkedBackground: v('switch-thumb-checked'),
        checkedHoverBackground: v('switch-thumb-checked'),
        color: v('muted-foreground'),
        hoverColor: v('foreground'),
        checkedColor: v('primary'),
        checkedHoverColor: v('primary'),
      },
    }),
  },
  togglebutton: {
    root: { padding: '0', borderRadius: '8px', gap: '0.375rem', fontWeight: '500' },
    content: { padding: '0.4375rem 0.625rem', borderRadius: '8px', checkedShadow: 'none', sm: { padding: '0.3125rem 0.625rem' }, lg: { padding: '0.5625rem 0.625rem' } },
    colorScheme: both({
      root: {
        background: 'transparent',
        checkedBackground: v('primary'),
        hoverBackground: v('muted'),
        borderColor: v('input'),
        color: v('foreground'),
        hoverColor: v('foreground'),
        checkedColor: v('primary-foreground'),
        checkedBorderColor: v('primary'),
      },
      content: { checkedBackground: v('primary') },
      icon: { color: v('foreground'), hoverColor: v('foreground'), checkedColor: v('primary-foreground') },
    }),
  },
  selectbutton: {
    root: { borderRadius: '8px' },
  },
  datepicker: {
    date: { borderRadius: '6px', width: '2rem', height: '2rem' },
    colorScheme: both({ date: { hoverBackground: v('accent'), selectedBackground: v('primary'), selectedColor: v('primary-foreground') } }),
  },
}

export const AisPreset = definePreset(Aura, {
  css: PRESET_CSS,
  semantic: {
    // The brand blue and the slate neutrals of the guide (Colour), generated from the package's styles.css
    primary: blue,
    // Our focus ring is a border and a halo (box-shadow), set per component in the CSS above; no outline
    focusRing: {
      width: '0',
      style: 'none',
      color: 'transparent',
      offset: '0',
      shadow: 'none',
    },
    // ours: disabled:opacity-50
    disabledOpacity: '0.5',
    // rounded-md (6 px) on controls, as ours; dialogs 12 px
    formField: {
      paddingX: '0.625rem',
      paddingY: '0.25rem',
      borderRadius: MD,
      // our ring is the border and a halo, drawn in the preset's CSS: no outline
      focusRing: { width: '0', style: 'none', color: 'transparent', offset: '0', shadow: 'none' },
      sm: { fontSize: '0.875rem', paddingX: '0.625rem', paddingY: '0.25rem' },
      lg: { fontSize: '0.875rem', paddingX: '0.625rem', paddingY: '0.25rem' },
    },
    content: { borderRadius: MD },
    list: {
      padding: '0.25rem',
      gap: '0',
      header: { padding: '0.375rem 0.5rem' },
      option: { padding: '0.375rem 0.5rem', borderRadius: '0.25rem' },
      optionGroup: { padding: '0.375rem 0.5rem', fontWeight: '500' },
    },
    overlay: {
      select: { borderRadius: MD, shadow: POPUP },
      popover: { borderRadius: '8px', padding: '1rem', shadow: v('shadow-md') },
      modal: { borderRadius: '12px', padding: '1.25rem', shadow: v('shadow-xl') },
      navigation: { shadow: POPUP },
    },
    navigation: {
      list: { padding: '0.25rem', gap: '0' },
      item: { padding: '0.375rem 0.5rem', borderRadius: '4px', gap: '0.5rem' },
      submenuLabel: { padding: '0.375rem 0.5rem', fontWeight: '500' },
      submenuIcon: { size: '0.875rem' },
    },
    colorScheme: {
      light: { surface: neutral, ...SCHEME },
      dark: { surface: darkNeutral, ...SCHEME },
    },
  },
  components: COMPONENTS,
})

export default AisPreset
