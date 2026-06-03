/**
 * Textarea Component Tokens — Tier 3
 */

export const TEXTAREA_VARS = {
  px:     { sm: '--textarea-px-sm',   md: '--textarea-px-md',   lg: '--textarea-px-lg' },
  py:     { sm: '--textarea-py-sm',   md: '--textarea-py-md',   lg: '--textarea-py-lg' },
  text:   { sm: '--textarea-text-sm', md: '--textarea-text-md', lg: '--textarea-text-lg' },
  radius: '--textarea-radius',
} as const

export const textareaSizes = {
  sm: {
    px:     'px-[--textarea-px-sm]',
    py:     'py-[--textarea-py-sm]',
    text:   'text-[length:--textarea-text-sm]',
    radius: 'rounded-[--textarea-radius]',
  },
  md: {
    px:     'px-[--textarea-px-md]',
    py:     'py-[--textarea-py-md]',
    text:   'text-[length:--textarea-text-md]',
    radius: 'rounded-[--textarea-radius]',
  },
  lg: {
    px:     'px-[--textarea-px-lg]',
    py:     'py-[--textarea-py-lg]',
    text:   'text-[length:--textarea-text-lg]',
    radius: 'rounded-[--textarea-radius]',
  },
} satisfies Record<string, Record<string, string>>
