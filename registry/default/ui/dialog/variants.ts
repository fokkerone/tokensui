import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'
import local from './dialog.module.css'

/**
 * Dialog variants — Tier 3
 * Token vars come from ./tokens.module.css.
 */

// ── Base UI (data-[starting-style] / data-[ending-style]) ──────────────────

export const dialogBackdropVariants = cva(
  `fixed inset-0 z-50 [backdrop-filter:blur(4px)] transition-all duration-150 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 ${styles.root} ${local.backdrop}`,
)

export const dialogPopupVariants = cva(
  `fixed z-50 grid border transition-all duration-150 data-[ending-style]:scale-90 data-[ending-style]:opacity-0 data-[starting-style]:scale-90 data-[starting-style]:opacity-0 ${styles.root} ${local.popup}`,
  {
    variants: {
      variant: {
        default:
          `left-[50%] top-[50%] w-full translate-x-[-50%] translate-y-[-50%] ${local.popupDefault}`,
        fullscreen: 'inset-5',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

