import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'

/**
 * Hover Card variants — shared between the Base UI (`base.tsx`) and Radix
 * (`radix.tsx`) implementations.
 *
 * The two libraries render structurally different floating panels, so each
 * exposes its own variant to preserve the exact original class list:
 *  - Base UI: ring + tight padding (p-2.5) + larger radius (rounded-lg)
 *  - Radix:   border + wide padding (p-4) + smaller radius (rounded-md)
 *
 * Shared vars (`--hover-card-width`, `--hover-card-bg`, `--hover-card-text-color`)
 * are consumed by both; divergent padding/radius use dedicated token vars.
 */

// Base UI PreviewCard popup — ring-based, tight padding.
const hoverCardPopupVariants = cva(
  `data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0
   data-closed:zoom-out-95 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-2
   data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2
   data-[side=top]:slide-in-from-bottom-2 data-[side=inline-start]:slide-in-from-right-2
   data-[side=inline-end]:slide-in-from-left-2 ring-foreground/10 bg-(--c-hover-card-bg)
   text-(--c-hover-card-text-color) w-(--c-hover-card-width) rounded-(--c-hover-card-radius)
   p-(--c-hover-card-padding) text-sm shadow-md ring-1 duration-100 z-50
   origin-(--transform-origin) outline-hidden ${styles.root}`,
)

// Radix HoverCard content — border-based, wide padding.
const hoverCardContentVariants = cva(
  `bg-(--c-hover-card-bg) text-(--c-hover-card-text-color) data-[state=open]:animate-in
   data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0
   data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2
   data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2
   data-[side=top]:slide-in-from-bottom-2 z-50 w-(--c-hover-card-width)
   origin-(--radix-hover-card-content-transform-origin) rounded-(--c-hover-card-radius-bordered)
   border p-(--c-hover-card-padding-bordered) shadow-md outline-hidden ${styles.root}`,
)

export { hoverCardPopupVariants, hoverCardContentVariants }
