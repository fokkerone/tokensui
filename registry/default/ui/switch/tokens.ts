/**
 * Switch Component Tokens — Tier 3
 */

export const SWITCH_VARS = {
  height: { sm: '--switch-height-sm', md: '--switch-height-md', lg: '--switch-height-lg', xl: '--switch-height-xl' },
  width:  { sm: '--switch-width-sm',  md: '--switch-width-md',  lg: '--switch-width-lg',  xl: '--switch-width-xl' },
} as const

export const switchSizes = {
  sm: {
    height: 'h-(--switch-height-sm)',
    width:  'w-(--switch-width-sm)',
  },
  md: {
    height: 'h-(--switch-height-md)',
    width:  'w-(--switch-width-md)',
  },
  lg: {
    height: 'h-(--switch-height-lg)',
    width:  'w-(--switch-width-lg)',
  },
  xl: {
    height: 'h-(--switch-height-xl)',
    width:  'w-(--switch-width-xl)',
  },
} satisfies Record<string, Record<string, string>>
