/**
 * Hover Card Component Tokens — Tier 3
 *
 * The Base UI (`base.tsx`) and Radix (`radix.tsx`) implementations diverge
 * visually: Base UI uses a ring + tighter padding + larger radius, Radix uses a
 * border + wider padding + smaller radius. Both variants are preserved exactly,
 * so bordered-variant tokens are exposed separately from the ring popup tokens.
 */

export const HOVER_CARD_VARS = {
  width:           '--hover-card-width',
  radius:          '--hover-card-radius',
  padding:         '--hover-card-padding',
  radiusBordered:  '--hover-card-radius-bordered',
  paddingBordered: '--hover-card-padding-bordered',
  bg:              '--hover-card-bg',
  textColor:       '--hover-card-text-color',
} as const
