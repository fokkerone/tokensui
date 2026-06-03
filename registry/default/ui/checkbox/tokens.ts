/**
 * Checkbox Component Tokens — Tier 3
 */

export const CHECKBOX_VARS = {
  size:     { sm: '--checkbox-size-sm',     md: '--checkbox-size-md',     lg: '--checkbox-size-lg' },
  iconSize: { sm: '--checkbox-icon-size-sm',md: '--checkbox-icon-size-md',lg: '--checkbox-icon-size-lg' },
  radius: '--checkbox-radius',
} as const

export const checkboxSizes = {
  sm: {
    size:   'size-[--checkbox-size-sm]',
    icon:   '[&_svg]:size-[--checkbox-icon-size-sm]',
    radius: 'rounded-[--checkbox-radius]',
  },
  md: {
    size:   'size-[--checkbox-size-md]',
    icon:   '[&_svg]:size-[--checkbox-icon-size-md]',
    radius: 'rounded-[--checkbox-radius]',
  },
  lg: {
    size:   'size-[--checkbox-size-lg]',
    icon:   '[&_svg]:size-[--checkbox-icon-size-lg]',
    radius: 'rounded-[--checkbox-radius]',
  },
} satisfies Record<string, Record<string, string>>
