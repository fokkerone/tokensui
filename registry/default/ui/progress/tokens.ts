/**
 * Progress Component Tokens — Tier 3
 *
 * Exports the CSS variable names used by the progress component.
 * These vars are defined at :root level by tokens/components/progress.json
 * and compiled into tokens/output/tokens.css by `npm run tokens:build`.
 *
 * Usage pattern in variants.ts:
 *   - Size tokens  → arbitrary Tailwind values: h-(--progress-height-md)
 *   - Colour slots → set via inline CSS var overrides: [--progress-color:var(--color-primary)]
 *   - Appearance   → consumes the colour slot: bg-(--progress-color)
 *
 * To add a new size or slot, add it to tokens/components/progress.json,
 * rebuild tokens, then reference the new var name here.
 */

// ── CSS variable name constants ───────────────────────────────────────────────

export const PROGRESS_VARS = {
  // Sizing
  height: { sm: '--progress-height-sm', md: '--progress-height-md', lg: '--progress-height-lg' },
  radius: '--progress-radius',
  // Colour slot — set by variant, consumed by appearance
  color: '--progress-color',
} as const

// ── Size token maps for CVA ───────────────────────────────────────────────────

export const progressSizes = {
  sm: { height: `h-(--progress-height-sm)` },
  md: { height: `h-(--progress-height-md)` },
  lg: { height: `h-(--progress-height-lg)` },
} satisfies Record<string, Record<string, string>>

// ── Colour slot setters for CVA ───────────────────────────────────────────────
// Sets --progress-color CSS var for the current variant.
// Appearance classes then consume it (bg-(--progress-color)).

export const progressColors = {
  primary: {
    color: `[--progress-color:var(--color-primary)]`,
  },
  secondary: {
    color: `[--progress-color:var(--color-secondary-foreground)]`,
  },
  success: {
    color: `[--progress-color:var(--color-success)]`,
  },
  warning: {
    color: `[--progress-color:var(--color-warning)]`,
  },
  info: {
    color: `[--progress-color:var(--color-info)]`,
  },
  destructive: {
    color: `[--progress-color:var(--color-destructive)]`,
  },
} satisfies Record<string, Record<string, string>>
