/**
 * Button Component Tokens — Tier 3
 *
 * CSS variable names compiled from tokens/components/button.json.
 * Size maps are used by variants.ts via the `tokens()` helper.
 *
 * Per-size token vars resolve to semantic scale vars at default, so themes
 * can override e.g. `--button-height-md` without touching `--component-height-md`.
 */

// ── CSS variable name constants ───────────────────────────────────────────────

export const BUTTON_VARS = {
  height:   { xs: '--button-height-xs',    sm: '--button-height-sm',    md: '--button-height-md',    lg: '--button-height-lg',    xl: '--button-height-xl' },
  px:       { xs: '--button-px-xs',        sm: '--button-px-sm',        md: '--button-px-md',        lg: '--button-px-lg',        xl: '--button-px-xl' },
  gap:      { xs: '--button-gap-xs',       sm: '--button-gap-sm',       md: '--button-gap-md',       lg: '--button-gap-lg',       xl: '--button-gap-xl' },
  text:     { xs: '--button-text-xs',      sm: '--button-text-sm',      md: '--button-text-md',      lg: '--button-text-lg',      xl: '--button-text-xl' },
  iconSize: { xs: '--button-icon-size-xs', sm: '--button-icon-size-sm', md: '--button-icon-size-md', lg: '--button-icon-size-lg', xl: '--button-icon-size-xl' },
  radius: '--button-radius',
} as const

// ── Size token maps for CVA ───────────────────────────────────────────────────

export const buttonSizes = {
  xs: {
    height:   'h-[--button-height-xs]',
    px:       'px-[--button-px-xs]',
    gap:      'gap-[--button-gap-xs]',
    text:     'text-[length:--button-text-xs]',
    icon:     '[&_svg:not([class*="size-"])]:size-[--button-icon-size-xs]',
    iconPx:   'has-data-[icon=inline-end]:pr-[--button-px-sm] has-data-[icon=inline-start]:pl-[--button-px-sm]',
    radius:   'rounded-[--button-radius]',
  },
  sm: {
    height:   'h-[--button-height-sm]',
    px:       'px-[--button-px-sm]',
    gap:      'gap-[--button-gap-sm]',
    text:     'text-[length:--button-text-sm]',
    icon:     '[&_svg:not([class*="size-"])]:size-[--button-icon-size-sm]',
    iconPx:   'has-data-[icon=inline-end]:pr-[--button-px-sm] has-data-[icon=inline-start]:pl-[--button-px-sm]',
    radius:   'rounded-[--button-radius]',
  },
  md: {
    height:   'h-[--button-height-md]',
    px:       'px-[--button-px-md]',
    gap:      'gap-[--button-gap-md]',
    text:     'text-[length:--button-text-md]',
    icon:     '[&_svg:not([class*="size-"])]:size-[--button-icon-size-md]',
    iconPx:   'has-data-[icon=inline-end]:pr-[--button-px-sm] has-data-[icon=inline-start]:pl-[--button-px-sm]',
    radius:   'rounded-[--button-radius]',
  },
  lg: {
    height:   'h-[--button-height-lg]',
    px:       'px-[--button-px-lg]',
    gap:      'gap-[--button-gap-lg]',
    text:     'text-[length:--button-text-lg]',
    icon:     '[&_svg:not([class*="size-"])]:size-[--button-icon-size-lg]',
    iconPx:   'has-data-[icon=inline-end]:pr-[--button-px-md] has-data-[icon=inline-start]:pl-[--button-px-md]',
    radius:   'rounded-[--button-radius]',
  },
  xl: {
    height:   'h-[--button-height-xl]',
    px:       'px-[--button-px-xl]',
    gap:      'gap-[--button-gap-xl]',
    text:     'text-[length:--button-text-xl]',
    icon:     '[&_svg:not([class*="size-"])]:size-[--button-icon-size-xl]',
    iconPx:   'has-data-[icon=inline-end]:pr-[--button-px-lg] has-data-[icon=inline-start]:pl-[--button-px-lg]',
    radius:   'rounded-[--button-radius]',
  },
} satisfies Record<string, Record<string, string>>

// ── Icon-only button size maps ────────────────────────────────────────────────

export const buttonIconSizes = {
  xs:  { size: 'size-[--button-height-xs]', icon: '[&_svg:not([class*="size-"])]:size-[--button-icon-size-xs]', radius: 'rounded-[--button-radius]' },
  sm:  { size: 'size-[--button-height-sm]', icon: '[&_svg:not([class*="size-"])]:size-[--button-icon-size-sm]', radius: 'rounded-[--button-radius]' },
  md:  { size: 'size-[--button-height-md]', icon: '[&_svg:not([class*="size-"])]:size-[--button-icon-size-md]', radius: 'rounded-[--button-radius]' },
  lg:  { size: 'size-[--button-height-lg]', icon: '[&_svg:not([class*="size-"])]:size-[--button-icon-size-lg]', radius: 'rounded-[--button-radius]' },
  xl:  { size: 'size-[--button-height-xl]', icon: '[&_svg:not([class*="size-"])]:size-[--button-icon-size-xl]', radius: 'rounded-[--button-radius]' },
} satisfies Record<string, Record<string, string>>
