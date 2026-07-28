import { cva } from 'class-variance-authority'

/**
 * Navbar variants — Tier 3.
 *
 * Structural sub-parts that are identical across the Base UI and Radix
 * implementations share a single cva. Sub-parts whose hand-authored classes
 * diverge between implementations (the main-items gap, the active-item pill)
 * keep a dedicated cva per implementation.
 *
 * NOTE: the navbar spacing tokens (`--navbar-height` = 3.5rem, `--navbar-px`,
 * `--navbar-gap`) do not match the current hand-authored literal values used by
 * either implementation (fixed `w-16` rail, `h-12` items, `gap-4`/`gap-2`,
 * `px-2`, `py-4`). To preserve the exact current visual output rather than
 * adopting the divergent token values, the literal Tailwind classes are
 * retained here.
 */

// Root rail — shared
export const navbarVariants = cva(
  'flex fixed top-0 left-0 h-screen w-16 flex-col border-r border-sand-600/40 dark:border-sand-700/20 bg-sand-400 dark:bg-black/40',
)

// App logo wrapper + inner — shared
export const appLogoVariants = cva('flex h-12 items-center justify-center')
export const appLogoInnerVariants = cva(
  'flex pt-3 items-center justify-center text-primary-foreground size-7',
)

// Content column — shared
export const navbarContentVariants = cva('flex flex-1 flex-col justify-between py-4')

// Bottom items — shared
export const bottomNavItemsVariants = cva('flex flex-col gap-2 px-2')

// Main items — diverge (base: gap-4, radix: gap-2)
export const navbarMainItemsBaseVariants = cva('flex flex-col gap-4 px-2 py-4')
export const navbarMainItemsRadixVariants = cva('flex flex-col gap-2 px-2 py-4')

// Active item pill — diverge (different dark bg/text tokens; radix adds box-content)
export const navbarItemActiveBaseVariants = cva(
  "dark:bg-neutral-600/30 dark:text-primary rounded-full inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm [&_svg:not([class*='size-'])]:size-4 p-4",
)
export const navbarItemActiveRadixVariants = cva(
  "dark:bg-primary/30 dark:text-energy-green-400 rounded-full inline-flex box-content items-center justify-center gap-2 whitespace-nowrap text-sm [&_svg:not([class*='size-'])]:size-4 p-4",
)
