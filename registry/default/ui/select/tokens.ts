/**
 * Select Component Tokens — Tier 3
 */

export const SELECT_VARS = {
  height: { xs: '--select-height-xs', sm: '--select-height-sm', md: '--select-height-md', lg: '--select-height-lg' },
  px:     { xs: '--select-px-xs',     sm: '--select-px-sm',     md: '--select-px-md',     lg: '--select-px-lg' },
  gap:    { xs: '--select-gap-xs',    sm: '--select-gap-sm',    md: '--select-gap-md',    lg: '--select-gap-lg' },
  text:   { xs: '--select-text-xs',   sm: '--select-text-sm',   md: '--select-text-md',   lg: '--select-text-lg' },
  radius: '--select-radius',
} as const

export const selectSizes = {
  xs: {
    height: 'h-[--select-height-xs]',
    px:     'px-[--select-px-xs]',
    gap:    'gap-[--select-gap-xs]',
    text:   'text-[length:--select-text-xs]',
    radius: 'rounded-[--select-radius]',
  },
  sm: {
    height: 'h-[--select-height-sm]',
    px:     'px-[--select-px-sm]',
    gap:    'gap-[--select-gap-sm]',
    text:   'text-[length:--select-text-sm]',
    radius: 'rounded-[--select-radius]',
  },
  md: {
    height: 'h-[--select-height-md]',
    px:     'px-[--select-px-md]',
    gap:    'gap-[--select-gap-md]',
    text:   'text-[length:--select-text-md]',
    radius: 'rounded-[--select-radius]',
  },
  lg: {
    height: 'h-[--select-height-lg]',
    px:     'px-[--select-px-lg]',
    gap:    'gap-[--select-gap-lg]',
    text:   'text-[length:--select-text-lg]',
    radius: 'rounded-[--select-radius]',
  },
} satisfies Record<string, Record<string, string>>
