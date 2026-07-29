import { cva } from 'class-variance-authority'
import { tokens } from '@/lib/utils'
import { autocompleteInputSizes } from './tokens'
import styles from './tokens.module.css'

/**
 * Autocomplete Variants — Tier 3
 *
 * Every spacing / size / radius value resolves to an `--autocomplete-*` CSS
 * variable (see ./tokens.ts + ./tokens.module.css). Shared by base.tsx + radix.tsx.
 */

// Input — the text field, sized by variant
const autocompleteInputVariants = cva(
  `flex w-full bg-background border border-input shadow-xs shadow-black/5 transition-[color,box-shadow]
  text-foreground placeholder:text-muted-foreground/80
  focus-visible:ring-ring/30 focus-visible:border-ring focus-visible:outline-none focus-visible:ring-[3px]
  disabled:cursor-not-allowed disabled:opacity-60
  [&[readonly]]:bg-muted/80 [&[readonly]]:cursor-not-allowed
  aria-invalid:border-destructive/60 aria-invalid:ring-destructive/10
  dark:aria-invalid:border-destructive dark:aria-invalid:ring-destructive/20 ${styles.root}`,
  {
    variants: {
      variant: {
        lg: tokens(autocompleteInputSizes, 'lg'),
        md: tokens(autocompleteInputSizes, 'md'),
        sm: tokens(autocompleteInputSizes, 'sm'),
      },
    },
    defaultVariants: {
      variant: 'md',
    },
  },
)

// Control — relative wrapper around input + clear
const autocompleteControlVariants = cva('relative')

// Icon — decorative icon inside the control
const autocompleteIconVariants = cva('h-4 w-4 opacity-50')

// Positioner — floating container placed against the anchor
const autocompletePositionerVariants = cva('z-50 outline-none')

// Popup — the dropdown surface
const autocompletePopupVariants = cva(
  `py-(--autocomplete-popup-py) w-[var(--anchor-width)]
  max-h-[min(var(--available-height),var(--autocomplete-popup-max-height))] max-w-[var(--available-width)]
  overflow-y-auto scroll-pt-2 scroll-pb-2 overscroll-contain bg-[canvas]
  rounded-(--autocomplete-radius) border border-border bg-popover text-popover-foreground shadow-md shadow-black/5
  origin-[var(--transform-origin)] transition-[transform,scale,opacity] data-[ending-style]:scale-90
  data-[ending-style]:opacity-0 data-[starting-style]:scale-90 data-[starting-style]:opacity-0 ${styles.root}`,
)

// List — vertical stack of items
const autocompleteListVariants = cva(`space-y-(--autocomplete-list-gap) ${styles.root}`)

// Row — horizontal grouping of items
const autocompleteRowVariants = cva(`flex items-center gap-(--autocomplete-item-gap) ${styles.root}`)

// Item — an individual selectable option
const autocompleteItemVariants = cva(
  `text-foreground relative flex cursor-default select-none items-center gap-(--autocomplete-item-gap)
  rounded-(--autocomplete-radius) px-(--autocomplete-item-px) py-(--autocomplete-item-py) text-sm outline-hidden transition-colors
  data-disabled:pointer-events-none data-disabled:opacity-50
  [&_svg]:pointer-events-none [&_svg:not([role=img]):not([class*=text-])]:opacity-60 [&_svg:not([class*=size-])]:size-4 [&_svg]:shrink-0
  data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-foreground data-[highlighted]:before:absolute
  data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:rounded-sm data-[highlighted]:before:bg-accent ${styles.root}`,
)

// Status — inline status message (loading / count)
const autocompleteStatusVariants = cva(
  `px-(--autocomplete-section-px) py-(--autocomplete-section-py) text-sm text-muted-foreground empty:m-0 empty:p-0 ${styles.root}`,
)

// GroupLabel — heading for a group of items
const autocompleteGroupLabelVariants = cva(
  `px-(--autocomplete-section-px) py-(--autocomplete-section-py) text-xs text-muted-foreground font-medium ${styles.root}`,
)

// Empty — shown when there are no matching options
const autocompleteEmptyVariants = cva(
  `px-(--autocomplete-section-px) py-(--autocomplete-section-py) text-sm text-muted-foreground empty:m-0 empty:p-0 ${styles.root}`,
)

// Clear — button that clears the input value
const autocompleteClearVariants = cva(
  `absolute cursor-pointer top-1/2 -translate-y-1/2 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100
  focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none
  data-[disabled]:pointer-events-none`,
)

// Separator — visual divider between groups
const autocompleteSeparatorVariants = cva('my-1.5 h-px bg-muted')

export {
  autocompleteInputVariants,
  autocompleteControlVariants,
  autocompleteIconVariants,
  autocompletePositionerVariants,
  autocompletePopupVariants,
  autocompleteListVariants,
  autocompleteRowVariants,
  autocompleteItemVariants,
  autocompleteStatusVariants,
  autocompleteGroupLabelVariants,
  autocompleteEmptyVariants,
  autocompleteClearVariants,
  autocompleteSeparatorVariants,
}
