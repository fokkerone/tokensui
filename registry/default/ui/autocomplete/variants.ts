import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'

/**
 * Autocomplete Variants — Tier 3
 *
 * Every spacing / size / radius value resolves to an `--autocomplete-*` CSS
 * variable (see ./tokens.ts + ./tokens.module.css). Shared by base.tsx + radix.tsx.
 */

// Input — the text field, sized by variant
const autocompleteInputVariants = cva(
  `flex w-full bg-background border-(length:--c-autocomplete-border-width) border-input shadow-xs shadow-black/5 transition-[color,box-shadow]
  text-foreground placeholder:text-muted-foreground/80
  focus-visible:ring-ring/30 focus-visible:border-ring focus-visible:outline-none focus-visible:ring-[3px]
  disabled:cursor-not-allowed disabled:opacity-60
  [&[readonly]]:bg-muted/80 [&[readonly]]:cursor-not-allowed
  aria-invalid:border-destructive/60 aria-invalid:ring-destructive/10
  dark:aria-invalid:border-destructive dark:aria-invalid:ring-destructive/20 ${styles.root}`,
  {
    variants: {
      variant: {
        lg: 'h-(--c-autocomplete-input-height-lg) px-(--c-autocomplete-input-px-lg) text-(length:--c-autocomplete-input-text-lg) rounded-(--c-autocomplete-radius) [&~[data-slot=autocomplete-clear]]:end-2.5',
        md: 'h-(--c-autocomplete-input-height-md) px-(--c-autocomplete-input-px-md) text-(length:--c-autocomplete-input-text-md) rounded-(--c-autocomplete-radius) [&~[data-slot=autocomplete-clear]]:end-2',
        sm: 'h-(--c-autocomplete-input-height-sm) px-(--c-autocomplete-input-px-sm) text-(length:--c-autocomplete-input-text-sm) rounded-(--c-autocomplete-radius) [&~[data-slot=autocomplete-clear]]:end-1.75',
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
  `py-(--c-autocomplete-popup-py) w-[var(--anchor-width)]
  max-h-[min(var(--available-height),var(--c-autocomplete-popup-max-height))] max-w-[var(--available-width)]
  overflow-y-auto scroll-pt-2 scroll-pb-2 overscroll-contain bg-[canvas]
  rounded-(--c-autocomplete-radius) border-(length:--c-autocomplete-border-width) border-border bg-popover text-popover-foreground shadow-md shadow-black/5
  origin-[var(--transform-origin)] transition-[transform,scale,opacity] data-[ending-style]:scale-90
  data-[ending-style]:opacity-0 data-[starting-style]:scale-90 data-[starting-style]:opacity-0 ${styles.root}`,
)

// List — vertical stack of items
const autocompleteListVariants = cva(`space-y-(--c-autocomplete-list-gap) ${styles.root}`)

// Row — horizontal grouping of items
const autocompleteRowVariants = cva(`flex items-center gap-(--c-autocomplete-item-gap) ${styles.root}`)

// Item — an individual selectable option
const autocompleteItemVariants = cva(
  `text-foreground relative flex cursor-default select-none items-center gap-(--c-autocomplete-item-gap)
  rounded-(--c-autocomplete-radius) px-(--c-autocomplete-item-px) py-(--c-autocomplete-item-py) text-(length:--c-autocomplete-item-text) leading-5 outline-hidden transition-colors
  data-disabled:pointer-events-none data-disabled:opacity-50
  [&_svg]:pointer-events-none [&_svg:not([role=img]):not([class*=text-])]:opacity-60 [&_svg:not([class*=size-])]:size-4 [&_svg]:shrink-0
  data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-foreground data-[highlighted]:before:absolute
  data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:rounded-sm data-[highlighted]:before:bg-accent ${styles.root}`,
)

// Status — inline status message (loading / count)
const autocompleteStatusVariants = cva(
  `px-(--c-autocomplete-section-px) py-(--c-autocomplete-section-py) text-sm text-muted-foreground empty:m-0 empty:p-0 ${styles.root}`,
)

// GroupLabel — heading for a group of items
const autocompleteGroupLabelVariants = cva(
  `px-(--c-autocomplete-section-px) py-(--c-autocomplete-section-py) text-(length:--c-autocomplete-section-text) leading-4 text-muted-foreground font-medium ${styles.root}`,
)

// Empty — shown when there are no matching options
const autocompleteEmptyVariants = cva(
  `px-(--c-autocomplete-section-px) py-(--c-autocomplete-section-py) text-sm text-muted-foreground empty:m-0 empty:p-0 ${styles.root}`,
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
