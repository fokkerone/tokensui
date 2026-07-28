/**
 * Collapsible Component Tokens — Tier 3
 *
 * Collapsible is a headless disclosure primitive: it ships with no visual
 * padding, colour or radius. These vars are exposed for consumers/themers who
 * wrap the panel, but are not applied by the primitive itself so the current
 * (unstyled) visual output is preserved.
 */

export const COLLAPSIBLE_VARS = {
  radius: '--collapsible-radius',
  gap:    '--collapsible-gap',
} as const
