import { definePreset } from '@primeuix/themes'
import Aura from '@primeuix/themes/aura'
import { blue, darkNeutral, neutral } from './palette'

/**
 * PrimeVue preset that gives PrimeVue 4 components the look of this package's components and the AIS Group guide.
 * It needs PrimeVue 4 and @primeuix/themes 2, both MIT. The base is the guide's official PrimeVue adapter (colours,
 * 8 px control radius, 12 px dialogs) with the «Layout and shape» rules: no pills on buttons or tags, flat cards
 * with a border, a 2 px focus ring with a 2 px gap, no shadows in dark mode. Each component takes the size, weight
 * and colour of its counterpart in the package:
 *
 *   Button ← Button (h-9, rounded-md, neutral outline, ghost)   InputText/Select… ← Input/SelectTrigger (h-9, input border, focus ring)
 *   DataTable ← Table (rows with a line, header in medium weight)   Paginator ← Pagination (ghost; the active page outlined)
 *   Tabs ← Tabs `line`   Dialog ← Dialog (grey header band, full-width footer, 12 px)   Tag ← Badge (6 px, no pill) and,
 *   for states (success/warn/danger), StatusLabel: the icon in the tone and the word in muted text
 *   Message ← Alert (card surface, icon and text in the tone)   Toast ← Sonner   Menu/Select overlay ← DropdownMenu/SelectContent   Tooltip ← Tooltip (inverted)
 *   ToggleSwitch ← Switch   Checkbox/RadioButton ← Checkbox/RadioGroup (16 px)   SelectButton ← ToggleGroup `outline`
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
  borderColor: bg,
  hoverBorderColor: hover,
  activeBorderColor: hover,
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

/**
 * The guide's Alert: «every alert sits on the card surface with the default border; only the icon and the text take
 * the tone». Never a tinted state background.
 */
const alert = (tone: string, color = v(tone)) => ({
  background: v('card'),
  borderColor: v('border'),
  color,
  shadow: 'none',
  closeButton: { hoverBackground: tint(tone, 15), focusRing: { color: v('ring'), shadow: 'none' } },
  outlined: { color, borderColor: v('border') },
  simple: { color },
})

/** A Sonner toast: tinted popover surface, tinted border, text in the tone. */
const sonner = (tone: string, color = v(tone)) => ({
  background: onCard(tone, 10),
  borderColor: onCard(tone, 30),
  color,
  detailColor: v('foreground'),
  shadow: v('shadow-lg'),
  closeButton: { hoverBackground: tint('foreground', 8), focusRing: { color: v('ring'), shadow: 'none' } },
})

/**
 * CSS the tokens cannot reach. `:root` raises the specificity above each component's stylesheet, which PrimeVue
 * injects later. No `!important`. The `--li-*` icon masks come from the CSS that `icons/ais-icons.mjs build` writes.
 */
