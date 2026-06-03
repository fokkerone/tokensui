/**
 * Input Component Tokens — Tier 3
 *
 * CSS variable names compiled from tokens/components/input.json.
 */

export const INPUT_VARS = {
  height: { sm: '--input-height-sm', md: '--input-height-md', lg: '--input-height-lg' },
  px:     { sm: '--input-px-sm',     md: '--input-px-md',     lg: '--input-px-lg' },
  text:   { sm: '--input-text-sm',   md: '--input-text-md',   lg: '--input-text-lg' },
  radius: '--input-radius',
} as const

export const inputSizes = {
  sm: {
    height: 'h-(--input-height-sm)',
    px:     'px-(--input-px-sm)',
    text:   'text-(length:--input-text-sm)',
    radius: 'rounded-(--input-radius)',
    file:   'file:pe-[--input-px-sm] file:me-[--input-px-sm]',
  },
  md: {
    height: 'h-(--input-height-md)',
    px:     'px-(--input-px-md)',
    text:   'text-(length:--input-text-md)',
    radius: 'rounded-(--input-radius)',
    file:   'file:pe-[--input-px-md] file:me-[--input-px-md]',
  },
  lg: {
    height: 'h-(--input-height-lg)',
    px:     'px-(--input-px-lg)',
    text:   'text-(length:--input-text-lg)',
    radius: 'rounded-(--input-radius)',
    file:   'file:pe-[--input-px-lg] file:me-[--input-px-lg]',
  },
} satisfies Record<string, Record<string, string>>
