/**
 * Radio Group Component Tokens — Tier 3
 */

export const RADIO_VARS = {
  size:     { sm: '--radio-size-sm',     md: '--radio-size-md',     lg: '--radio-size-lg' },
  iconSize: { sm: '--radio-icon-size-sm',md: '--radio-icon-size-md',lg: '--radio-icon-size-lg' },
} as const

export const radioSizes = {
  sm: { size: 'size-(--radio-size-sm)', icon: '[&_svg]:size-(--radio-icon-size-sm)' },
  md: { size: 'size-(--radio-size-md)', icon: '[&_svg]:size-(--radio-icon-size-md)' },
  lg: { size: 'size-(--radio-size-lg)', icon: '[&_svg]:size-(--radio-icon-size-lg)' },
} satisfies Record<string, Record<string, string>>
