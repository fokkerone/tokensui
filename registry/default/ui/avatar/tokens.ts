/**
 * Avatar Component Tokens — Tier 3
 */

export const AVATAR_VARS = {
  size: {
    xs: '--avatar-size-xs',
    sm: '--avatar-size-sm',
    md: '--avatar-size-md',
    lg: '--avatar-size-lg',
    xl: '--avatar-size-xl',
  },
  radius: {
    circle:  '--avatar-radius-circle',
    square:  '--avatar-radius-square',
    rounded: '--avatar-radius-rounded',
  },
} as const

export const avatarSizes = {
  xs: { size: 'size-(--avatar-size-xs)' },
  sm: { size: 'size-(--avatar-size-sm)' },
  md: { size: 'size-(--avatar-size-md)' },
  lg: { size: 'size-(--avatar-size-lg)' },
  xl: { size: 'size-(--avatar-size-xl)' },
} satisfies Record<string, Record<string, string>>
