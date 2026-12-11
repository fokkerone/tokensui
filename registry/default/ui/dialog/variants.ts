import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'

/**
 * Dialog variants — Tier 3
 * Token vars come from ./tokens.module.css (see ./tokens.ts for the var name map).
 */

// ── Base UI (data-[starting-style] / data-[ending-style]) ──────────────────

export const dialogBackdropVariants = cva(
  'fixed inset-0 z-50 bg-black/30 [backdrop-filter:blur(4px)] transition-all duration-150 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0',
)

export const dialogPopupVariants = cva(
  `fixed z-50 grid
   gap-(--c-dialog-gap) border bg-background px-(--c-dialog-px) py-(--c-dialog-py) shadow-lg shadow-black/5
   transition-all duration-150
   data-[ending-style]:scale-90 data-[ending-style]:opacity-0
   data-[starting-style]:scale-90 data-[starting-style]:opacity-0
   rounded-(--c-dialog-radius) ${styles.root}`,
  {
    variants: {
      variant: {
        default:
          'left-[50%] top-[50%] w-full max-w-[calc(100%-2rem)] sm:max-w-(--c-dialog-max-width) translate-x-[-50%] translate-y-[-50%]',
        fullscreen: 'inset-5',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

// ── Radix UI (data-[state=open] / data-[state=closed]) ─────────────────────

export const dialogContentVariantsRadix = cva(
  'flex flex-col fixed outline-0 z-50 border border-border bg-background px-(--c-dialog-px) py-(--c-dialog-py) shadow-lg shadow-black/5 duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-(--c-dialog-radius) ' + styles.root,
  {
    variants: {
      variant: {
        default:
          'left-[50%] top-[50%] max-w-(--c-dialog-max-width) translate-x-[-50%] translate-y-[-50%] w-full',
        fullscreen: 'inset-5',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)
