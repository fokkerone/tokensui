import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'

/**
 * Popover variants — Tier 3 token wiring.
 * Base UI (`data-[open]`/`data-[closed]`) and Radix (`data-[state=*]`) expose
 * different primitive data-attributes, so the content popup keeps a dedicated
 * cva per implementation. Both share the same spacing/radius tokens.
 */

// Base UI popup (Popover.Popup)
export const popoverContentBaseVariants = cva(
  `max-w-(--c-popover-max-width) z-50 bg-popover text-popover-foreground rounded-(--c-popover-radius) border px-(--c-popover-px) py-(--c-popover-py) shadow-md shadow-black/5 outline-hidden
   data-[open]:animate-in data-[closed]:animate-out data-[closed]:fade-out-0 data-[open]:fade-in-0 data-[closed]:zoom-out-95
   data-[open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2
   data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2
   origin-(--radix-popover-content-transform-origin) ${styles.root}`,
)

// Radix content (Popover.Content)
export const popoverContentRadixVariants = cva(
  `z-50 w-72 rounded-(--c-popover-radius) border border-border bg-popover px-(--c-popover-px) py-(--c-popover-py) text-popover-foreground shadow-md shadow-black/5 outline-hidden data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 ${styles.root}`,
)

// Base UI arrow (Popover.Arrow)
export const popoverArrowVariants = cva(
  'z-50 data-[side=bottom]:top-[-8px] data-[side=left]:right-[-13px] data-[side=left]:rotate-90 data-[side=right]:left-[-13px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-8px] data-[side=top]:rotate-180',
)
