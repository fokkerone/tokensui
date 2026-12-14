import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'
import local from './autocomplete.module.css'

/**
 * Autocomplete Variants — Tier 3
 *
 * Every spacing / size / radius value resolves to an `--autocomplete-*` CSS
 * variable (see ./tokens.module.css). Shared by base.tsx + radix.tsx.
 */

// Input — the text field, sized by variant
const autocompleteInputVariants = cva(
  `flex w-full transition-[color,box-shadow] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60 [&[readonly]]:cursor-not-allowed ${styles.root} ${local.input}`,
  {
    variants: {
      variant: {
        lg: `[&~[data-slot=autocomplete-clear]]:end-2.5 ${local.inputLg}`,
        md: `[&~[data-slot=autocomplete-clear]]:end-2 ${local.inputMd}`,
        sm: `[&~[data-slot=autocomplete-clear]]:end-1.75 ${local.inputSm}`,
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
  `w-[var(--anchor-width)] max-w-[var(--available-width)] overflow-y-auto scroll-pt-2 scroll-pb-2 overscroll-contain origin-[var(--transform-origin)] transition-[transform,scale,opacity] data-[ending-style]:scale-90 data-[ending-style]:opacity-0 data-[starting-style]:scale-90 data-[starting-style]:opacity-0 ${styles.root} ${local.popup}`,
)

// List — vertical stack of items
const autocompleteListVariants = cva(`${styles.root} ${local.list}`)

// Row — horizontal grouping of items
const autocompleteRowVariants = cva(`flex items-center ${styles.root} ${local.row}`)

// Item — an individual selectable option
const autocompleteItemVariants = cva(
  `flex cursor-default select-none items-center leading-5 outline-hidden transition-colors data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([role=img]):not([class*=text-])]:opacity-60 [&_svg:not([class*=size-])]:size-4 [&_svg]:shrink-0 ${styles.root} ${local.item}`,
)

// Status — inline status message (loading / count)
const autocompleteStatusVariants = cva(
  `text-sm empty:m-0 empty:p-0 ${styles.root} ${local.status}`,
)

// GroupLabel — heading for a group of items
const autocompleteGroupLabelVariants = cva(
  `leading-4 font-medium ${styles.root} ${local.groupLabel}`,
)

// Empty — shown when there are no matching options
const autocompleteEmptyVariants = cva(
  `text-sm empty:m-0 empty:p-0 ${styles.root} ${local.empty}`,
)

// Clear — button that clears the input value
const autocompleteClearVariants = cva(
  `absolute cursor-pointer top-1/2 -translate-y-1/2 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-offset-2 disabled:pointer-events-none data-[disabled]:pointer-events-none ${styles.root} ${local.clear}`,
)

// Separator — visual divider between groups
const autocompleteSeparatorVariants = cva(`my-1.5 h-px ${styles.root} ${local.separator}`)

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
