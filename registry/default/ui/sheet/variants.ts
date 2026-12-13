import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'
import local from './sheet.module.css'

/**
 * Sheet variants — Tier 3.
 *
 * Sheet is the slide-out drawer variant of Dialog. The `side`
 * (top/right/bottom/left) is exposed as a cva variant.
 *
 * Base UI (`data-[open]`/`data-[closed]`) and Radix (`data-[state=*]`) expose
 * different primitive data-attributes and use a different content/spacing
 * structure, so each implementation keeps its own cva set.
 */

/* ----------------------------------------------------------------------------
 * Base UI
 * ------------------------------------------------------------------------- */

export const sheetBackdropBaseVariants = cva(
  `data-[open]:animate-in data-[closed]:animate-out data-[closed]:fade-out-0 data-[closed]:animation-duration-[300ms] data-[open]:fade-in-0 fixed inset-0 z-50 ${styles.root} ${local.backdropBase}`,
)

export const sheetContentBaseVariants = cva(
  styles.root + ` data-[open]:animate-in data-[closed]:animate-out fixed z-50 flex flex-col shadow-lg transition ease-in-out data-[closed]:duration-300 data-[open]:duration-500 ${local.contentBase}`,
  {
    variants: {
      side: {
        right:
          `data-[closed]:slide-out-to-right data-[open]:slide-in-from-right inset-y-0 right-0 h-full w-3/4 border-l ${local.contentBaseSideRight}`,
        left: `data-[closed]:slide-out-to-left data-[open]:slide-in-from-left inset-y-0 left-0 h-full w-3/4 border-r ${local.contentBaseSideLeft}`,
        top: 'data-[closed]:slide-out-to-top data-[open]:slide-in-from-top inset-x-0 top-0 h-auto border-b',
        bottom:
          'data-[closed]:slide-out-to-bottom data-[open]:slide-in-from-bottom inset-x-0 bottom-0 h-auto border-t',
      },
    },
    defaultVariants: {
      side: 'right',
    },
  },
)

export const sheetCloseBaseVariants = cva(
  `absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none ${styles.root} ${local.closeBase}`,
)

export const sheetHeaderBaseVariants = cva(`flex flex-col gap-1.5 ${local.headerBase}`)

export const sheetBodyBaseVariants = cva(`py-2.5 ${local.bodyBase}`)

export const sheetFooterBaseVariants = cva(
  `flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2.5 ${local.footerBase}`,
)

export const sheetTitleBaseVariants = cva(`font-semibold ${styles.root} ${local.titleBase}`)

export const sheetDescriptionBaseVariants = cva(`text-sm ${styles.root} ${local.descriptionBase}`)

