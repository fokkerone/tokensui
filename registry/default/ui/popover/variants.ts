import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'
import local from './popover.module.css'

/**
 * Popover variants — Tier 3 token wiring.
 */

// Base UI popup (Popover.Popup)
export const popoverContentBaseVariants = cva(
  `z-50 border outline-hidden data-[open]:animate-in data-[closed]:animate-out data-[closed]:fade-out-0 data-[open]:fade-in-0 data-[closed]:zoom-out-95 data-[open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--transform-origin) ${styles.root} ${local.contentBase}`,
)

// Base UI arrow (Popover.Arrow)
export const popoverArrowVariants = cva(
  'z-50 data-[side=bottom]:top-[-8px] data-[side=left]:right-[-13px] data-[side=left]:rotate-90 data-[side=right]:left-[-13px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-8px] data-[side=top]:rotate-180',
)
