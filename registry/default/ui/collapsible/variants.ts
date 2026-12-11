import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'

/**
 * Collapsible variants — shared between the Base UI (`base.tsx`) and Radix
 * (`radix.tsx`) implementations.
 *
 * Collapsible is headless: the trigger has no intrinsic styling and the panel
 * only carries overflow/animation classes. The two libraries use different
 * height/animation mechanics, so the panel is exposed as two variants that each
 * preserve the exact original class list.
 */

// Trigger — no intrinsic styling (consumer-provided).
const collapsibleTriggerVariants = cva('')

// Base UI panel: animates the CSS `height` var the library sets on the element.
const collapsiblePanelVariants = cva(
  `${styles.root} mt-(--c-collapsible-gap) rounded-(--c-collapsible-radius) overflow-hidden h-[var(--collapsible-panel-height)] transition-all ease-out data-[ending-style]:h-0 data-[starting-style]:h-0`,
)

// Radix content: uses the keyframe animations wired up in globals.
const collapsibleContentVariants = cva(
  `${styles.root} mt-(--c-collapsible-gap) rounded-(--c-collapsible-radius) overflow-hidden transition-all data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down`,
)

export { collapsibleTriggerVariants, collapsiblePanelVariants, collapsibleContentVariants }