const PRESET_CSS = `
  /* 14 px product scale: the controls PrimeVue sets to 1rem */
  :root .p-button:not(.p-button-sm):not(.p-button-lg),
  :root .p-inputtext:not(.p-inputtext-sm):not(.p-inputtext-lg),
  :root .p-textarea:not(.p-textarea-sm):not(.p-textarea-lg),
  :root .p-togglebutton:not(.p-togglebutton-sm):not(.p-togglebutton-lg),
  :root .p-select:not(.p-select-sm):not(.p-select-lg) .p-select-label,
  :root .p-autocomplete-input-chip input,
  :root .p-inputchips-input-item input,
  :root .p-datepicker-day-view,
  :root .p-datepicker-time-picker span {
    font-size: 0.875rem;
  }

  /* Outline Button: page background (input/30 in dark), no shadow: the borders do the work */
  :root .p-button-outlined:not(:disabled):not(:hover):not(:active) {
    background: var(--ais-input-bg);
  }
  /* No round or pill buttons except on the top bar (the variable is 9999px there) */
  :root .p-button-icon-only.p-button-rounded {
    border-radius: var(--p-button-rounded-border-radius);
  }
  :root .p-button:not(.p-button-text):not(.p-button-link):not(.p-button-outlined):active {
    transform: translateY(1px);
  }

  /* Card: flat, 1 px border and no shadow */
  :root .p-card {
    border: 1px solid var(--ais-border);
  }

  /* Dialog: title on a grey band with a bottom line; footer buttons at full width
     (Cancel first, then the action), 40 px high; in dark mode, a border ring */
  :root .p-dialog {
    /* The clip is needed: without it a Select in the dialog is slow to close its overlay and gives focus back
       to its label after the user has moved on to another field. Overlays attach to the body by default, so
       nothing is cut; one with appendTo="self" inside a dialog would be. */
    overflow: hidden;
    border: 1px solid var(--ais-modal-border);
  }
  :root .p-dialog-header {
    background: var(--ais-muted);
    border-bottom: 1px solid var(--ais-border);
    border-top-left-radius: inherit;
    border-top-right-radius: inherit;
  }
  :root .p-dialog-content {
    padding-top: 1.25rem;
  }
  :root .p-dialog-footer > .p-button {
    flex: 1 1 0;
    min-height: 2.5rem;
  }
  :root .p-dialog-footer {
    padding-top: 0.25rem;
  }
  /* In the footer, Cancel (a text button) is the package's secondary Button */
  :root .p-dialog-footer > .p-button-text:not(.p-button-danger) {
    background: var(--ais-secondary);
    color: var(--ais-secondary-foreground);
  }
  :root .p-dialog-footer > .p-button-text:not(.p-button-danger):not(:disabled):hover {
    background: var(--ais-secondary-hover);
    color: var(--ais-foreground);
  }

  /* Paginator: the active page as an outline Button */
  :root .p-paginator-page.p-paginator-page-selected {
    border: 1px solid var(--ais-outline-border);
    background: var(--ais-input-bg);
  }
  :root .p-paginator {
    justify-content: flex-end;
  }

  /* Popover without an arrow, like PopoverContent */
  :root .p-popover::before,
  :root .p-popover::after {
    display: none;
  }

  /* A state Tag is a StatusLabel: the icon in the tone and the word in muted text, no pill. The transparent
     background and muted colour come from the tokens (colorScheme), so a Tag over a photo that redefines
     --p-tag-*-background|color by class keeps its opaque chip; the shape change only applies without an own icon */
  :root .p-tag-success:not(:has(.p-tag-icon)),
  :root .p-tag-warn:not(:has(.p-tag-icon)),
  :root .p-tag-danger:not(:has(.p-tag-icon)) {
    padding-inline: 0;
    gap: 0.375rem;
    font-weight: 400;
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

  /* Warning Alert: main text, amber icon */
  :root .p-message-warn .p-message-icon {
    color: var(--ais-warning);
  }

  /* Progress: thin 6 px bar without a label */
  :root .p-progressbar-label {
    display: none;
  }

  /* Avatar: a border ring like the package's */
  :root .p-avatar {
    box-shadow: inset 0 0 0 1px var(--ais-border);
  }

  /* DataTable: the last row without a line, like TableBody */
  :root .p-datatable-tbody > tr:last-child > td {
    border-bottom-width: 0;
  }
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
    hoverBorderColor: v('ring'),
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
      borderRadius: '8px',
      roundedBorderRadius: '8px',
      gap: '0.375rem',
      paddingX: '0.625rem',
      paddingY: '0.4375rem',
      iconOnlyWidth: '2.25rem',
      sm: { fontSize: '0.875rem', paddingX: '0.625rem', paddingY: '0.3125rem', iconOnlyWidth: '2rem' },
      lg: { fontSize: '0.875rem', paddingX: '0.625rem', paddingY: '0.5625rem', iconOnlyWidth: '2.5rem' },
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
      borderRadius: '8px',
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
      padding: '0.5rem 0.75rem',
      fontWeight: '500',
      margin: '0',
      gap: '0.375rem',
      color: tint('foreground', 60),
      hoverColor: v('foreground'),
      activeColor: v('foreground'),
    },
    tabpanel: { background: 'transparent', padding: '1rem 0 0 0' },
    navButton: { background: v('background') },
    activeBar: { height: '2px', bottom: '0', background: v('foreground') },
  },
  dialog: {
    header: { padding: '1rem 1rem 1rem 1.25rem', gap: '0.5rem' },
    title: { fontSize: '1rem', fontWeight: '500' },
    content: { padding: '0 1.25rem 1rem 1.25rem' },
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
      borderRadius: '6px',
      roundedBorderRadius: '6px',
    },
    icon: { size: '0.875rem' },
    colorScheme: both({
      primary: softTag(tint('info', 'var(--ais-tint-weak)'), v('info')),
      secondary: softTag(v('secondary'), v('secondary-foreground')),
      info: softTag(tint('info', 'var(--ais-tint-weak)'), v('info')),
      success: softTag('transparent', v('muted-foreground')),
      warn: softTag('transparent', v('muted-foreground')),
      danger: softTag('transparent', v('muted-foreground')),
      contrast: softTag(v('primary'), v('primary-foreground')),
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
      info: alert('info'),
      success: alert('success'),
      warn: alert('warning', v('foreground')),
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
    text: { gap: '0.125rem' },
    summary: { fontWeight: '500', fontSize: '0.875rem' },
    detail: { fontWeight: '400', fontSize: '0.875rem' },
    colorScheme: both({
      root: { blur: '0' },
      info: sonner('info'),
      success: sonner('success'),
      warn: sonner('warning', v('foreground')),
      error: sonner('destructive'),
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
    root: { maxWidth: '20rem', padding: '0.375rem 0.75rem', borderRadius: '8px', shadow: 'none' },
    colorScheme: both({ root: { background: v('foreground'), color: v('background') } }),
  },
  skeleton: {
    root: { borderRadius: '6px' },
    colorScheme: both({ root: { background: v('secondary'), animationBackground: tint('background', 40) } }),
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
    icon: { size: '0.625rem', sm: { size: '0.5rem' }, lg: { size: '0.75rem' } },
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
    // The guide's focus ring (Layout and shape › Borders and focus): 2 px in the action blue with a 2 px gap
    focusRing: {
      width: '2px',
      style: 'solid',
      color: v('ring'),
      offset: '2px',
      shadow: 'none',
    },
    // Control radius of the official adapter (`--ais-control-radius`, 8 px); dialogs 12 px
    formField: {
      paddingX: '0.625rem',
      paddingY: '0.4375rem',
      borderRadius: '8px',
      // The guide's focus ring on fields too: 2 px in the action blue with a 2 px gap
      focusRing: { width: '2px', style: 'solid', color: v('ring'), offset: '2px', shadow: 'none' },
      sm: { fontSize: '0.875rem', paddingX: '0.625rem', paddingY: '0.3125rem' },
      lg: { fontSize: '0.875rem', paddingX: '0.625rem', paddingY: '0.5625rem' },
    },
    content: { borderRadius: '8px' },
    list: {
      padding: '0.25rem',
      gap: '0',
      header: { padding: '0.375rem 0.5rem' },
      option: { padding: '0.375rem 0.5rem', borderRadius: '4px' },
      optionGroup: { padding: '0.375rem 0.5rem', fontWeight: '500' },
    },
    overlay: {
      select: { borderRadius: '8px', shadow: v('shadow-md') },
      popover: { borderRadius: '8px', padding: '1rem', shadow: v('shadow-md') },
      modal: { borderRadius: '12px', padding: '1.25rem', shadow: v('shadow-xl') },
      navigation: { shadow: v('shadow-md') },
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
