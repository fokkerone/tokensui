import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'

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
  'data-[open]:animate-in data-[closed]:animate-out data-[closed]:fade-out-0 data-[closed]:animation-duration-[300ms] data-[open]:fade-in-0 fixed inset-0 z-50 bg-black/50',
)

export const sheetContentBaseVariants = cva(
  styles.root + ' bg-background data-[open]:animate-in data-[closed]:animate-out fixed z-50 flex flex-col gap-(--c-sheet-gap) shadow-lg transition ease-in-out data-[closed]:duration-300 data-[open]:duration-500',
  {
    variants: {
      side: {
        right:
          'data-[closed]:slide-out-to-right data-[open]:slide-in-from-right inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-(--c-sheet-max-width)',
        left: 'data-[closed]:slide-out-to-left data-[open]:slide-in-from-left inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-(--c-sheet-max-width)',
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
  'ring-offset-background focus:ring-ring data-[open]:bg-secondary absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none',
)

export const sheetHeaderBaseVariants = cva('flex flex-col gap-1.5 p-(--c-sheet-px)')

export const sheetBodyBaseVariants = cva('px-(--c-sheet-px) py-2.5')

export const sheetFooterBaseVariants = cva(
  'flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2.5 p-(--c-sheet-px)',
)

export const sheetTitleBaseVariants = cva('text-foreground font-semibold')

export const sheetDescriptionBaseVariants = cva('text-muted-foreground text-sm')

/* ----------------------------------------------------------------------------
 * Radix
 * ------------------------------------------------------------------------- */

export const sheetOverlayRadixVariants = cva(
  'fixed inset-0 z-50 bg-black/30 [backdrop-filter:blur(4px)] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
)

export const sheetContentRadixVariants = cva(
  styles.root + ' flex flex-col items-strech fixed z-50 gap-(--c-sheet-gap) bg-background p-(--c-sheet-content-padding) shadow-lg transition ease-in-out data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:duration-300 data-[state=open]:duration-400',
  {
    variants: {
      side: {
        top: 'inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top',
        bottom:
          'inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom',
        left: 'inset-y-0 start-0 h-full w-3/4 border-e data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-(--c-sheet-max-width) rtl:data-[state=closed]:slide-out-to-right rtl:data-[state=open]:slide-in-from-right',
        right:
          'inset-y-0 end-0 h-full w-3/4  border-s data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-(--c-sheet-max-width) rtl:data-[state=closed]:slide-out-to-left rtl:data-[state=open]:slide-in-from-left',
      },
    },
    defaultVariants: {
      side: 'right',
    },
  },
)

export const sheetCloseRadixVariants = cva(
  'cursor-pointer absolute end-5 top-4 rounded-sm opacity-60 ring-offset-background transition-opacity hover:opacity-100 focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary',
)

export const sheetHeaderRadixVariants = cva('flex flex-col space-y-1 text-center sm:text-start')

export const sheetBodyRadixVariants = cva('py-2.5')

export const sheetFooterRadixVariants = cva('flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2')

export const sheetTitleRadixVariants = cva('text-base font-semibold text-foreground')

export const sheetDescriptionRadixVariants = cva('text-sm text-muted-foreground')
