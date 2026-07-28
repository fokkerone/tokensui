/**
 * Alert Dialog Component Tokens — Tier 3
 *
 * Base UI (base.tsx) uses the grid/media design (p-4, rounded-xl).
 * Radix (radix.tsx) uses the legacy flex design (p-6, rounded-lg, max-w-lg).
 * The two implementations diverge intentionally — hence the `radix` subgroup.
 */

export const ALERT_DIALOG_VARS = {
  px:     '--alert-dialog-px',
  py:     '--alert-dialog-py',
  gap:    '--alert-dialog-gap',
  radius: '--alert-dialog-radius',
  radix: {
    py:       '--alert-dialog-radix-py',
    radius:   '--alert-dialog-radix-radius',
    maxWidth: '--alert-dialog-radix-max-width',
  },
} as const
