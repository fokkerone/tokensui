/**
 * Badge Component Tokens — Tier 3
 *
 * Exports the CSS variable names used by the badge component.
 * These vars are defined at :root level by tokens/components/badge.json
 * and compiled into tokens/output/tokens.css by `npm run tokens:build`.
 *
 * Usage pattern in variants.ts:
 *   - Size tokens  → arbitrary Tailwind values: h-[--badge-height-sm]
 *   - Colour slots → set via inline CSS var overrides: [--badge-bg:var(--color-primary)]
 *   - Appearance   → consume the colour slots: bg-[--badge-bg] text-[--badge-text]
 *
 * To add a new size or slot, add it to tokens/components/badge.json,
 * rebuild tokens, then reference the new var name here.
 */

// ── CSS variable name constants ───────────────────────────────────────────────
// Centralised so IDEs can rename + grep them, and Storybook docs can introspect.

export const BADGE_VARS = {
  // Sizing
  height:   { sm: '--badge-height-sm',   md: '--badge-height-md',   lg: '--badge-height-lg' },
  px:       { sm: '--badge-px-sm',       md: '--badge-px-md',       lg: '--badge-px-lg' },
  gap:      { sm: '--badge-gap-sm',      md: '--badge-gap-md',      lg: '--badge-gap-lg' },
  text:     { sm: '--badge-text-sm',     md: '--badge-text-md',     lg: '--badge-text-lg' },
  icon:     { sm: '--badge-icon-sm',     md: '--badge-icon-md',     lg: '--badge-icon-lg' },
  minWidth: { sm: '--badge-min-width-sm',md: '--badge-min-width-md',lg: '--badge-min-width-lg' },
  radius:   '--badge-radius',
  // Colour slots — set by variant, consumed by appearance
  bg:       '--badge-bg',
  text_col: '--badge-text',
} as const

// ── Size token maps for CVA ───────────────────────────────────────────────────
// Each value is a Tailwind arbitrary-value string that references a CSS var.

export const badgeSizes = {
  sm: {
    height:   `h-[--badge-height-sm]`,
    px:       `px-[--badge-px-sm]`,
    gap:      `gap-[--badge-gap-sm]`,
    text:     `text-[length:--badge-text-sm]`,
    minW:     `min-w-[--badge-min-width-sm]`,
    icon:     `[&_svg]:size-[--badge-icon-sm]`,
  },
  md: {
    height:   `h-[--badge-height-md]`,
    px:       `px-[--badge-px-md]`,
    gap:      `gap-[--badge-gap-md]`,
    text:     `text-[length:--badge-text-md]`,
    minW:     `min-w-[--badge-min-width-md]`,
    icon:     `[&_svg]:size-[--badge-icon-md]`,
    iconStart: `has-data-[icon=inline-start]:pl-[--badge-px-sm]`,
    iconEnd:   `has-data-[icon=inline-end]:pr-[--badge-px-sm]`,
  },
  lg: {
    height:   `h-[--badge-height-lg]`,
    px:       `px-[--badge-px-lg]`,
    gap:      `gap-[--badge-gap-lg]`,
    text:     `text-[length:--badge-text-lg]`,
    minW:     `min-w-[--badge-min-width-lg]`,
    icon:     `[&_svg]:size-[--badge-icon-lg]`,
  },
} satisfies Record<string, Record<string, string>>

// ── Colour slot setters for CVA ───────────────────────────────────────────────
// Sets --badge-bg and --badge-text CSS vars for the current variant.
// Appearance classes then consume them (bg-[--badge-bg], text-[--badge-text]).

export const badgeColors = {
  primary: {
    bg:   `[--badge-bg:var(--color-primary)]`,
    text: `[--badge-text:var(--color-primary-foreground)]`,
    ring: `focus:ring-[--badge-bg]/50`,
  },
  secondary: {
    bg:   `[--badge-bg:var(--color-secondary)]`,
    text: `[--badge-text:var(--color-secondary-foreground)]`,
    ring: `focus:ring-[--badge-bg]/50`,
  },
  success: {
    bg:   `[--badge-bg:var(--color-success)]`,
    text: `[--badge-text:var(--color-success-foreground)]`,
    ring: `focus:ring-[--badge-bg]/50`,
  },
  warning: {
    bg:   `[--badge-bg:var(--color-warning)]`,
    text: `[--badge-text:var(--color-warning-foreground)]`,
    ring: `focus:ring-[--badge-bg]/50`,
  },
  info: {
    bg:   `[--badge-bg:var(--color-info)]`,
    text: `[--badge-text:var(--color-info-foreground)]`,
    ring: `focus:ring-[--badge-bg]/50`,
  },
  destructive: {
    bg:   `[--badge-bg:var(--color-destructive)]`,
    text: `[--badge-text:var(--color-destructive-foreground)]`,
    ring: `focus:ring-[--badge-bg]/80`,
  },
} satisfies Record<string, Record<string, string>>
