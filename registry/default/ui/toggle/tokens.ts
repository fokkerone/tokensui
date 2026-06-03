/**
 * Toggle Component Tokens — Tier 3
 */

export const TOGGLE_VARS = {
  height:   { sm: '--toggle-height-sm',   md: '--toggle-height-md',   lg: '--toggle-height-lg' },
  minWidth: { sm: '--toggle-min-width-sm',md: '--toggle-min-width-md',lg: '--toggle-min-width-lg' },
  px:       { sm: '--toggle-px-sm',       md: '--toggle-px-md',       lg: '--toggle-px-lg' },
  gap:      { sm: '--toggle-gap-sm',      md: '--toggle-gap-md',      lg: '--toggle-gap-lg' },
  text:     { sm: '--toggle-text-sm',     md: '--toggle-text-md',     lg: '--toggle-text-lg' },
  iconSize: { sm: '--toggle-icon-size-sm',md: '--toggle-icon-size-md',lg: '--toggle-icon-size-lg' },
  radius: '--toggle-radius',
} as const

export const toggleSizes = {
  sm: {
    height:   'h-(--toggle-height-sm)',
    minWidth: 'min-w-(--toggle-min-width-sm)',
    px:       'px-(--toggle-px-sm)',
    gap:      'gap-(--toggle-gap-sm)',
    text:     'text-(length:--toggle-text-sm)',
    icon:     '[&_svg]:size-(--toggle-icon-size-sm)',
    radius:   'rounded-(--toggle-radius)',
  },
  md: {
    height:   'h-(--toggle-height-md)',
    minWidth: 'min-w-(--toggle-min-width-md)',
    px:       'px-(--toggle-px-md)',
    gap:      'gap-(--toggle-gap-md)',
    text:     'text-(length:--toggle-text-md)',
    icon:     '[&_svg]:size-(--toggle-icon-size-md)',
    radius:   'rounded-(--toggle-radius)',
  },
  lg: {
    height:   'h-(--toggle-height-lg)',
    minWidth: 'min-w-(--toggle-min-width-lg)',
    px:       'px-(--toggle-px-lg)',
    gap:      'gap-(--toggle-gap-lg)',
    text:     'text-(length:--toggle-text-lg)',
    icon:     '[&_svg]:size-(--toggle-icon-size-lg)',
    radius:   'rounded-(--toggle-radius)',
  },
} satisfies Record<string, Record<string, string>>
